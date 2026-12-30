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
      "Whole companies 30%: the money of the countries they are in, {year}; shares 37%: the money of the countries they are in, {year}; bonds 10%: the IMF by currency, {year}; loans and deposits 19%: the IMF by currency, 2026-Q2; reserves 3%: the world's mix, with 82% gold as ",
      { USD: 'other. This is its own money', rest: 'other' },
    ),
    method: method.currencySharesFilled,
  },
);

export const countryOwnsAbroadIn = {
  USA: list.of({ USD: 0.3305, EUR: 0.2386, other: 0.4308 }, 2025),
  AGO: list.of({ own: 0, USD: 0.5168, EUR: 0.3457, other: 0.1376 }, 2025, {
    note: words(
      "Whole companies 9%: the money of the countries they are in, as those report it, 2025; shares 4%: the middle of similar countries; bonds 2%: the middle of similar countries; loans and deposits 56%: the middle of similar countries; reserves 29%: the world's ",
      { own: 'mix. This is its own money', rest: 'mix' },
    ),
  }),
  ALB: list.of({ own: 0.0006908, USD: 0.3458, EUR: 0.4698, other: 0.1838 }, 2025, {
    note: words(
      "Whole companies 12%: the money of the countries they are in, 2025; bonds 21%: the IMF by currency, 2025; loans and deposits 18%: the IMF by currency, 2026-Q2; reserves 48%: the world's mix, with 6% gold as ",
      { own: 'other. This is its own money', rest: 'other' },
    ),
  }),
  ARG: list.of({ own: 0, USD: 0.7397, EUR: 0.07344, other: 0.1868 }, 2025, {
    note: words(
      "Whole companies 11%: the money of the countries they are in, 2025; shares 15%: the IMF by currency, 2025; bonds 9%: the IMF by currency, 2025; loans and deposits 57%: the middle of similar countries; reserves 8%: the world's mix, with 21% gold as ",
      { own: 'other. This is its own money', rest: 'other' },
    ),
  }),
  ARM: list.of({ own: 0, USD: 0.6536, EUR: 0.1402, other: 0.2061 }, 2025, {
    note: words(
      "Whole companies 5%: the money of the countries they are in, 2025; shares 10%: the middle of similar countries; bonds 8%: the middle of similar countries; loans and deposits 35%: the middle of similar countries; reserves 41%: the world's ",
      { own: 'mix. This is its own money', rest: 'mix' },
    ),
  }),
  AUS: list.of({ own: 0, USD: 0.5224, EUR: 0.1683, other: 0.3093 }, 2025, {
    note: words(
      "Whole companies 26%: the money of the countries they are in, 2025; shares 42%: the money of the countries they are in, 2025; bonds 13%: the middle of similar countries; loans and deposits 15%: the middle of similar countries; reserves 3%: the world's mix, with 14% gold as ",
      { own: 'other. This is its own money', rest: 'other' },
    ),
  }),
  AUT: list.of({ USD: 0.2681, EUR: 0.5021, other: 0.2299 }, 2025, {
    note: words(
      "Whole companies 21%: the money of the countries they are in, 2025; shares 20%: the IMF by currency, 2025; bonds 18%: the IMF by currency, 2025; loans and deposits 37%: the middle of similar countries; reserves 4%: the world's mix, with 74% gold as ",
      { EUR: 'other. This is its own money', rest: 'other' },
    ),
  }),
  BEL: list.of({ USD: 0.2365, EUR: 0.6097, other: 0.1538 }, 2025, {
    note: words(
      "Whole companies 22%: the money of the countries they are in, 2025; shares 24%: the IMF by currency, 2025; bonds 16%: the IMF by currency, 2025; loans and deposits 37%: the middle of similar countries; reserves 2%: the world's mix, with 57% gold as ",
      { EUR: 'other. This is its own money', rest: 'other' },
    ),
  }),
  BEN: list.of({ own: 0, USD: 0.5395, EUR: 0.3232, other: 0.1373 }, 2023, {
    note: words(
      "Whole companies 5%: the money of the countries they are in, 2022; shares 2%: the middle of similar countries; bonds 51%: the middle of similar countries; loans and deposits 36%: the middle of similar countries; reserves 6%: the world's ",
      { own: 'mix. This is its own money', rest: 'mix' },
    ),
  }),
  BFA: list.of({ own: 0, USD: 0.5577, EUR: 0.3158, other: 0.1265 }, 2024, {
    note: words(
      "Whole companies 2%: the money of the countries they are in, 2024; shares 4%: the middle of similar countries; bonds 34%: the middle of similar countries; loans and deposits 50%: the middle of similar countries; reserves 10%: the world's ",
      { own: 'mix. This is its own money', rest: 'mix' },
    ),
  }),
  BGD: list.of({ own: 0, USD: 0.5283, EUR: 0.2225, other: 0.2491 }, 2025, {
    note: words(
      "Whole companies 1%: the money of the countries they are in, 2025; loans and deposits 23%: the middle of similar countries; reserves 76%: the world's mix, with 7% gold as ",
      { own: 'other. This is its own money', rest: 'other' },
    ),
  }),
  BGR: list.of({ USD: 0.4239, EUR: 0.3475, other: 0.2286 }, 2025, {
    note: words(
      "Whole companies 3%: the money of the countries they are in, 2025; shares 8%: the IMF by currency, 2025; bonds 18%: the IMF by currency, 2025; loans and deposits 33%: the middle of similar countries; reserves 38%: the world's mix, with 13% gold as ",
      { EUR: 'other. This is its own money', rest: 'other' },
    ),
  }),
  BHR: list.of({ own: 0, USD: 0.3634, EUR: 0.3628, other: 0.2738 }, 2024, {
    note: words(
      "Whole companies 13%: the money of the countries they are in, as those report it, 2025; shares 5%: the money of the countries they are in, 2025; bonds 28%: the middle of similar countries; loans and deposits 51%: the middle of similar countries; reserves 3%: the world's mix, with 12% gold as ",
      { own: 'other. This is its own money', rest: 'other' },
    ),
  }),
  BIH: list.of({ own: 0, USD: 0.624, EUR: 0.172, other: 0.204 }, 2025, {
    note: words(
      "Whole companies 4%: the money of the countries they are in, 2025; bonds 8%: the middle of similar countries; loans and deposits 32%: the middle of similar countries; reserves 55%: the world's mix, with 3% gold as ",
      { own: 'other. This is its own money', rest: 'other' },
    ),
  }),
  BLR: list.of({ own: 0, USD: 0.5612, EUR: 0.08636, other: 0.3525 }, 2025, {
    note: words(
      "Whole companies 4%: the money of the countries they are in, 2025; bonds 1%: the middle of similar countries; loans and deposits 58%: the middle of similar countries; reserves 36%: the world's mix, with 52% gold as ",
      { own: 'other. This is its own money', rest: 'other' },
    ),
  }),
  BOL: list.of({ own: 0, USD: 0.5581, EUR: 0.3019, other: 0.1401 }, 2025, {
    note: words(
      "Whole companies 1%: the money of the countries they are in, 2025; shares 1%: the money of the countries they are in, 2025; bonds 14%: the middle of similar countries; loans and deposits 62%: the middle of similar countries; reserves 22%: the world's ",
      { own: 'mix. This is its own money', rest: 'mix' },
    ),
  }),
  BRA: list.of({ own: 0.01839, USD: 0.5294, EUR: 0.2266, other: 0.2256 }, 2025, {
    note: words(
      "Whole companies 44%: the money of the countries they are in, 2025; shares 6%: the IMF by currency, 2025; bonds 3%: the IMF by currency, 2025; loans and deposits 15%: the IMF by currency, 2026-Q2; reserves 32%: the world's mix, with 7% gold as ",
      { own: 'other. This is its own money', rest: 'other' },
    ),
  }),
  BTN: list.of({ own: 0, USD: 0.5519, EUR: 0.2297, other: 0.2184 }, 2023, {
    note: words(
      "Loans and deposits 22%: the middle of similar countries; reserves 78%: the world's mix, with 3% gold as ",
      { own: 'other. This is its own money', rest: 'other' },
    ),
  }),
  BWA: list.of({ own: 0, USD: 0.7061, EUR: 0.1106, other: 0.1833 }, 2025, {
    note: words(
      "Whole companies 4%: the money of the countries they are in, 2025; shares 35%: the middle of similar countries; bonds 11%: the middle of similar countries; loans and deposits 26%: the middle of similar countries; reserves 24%: the world's ",
      { own: 'mix. This is its own money', rest: 'mix' },
    ),
  }),
  CAN: list.of({ own: 0.02244, USD: 0.6865, EUR: 0.08229, other: 0.2087 }, 2025, {
    note: words(
      "Whole companies 38%: the money of the countries they are in, 2025; shares 32%: the IMF by currency, 2025; bonds 10%: the IMF by currency, 2025; loans and deposits 19%: the IMF by currency, 2026-Q3; reserves 2%: the world's ",
      { own: 'mix. This is its own money', rest: 'mix' },
    ),
  }),
  CHE: list.of({ own: 0.08931, USD: 0.425, EUR: 0.2987, other: 0.187 }, 2025, {
    note: words(
      "Whole companies 24%: the money of the countries they are in, 2025; shares 20%: the IMF by currency, 2025; bonds 13%: the IMF by currency, 2025; loans and deposits 27%: the IMF by currency, 2026-Q2; reserves 16%: the world's mix, with 14% gold as ",
      { own: 'other. This is its own money', rest: 'other' },
    ),
  }),
  CHL: list.of({ own: 0, USD: 0.3895, EUR: 0.3411, other: 0.2694 }, 2025, {
    note: words(
      "Whole companies 28%: the money of the countries they are in, 2025; shares 40%: the money of the countries they are in, 2025; bonds 7%: the middle of similar countries; loans and deposits 15%: the middle of similar countries; reserves 10%: the world's ",
      { own: 'mix. This is its own money', rest: 'mix' },
    ),
  }),
  CHN: list.of({ own: 0, USD: 0.5002, EUR: 0.1003, other: 0.3995 }, 2025, {
    note: words(
      "Whole companies 26%: the money of the countries they are in, 2025; shares 11%: the money of the countries they are in, 2025; bonds 6%: the middle of similar countries; loans and deposits 25%: the middle of similar countries; reserves 32%: the world's mix, with 9% gold as ",
      { own: 'other. This is its own money', rest: 'other' },
    ),
  }),
  CIV: list.of({ own: 0, USD: 0.512, EUR: 0.2409, other: 0.2471 }, 2024, {
    note: words(
      "Whole companies 10%: the money of the countries they are in, 2025; shares 1%: the middle of similar countries; bonds 14%: the middle of similar countries; loans and deposits 27%: the middle of similar countries; reserves 48%: the world's ",
      { own: 'mix. This is its own money', rest: 'mix' },
    ),
  }),
  CMR: list.of({ own: 0, USD: 0.5596, EUR: 0.2922, other: 0.1482 }, 2024, {
    note: words(
      "Whole companies 1%: the money of the countries they are in, as those report it, 2025; bonds 19%: the middle of similar countries; loans and deposits 43%: the middle of similar countries; reserves 36%: the world's ",
      { own: 'mix. This is its own money', rest: 'mix' },
    ),
  }),
  COL: list.of({ own: 0, USD: 0.6307, EUR: 0.1363, other: 0.233 }, 2025, {
    note: words(
      "Whole companies 26%: the money of the countries they are in, as those report it, 2025; shares 21%: the IMF by currency, 2025; bonds 17%: the IMF by currency, 2025; loans and deposits 15%: the middle of similar countries; reserves 21%: the world's mix, with 1% gold as ",
      { own: 'other. This is its own money', rest: 'other' },
    ),
  }),
  CPV: list.of({ own: 0, USD: 0.6205, EUR: 0.2055, other: 0.174 }, 2025, {
    note: words(
      "Whole companies 7%: the money of the countries they are in, as those report it, 2025; bonds 9%: the middle of similar countries; loans and deposits 33%: the middle of similar countries; reserves 51%: the world's ",
      { own: 'mix. This is its own money', rest: 'mix' },
    ),
  }),
  CRI: list.of({ own: 0, USD: 0.4109, EUR: 0.4299, other: 0.1592 }, 2025, {
    note: words(
      "Whole companies 4%: the money of the countries they are in, 2025; shares 24%: the money of the countries they are in, 2025; bonds 6%: the middle of similar countries; loans and deposits 38%: the middle of similar countries; reserves 27%: the world's ",
      { own: 'mix. This is its own money', rest: 'mix' },
    ),
  }),
  CYP: list.of({ USD: 0.2691, EUR: 0.2394, other: 0.4915 }, 2025, {
    note: words(
      'Whole companies 54%: the money of the countries they are in, 2025; shares 8%: the IMF by currency, 2025; bonds 4%: the IMF by currency, 2025; loans and deposits 33%: the middle of similar ',
      { EUR: 'countries. This is its own money', rest: 'countries' },
    ),
  }),
  CZE: list.of({ own: 0.0614, USD: 0.2681, EUR: 0.4528, other: 0.2177 }, 2025, {
    note: words(
      "Whole companies 18%: the money of the countries they are in, 2025; shares 11%: the IMF by currency, 2025; bonds 5%: the IMF by currency, 2025; loans and deposits 31%: the IMF by currency, 2026-Q1; reserves 35%: the world's mix, with 6% gold as ",
      { own: 'other. This is its own money', rest: 'other' },
    ),
  }),
  DEU: list.of({ USD: 0.1803, EUR: 0.6661, other: 0.1536 }, 2025, {
    note: words(
      "Whole companies 18%: the money of the countries they are in, 2025; shares 21%: the IMF by currency, 2025; bonds 18%: the IMF by currency, 2025; loans and deposits 40%: the IMF by currency, 2026-Q2; reserves 4%: the world's mix, with 82% gold as ",
      { EUR: 'other. This is its own money', rest: 'other' },
    ),
  }),
  DNK: list.of({ own: 0, USD: 0.4153, EUR: 0.3366, other: 0.2481 }, 2025, {
    note: words(
      "Whole companies 19%: the money of the countries they are in, 2025; shares 39%: the money of the countries they are in, 2025; bonds 13%: the middle of similar countries; loans and deposits 22%: the middle of similar countries; reserves 6%: the world's mix, with 7% gold as ",
      { own: 'other. This is its own money', rest: 'other' },
    ),
  }),
  DOM: list.of({ own: 0, USD: 0.7117, EUR: 0.1238, other: 0.1645 }, 2025, {
    note: words(
      "Bonds 1%: the middle of similar countries; loans and deposits 65%: the middle of similar countries; reserves 33%: the world's mix, with 1% gold as ",
      { own: 'other. This is its own money', rest: 'other' },
    ),
  }),
  DZA: list.of({ own: 0, USD: 0.3888, EUR: 0.1496, other: 0.4616 }, 2025, {
    note: words(
      "Whole companies 3%: the money of the countries they are in, 2025; loans and deposits 4%: the middle of similar countries; reserves 92%: the world's mix, with 32% gold as ",
      { own: 'other. This is its own money', rest: 'other' },
    ),
  }),
  ECU: list.of({ USD: 0.6929, EUR: 0.1085, other: 0.1986 }, 2025, {
    note: words(
      "Shares 4%: the middle of similar countries; bonds 9%: the middle of similar countries; loans and deposits 75%: the middle of similar countries; reserves 12%: the world's mix, with 38% gold as ",
      { USD: 'other. This is its own money', rest: 'other' },
    ),
  }),
  EGY: list.of({ own: 0, USD: 0.4172, EUR: 0.2682, other: 0.3146 }, 2025, {
    note: words(
      "Whole companies 10%: the money of the countries they are in, as those report it, 2025; shares 1%: the money of the countries they are in, 2025; bonds 4%: the middle of similar countries; loans and deposits 43%: the middle of similar countries; reserves 43%: the world's mix, with 37% gold as ",
      { own: 'other. This is its own money', rest: 'other' },
    ),
  }),
  ESP: list.of({ USD: 0.1567, EUR: 0.6715, other: 0.1718 }, 2025, {
    note: words(
      "Whole companies 22%: the money of the countries they are in, 2025; shares 18%: the IMF by currency, 2025; bonds 20%: the IMF by currency, 2025; loans and deposits 37%: the IMF by currency, 2026-Q2; reserves 3%: the world's mix, with 31% gold as ",
      { EUR: 'other. This is its own money', rest: 'other' },
    ),
  }),
  EST: list.of({ USD: 0.3002, EUR: 0.5491, other: 0.1507 }, 2025, {
    note: words(
      "Whole companies 15%: the money of the countries they are in, 2025; shares 22%: the IMF by currency, 2025; bonds 15%: the IMF by currency, 2025; loans and deposits 44%: the middle of similar countries; reserves 3%: the world's mix, with 1% gold as ",
      { EUR: 'other. This is its own money', rest: 'other' },
    ),
  }),
  FIN: list.of({ USD: 0.3127, EUR: 0.4473, other: 0.24 }, 2025, {
    note: words(
      "Whole companies 15%: the money of the countries they are in, 2025; shares 42%: the IMF by currency, 2025; bonds 18%: the IMF by currency, 2025; loans and deposits 24%: the middle of similar countries; reserves 2%: the world's mix, with 27% gold as ",
      { EUR: 'other. This is its own money', rest: 'other' },
    ),
  }),
  FJI: list.of({ own: 0, USD: 0.6712, EUR: 0.1437, other: 0.1851 }, 2025, {
    note: words(
      "Whole companies 1%: the money of the countries they are in, as those report it, 2025; shares 19%: the middle of similar countries; loans and deposits 31%: the middle of similar countries; reserves 50%: the world's ",
      { own: 'mix. This is its own money', rest: 'mix' },
    ),
  }),
  FRA: list.of({ USD: 0.2893, EUR: 0.5256, other: 0.1851 }, 2025, {
    note: words(
      "Whole companies 15%: the money of the countries they are in, 2025; shares 15%: the IMF by currency, 2025; bonds 24%: the IMF by currency, 2025; loans and deposits 41%: the middle of similar countries; reserves 4%: the world's mix, with 80% gold as ",
      { EUR: 'other. This is its own money', rest: 'other' },
    ),
  }),
  GBR: list.of({ own: 0, USD: 0.4006, EUR: 0.3899, other: 0.2096 }, 2025, {
    note: words(
      "Whole companies 15%: the money of the countries they are in, 2023; shares 22%: the money of the countries they are in, 2025; bonds 11%: the middle of similar countries; loans and deposits 51%: the middle of similar countries; reserves 1%: the world's mix, with 20% gold as ",
      { own: 'other. This is its own money', rest: 'other' },
    ),
  }),
  GEO: list.of({ own: 0, USD: 0.5351, EUR: 0.1213, other: 0.3436 }, 2025, {
    note: words(
      "Whole companies 20%: the money of the countries they are in, as those report it, 2025; shares 9%: the middle of similar countries; bonds 15%: the middle of similar countries; loans and deposits 26%: the middle of similar countries; reserves 30%: the world's mix, with 16% gold as ",
      { own: 'other. This is its own money', rest: 'other' },
    ),
  }),
  GHA: list.of({ own: 0, USD: 0.4882, EUR: 0.2297, other: 0.2821 }, 2025, {
    note: words(
      "Whole companies 1%: the money of the countries they are in, as those report it, 2025; bonds 14%: the middle of similar countries; loans and deposits 26%: the middle of similar countries; reserves 60%: the world's mix, with 22% gold as ",
      { own: 'other. This is its own money', rest: 'other' },
    ),
  }),
  GIN: list.of({ own: 0, USD: 0.5313, EUR: 0.3015, other: 0.1672 }, 2025, {
    note: words(
      "Loans and deposits 84%: the middle of similar countries; reserves 16%: the world's mix, with 39% gold as ",
      { own: 'other. This is its own money', rest: 'other' },
    ),
  }),
  GMB: list.of({ own: 0, USD: 0.5469, EUR: 0.2745, other: 0.1786 }, 2024, {
    note: words(
      "Whole companies 3%: the money of the countries they are in, as those report it, 2025; bonds 3%: the middle of similar countries; loans and deposits 40%: the middle of similar countries; reserves 55%: the world's ",
      { own: 'mix. This is its own money', rest: 'mix' },
    ),
  }),
  GNB: list.of({ own: 0, USD: 0.5628, EUR: 0.2863, other: 0.1508 }, 2024, {
    note: words(
      "Bonds 17%: the middle of similar countries; loans and deposits 47%: the middle of similar countries; reserves 36%: the world's ",
      { own: 'mix. This is its own money', rest: 'mix' },
    ),
  }),
  GRC: list.of({ USD: 0.15, EUR: 0.7461, other: 0.1039 }, 2025, {
    note: words(
      "Whole companies 7%: the money of the countries they are in, 2025; shares 8%: the IMF by currency, 2025; bonds 53%: the IMF by currency, 2025; loans and deposits 27%: the middle of similar countries; reserves 5%: the world's mix, with 67% gold as ",
      { EUR: 'other. This is its own money', rest: 'other' },
    ),
  }),
  GTM: list.of({ own: 0, USD: 0.623, EUR: 0.1357, other: 0.2414 }, 2025, {
    note: words(
      "Whole companies 10%: the money of the countries they are in, 2025; bonds 1%: the middle of similar countries; loans and deposits 35%: the middle of similar countries; reserves 54%: the world's mix, with 6% gold as ",
      { own: 'other. This is its own money', rest: 'other' },
    ),
  }),
  GUY: list.of({ own: 0, USD: 0.4491, EUR: 0.3658, other: 0.1851 }, 2022, {
    note: words(
      "Whole companies 1%: the money of the countries they are in, as those report it, 2025; bonds 15%: the middle of similar countries; loans and deposits 58%: the middle of similar countries; reserves 26%: the world's ",
      { own: 'mix. This is its own money', rest: 'mix' },
    ),
  }),
  HKG: list.of({ own: 0, USD: 0.425, EUR: 0.2147, other: 0.3603 }, 2025, {
    note: words(
      "Whole companies 30%: the money of the countries they are in, 2025; shares 22%: the money of the countries they are in, 2025; bonds 14%: the middle of similar countries; loans and deposits 28%: the middle of similar countries; reserves 6%: the world's ",
      { own: 'mix. This is its own money', rest: 'mix' },
    ),
  }),
  HND: list.of({ own: 0, USD: 0.6102, EUR: 0.2003, other: 0.1896 }, 2025, {
    note: words(
      "Whole companies 15%: the money of the countries they are in, 2025; shares 1%: the IMF by currency, 2025; bonds 5%: the IMF by currency, 2025; loans and deposits 29%: the middle of similar countries; reserves 50%: the world's mix, with 1% gold as ",
      { own: 'other. This is its own money', rest: 'other' },
    ),
  }),
  HRV: list.of({ USD: 0.4081, EUR: 0.4044, other: 0.1875 }, 2025, {
    note: words(
      "Whole companies 10%: the money of the countries they are in, 2025; shares 10%: the middle of similar countries; bonds 30%: the middle of similar countries; loans and deposits 46%: the middle of similar countries; reserves 4%: the world's ",
      { EUR: 'mix. This is its own money', rest: 'mix' },
    ),
  }),
  HUN: list.of({ own: 0.03241, USD: 0.2035, EUR: 0.4787, other: 0.2855 }, 2025, {
    note: words(
      "Whole companies 32%: the money of the countries they are in, 2025; shares 7%: the IMF by currency, 2024; bonds 4%: the IMF by currency, 2024; loans and deposits 45%: the IMF by currency, 2026-Q2; reserves 13%: the world's mix, with 26% gold as ",
      { own: 'other. This is its own money', rest: 'other' },
    ),
  }),
  IDN: list.of({ own: 0.05789, USD: 0.5198, EUR: 0.08242, other: 0.3399 }, 2025, {
    note: words(
      "Whole companies 16%: the money of the countries they are in, 2025; shares 3%: the IMF by currency, 2025; bonds 4%: the IMF by currency, 2025; loans and deposits 48%: the IMF by currency, 2026-Q3; reserves 28%: the world's mix, with 8% gold as ",
      { own: 'other. This is its own money', rest: 'other' },
    ),
  }),
  IND: list.of({ own: 0, USD: 0.4433, EUR: 0.2012, other: 0.3555 }, 2025, {
    note: words(
      "Whole companies 16%: the money of the countries they are in, 2025; shares 1%: the IMF by currency, 2025; bonds 1%: the IMF by currency, 2025; loans and deposits 25%: the middle of similar countries; reserves 58%: the world's mix, with 18% gold as ",
      { own: 'other. This is its own money', rest: 'other' },
    ),
  }),
  IRL: list.of({ USD: 0.4571, EUR: 0.3431, other: 0.1998 }, 2025, {
    note: words(
      'Whole companies 13%: the money of the countries they are in, 2025; shares 31%: the money of the countries they are in, 2025; bonds 28%: the middle of similar countries; loans and deposits 27%: the middle of similar ',
      { EUR: 'countries. This is its own money', rest: 'countries' },
    ),
  }),
  ISL: list.of({ own: 0.006148, USD: 0.5562, EUR: 0.2804, other: 0.1572 }, 2025, {
    note: words(
      "Whole companies 9%: the money of the countries they are in, 2025; shares 57%: the IMF by currency, 2025; bonds 4%: the IMF by currency, 2025; loans and deposits 16%: the IMF by currency, 2025; reserves 14%: the world's mix, with 4% gold as ",
      { own: 'other. This is its own money', rest: 'other' },
    ),
  }),
  ISR: list.of({ own: 0, USD: 0.5796, EUR: 0.2644, other: 0.156 }, 2025, {
    note: words(
      "Whole companies 10%: the money of the countries they are in, 2025; shares 25%: the IMF by currency, 2025; bonds 13%: the IMF by currency, 2025; loans and deposits 27%: the middle of similar countries; reserves 25%: the world's ",
      { own: 'mix. This is its own money', rest: 'mix' },
    ),
  }),
  ITA: list.of({ USD: 0.2092, EUR: 0.6083, other: 0.1825 }, 2025, {
    note: words(
      "Whole companies 15%: the money of the countries they are in, 2025; shares 32%: the IMF by currency, 2025; bonds 23%: the IMF by currency, 2025; loans and deposits 22%: the middle of similar countries; reserves 9%: the world's mix, with 79% gold as ",
      { EUR: 'other. This is its own money', rest: 'other' },
    ),
  }),
  JAM: list.of({ own: 0, USD: 0.673, EUR: 0.1287, other: 0.1982 }, 2025, {
    note: words(
      "Whole companies 7%: the money of the countries they are in, as those report it, 2025; shares 3%: the middle of similar countries; bonds 22%: the middle of similar countries; loans and deposits 25%: the middle of similar countries; reserves 41%: the world's ",
      { own: 'mix. This is its own money', rest: 'mix' },
    ),
  }),
  JOR: list.of({ own: 0, USD: 0.4045, EUR: 0.1004, other: 0.495 }, 2025, {
    note: words(
      "Whole companies 19%: the money of the countries they are in, as those report it, 2025; bonds 3%: the middle of similar countries; loans and deposits 25%: the middle of similar countries; reserves 52%: the world's mix, with 39% gold as ",
      { own: 'other. This is its own money', rest: 'other' },
    ),
  }),
  JPN: list.of({ own: 0.137, USD: 0.5242, EUR: 0.1342, other: 0.2046 }, 2025, {
    note: words(
      "Whole companies 21%: the money of the countries they are in, 2025; shares 23%: the IMF by currency, 2025; bonds 21%: the IMF by currency, 2025; loans and deposits 23%: the IMF by currency, 2025; reserves 12%: the world's mix, with 9% gold as ",
      { own: 'other. This is its own money', rest: 'other' },
    ),
  }),
  KAZ: list.of({ own: 0, USD: 0.5392, EUR: 0.1388, other: 0.3219 }, 2025, {
    note: words(
      "Whole companies 10%: the money of the countries they are in, 2025; shares 16%: the IMF by currency, 2025; bonds 26%: the IMF by currency, 2025; loans and deposits 20%: the middle of similar countries; reserves 27%: the world's mix, with 72% gold as ",
      { own: 'other. This is its own money', rest: 'other' },
    ),
  }),
  KEN: list.of({ own: 0, USD: 0.5149, EUR: 0.2627, other: 0.2225 }, 2025, {
    note: words(
      "Whole companies 9%: the money of the countries they are in, as those report it, 2025; shares 16%: the middle of similar countries; bonds 9%: the middle of similar countries; loans and deposits 31%: the middle of similar countries; reserves 35%: the world's ",
      { own: 'mix. This is its own money', rest: 'mix' },
    ),
  }),
  KGZ: list.of({ own: 0, USD: 0.3088, EUR: 0.1594, other: 0.5318 }, 2025, {
    note: words(
      "Whole companies 2%: the money of the countries they are in, 2025; bonds 1%: the middle of similar countries; loans and deposits 37%: the middle of similar countries; reserves 59%: the world's mix, with 75% gold as ",
      { own: 'other. This is its own money', rest: 'other' },
    ),
  }),
  KHM: list.of({ own: 0, USD: 0.4465, EUR: 0.2083, other: 0.3452 }, 2025, {
    note: words(
      "Whole companies 4%: the money of the countries they are in, as those report it, 2025; shares 3%: the middle of similar countries; bonds 1%: the middle of similar countries; loans and deposits 31%: the middle of similar countries; reserves 61%: the world's mix, with 28% gold as ",
      { own: 'other. This is its own money', rest: 'other' },
    ),
  }),
  KOR: list.of({ own: 0.005249, USD: 0.619, EUR: 0.1112, other: 0.2646 }, 2025, {
    note: words(
      "Whole companies 25%: the money of the countries they are in, 2025; shares 34%: the IMF by currency, 2025; bonds 10%: the IMF by currency, 2025; loans and deposits 16%: the IMF by currency, 2025-Q4; reserves 15%: the world's mix, with 3% gold as ",
      { own: 'other. This is its own money', rest: 'other' },
    ),
  }),
  KWT: list.of({ own: 0, USD: 0.4125, EUR: 0.2148, other: 0.3727 }, 2025, {
    note: words(
      "Whole companies 26%: the money of the countries they are in, 2025; shares 5%: the IMF by currency, 2025; bonds 10%: the IMF by currency, 2025; loans and deposits 42%: the middle of similar countries; reserves 18%: the world's mix, with 21% gold as ",
      { own: 'other. This is its own money', rest: 'other' },
    ),
  }),
  LBR: list.of({ own: 0, USD: 0.5653, EUR: 0.2866, other: 0.148 }, 2025, {
    note: words(
      "Loans and deposits 63%: the middle of similar countries; reserves 37%: the world's ",
      { own: 'mix. This is its own money', rest: 'mix' },
    ),
  }),
  LCA: list.of({ own: 0, USD: 0.6547, EUR: 0.139, other: 0.2063 }, 2025, {
    note: words(
      "Whole companies 13%: the money of the countries they are in, as those report it, 2025; shares 10%: the middle of similar countries; bonds 26%: the middle of similar countries; loans and deposits 37%: the middle of similar countries; reserves 14%: the world's ",
      { own: 'mix. This is its own money', rest: 'mix' },
    ),
  }),
  LKA: list.of({ own: 0, USD: 0.608, EUR: 0.1301, other: 0.2619 }, 2025, {
    note: words(
      "Whole companies 11%: the money of the countries they are in, 2025; bonds 1%: the middle of similar countries; loans and deposits 46%: the middle of similar countries; reserves 43%: the world's mix, with 1% gold as ",
      { own: 'other. This is its own money', rest: 'other' },
    ),
  }),
  LSO: list.of({ own: 0, USD: 0.565, EUR: 0.2722, other: 0.1628 }, 2025, {
    note: words(
      "Bonds 26%: the middle of similar countries; loans and deposits 26%: the middle of similar countries; reserves 48%: the world's ",
      { own: 'mix. This is its own money', rest: 'mix' },
    ),
  }),
  LTU: list.of({ USD: 0.3621, EUR: 0.5094, other: 0.1286 }, 2025, {
    note: words(
      "Whole companies 10%: the money of the countries they are in, 2025; shares 13%: the IMF by currency, 2025; bonds 19%: the IMF by currency, 2025; loans and deposits 53%: the middle of similar countries; reserves 5%: the world's mix, with 12% gold as ",
      { EUR: 'other. This is its own money', rest: 'other' },
    ),
  }),
  LUX: list.of({ USD: 0.3579, EUR: 0.4101, other: 0.2319 }, 2025, {
    note: words(
      'Whole companies 30%: the money of the countries they are in, 2025; shares 24%: the money of the countries they are in, 2025; bonds 24%: the middle of similar countries; loans and deposits 22%: the middle of similar ',
      { EUR: 'countries. This is its own money', rest: 'countries' },
    ),
  }),
  LVA: list.of({ USD: 0.318, EUR: 0.5618, other: 0.1201 }, 2025, {
    note: words(
      "Whole companies 10%: the money of the countries they are in, 2025; shares 20%: the IMF by currency, 2025; bonds 22%: the IMF by currency, 2025; loans and deposits 39%: the middle of similar countries; reserves 9%: the world's mix, with 15% gold as ",
      { EUR: 'other. This is its own money', rest: 'other' },
    ),
  }),
  MAR: list.of({ own: 0, USD: 0.4798, EUR: 0.2398, other: 0.2804 }, 2025, {
    note: words(
      "Whole companies 11%: the money of the countries they are in, 2025; shares 2%: the middle of similar countries; bonds 2%: the middle of similar countries; loans and deposits 21%: the middle of similar countries; reserves 64%: the world's mix, with 6% gold as ",
      { own: 'other. This is its own money', rest: 'other' },
    ),
  }),
  MDA: list.of({ own: 0, USD: 0.5788, EUR: 0.1854, other: 0.2358 }, 2025, {
    note: words(
      "Whole companies 6%: the money of the countries they are in, as those report it, 2025; bonds 1%: the middle of similar countries; loans and deposits 22%: the middle of similar countries; reserves 70%: the world's ",
      { own: 'mix. This is its own money', rest: 'mix' },
    ),
  }),
  MDG: list.of({ own: 0, USD: 0.5647, EUR: 0.2602, other: 0.1751 }, 2025, {
    note: words(
      "Loans and deposits 42%: the middle of similar countries; reserves 58%: the world's ",
      { own: 'mix. This is its own money', rest: 'mix' },
    ),
  }),
  MEX: list.of({ own: 0, USD: 0.6419, EUR: 0.1358, other: 0.2223 }, 2025, {
    note: words(
      "Whole companies 33%: the money of the countries they are in, 2025; shares 13%: the IMF by currency, 2025; bonds 3%: the IMF by currency, 2025; loans and deposits 23%: the middle of similar countries; reserves 28%: the world's mix, with 7% gold as ",
      { own: 'other. This is its own money', rest: 'other' },
    ),
  }),
  MKD: list.of({ own: 0, USD: 0.5913, EUR: 0.1674, other: 0.2412 }, 2025, {
    note: words(
      "Whole companies 3%: the money of the countries they are in, 2025; shares 11%: the IMF by currency, 2025; bonds 4%: the IMF by currency, 2025; loans and deposits 32%: the middle of similar countries; reserves 50%: the world's mix, with 17% gold as ",
      { own: 'other. This is its own money', rest: 'other' },
    ),
  }),
  MLI: list.of({ own: 0, USD: 0.5368, EUR: 0.29, other: 0.1731 }, 2023, {
    note: words(
      "Whole companies 5%: the money of the countries they are in, 2025; shares 2%: the middle of similar countries; bonds 42%: the middle of similar countries; loans and deposits 27%: the middle of similar countries; reserves 24%: the world's ",
      { own: 'mix. This is its own money', rest: 'mix' },
    ),
  }),
  MLT: list.of({ USD: 0.2908, EUR: 0.5182, other: 0.191 }, 2025, {
    note: words(
      'Whole companies 40%: the money of the countries they are in, 2025; shares 4%: the money of the countries they are in, 2025; bonds 4%: the middle of similar countries; loans and deposits 52%: the middle of similar ',
      { EUR: 'countries. This is its own money', rest: 'countries' },
    ),
  }),
  MNE: list.of({ USD: 0.7407, EUR: 0.06369, other: 0.1956 }, 2025, {
    note: words(
      "Whole companies 3%: the money of the countries they are in, as those report it, 2025; shares 7%: the middle of similar countries; bonds 20%: the middle of similar countries; loans and deposits 41%: the middle of similar countries; reserves 29%: the world's ",
      { EUR: 'mix. This is its own money', rest: 'mix' },
    ),
  }),
  MNG: list.of({ own: 0, USD: 0.533, EUR: 0.1322, other: 0.3348 }, 2025, {
    note: words(
      "Whole companies 7%: the money of the countries they are in, as those report it, 2025; shares 4%: the money of the countries they are in, 2025; loans and deposits 31%: the middle of similar countries; reserves 57%: the world's mix, with 16% gold as ",
      { own: 'other. This is its own money', rest: 'other' },
    ),
  }),
  MOZ: list.of({ own: 0, USD: 0.5579, EUR: 0.31, other: 0.1321 }, 2025, {
    note: words(
      "Loans and deposits 83%: the middle of similar countries; reserves 17%: the world's mix, with 9% gold as ",
      { own: 'other. This is its own money', rest: 'other' },
    ),
  }),
  MUS: list.of({ own: 0, USD: 0.2561, EUR: 0.05464, other: 0.6893 }, 2025, {
    note: words(
      "Whole companies 54%: the money of the countries they are in, 2025; shares 20%: the money of the countries they are in, 2025; bonds 4%: the middle of similar countries; loans and deposits 21%: the middle of similar countries; reserves 2%: the world's mix, with 17% gold as ",
      { own: 'other. This is its own money', rest: 'other' },
    ),
  }),
  MWI: list.of({ own: 0, USD: 0.4148, EUR: 0.2357, other: 0.3495 }, 2025, {
    note: words(
      "Whole companies 27%: the money of the countries they are in, as those report it, 2025; loans and deposits 63%: the middle of similar countries; reserves 10%: the world's ",
      { own: 'mix. This is its own money', rest: 'mix' },
    ),
  }),
  MYS: list.of({ own: 0, USD: 0.514, EUR: 0.1069, other: 0.3791 }, 2025, {
    note: words(
      "Whole companies 18%: the money of the countries they are in, 2025; shares 28%: the IMF by currency, 2025; bonds 6%: the IMF by currency, 2025; loans and deposits 28%: the middle of similar countries; reserves 20%: the world's mix, with 4% gold as ",
      { own: 'other. This is its own money', rest: 'other' },
    ),
  }),
  NAM: list.of({ own: 0, USD: 0.3768, EUR: 0.1275, other: 0.4957 }, 2025, {
    note: words(
      "Whole companies 5%: the money of the countries they are in, as those report it, 2025; shares 45%: the IMF by currency, 2025; bonds 22%: the IMF by currency, 2025; loans and deposits 11%: the middle of similar countries; reserves 15%: the world's ",
      { own: 'mix. This is its own money', rest: 'mix' },
    ),
  }),
  NER: list.of({ own: 0, USD: 0.5135, EUR: 0.3248, other: 0.1616 }, 2024, {
    note: words(
      "Whole companies 9%: the money of the countries they are in, as those report it, 2025; shares 1%: the middle of similar countries; bonds 19%: the middle of similar countries; loans and deposits 23%: the middle of similar countries; reserves 48%: the world's ",
      { own: 'mix. This is its own money', rest: 'mix' },
    ),
  }),
  NGA: list.of({ own: 0, USD: 0.5247, EUR: 0.261, other: 0.2144 }, 2025, {
    note: words(
      "Whole companies 6%: the money of the countries they are in, 2025; shares 1%: the middle of similar countries; bonds 3%: the middle of similar countries; loans and deposits 53%: the middle of similar countries; reserves 37%: the world's mix, with 7% gold as ",
      { own: 'other. This is its own money', rest: 'other' },
    ),
  }),
  NIC: list.of({ own: 0, USD: 0.5416, EUR: 0.2358, other: 0.2226 }, 2025, {
    note: words(
      "Whole companies 7%: the money of the countries they are in, as those report it, 2025; bonds 2%: the middle of similar countries; loans and deposits 31%: the middle of similar countries; reserves 60%: the world's ",
      { own: 'mix. This is its own money', rest: 'mix' },
    ),
  }),
  NLD: list.of({ USD: 0.2837, EUR: 0.4256, other: 0.2907 }, 2025, {
    note: words(
      "Whole companies 40%: the money of the countries they are in, 2025; shares 13%: the IMF by currency, 2025; bonds 10%: the IMF by currency, 2025; loans and deposits 36%: the IMF by currency, 2026-Q2; reserves 1%: the world's mix, with 73% gold as ",
      { EUR: 'other. This is its own money', rest: 'other' },
    ),
  }),
  NOR: list.of({ own: 0, USD: 0.4308, EUR: 0.2788, other: 0.2904 }, 2025, {
    note: words(
      "Whole companies 7%: the money of the countries they are in, 2024; shares 55%: the money of the countries they are in, 2024; bonds 22%: the middle of similar countries; loans and deposits 13%: the middle of similar countries; reserves 3%: the world's ",
      { own: 'mix. This is its own money', rest: 'mix' },
    ),
  }),
  NPL: list.of({ own: 0, USD: 0.5376, EUR: 0.213, other: 0.2494 }, 2025, {
    note: words(
      "Loans and deposits 13%: the middle of similar countries; reserves 87%: the world's mix, with 5% gold as ",
      { own: 'other. This is its own money', rest: 'other' },
    ),
  }),
  NZL: list.of({ own: 0, USD: 0.5742, EUR: 0.1941, other: 0.2318 }, 2025, {
    note: words(
      "Whole companies 6%: the money of the countries they are in, 2025; shares 50%: the money of the countries they are in, 2025; bonds 19%: the middle of similar countries; loans and deposits 15%: the middle of similar countries; reserves 11%: the world's ",
      { own: 'mix. This is its own money', rest: 'mix' },
    ),
  }),
  OMN: list.of({ own: 0, USD: 0.4136, EUR: 0.3363, other: 0.2501 }, 2025, {
    note: words(
      "Whole companies 8%: the money of the countries they are in, as those report it, 2025; shares 18%: the middle of similar countries; bonds 9%: the middle of similar countries; loans and deposits 40%: the middle of similar countries; reserves 25%: the world's mix, with 3% gold as ",
      { own: 'other. This is its own money', rest: 'other' },
    ),
  }),
  PAK: list.of({ own: 0, USD: 0.3913, EUR: 0.1651, other: 0.4436 }, 2025, {
    note: words(
      "Whole companies 7%: the money of the countries they are in, 2025; bonds 1%: the IMF by currency, 2025; loans and deposits 21%: the middle of similar countries; reserves 71%: the world's mix, with 34% gold as ",
      { own: 'other. This is its own money', rest: 'other' },
    ),
  }),
  PAN: list.of({ USD: 0.3915, EUR: 0.4136, other: 0.1949 }, 2025, {
    note: words(
      "Whole companies 5%: the money of the countries they are in, as those report it, 2025; shares 3%: the money of the countries they are in, 2025; bonds 24%: the middle of similar countries; loans and deposits 63%: the middle of similar countries; reserves 5%: the world's ",
      { USD: 'mix. This is its own money', rest: 'mix' },
    ),
  }),
  PER: list.of({ own: 0, USD: 0.6311, EUR: 0.1374, other: 0.2316 }, 2025, {
    note: words(
      "Whole companies 7%: the money of the countries they are in, as those report it, 2025; shares 14%: the middle of similar countries; bonds 10%: the middle of similar countries; loans and deposits 25%: the middle of similar countries; reserves 44%: the world's mix, with 5% gold as ",
      { own: 'other. This is its own money', rest: 'other' },
    ),
  }),
  PHL: list.of({ own: 0, USD: 0.6247, EUR: 0.1031, other: 0.2722 }, 2025, {
    note: words(
      "Whole companies 13%: the money of the countries they are in, 2025; shares 3%: the IMF by currency, 2025; bonds 14%: the IMF by currency, 2025; loans and deposits 27%: the middle of similar countries; reserves 42%: the world's mix, with 17% gold as ",
      { own: 'other. This is its own money', rest: 'other' },
    ),
  }),
  POL: list.of({ own: 0.1072, USD: 0.2903, EUR: 0.3382, other: 0.2643 }, 2025, {
    note: words(
      "Whole companies 6%: the money of the countries they are in, 2025; shares 6%: the IMF by currency, 2025; bonds 8%: the IMF by currency, 2025; loans and deposits 38%: the IMF by currency, 2026-Q2; reserves 42%: the world's mix, with 28% gold as ",
      { own: 'other. This is its own money', rest: 'other' },
    ),
  }),
  PRT: list.of({ USD: 0.2053, EUR: 0.6082, other: 0.1865 }, 2025, {
    note: words(
      "Whole companies 14%: the money of the countries they are in, 2025; shares 14%: the IMF by currency, 2025; bonds 31%: the IMF by currency, 2025; loans and deposits 30%: the middle of similar countries; reserves 11%: the world's mix, with 78% gold as ",
      { EUR: 'other. This is its own money', rest: 'other' },
    ),
  }),
  PRY: list.of({ own: 0, USD: 0.6074, EUR: 0.13, other: 0.2627 }, 2025, {
    note: words(
      "Whole companies 7%: the money of the countries they are in, as those report it, 2025; bonds 4%: the middle of similar countries; loans and deposits 41%: the middle of similar countries; reserves 48%: the world's mix, with 7% gold as ",
      { own: 'other. This is its own money', rest: 'other' },
    ),
  }),
  ROU: list.of({ own: 0, USD: 0.4054, EUR: 0.3331, other: 0.2615 }, 2025, {
    note: words(
      "Whole companies 5%: the money of the countries they are in, as those report it, 2025; shares 4%: the IMF by currency, 2025; bonds 5%: the IMF by currency, 2025; loans and deposits 39%: the middle of similar countries; reserves 46%: the world's mix, with 16% gold as ",
      { own: 'other. This is its own money', rest: 'other' },
    ),
  }),
  RUS: list.of({ own: 0, USD: 0.3511, EUR: 0.3486, other: 0.3002 }, 2025, {
    note: words(
      "Whole companies 12%: the money of the countries they are in, as those report it, 2025; shares 2%: the middle of similar countries; bonds 1%: the middle of similar countries; loans and deposits 42%: the middle of similar countries; reserves 43%: the world's mix, with 32% gold as ",
      { own: 'other. This is its own money', rest: 'other' },
    ),
  }),
  RWA: list.of({ own: 0, USD: 0.5591, EUR: 0.2574, other: 0.1836 }, 2025, {
    note: words(
      "Whole companies 1%: the money of the countries they are in, as those report it, 2025; shares 6%: the middle of similar countries; bonds 3%: the middle of similar countries; loans and deposits 33%: the middle of similar countries; reserves 58%: the world's ",
      { own: 'mix. This is its own money', rest: 'mix' },
    ),
  }),
  SAU: list.of({ own: 0, USD: 0.3979, EUR: 0.2918, other: 0.3104 }, 2025, {
    note: words(
      "Whole companies 16%: the money of the countries they are in, as those report it, 2025; shares 27%: the money of the countries they are in, 2025; bonds 5%: the middle of similar countries; loans and deposits 24%: the middle of similar countries; reserves 29%: the world's mix, with 9% gold as ",
      { own: 'other. This is its own money', rest: 'other' },
    ),
  }),
  SGP: list.of({ own: 0, USD: 0.3554, EUR: 0.2897, other: 0.3549 }, 2025, {
    note: words(
      "Whole companies 24%: the money of the countries they are in, as those report it, 2025; shares 22%: the money of the countries they are in, 2025; bonds 14%: the middle of similar countries; loans and deposits 35%: the middle of similar countries; reserves 6%: the world's mix, with 6% gold as ",
      { own: 'other. This is its own money', rest: 'other' },
    ),
  }),
  SLB: list.of({ own: 0, USD: 0.539, EUR: 0.2348, other: 0.2262 }, 2025, {
    note: words(
      "Whole companies 4%: the money of the countries they are in, as those report it, 2025; shares 3%: the middle of similar countries; loans and deposits 23%: the middle of similar countries; reserves 69%: the world's ",
      { own: 'mix. This is its own money', rest: 'mix' },
    ),
  }),
  SLE: list.of({ own: 0, USD: 0.5652, EUR: 0.2808, other: 0.154 }, 2024, {
    note: words(
      "Bonds 1%: the middle of similar countries; loans and deposits 57%: the middle of similar countries; reserves 42%: the world's ",
      { own: 'mix. This is its own money', rest: 'mix' },
    ),
  }),
  SLV: list.of({ USD: 0.539, EUR: 0.1574, other: 0.3036 }, 2025, {
    note: words(
      "Whole companies 9%: the money of the countries they are in, 2025; shares 5%: the IMF by currency, 2025; bonds 7%: the IMF by currency, 2025; loans and deposits 53%: the middle of similar countries; reserves 25%: the world's mix, with 5% gold as ",
      { USD: 'other. This is its own money', rest: 'other' },
    ),
  }),
  SRB: list.of({ own: 0, USD: 0.5204, EUR: 0.1738, other: 0.3058 }, 2025, {
    note: words(
      "Whole companies 11%: the money of the countries they are in, 2025; shares 1%: the middle of similar countries; bonds 2%: the middle of similar countries; loans and deposits 32%: the middle of similar countries; reserves 53%: the world's mix, with 22% gold as ",
      { own: 'other. This is its own money', rest: 'other' },
    ),
  }),
  STP: list.of({ own: 0, USD: 0.5563, EUR: 0.3226, other: 0.121 }, 2024, {
    note: words(
      "Whole companies 2%: the money of the countries they are in, as those report it, 2025; bonds 1%: the middle of similar countries; loans and deposits 80%: the middle of similar countries; reserves 17%: the world's ",
      { own: 'mix. This is its own money', rest: 'mix' },
    ),
  }),
  SUR: list.of({ own: 0, USD: 0.6968, EUR: 0.1155, other: 0.1877 }, 2025, {
    note: words(
      "Bonds 11%: the middle of similar countries; loans and deposits 57%: the middle of similar countries; reserves 32%: the world's mix, with 11% gold as ",
      { own: 'other. This is its own money', rest: 'other' },
    ),
  }),
  SVK: list.of({ USD: 0.2244, EUR: 0.6041, other: 0.1715 }, 2025, {
    note: words(
      "Whole companies 4%: the money of the countries they are in, 2025; shares 26%: the IMF by currency, 2025; bonds 27%: the IMF by currency, 2025; loans and deposits 32%: the middle of similar countries; reserves 12%: the world's mix, with 25% gold as ",
      { EUR: 'other. This is its own money', rest: 'other' },
    ),
  }),
  SVN: list.of({ USD: 0.3817, EUR: 0.4256, other: 0.1927 }, 2025, {
    note: words(
      "Whole companies 10%: the money of the countries they are in, 2025; shares 13%: the money of the countries they are in, 2025; bonds 26%: the middle of similar countries; loans and deposits 48%: the middle of similar countries; reserves 3%: the world's mix, with 17% gold as ",
      { EUR: 'other. This is its own money', rest: 'other' },
    ),
  }),
  SWE: list.of({ own: 0, USD: 0.3794, EUR: 0.3626, other: 0.258 }, 2025, {
    note: words(
      "Whole companies 21%: the money of the countries they are in, 2025; shares 42%: the money of the countries they are in, 2025; bonds 8%: the IMF by currency, 2023; loans and deposits 26%: the middle of similar countries; reserves 3%: the world's mix, with 24% gold as ",
      { own: 'other. This is its own money', rest: 'other' },
    ),
  }),
  SWZ: list.of({ own: 0, USD: 0.5626, EUR: 0.3124, other: 0.125 }, 2025, {
    note: words(
      "Whole companies 1%: the money of the countries they are in, 2023; shares 42%: the middle of similar countries; bonds 4%: the middle of similar countries; loans and deposits 38%: the middle of similar countries; reserves 15%: the world's ",
      { own: 'mix. This is its own money', rest: 'mix' },
    ),
  }),
  THA: list.of({ own: 0, USD: 0.5505, EUR: 0.1088, other: 0.3407 }, 2025, {
    note: words(
      "Whole companies 19%: the money of the countries they are in, 2025; shares 14%: the IMF by currency, 2025; bonds 6%: the IMF by currency, 2025; loans and deposits 24%: the middle of similar countries; reserves 37%: the world's mix, with 12% gold as ",
      { own: 'other. This is its own money', rest: 'other' },
    ),
  }),
  TJK: list.of({ own: 0, USD: 0.5642, EUR: 0.2409, other: 0.1949 }, 2025, {
    note: words(
      "Loans and deposits 27%: the middle of similar countries; reserves 73%: the world's ",
      { own: 'mix. This is its own money', rest: 'mix' },
    ),
  }),
  TLS: list.of({ USD: 0.545, EUR: 0.3397, other: 0.1154 }, 2025, {
    note: words(
      "Shares 30%: the middle of similar countries; bonds 59%: the middle of similar countries; loans and deposits 8%: the middle of similar countries; reserves 4%: the world's ",
      { USD: 'mix. This is its own money', rest: 'mix' },
    ),
  }),
  TON: list.of({ own: 0, USD: 0.5588, EUR: 0.1784, other: 0.2628 }, 2024, {
    note: words(
      "Whole companies 6%: the money of the countries they are in, as those report it, 2025; bonds 3%: the middle of similar countries; loans and deposits 10%: the middle of similar countries; reserves 81%: the world's ",
      { own: 'mix. This is its own money', rest: 'mix' },
    ),
  }),
  TTO: list.of({ own: 0, USD: 0.3986, EUR: 0.3394, other: 0.2619 }, 2025, {
    note: words(
      "Whole companies 11%: the money of the countries they are in, 2025; shares 19%: the middle of similar countries; bonds 26%: the middle of similar countries; loans and deposits 27%: the middle of similar countries; reserves 18%: the world's mix, with 5% gold as ",
      { own: 'other. This is its own money', rest: 'other' },
    ),
  }),
  TUN: list.of({ own: 0, USD: 0.4812, EUR: 0.2458, other: 0.273 }, 2025, {
    note: words(
      "Whole companies 7%: the money of the countries they are in, as those report it, 2025; shares 2%: the middle of similar countries; loans and deposits 11%: the middle of similar countries; reserves 80%: the world's mix, with 10% gold as ",
      { own: 'other. This is its own money', rest: 'other' },
    ),
  }),
  TUR: list.of({ own: 0.02826, USD: 0.3044, EUR: 0.2667, other: 0.4006 }, 2025, {
    note: words(
      "Whole companies 16%: the money of the countries they are in, 2025; shares 1%: the IMF by currency, 2025; bonds 1%: the IMF by currency, 2025; loans and deposits 39%: the IMF by currency, 2025; reserves 43%: the world's mix, with 61% gold as ",
      { own: 'other. This is its own money', rest: 'other' },
    ),
  }),
  TZA: list.of({ own: 0, USD: 0.5646, EUR: 0.2564, other: 0.1791 }, 2025, {
    note: words(
      "Loans and deposits 39%: the middle of similar countries; reserves 61%: the world's ",
      { own: 'mix. This is its own money', rest: 'mix' },
    ),
  }),
  UGA: list.of({ own: 0, USD: 0.5582, EUR: 0.2694, other: 0.1724 }, 2025, {
    note: words(
      "Whole companies 1%: the money of the countries they are in, as those report it, 2025; shares 3%: the middle of similar countries; bonds 18%: the middle of similar countries; loans and deposits 29%: the middle of similar countries; reserves 48%: the world's ",
      { own: 'mix. This is its own money', rest: 'mix' },
    ),
  }),
  UKR: list.of({ own: 0, USD: 0.7099, EUR: 0.1233, other: 0.1668 }, 2025, {
    note: words(
      "Whole companies 1%: the money of the countries they are in, as those report it, 2025; bonds 2%: the IMF by currency, 2025; loans and deposits 70%: the middle of similar countries; reserves 27%: the world's mix, with 7% gold as ",
      { own: 'other. This is its own money', rest: 'other' },
    ),
  }),
  URY: list.of({ own: 0, USD: 0.5532, EUR: 0.2705, other: 0.1763 }, 2025, {
    note: words(
      "Whole companies 9%: the money of the countries they are in, as those report it, 2025; shares 3%: the IMF by currency, 2024; bonds 24%: the IMF by currency, 2024; loans and deposits 40%: the middle of similar countries; reserves 24%: the world's ",
      { own: 'mix. This is its own money', rest: 'mix' },
    ),
  }),
  UZB: list.of({ own: 0, USD: 0.3225, EUR: 0.1802, other: 0.4973 }, 2025, {
    note: words(
      "Loans and deposits 48%: the middle of similar countries; reserves 52%: the world's mix, with 83% gold as ",
      { own: 'other. This is its own money', rest: 'other' },
    ),
  }),
  VCT: list.of({ own: 0, USD: 0.7167, EUR: 0.1295, other: 0.1538 }, 2025, {
    note: words(
      "Whole companies 2%: the money of the countries they are in, as those report it, 2025; shares 7%: the middle of similar countries; bonds 31%: the middle of similar countries; loans and deposits 35%: the middle of similar countries; reserves 25%: the world's ",
      { own: 'mix. This is its own money', rest: 'mix' },
    ),
  }),
  VUT: list.of({ own: 0, USD: 0.5511, EUR: 0.2592, other: 0.1897 }, 2022, {
    note: words(
      "Whole companies 2%: the money of the countries they are in, as those report it, 2025; bonds 5%: the middle of similar countries; loans and deposits 40%: the middle of similar countries; reserves 52%: the world's ",
      { own: 'mix. This is its own money', rest: 'mix' },
    ),
  }),
  WSM: list.of({ own: 0, USD: 0.6092, EUR: 0.1652, other: 0.2257 }, 2025, {
    note: words(
      "Whole companies 2%: the money of the countries they are in, as those report it, 2025; shares 10%: the middle of similar countries; bonds 2%: the middle of similar countries; loans and deposits 16%: the middle of similar countries; reserves 69%: the world's mix, with 1% gold as ",
      { own: 'other. This is its own money', rest: 'other' },
    ),
  }),
  ZAF: list.of({ own: 0, USD: 0.3959, EUR: 0.1761, other: 0.4281 }, 2025, {
    note: words(
      "Whole companies 28%: the money of the countries they are in, 2025; shares 46%: the IMF by currency, 2025; bonds 3%: the IMF by currency, 2025; loans and deposits 11%: the middle of similar countries; reserves 12%: the world's mix, with 23% gold as ",
      { own: 'other. This is its own money', rest: 'other' },
    ),
  }),
  ZMB: list.of({ own: 0, USD: 0.5643, EUR: 0.2529, other: 0.1828 }, 2025, {
    note: words(
      "Loans and deposits 37%: the middle of similar countries; reserves 63%: the world's ",
      { own: 'mix. This is its own money', rest: 'mix' },
    ),
  }),
  ABW: list.of({ own: 0, USD: 0.3859, EUR: 0.3947, other: 0.2194 }, 2023, {
    note: words(
      "Whole companies 20%: the money of the countries they are in, as those report it, 2025; shares 15%: the money of the countries they are in, 2025; bonds 15%: the middle of similar countries; loans and deposits 13%: the middle of similar countries; reserves 37%: the world's mix, with 20% gold as ",
      { own: 'other. This is its own money', rest: 'other' },
    ),
  }),
  AND: list.of({ USD: 0.3782, EUR: 0.4392, other: 0.1825 }, 2025, {
    note: words(
      "Whole companies 10%: the money of the countries they are in, as those report it, 2025; shares 31%: the middle of similar countries; bonds 33%: the middle of similar countries; loans and deposits 24%: the middle of similar countries; reserves 2%: the world's ",
      { EUR: 'mix. This is its own money', rest: 'mix' },
    ),
  }),
  ATG: list.of({ own: 0, USD: 0.4425, EUR: 0.3802, other: 0.1773 }, 2025, {
    note: words(
      "Whole companies 1%: the money of the countries they are in, as those report it, 2025; shares 6%: the middle of similar countries; bonds 25%: the middle of similar countries; loans and deposits 48%: the middle of similar countries; reserves 21%: the world's ",
      { own: 'mix. This is its own money', rest: 'mix' },
    ),
  }),
  BMU: list.of({ USD: 0.4145, EUR: 0.4137, other: 0.1719 }, 2025, {
    note: words(
      "Whole companies 1%: the money of the countries they are in, as those report it, 2025; shares 19%: the money of the countries they are in, 2025; bonds 55%: the middle of similar countries; loans and deposits 24%: the middle of similar countries; reserves 1%: the world's ",
      { USD: 'mix. This is its own money', rest: 'mix' },
    ),
  }),
  CUW: list.of({ own: 0, USD: 0.4171, EUR: 0.4084, other: 0.1745 }, 2024, {
    note: words(
      "Whole companies 11%: the money of the countries they are in, as those report it, 2025; shares 15%: the middle of similar countries; bonds 31%: the middle of similar countries; loans and deposits 15%: the middle of similar countries; reserves 28%: the world's ",
      { own: 'mix. This is its own money', rest: 'mix' },
    ),
  }),
  CYM: list.of({ USD: 0.5847, EUR: 0.2609, other: 0.1543 }, 2024, {
    note: words(
      'Whole companies 7%: the money of the countries they are in, as those report it, 2025; shares 2%: the IMF by currency, 2025; bonds 34%: the IMF by currency, 2025; loans and deposits 56%: the middle of similar ',
      { USD: 'countries. This is its own money', rest: 'countries' },
    ),
  }),
  DMA: list.of({ own: 0, USD: 0.7459, EUR: 0.1052, other: 0.1489 }, 2025, {
    note: words(
      "Shares 6%: the middle of similar countries; bonds 11%: the middle of similar countries; loans and deposits 65%: the middle of similar countries; reserves 18%: the world's ",
      { own: 'mix. This is its own money', rest: 'mix' },
    ),
  }),
  GRD: list.of({ own: 0, USD: 0.7373, EUR: 0.1103, other: 0.1524 }, 2025, {
    note: words(
      "Shares 11%: the middle of similar countries; bonds 38%: the middle of similar countries; loans and deposits 29%: the middle of similar countries; reserves 22%: the world's ",
      { own: 'mix. This is its own money', rest: 'mix' },
    ),
  }),
  KIR: list.of({ USD: 0.5637, EUR: 0.2208, other: 0.2155 }, 2024, {
    note: words(
      "Shares 9%: the middle of similar countries; loans and deposits 3%: the middle of similar countries; reserves 88%: the world's ",
      { other: 'mix. This is its own money', rest: 'mix' },
    ),
  }),
  KNA: list.of({ own: 0, USD: 0.4376, EUR: 0.375, other: 0.1874 }, 2025, {
    note: words(
      "Whole companies 2%: the money of the countries they are in, as those report it, 2025; shares 6%: the middle of similar countries; bonds 33%: the middle of similar countries; loans and deposits 37%: the middle of similar countries; reserves 21%: the world's ",
      { own: 'mix. This is its own money', rest: 'mix' },
    ),
  }),
  NRU: list.of({ USD: 0.3961, EUR: 0.4481, other: 0.1558 }, 2024, {
    note: words(
      "Whole companies 9%: the money of the countries they are in, as those report it, 2025; shares 53%: the middle of similar countries; loans and deposits 25%: the middle of similar countries; reserves 13%: the world's ",
      { other: 'mix. This is its own money', rest: 'mix' },
    ),
  }),
  SMR: list.of({ USD: 0.3892, EUR: 0.4561, other: 0.1548 }, 2024, {
    note: words(
      "Whole companies 14%: the money of the countries they are in, as those report it, 2025; shares 21%: the middle of similar countries; bonds 35%: the middle of similar countries; loans and deposits 18%: the middle of similar countries; reserves 11%: the world's ",
      { EUR: 'mix. This is its own money', rest: 'mix' },
    ),
  }),
  SXM: list.of({ own: 0, USD: 0.5542, EUR: 0.2567, other: 0.1891 }, 2024, {
    note: words(
      "Whole companies 2%: the money of the countries they are in, as those report it, 2025; shares 14%: the middle of similar countries; bonds 12%: the middle of similar countries; loans and deposits 16%: the middle of similar countries; reserves 56%: the world's ",
      { own: 'mix. This is its own money', rest: 'mix' },
    ),
  }),
  SYC: list.of({ own: 0, USD: 0.3717, EUR: 0.3435, other: 0.2847 }, 2025, {
    note: words(
      "Whole companies 15%: the money of the countries they are in, as those report it, 2025; shares 11%: the middle of similar countries; bonds 1%: the middle of similar countries; loans and deposits 62%: the middle of similar countries; reserves 12%: the world's ",
      { own: 'mix. This is its own money', rest: 'mix' },
    ),
  }),
  TUV: list.of({ USD: 0.7259, EUR: 0.117, other: 0.1571 }, 2023, {
    note: words("Shares 72%: the middle of similar countries; reserves 28%: the world's ", {
      other: 'mix. This is its own money',
      rest: 'mix',
    }),
  }),
} satisfies ByCountry;
