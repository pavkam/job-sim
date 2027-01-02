/** The same shares among the households of each fifth of income, q1 being the poorest. */
import { noneKnown, words } from '../../kit/number';
import { guesses } from '../../kit/series';
import * as method from '../../methods';
import * as from from '../../sources';
import type { ByCountry } from '../../kit/estimate';

const list = guesses(
  'share',
  from.ourFill,
  words(
    'Filled: 16.9% of all households, from the middle of the 26 censuses of lower-middle income countries, times ',
    { q1: '1.08', 'q2 q5': '0.95', q3: '1.02', q4: '1.00' },
    ' in this fifth',
  ),
  { error: noneKnown, method: method.tenantsFilled },
);

const shared = list.of(
  {
    q1: { rent_market: 0.1568 },
    q2: { rent_market: 0.1381 },
    q3: { rent_market: 0.1487 },
    q4: { rent_market: 0.1459 },
    q5: { rent_market: 0.1384 },
  },
  2024,
  {
    at: words(
      'Filled: 14.6% of all households, from the middle of the 7 censuses of low income countries, times ',
      { q1: '1.08', 'q2 q5': '0.95', q3: '1.02', q4: '1.00' },
      ' in this fifth',
    ),
  },
);
const shared2 = list.of(
  {
    q1: { rent_market: 0.1818 },
    q2: { rent_market: 0.1601 },
    q3: { rent_market: 0.1725 },
    q4: { rent_market: 0.1692 },
    q5: { rent_market: 0.1605 },
  },
  2024,
);
const shared3 = list.of(
  {
    q1: { rent_market: 0.3666 },
    q2: { rent_market: 0.3057 },
    q3: { rent_market: 0.2535 },
    q4: { rent_market: 0.1984 },
    q5: { rent_market: 0.1502 },
  },
  2024,
  {
    at: words(
      'Filled: 25.5% of all households, from the middle of the 59 censuses of high income countries, times ',
      { q1: '1.44', q2: '1.20', q3: '0.99', q4: '0.78', q5: '0.59' },
      ' in this fifth',
    ),
  },
);
const shared4 = list.of(
  {
    q1: { rent_market: 0.1415 },
    q2: { rent_market: 0.1245 },
    q3: { rent_market: 0.1342 },
    q4: { rent_market: 0.1317 },
    q5: { rent_market: 0.1249 },
  },
  2024,
  {
    at: words(
      'Filled: 13.1% of all households, from the middle of the 35 censuses of upper-middle income countries, times ',
      { q1: '1.08', 'q2 q5': '0.95', q3: '1.02', q4: '1.00' },
      ' in this fifth',
    ),
  },
);

export const homes = {
  AFG: shared,
  AGO: shared2,
  ALB: list.of(
    {
      q1: { rent_market: 0.0949 },
      q2: { rent_market: 0.0836 },
      q3: { rent_market: 0.09 },
      q4: { rent_market: 0.0883 },
      q5: { rent_market: 0.0838 },
    },
    2023,
    {
      at: words(
        'Filled: 8.8% of all households, from the census of 2023, times ',
        { q1: '1.08', 'q2 q5': '0.95', q3: '1.02', q4: '1.00' },
        ' in this fifth',
      ),
    },
  ),
  ARE: shared3,
  ARG: list.of(
    {
      q1: { rent_market: 0.2259 },
      q2: { rent_market: 0.1989 },
      q3: { rent_market: 0.2143 },
      q4: { rent_market: 0.2103 },
      q5: { rent_market: 0.1994 },
    },
    2022,
    {
      at: words(
        'Filled: 21.0% of all households, from the census of 2022, times ',
        { q1: '1.08', 'q2 q5': '0.95', q3: '1.02', q4: '1.00' },
        ' in this fifth',
      ),
    },
  ),
  ARM: list.of(
    {
      q1: { rent_market: 0.0347 },
      q2: { rent_market: 0.0305 },
      q3: { rent_market: 0.0329 },
      q4: { rent_market: 0.0323 },
      q5: { rent_market: 0.0306 },
    },
    2011,
    {
      at: words(
        'Filled: 3.2% of all households, from the census of 2011, times ',
        { q1: '1.08', 'q2 q5': '0.95', q3: '1.02', q4: '1.00' },
        ' in this fifth',
      ),
    },
  ),
  AZE: list.of(
    {
      q1: { rent_market: 0.0199 },
      q2: { rent_market: 0.0175 },
      q3: { rent_market: 0.0189 },
      q4: { rent_market: 0.0185 },
      q5: { rent_market: 0.0176 },
    },
    2019,
    {
      at: words(
        'Filled: 1.8% of all households, from the census of 2019, times ',
        { q1: '1.08', 'q2 q5': '0.95', q3: '1.02', q4: '1.00' },
        ' in this fifth',
      ),
    },
  ),
  BDI: list.of(
    {
      q1: { rent_market: 0.0918 },
      q2: { rent_market: 0.0808 },
      q3: { rent_market: 0.0871 },
      q4: { rent_market: 0.0854 },
      q5: { rent_market: 0.081 },
    },
    2008,
    {
      at: words(
        'Filled: 8.5% of all households, from the census of 2008, times ',
        { q1: '1.08', 'q2 q5': '0.95', q3: '1.02', q4: '1.00' },
        ' in this fifth',
      ),
    },
  ),
  BEN: shared2,
  BFA: list.of(
    {
      q1: { rent_market: 0.1012 },
      q2: { rent_market: 0.0891 },
      q3: { rent_market: 0.096 },
      q4: { rent_market: 0.0942 },
      q5: { rent_market: 0.0893 },
    },
    2006,
    {
      at: words(
        'Filled: 9.4% of all households, from the census of 2006, times ',
        { q1: '1.08', 'q2 q5': '0.95', q3: '1.02', q4: '1.00' },
        ' in this fifth',
      ),
    },
  ),
  BGD: list.of(
    {
      q1: { rent_market: 0.1862 },
      q2: { rent_market: 0.1639 },
      q3: { rent_market: 0.1766 },
      q4: { rent_market: 0.1733 },
      q5: { rent_market: 0.1643 },
    },
    2022,
    {
      at: words(
        'Filled: 17.3% of all households, from the census of 2022, times ',
        { q1: '1.08', 'q2 q5': '0.95', q3: '1.02', q4: '1.00' },
        ' in this fifth',
      ),
    },
  ),
  BHR: shared3,
  BHS: list.of(
    {
      q1: { rent_market: 0.5017 },
      q2: { rent_market: 0.4183 },
      q3: { rent_market: 0.347 },
      q4: { rent_market: 0.2716 },
      q5: { rent_market: 0.2055 },
    },
    2010,
    {
      at: words(
        'Filled: 34.9% of all households, from the census of 2010, times ',
        { q1: '1.44', q2: '1.20', q3: '0.99', q4: '0.78', q5: '0.59' },
        ' in this fifth',
      ),
    },
  ),
  BIH: shared4,
  BLR: shared4,
  BLZ: list.of(
    {
      q1: { rent_market: 0.2159 },
      q2: { rent_market: 0.19 },
      q3: { rent_market: 0.2047 },
      q4: { rent_market: 0.2009 },
      q5: { rent_market: 0.1905 },
    },
    2022,
    {
      at: words(
        'Filled: 20.0% of all households, from the census of 2022, times ',
        { q1: '1.08', 'q2 q5': '0.95', q3: '1.02', q4: '1.00' },
        ' in this fifth',
      ),
    },
  ),
  BOL: list.of(
    {
      q1: { rent_market: 0.1775 },
      q2: { rent_market: 0.1563 },
      q3: { rent_market: 0.1684 },
      q4: { rent_market: 0.1652 },
      q5: { rent_market: 0.1567 },
    },
    2012,
    {
      at: words(
        'Filled: 16.5% of all households, from the census of 2012, times ',
        { q1: '1.08', 'q2 q5': '0.95', q3: '1.02', q4: '1.00' },
        ' in this fifth',
      ),
    },
  ),
  BRA: list.of(
    {
      q1: { rent_market: 0.2563 },
      q2: { rent_market: 0.2257 },
      q3: { rent_market: 0.2431 },
      q4: { rent_market: 0.2386 },
      q5: { rent_market: 0.2263 },
    },
    2025,
    {
      at: words(
        'Filled: 23.8% of all households, from a survey of 2025, times ',
        { q1: '1.08', 'q2 q5': '0.95', q3: '1.02', q4: '1.00' },
        ' in this fifth',
      ),
    },
  ),
  BRB: shared3,
  BRN: list.of(
    {
      q1: { rent_market: 0.3545 },
      q2: { rent_market: 0.2956 },
      q3: { rent_market: 0.2451 },
      q4: { rent_market: 0.1919 },
      q5: { rent_market: 0.1452 },
    },
    2011,
    {
      at: words(
        'Filled: 24.6% of all households, from the census of 2011, times ',
        { q1: '1.44', q2: '1.20', q3: '0.99', q4: '0.78', q5: '0.59' },
        ' in this fifth',
      ),
    },
  ),
  BTN: list.of(
    {
      q1: { rent_market: 0.376 },
      q2: { rent_market: 0.331 },
      q3: { rent_market: 0.3566 },
      q4: { rent_market: 0.3499 },
      q5: { rent_market: 0.3319 },
    },
    2017,
    {
      at: words(
        'Filled: 34.9% of all households, from the census of 2017, times ',
        { q1: '1.08', 'q2 q5': '0.95', q3: '1.02', q4: '1.00' },
        ' in this fifth',
      ),
    },
  ),
  BWA: list.of(
    {
      q1: { rent_market: 0.3715 },
      q2: { rent_market: 0.3271 },
      q3: { rent_market: 0.3524 },
      q4: { rent_market: 0.3458 },
      q5: { rent_market: 0.328 },
    },
    2011,
    {
      at: words(
        'Filled: 34.5% of all households, from the census of 2011, times ',
        { q1: '1.08', 'q2 q5': '0.95', q3: '1.02', q4: '1.00' },
        ' in this fifth',
      ),
    },
  ),
  CHN: list.of(
    {
      q1: { rent_market: 0.1287 },
      q2: { rent_market: 0.1133 },
      q3: { rent_market: 0.122 },
      q4: { rent_market: 0.1197 },
      q5: { rent_market: 0.1136 },
    },
    2010,
    {
      at: words(
        'Filled: 11.9% of all households, from the census of 2010, times ',
        { q1: '1.08', 'q2 q5': '0.95', q3: '1.02', q4: '1.00' },
        ' in this fifth',
      ),
    },
  ),
  CIV: shared2,
  CMR: shared2,
  COD: shared,
  COG: shared2,
  COM: shared2,
  CPV: shared4,
  CUB: shared4,
  DJI: shared2,
  DOM: list.of(
    {
      q1: { rent_market: 0.4139 },
      q2: { rent_market: 0.3644 },
      q3: { rent_market: 0.3926 },
      q4: { rent_market: 0.3853 },
      q5: { rent_market: 0.3654 },
    },
    2022,
    {
      at: words(
        'Filled: 38.4% of all households, from the census of 2022, times ',
        { q1: '1.08', 'q2 q5': '0.95', q3: '1.02', q4: '1.00' },
        ' in this fifth',
      ),
    },
  ),
  DZA: shared4,
  ECU: list.of(
    {
      q1: { rent_market: 0.2254 },
      q2: { rent_market: 0.1985 },
      q3: { rent_market: 0.2138 },
      q4: { rent_market: 0.2098 },
      q5: { rent_market: 0.199 },
    },
    2022,
    {
      at: words(
        'Filled: 20.9% of all households, from the census of 2022, times ',
        { q1: '1.08', 'q2 q5': '0.95', q3: '1.02', q4: '1.00' },
        ' in this fifth',
      ),
    },
  ),
  EGY: list.of(
    {
      q1: { rent_market: 0.1432 },
      q2: { rent_market: 0.126 },
      q3: { rent_market: 0.1358 },
      q4: { rent_market: 0.1332 },
      q5: { rent_market: 0.1264 },
    },
    2017,
    {
      at: words(
        'Filled: 13.3% of all households, from the census of 2017, times ',
        { q1: '1.08', 'q2 q5': '0.95', q3: '1.02', q4: '1.00' },
        ' in this fifth',
      ),
    },
  ),
  ETH: shared,
  FJI: shared4,
  GAB: shared4,
  GEO: list.of(
    {
      q1: { rent_market: 0.0127 },
      q2: { rent_market: 0.0111 },
      q3: { rent_market: 0.012 },
      q4: { rent_market: 0.0118 },
      q5: { rent_market: 0.0112 },
    },
    2014,
    {
      at: words(
        'Filled: 1.2% of all households, from the census of 2014, times ',
        { q1: '1.08', 'q2 q5': '0.95', q3: '1.02', q4: '1.00' },
        ' in this fifth',
      ),
    },
  ),
  GHA: list.of(
    {
      q1: { rent_market: 0.3348 },
      q2: { rent_market: 0.2947 },
      q3: { rent_market: 0.3175 },
      q4: { rent_market: 0.3116 },
      q5: { rent_market: 0.2955 },
    },
    2010,
    {
      at: words(
        'Filled: 31.1% of all households, from the census of 2010, times ',
        { q1: '1.08', 'q2 q5': '0.95', q3: '1.02', q4: '1.00' },
        ' in this fifth',
      ),
    },
  ),
  GIN: shared2,
  GMB: shared,
  GNB: list.of(
    {
      q1: { rent_market: 0.2283 },
      q2: { rent_market: 0.201 },
      q3: { rent_market: 0.2166 },
      q4: { rent_market: 0.2125 },
      q5: { rent_market: 0.2015 },
    },
    2009,
    {
      at: words(
        'Filled: 21.2% of all households, from the census of 2009, times ',
        { q1: '1.08', 'q2 q5': '0.95', q3: '1.02', q4: '1.00' },
        ' in this fifth',
      ),
    },
  ),
  GTM: shared4,
  GUM: list.of(
    {
      q1: { rent_market: 0.7148 },
      q2: { rent_market: 0.596 },
      q3: { rent_market: 0.4943 },
      q4: { rent_market: 0.3869 },
      q5: { rent_market: 0.2928 },
    },
    2010,
    {
      at: words(
        'Filled: 49.7% of all households, from the census of 2010, times ',
        { q1: '1.44', q2: '1.20', q3: '0.99', q4: '0.78', q5: '0.59' },
        ' in this fifth',
      ),
    },
  ),
  GUY: shared3,
  HKG: list.of(
    {
      q1: { rent_market: 0.6846 },
      q2: { rent_market: 0.5709 },
      q3: { rent_market: 0.4735 },
      q4: { rent_market: 0.3706 },
      q5: { rent_market: 0.2805 },
    },
    2021,
    {
      at: words(
        'Filled: 47.6% of all households, from the census of 2021, times ',
        { q1: '1.44', q2: '1.20', q3: '0.99', q4: '0.78', q5: '0.59' },
        ' in this fifth',
      ),
    },
  ),
  HND: shared2,
  HTI: shared2,
  IDN: list.of(
    {
      q1: { rent_market: 0.0644 },
      q2: { rent_market: 0.0567 },
      q3: { rent_market: 0.0611 },
      q4: { rent_market: 0.0599 },
      q5: { rent_market: 0.0568 },
    },
    2020,
    {
      at: words(
        'Filled: 6.0% of all households, from the census of 2020, times ',
        { q1: '1.08', 'q2 q5': '0.95', q3: '1.02', q4: '1.00' },
        ' in this fifth',
      ),
    },
  ),
  IND: list.of(
    {
      q1: { rent_market: 0.1411 },
      q2: { rent_market: 0.1242 },
      q3: { rent_market: 0.1338 },
      q4: { rent_market: 0.1313 },
      q5: { rent_market: 0.1245 },
    },
    2018,
    {
      at: words(
        'Filled: 13.1% of all households, from a survey of 2018, times ',
        { q1: '1.08', 'q2 q5': '0.95', q3: '1.02', q4: '1.00' },
        ' in this fifth',
      ),
      note: 'Based on the 2018 national share of hired dwellings (13.1%, NSS report 584, Statement 20), including any reduced rents. Counted once.',
    },
  ),
  IRN: shared4,
  IRQ: shared4,
  ISR: list.of(
    {
      q1: { rent_market: 0.4673 },
      q2: { rent_market: 0.3896 },
      q3: { rent_market: 0.3232 },
      q4: { rent_market: 0.2529 },
      q5: { rent_market: 0.1914 },
    },
    2022,
    {
      at: words(
        'Filled: 32.5% of all households, from the census of 2022, times ',
        { q1: '1.44', q2: '1.20', q3: '0.99', q4: '0.78', q5: '0.59' },
        ' in this fifth',
      ),
    },
  ),
  JAM: list.of(
    {
      q1: { rent_market: 0.2182 },
      q2: { rent_market: 0.1921 },
      q3: { rent_market: 0.207 },
      q4: { rent_market: 0.2031 },
      q5: { rent_market: 0.1926 },
    },
    2011,
    {
      at: words(
        'Filled: 20.3% of all households, from the census of 2011, times ',
        { q1: '1.08', 'q2 q5': '0.95', q3: '1.02', q4: '1.00' },
        ' in this fifth',
      ),
    },
  ),
  JOR: shared4,
  JPN: list.of(
    {
      q1: { rent_market: 0.5161 },
      q2: { rent_market: 0.4303 },
      q3: { rent_market: 0.3569 },
      q4: { rent_market: 0.2794 },
      q5: { rent_market: 0.2114 },
    },
    2018,
    {
      at: words(
        'Filled: 35.9% of all households, from the census of 2018, times ',
        { q1: '1.44', q2: '1.20', q3: '0.99', q4: '0.78', q5: '0.59' },
        ' in this fifth',
      ),
    },
  ),
  KAZ: list.of(
    {
      q1: { rent_market: 0.1401 },
      q2: { rent_market: 0.1233 },
      q3: { rent_market: 0.1329 },
      q4: { rent_market: 0.1304 },
      q5: { rent_market: 0.1237 },
    },
    2021,
    {
      at: words(
        'Filled: 13.0% of all households, from the census of 2021, times ',
        { q1: '1.08', 'q2 q5': '0.95', q3: '1.02', q4: '1.00' },
        ' in this fifth',
      ),
    },
  ),
  KEN: list.of(
    {
      q1: { rent_market: 0.4169 },
      q2: { rent_market: 0.367 },
      q3: { rent_market: 0.3954 },
      q4: { rent_market: 0.388 },
      q5: { rent_market: 0.368 },
    },
    2019,
    {
      at: words(
        'Filled: 38.7% of all households, from the census of 2019, times ',
        { q1: '1.08', 'q2 q5': '0.95', q3: '1.02', q4: '1.00' },
        ' in this fifth',
      ),
    },
  ),
  KGZ: list.of(
    {
      q1: { rent_market: 0.0417 },
      q2: { rent_market: 0.0367 },
      q3: { rent_market: 0.0395 },
      q4: { rent_market: 0.0388 },
      q5: { rent_market: 0.0368 },
    },
    2009,
    {
      at: words(
        'Filled: 3.9% of all households, from the census of 2009, times ',
        { q1: '1.08', 'q2 q5': '0.95', q3: '1.02', q4: '1.00' },
        ' in this fifth',
      ),
    },
  ),
  KHM: list.of(
    {
      q1: { rent_market: 0.0672 },
      q2: { rent_market: 0.0592 },
      q3: { rent_market: 0.0638 },
      q4: { rent_market: 0.0626 },
      q5: { rent_market: 0.0594 },
    },
    2019,
    {
      at: words(
        'Filled: 6.2% of all households, from the census of 2019, times ',
        { q1: '1.08', 'q2 q5': '0.95', q3: '1.02', q4: '1.00' },
        ' in this fifth',
      ),
    },
  ),
  KWT: list.of(
    {
      q1: { rent_market: 0.8167 },
      q2: { rent_market: 0.681 },
      q3: { rent_market: 0.5648 },
      q4: { rent_market: 0.4421 },
      q5: { rent_market: 0.3346 },
    },
    2011,
    {
      at: words(
        'Filled: 56.8% of all households, from the census of 2011, times ',
        { q1: '1.44', q2: '1.20', q3: '0.99', q4: '0.78', q5: '0.59' },
        ' in this fifth',
      ),
    },
  ),
  LAO: shared2,
  LBN: shared2,
  LBR: list.of(
    {
      q1: { rent_market: 0.1761 },
      q2: { rent_market: 0.155 },
      q3: { rent_market: 0.167 },
      q4: { rent_market: 0.1639 },
      q5: { rent_market: 0.1554 },
    },
    2008,
    {
      at: words(
        'Filled: 16.3% of all households, from the census of 2008, times ',
        { q1: '1.08', 'q2 q5': '0.95', q3: '1.02', q4: '1.00' },
        ' in this fifth',
      ),
    },
  ),
  LBY: shared4,
  LCA: list.of(
    {
      q1: { rent_market: 0.1725 },
      q2: { rent_market: 0.1518 },
      q3: { rent_market: 0.1636 },
      q4: { rent_market: 0.1605 },
      q5: { rent_market: 0.1522 },
    },
    2022,
    {
      at: words(
        'Filled: 16.0% of all households, from the census of 2022, times ',
        { q1: '1.08', 'q2 q5': '0.95', q3: '1.02', q4: '1.00' },
        ' in this fifth',
      ),
    },
  ),
  LKA: list.of(
    {
      q1: { rent_market: 0.0915 },
      q2: { rent_market: 0.0806 },
      q3: { rent_market: 0.0868 },
      q4: { rent_market: 0.0852 },
      q5: { rent_market: 0.0808 },
    },
    2012,
    {
      at: words(
        'Filled: 8.5% of all households, from the census of 2012, times ',
        { q1: '1.08', 'q2 q5': '0.95', q3: '1.02', q4: '1.00' },
        ' in this fifth',
      ),
    },
  ),
  LSO: list.of(
    {
      q1: { rent_market: 0.2012 },
      q2: { rent_market: 0.1772 },
      q3: { rent_market: 0.1909 },
      q4: { rent_market: 0.1873 },
      q5: { rent_market: 0.1776 },
    },
    2016,
    {
      at: words(
        'Filled: 18.7% of all households, from the census of 2016, times ',
        { q1: '1.08', 'q2 q5': '0.95', q3: '1.02', q4: '1.00' },
        ' in this fifth',
      ),
    },
  ),
  MAC: list.of(
    {
      q1: { rent_market: 0.2799 },
      q2: { rent_market: 0.2334 },
      q3: { rent_market: 0.1936 },
      q4: { rent_market: 0.1515 },
      q5: { rent_market: 0.1147 },
    },
    2021,
    {
      at: words(
        'Filled: 19.5% of all households, from the census of 2021, times ',
        { q1: '1.44', q2: '1.20', q3: '0.99', q4: '0.78', q5: '0.59' },
        ' in this fifth',
      ),
    },
  ),
  MAR: list.of(
    {
      q1: { rent_market: 0.2007 },
      q2: { rent_market: 0.1767 },
      q3: { rent_market: 0.1904 },
      q4: { rent_market: 0.1868 },
      q5: { rent_market: 0.1771 },
    },
    2004,
    {
      at: words(
        'Filled: 18.6% of all households, from the census of 2004, times ',
        { q1: '1.08', 'q2 q5': '0.95', q3: '1.02', q4: '1.00' },
        ' in this fifth',
      ),
    },
  ),
  MDA: list.of(
    {
      q1: { rent_market: 0.0382 },
      q2: { rent_market: 0.0336 },
      q3: { rent_market: 0.0362 },
      q4: { rent_market: 0.0356 },
      q5: { rent_market: 0.0337 },
    },
    2014,
    {
      at: words(
        'Filled: 3.5% of all households, from the census of 2014, times ',
        { q1: '1.08', 'q2 q5': '0.95', q3: '1.02', q4: '1.00' },
        ' in this fifth',
      ),
    },
  ),
  MDG: shared,
  MDV: list.of(
    {
      q1: { rent_market: 0.1544 },
      q2: { rent_market: 0.1359 },
      q3: { rent_market: 0.1464 },
      q4: { rent_market: 0.1437 },
      q5: { rent_market: 0.1362 },
    },
    2006,
    {
      at: words(
        'Filled: 14.3% of all households, from the census of 2006, times ',
        { q1: '1.08', 'q2 q5': '0.95', q3: '1.02', q4: '1.00' },
        ' in this fifth',
      ),
    },
  ),
  MKD: list.of(
    {
      q1: { rent_market: 0.0167 },
      q2: { rent_market: 0.0147 },
      q3: { rent_market: 0.0159 },
      q4: { rent_market: 0.0156 },
      q5: { rent_market: 0.0148 },
    },
    2021,
    {
      at: words(
        'Filled: 1.6% of all households, from the census of 2021, times ',
        { q1: '1.08', 'q2 q5': '0.95', q3: '1.02', q4: '1.00' },
        ' in this fifth',
      ),
    },
  ),
  MLI: shared,
  MMR: list.of(
    {
      q1: { rent_market: 0.0798 },
      q2: { rent_market: 0.0702 },
      q3: { rent_market: 0.0756 },
      q4: { rent_market: 0.0742 },
      q5: { rent_market: 0.0704 },
    },
    2014,
    {
      at: words(
        'Filled: 7.4% of all households, from the census of 2014, times ',
        { q1: '1.08', 'q2 q5': '0.95', q3: '1.02', q4: '1.00' },
        ' in this fifth',
      ),
    },
  ),
  MNE: shared4,
  MNG: list.of(
    {
      q1: { rent_market: 0.0394 },
      q2: { rent_market: 0.0347 },
      q3: { rent_market: 0.0374 },
      q4: { rent_market: 0.0367 },
      q5: { rent_market: 0.0348 },
    },
    2020,
    {
      at: words(
        'Filled: 3.7% of all households, from the census of 2020, times ',
        { q1: '1.08', 'q2 q5': '0.95', q3: '1.02', q4: '1.00' },
        ' in this fifth',
      ),
    },
  ),
  MOZ: shared,
  MRT: shared2,
  MUS: list.of(
    {
      q1: { rent_market: 0.0704 },
      q2: { rent_market: 0.0619 },
      q3: { rent_market: 0.0667 },
      q4: { rent_market: 0.0655 },
      q5: { rent_market: 0.0621 },
    },
    2022,
    {
      at: words(
        'Filled: 6.5% of all households, from the census of 2022, times ',
        { q1: '1.08', 'q2 q5': '0.95', q3: '1.02', q4: '1.00' },
        ' in this fifth',
      ),
    },
  ),
  MWI: list.of(
    {
      q1: { rent_market: 0.1243 },
      q2: { rent_market: 0.1095 },
      q3: { rent_market: 0.1179 },
      q4: { rent_market: 0.1157 },
      q5: { rent_market: 0.1097 },
    },
    2018,
    {
      at: words(
        'Filled: 11.5% of all households, from the census of 2018, times ',
        { q1: '1.08', 'q2 q5': '0.95', q3: '1.02', q4: '1.00' },
        ' in this fifth',
      ),
    },
  ),
  MYS: shared4,
  NAM: list.of(
    {
      q1: { rent_market: 0.2308 },
      q2: { rent_market: 0.2032 },
      q3: { rent_market: 0.219 },
      q4: { rent_market: 0.2148 },
      q5: { rent_market: 0.2038 },
    },
    2023,
    {
      at: words(
        'Filled: 21.4% of all households, from the census of 2023, times ',
        { q1: '1.08', 'q2 q5': '0.95', q3: '1.02', q4: '1.00' },
        ' in this fifth',
      ),
    },
  ),
  NCL: shared3,
  NER: shared,
  NGA: list.of(
    {
      q1: { rent_market: 0.2447 },
      q2: { rent_market: 0.2155 },
      q3: { rent_market: 0.2321 },
      q4: { rent_market: 0.2278 },
      q5: { rent_market: 0.216 },
    },
    2006,
    {
      at: words(
        'Filled: 22.7% of all households, from the census of 2006, times ',
        { q1: '1.08', 'q2 q5': '0.95', q3: '1.02', q4: '1.00' },
        ' in this fifth',
      ),
    },
  ),
  NIC: shared2,
  NPL: list.of(
    {
      q1: { rent_market: 0.1375 },
      q2: { rent_market: 0.1211 },
      q3: { rent_market: 0.1305 },
      q4: { rent_market: 0.128 },
      q5: { rent_market: 0.1214 },
    },
    2021,
    {
      at: words(
        'Filled: 12.8% of all households, from the census of 2021, times ',
        { q1: '1.08', 'q2 q5': '0.95', q3: '1.02', q4: '1.00' },
        ' in this fifth',
      ),
    },
  ),
  NZL: list.of(
    {
      q1: { rent_market: 0.5955 },
      q2: { rent_market: 0.4966 },
      q3: { rent_market: 0.4119 },
      q4: { rent_market: 0.3224 },
      q5: { rent_market: 0.244 },
    },
    2024,
    {
      at: words(
        'Filled: 41.4% of all households, from the OECD’s count, times ',
        { q1: '1.44', q2: '1.20', q3: '0.99', q4: '0.78', q5: '0.59' },
        ' in this fifth',
      ),
    },
  ),
  OMN: shared3,
  PAK: list.of(
    {
      q1: { rent_market: 0.1278 },
      q2: { rent_market: 0.1125 },
      q3: { rent_market: 0.1213 },
      q4: { rent_market: 0.119 },
      q5: { rent_market: 0.1128 },
    },
    2023,
    {
      at: words(
        'Filled: 11.9% of all households, from the census of 2023, times ',
        { q1: '1.08', 'q2 q5': '0.95', q3: '1.02', q4: '1.00' },
        ' in this fifth',
      ),
    },
  ),
  PAN: list.of(
    {
      q1: { rent_market: 0.1887 },
      q2: { rent_market: 0.1573 },
      q3: { rent_market: 0.1305 },
      q4: { rent_market: 0.1021 },
      q5: { rent_market: 0.0773 },
    },
    2023,
    {
      at: words(
        'Filled: 13.1% of all households, from the census of 2023, times ',
        { q1: '1.44', q2: '1.20', q3: '0.99', q4: '0.78', q5: '0.59' },
        ' in this fifth',
      ),
    },
  ),
  PER: list.of(
    {
      q1: { rent_market: 0.1758 },
      q2: { rent_market: 0.1548 },
      q3: { rent_market: 0.1667 },
      q4: { rent_market: 0.1636 },
      q5: { rent_market: 0.1552 },
    },
    2017,
    {
      at: words(
        'Filled: 16.3% of all households, from the census of 2017, times ',
        { q1: '1.08', 'q2 q5': '0.95', q3: '1.02', q4: '1.00' },
        ' in this fifth',
      ),
    },
  ),
  PHL: list.of(
    {
      q1: { rent_market: 0.1174 },
      q2: { rent_market: 0.1034 },
      q3: { rent_market: 0.1114 },
      q4: { rent_market: 0.1093 },
      q5: { rent_market: 0.1036 },
    },
    2020,
    {
      at: words(
        'Filled: 10.9% of all households, from the census of 2020, times ',
        { q1: '1.08', 'q2 q5': '0.95', q3: '1.02', q4: '1.00' },
        ' in this fifth',
      ),
    },
  ),
  PNG: shared2,
  PRI: list.of(
    {
      q1: { rent_market: 0.4079 },
      q2: { rent_market: 0.3401 },
      q3: { rent_market: 0.2821 },
      q4: { rent_market: 0.2208 },
      q5: { rent_market: 0.1671 },
    },
    2010,
    {
      at: words(
        'Filled: 28.4% of all households, from the census of 2010, times ',
        { q1: '1.44', q2: '1.20', q3: '0.99', q4: '0.78', q5: '0.59' },
        ' in this fifth',
      ),
    },
  ),
  PRY: shared4,
  PSE: list.of(
    {
      q1: { rent_market: 0.0954 },
      q2: { rent_market: 0.084 },
      q3: { rent_market: 0.0905 },
      q4: { rent_market: 0.0888 },
      q5: { rent_market: 0.0842 },
    },
    2007,
    {
      at: words(
        'Filled: 8.9% of all households, from the census of 2007, times ',
        { q1: '1.08', 'q2 q5': '0.95', q3: '1.02', q4: '1.00' },
        ' in this fifth',
      ),
    },
  ),
  PYF: list.of(
    {
      q1: { rent_market: 0.3096 },
      q2: { rent_market: 0.2581 },
      q3: { rent_market: 0.2141 },
      q4: { rent_market: 0.1676 },
      q5: { rent_market: 0.1268 },
    },
    2022,
    {
      at: words(
        'Filled: 21.5% of all households, from the census of 2022, times ',
        { q1: '1.44', q2: '1.20', q3: '0.99', q4: '0.78', q5: '0.59' },
        ' in this fifth',
      ),
    },
  ),
  QAT: list.of(
    {
      q1: { rent_market: 0.8698 },
      q2: { rent_market: 0.7252 },
      q3: { rent_market: 0.6015 },
      q4: { rent_market: 0.4708 },
      q5: { rent_market: 0.3563 },
    },
    2010,
    {
      at: words(
        'Filled: 60.5% of all households, from the census of 2010, times ',
        { q1: '1.44', q2: '1.20', q3: '0.99', q4: '0.78', q5: '0.59' },
        ' in this fifth',
      ),
    },
  ),
  RUS: shared3,
  RWA: list.of(
    {
      q1: { rent_market: 0.2405 },
      q2: { rent_market: 0.2117 },
      q3: { rent_market: 0.2281 },
      q4: { rent_market: 0.2238 },
      q5: { rent_market: 0.2123 },
    },
    2022,
    {
      at: words(
        'Filled: 22.3% of all households, from the census of 2022, times ',
        { q1: '1.08', 'q2 q5': '0.95', q3: '1.02', q4: '1.00' },
        ' in this fifth',
      ),
    },
  ),
  SAU: list.of(
    {
      q1: { rent_market: 0.664 },
      q2: { rent_market: 0.5537 },
      q3: { rent_market: 0.4592 },
      q4: { rent_market: 0.3594 },
      q5: { rent_market: 0.272 },
    },
    2010,
    {
      at: words(
        'Filled: 46.2% of all households, from the census of 2010, times ',
        { q1: '1.44', q2: '1.20', q3: '0.99', q4: '0.78', q5: '0.59' },
        ' in this fifth',
      ),
    },
  ),
  SDN: shared,
  SEN: shared2,
  SGP: list.of(
    {
      q1: { rent_market: 0.1663 },
      q2: { rent_market: 0.1387 },
      q3: { rent_market: 0.115 },
      q4: { rent_market: 0.09 },
      q5: { rent_market: 0.0681 },
    },
    2010,
    {
      at: words(
        'Filled: 11.6% of all households, from the census of 2010, times ',
        { q1: '1.44', q2: '1.20', q3: '0.99', q4: '0.78', q5: '0.59' },
        ' in this fifth',
      ),
    },
  ),
  SLB: shared2,
  SLE: shared,
  SLV: shared4,
  SOM: shared,
  SRB: list.of(
    {
      q1: { rent_market: 0.0706 },
      q2: { rent_market: 0.0622 },
      q3: { rent_market: 0.067 },
      q4: { rent_market: 0.0658 },
      q5: { rent_market: 0.0624 },
    },
    2022,
    {
      at: words(
        'Filled: 6.6% of all households, from the census of 2022, times ',
        { q1: '1.08', 'q2 q5': '0.95', q3: '1.02', q4: '1.00' },
        ' in this fifth',
      ),
    },
  ),
  STP: list.of(
    {
      q1: { rent_market: 0.1572 },
      q2: { rent_market: 0.1384 },
      q3: { rent_market: 0.1491 },
      q4: { rent_market: 0.1463 },
      q5: { rent_market: 0.1388 },
    },
    2012,
    {
      at: words(
        'Filled: 14.6% of all households, from the census of 2012, times ',
        { q1: '1.08', 'q2 q5': '0.95', q3: '1.02', q4: '1.00' },
        ' in this fifth',
      ),
    },
  ),
  SUR: shared4,
  SWZ: list.of(
    {
      q1: { rent_market: 0.1996 },
      q2: { rent_market: 0.1757 },
      q3: { rent_market: 0.1893 },
      q4: { rent_market: 0.1858 },
      q5: { rent_market: 0.1762 },
    },
    2007,
    {
      at: words(
        'Filled: 18.5% of all households, from the census of 2007, times ',
        { q1: '1.08', 'q2 q5': '0.95', q3: '1.02', q4: '1.00' },
        ' in this fifth',
      ),
    },
  ),
  TCD: shared,
  TGO: list.of(
    {
      q1: { rent_market: 0.3395 },
      q2: { rent_market: 0.2989 },
      q3: { rent_market: 0.322 },
      q4: { rent_market: 0.316 },
      q5: { rent_market: 0.2997 },
    },
    2022,
    {
      at: words(
        'Filled: 31.5% of all households, from the census of 2022, times ',
        { q1: '1.08', 'q2 q5': '0.95', q3: '1.02', q4: '1.00' },
        ' in this fifth',
      ),
    },
  ),
  THA: list.of(
    {
      q1: { rent_market: 0.1873 },
      q2: { rent_market: 0.1649 },
      q3: { rent_market: 0.1777 },
      q4: { rent_market: 0.1743 },
      q5: { rent_market: 0.1654 },
    },
    2010,
    {
      at: words(
        'Filled: 17.4% of all households, from the census of 2010, times ',
        { q1: '1.08', 'q2 q5': '0.95', q3: '1.02', q4: '1.00' },
        ' in this fifth',
      ),
    },
  ),
  TJK: shared2,
  TKM: shared4,
  TLS: list.of(
    {
      q1: { rent_market: 0.0324 },
      q2: { rent_market: 0.0285 },
      q3: { rent_market: 0.0307 },
      q4: { rent_market: 0.0301 },
      q5: { rent_market: 0.0286 },
    },
    2022,
    {
      at: words(
        'Filled: 3.0% of all households, from the census of 2022, times ',
        { q1: '1.08', 'q2 q5': '0.95', q3: '1.02', q4: '1.00' },
        ' in this fifth',
      ),
    },
  ),
  TON: list.of(
    {
      q1: { rent_market: 0.0469 },
      q2: { rent_market: 0.0413 },
      q3: { rent_market: 0.0445 },
      q4: { rent_market: 0.0437 },
      q5: { rent_market: 0.0414 },
    },
    2021,
    {
      at: words(
        'Filled: 4.4% of all households, from the census of 2021, times ',
        { q1: '1.08', 'q2 q5': '0.95', q3: '1.02', q4: '1.00' },
        ' in this fifth',
      ),
    },
  ),
  TTO: shared3,
  TUN: shared2,
  TWN: shared3,
  TZA: list.of(
    {
      q1: { rent_market: 0.2153 },
      q2: { rent_market: 0.1895 },
      q3: { rent_market: 0.2042 },
      q4: { rent_market: 0.2004 },
      q5: { rent_market: 0.19 },
    },
    2022,
    {
      at: words(
        'Filled: 20.0% of all households, from the census of 2022, times ',
        { q1: '1.08', 'q2 q5': '0.95', q3: '1.02', q4: '1.00' },
        ' in this fifth',
      ),
    },
  ),
  UGA: list.of(
    {
      q1: { rent_market: 0.1568 },
      q2: { rent_market: 0.1381 },
      q3: { rent_market: 0.1487 },
      q4: { rent_market: 0.1459 },
      q5: { rent_market: 0.1384 },
    },
    2002,
    {
      at: words(
        'Filled: 14.6% of all households, from the census of 2002, times ',
        { q1: '1.08', 'q2 q5': '0.95', q3: '1.02', q4: '1.00' },
        ' in this fifth',
      ),
    },
  ),
  UKR: shared4,
  URY: list.of(
    {
      q1: { rent_market: 0.2984 },
      q2: { rent_market: 0.2488 },
      q3: { rent_market: 0.2064 },
      q4: { rent_market: 0.1615 },
      q5: { rent_market: 0.1222 },
    },
    2011,
    {
      at: words(
        'Filled: 20.7% of all households, from the census of 2011, times ',
        { q1: '1.44', q2: '1.20', q3: '0.99', q4: '0.78', q5: '0.59' },
        ' in this fifth',
      ),
    },
  ),
  UZB: shared2,
  VCT: list.of(
    {
      q1: { rent_market: 0.1415 },
      q2: { rent_market: 0.1245 },
      q3: { rent_market: 0.1342 },
      q4: { rent_market: 0.1317 },
      q5: { rent_market: 0.1249 },
    },
    2001,
    {
      at: words(
        'Filled: 13.1% of all households, from the census of 2001, times ',
        { q1: '1.08', 'q2 q5': '0.95', q3: '1.02', q4: '1.00' },
        ' in this fifth',
      ),
    },
  ),
  VEN: list.of(
    {
      q1: { rent_market: 0.1126 },
      q2: { rent_market: 0.0992 },
      q3: { rent_market: 0.1068 },
      q4: { rent_market: 0.1048 },
      q5: { rent_market: 0.0994 },
    },
    2011,
    {
      at: words(
        'Filled: 10.5% of all households, from the census of 2011, times ',
        { q1: '1.08', 'q2 q5': '0.95', q3: '1.02', q4: '1.00' },
        ' in this fifth',
      ),
    },
  ),
  VNM: list.of(
    {
      q1: { rent_market: 0.1232 },
      q2: { rent_market: 0.1085 },
      q3: { rent_market: 0.1169 },
      q4: { rent_market: 0.1147 },
      q5: { rent_market: 0.1088 },
    },
    2019,
    {
      at: words(
        'Filled: 11.4% of all households, from the census of 2019, times ',
        { q1: '1.08', 'q2 q5': '0.95', q3: '1.02', q4: '1.00' },
        ' in this fifth',
      ),
    },
  ),
  VUT: shared2,
  WSM: list.of(
    {
      q1: { rent_market: 0.0257 },
      q2: { rent_market: 0.0226 },
      q3: { rent_market: 0.0243 },
      q4: { rent_market: 0.0239 },
      q5: { rent_market: 0.0227 },
    },
    2016,
    {
      at: words(
        'Filled: 2.4% of all households, from the census of 2016, times ',
        { q1: '1.08', 'q2 q5': '0.95', q3: '1.02', q4: '1.00' },
        ' in this fifth',
      ),
    },
  ),
  YEM: shared,
  ZAF: list.of(
    {
      q1: { rent_market: 0.2691 },
      q2: { rent_market: 0.2369 },
      q3: { rent_market: 0.2552 },
      q4: { rent_market: 0.2504 },
      q5: { rent_market: 0.2375 },
    },
    2011,
    {
      at: words(
        'Filled: 25.0% of all households, from the census of 2011, times ',
        { q1: '1.08', 'q2 q5': '0.95', q3: '1.02', q4: '1.00' },
        ' in this fifth',
      ),
    },
  ),
  ZMB: list.of(
    {
      q1: { rent_market: 0.2369 },
      q2: { rent_market: 0.2085 },
      q3: { rent_market: 0.2247 },
      q4: { rent_market: 0.2205 },
      q5: { rent_market: 0.2091 },
    },
    2010,
    {
      at: words(
        'Filled: 22.0% of all households, from the census of 2010, times ',
        { q1: '1.08', 'q2 q5': '0.95', q3: '1.02', q4: '1.00' },
        ' in this fifth',
      ),
    },
  ),
  ZWE: list.of(
    {
      q1: { rent_market: 0.2398 },
      q2: { rent_market: 0.2111 },
      q3: { rent_market: 0.2274 },
      q4: { rent_market: 0.2232 },
      q5: { rent_market: 0.2116 },
    },
    2002,
    {
      at: words(
        'Filled: 22.3% of all households, from the census of 2002, times ',
        { q1: '1.08', 'q2 q5': '0.95', q3: '1.02', q4: '1.00' },
        ' in this fifth',
      ),
    },
  ),
  ABW: list.of(
    {
      q1: { rent_market: 0.4148 },
      q2: { rent_market: 0.3459 },
      q3: { rent_market: 0.2869 },
      q4: { rent_market: 0.2245 },
      q5: { rent_market: 0.1699 },
    },
    2010,
    {
      at: words(
        'Filled: 28.8% of all households, from the census of 2010, times ',
        { q1: '1.44', q2: '1.20', q3: '0.99', q4: '0.78', q5: '0.59' },
        ' in this fifth',
      ),
    },
  ),
  AIA: list.of(
    {
      q1: { rent_market: 0.3823 },
      q2: { rent_market: 0.3366 },
      q3: { rent_market: 0.3626 },
      q4: { rent_market: 0.3558 },
      q5: { rent_market: 0.3375 },
    },
    2011,
    {
      at: words(
        'Filled: 35.5% of all households, from the census of 2011, times ',
        { q1: '1.08', 'q2 q5': '0.95', q3: '1.02', q4: '1.00' },
        ' in this fifth',
      ),
    },
  ),
  ALA: list.of(
    {
      q1: { rent_market: 0.3145 },
      q2: { rent_market: 0.2769 },
      q3: { rent_market: 0.2983 },
      q4: { rent_market: 0.2927 },
      q5: { rent_market: 0.2776 },
    },
    2020,
    {
      at: words(
        'Filled: 29.2% of all households, from the census of 2020, times ',
        { q1: '1.08', 'q2 q5': '0.95', q3: '1.02', q4: '1.00' },
        ' in this fifth',
      ),
    },
  ),
  ATG: list.of(
    {
      q1: { rent_market: 0.4772 },
      q2: { rent_market: 0.3979 },
      q3: { rent_market: 0.33 },
      q4: { rent_market: 0.2583 },
      q5: { rent_market: 0.1955 },
    },
    2001,
    {
      at: words(
        'Filled: 33.2% of all households, from the census of 2001, times ',
        { q1: '1.44', q2: '1.20', q3: '0.99', q4: '0.78', q5: '0.59' },
        ' in this fifth',
      ),
    },
  ),
  BMU: list.of(
    {
      q1: { rent_market: 0.6825 },
      q2: { rent_market: 0.5691 },
      q3: { rent_market: 0.472 },
      q4: { rent_market: 0.3695 },
      q5: { rent_market: 0.2796 },
    },
    2016,
    {
      at: words(
        'Filled: 47.5% of all households, from the census of 2016, times ',
        { q1: '1.44', q2: '1.20', q3: '0.99', q4: '0.78', q5: '0.59' },
        ' in this fifth',
      ),
    },
  ),
  COK: list.of(
    {
      q1: { rent_market: 0.1828 },
      q2: { rent_market: 0.1609 },
      q3: { rent_market: 0.1734 },
      q4: { rent_market: 0.1701 },
      q5: { rent_market: 0.1614 },
    },
    2011,
    {
      at: words(
        'Filled: 17.0% of all households, from the census of 2011, times ',
        { q1: '1.08', 'q2 q5': '0.95', q3: '1.02', q4: '1.00' },
        ' in this fifth',
      ),
    },
  ),
  CYM: list.of(
    {
      q1: { rent_market: 0.7559 },
      q2: { rent_market: 0.6303 },
      q3: { rent_market: 0.5228 },
      q4: { rent_market: 0.4092 },
      q5: { rent_market: 0.3097 },
    },
    2021,
    {
      at: words(
        'Filled: 52.6% of all households, from the census of 2021, times ',
        { q1: '1.44', q2: '1.20', q3: '0.99', q4: '0.78', q5: '0.59' },
        ' in this fifth',
      ),
    },
  ),
  GGY: list.of(
    {
      q1: { rent_market: 0.349 },
      q2: { rent_market: 0.291 },
      q3: { rent_market: 0.2413 },
      q4: { rent_market: 0.1889 },
      q5: { rent_market: 0.143 },
    },
    2016,
    {
      at: words(
        'Filled: 24.3% of all households, from the census of 2016, times ',
        { q1: '1.44', q2: '1.20', q3: '0.99', q4: '0.78', q5: '0.59' },
        ' in this fifth',
      ),
    },
  ),
  KIR: list.of(
    {
      q1: { rent_market: 0.0905 },
      q2: { rent_market: 0.0797 },
      q3: { rent_market: 0.0859 },
      q4: { rent_market: 0.0842 },
      q5: { rent_market: 0.0799 },
    },
    2015,
    {
      at: words(
        'Filled: 8.4% of all households, from the census of 2015, times ',
        { q1: '1.08', 'q2 q5': '0.95', q3: '1.02', q4: '1.00' },
        ' in this fifth',
      ),
    },
  ),
  LIE: list.of(
    {
      q1: { rent_market: 0.743 },
      q2: { rent_market: 0.6196 },
      q3: { rent_market: 0.5139 },
      q4: { rent_market: 0.4022 },
      q5: { rent_market: 0.3044 },
    },
    2020,
    {
      at: words(
        'Filled: 51.7% of all households, from the census of 2020, times ',
        { q1: '1.44', q2: '1.20', q3: '0.99', q4: '0.78', q5: '0.59' },
        ' in this fifth',
      ),
    },
  ),
  MAF: list.of(
    {
      q1: { rent_market: 0.7049 },
      q2: { rent_market: 0.6206 },
      q3: { rent_market: 0.6686 },
      q4: { rent_market: 0.656 },
      q5: { rent_market: 0.6222 },
    },
    2021,
    {
      at: words(
        'Filled: 65.4% of all households, from the census of 2021, times ',
        { q1: '1.08', 'q2 q5': '0.95', q3: '1.02', q4: '1.00' },
        ' in this fifth',
      ),
    },
  ),
  MCO: list.of(
    {
      q1: { rent_market: 0.9246 },
      q2: { rent_market: 0.771 },
      q3: { rent_market: 0.6395 },
      q4: { rent_market: 0.5005 },
      q5: { rent_market: 0.3788 },
    },
    2016,
    {
      at: words(
        'Filled: 64.3% of all households, from the census of 2016, times ',
        { q1: '1.44', q2: '1.20', q3: '0.99', q4: '0.78', q5: '0.59' },
        ' in this fifth',
      ),
    },
  ),
  NIU: list.of(
    {
      q1: { rent_market: 0.1738 },
      q2: { rent_market: 0.1449 },
      q3: { rent_market: 0.1202 },
      q4: { rent_market: 0.0941 },
      q5: { rent_market: 0.0712 },
    },
    2017,
    {
      at: words(
        'Filled: 12.1% of all households, from the census of 2017, times ',
        { q1: '1.44', q2: '1.20', q3: '0.99', q4: '0.78', q5: '0.59' },
        ' in this fifth',
      ),
    },
  ),
  SPM: list.of(
    {
      q1: { rent_market: 0.2776 },
      q2: { rent_market: 0.2315 },
      q3: { rent_market: 0.192 },
      q4: { rent_market: 0.1503 },
      q5: { rent_market: 0.1137 },
    },
    2021,
    {
      at: words(
        'Filled: 19.3% of all households, from the census of 2021, times ',
        { q1: '1.44', q2: '1.20', q3: '0.99', q4: '0.78', q5: '0.59' },
        ' in this fifth',
      ),
    },
  ),
  SXM: list.of(
    {
      q1: { rent_market: 0.6534 },
      q2: { rent_market: 0.5752 },
      q3: { rent_market: 0.6198 },
      q4: { rent_market: 0.6081 },
      q5: { rent_market: 0.5767 },
    },
    2011,
    {
      at: words(
        'Filled: 60.7% of all households, from the census of 2011, times ',
        { q1: '1.08', 'q2 q5': '0.95', q3: '1.02', q4: '1.00' },
        ' in this fifth',
      ),
    },
  ),
  SYC: list.of(
    {
      q1: { rent_market: 0.2801 },
      q2: { rent_market: 0.2336 },
      q3: { rent_market: 0.1937 },
      q4: { rent_market: 0.1516 },
      q5: { rent_market: 0.1147 },
    },
    2010,
    {
      at: words(
        'Filled: 19.5% of all households, from the census of 2010, times ',
        { q1: '1.44', q2: '1.20', q3: '0.99', q4: '0.78', q5: '0.59' },
        ' in this fifth',
      ),
    },
  ),
} satisfies ByCountry;
