/** Share of the spending of this fifth of incomes that is rent paid to a landlord, all households counted, owners too. */
import { estimated, noneKnown, share, words } from '../../kit/number';
import { guesses } from '../../kit/series';
import * as method from '../../methods';
import * as from from '../../sources';
import type { ByCountry } from '../../kit/estimate';

const list = guesses(
  'share',
  from.ourFill,
  words(
    'Filled: ',
    {
      q1: '18.2% tenants in this fifth, times 33.3%',
      q2: '16.0% tenants in this fifth, times 22.7%',
      q3: '17.2% tenants in this fifth, times 20.4%',
      q4: '16.9% tenants in this fifth, times 16.5%',
      q5: '16.1% tenants in this fifth, times 12.0%',
    },
    ' of spending',
  ),
  { error: noneKnown, method: method.actualRentFilled },
);

const shared = list.of({ q1: 0.0522, q2: 0.0313, q3: 0.0303, q4: 0.0241, q5: 0.0166 }, 2024, {
  at: words(
    'Filled: ',
    {
      q1: '15.7% tenants in this fifth, times 33.3%',
      q2: '13.8% tenants in this fifth, times 22.7%',
      q3: '14.9% tenants in this fifth, times 20.4%',
      q4: '14.6% tenants in this fifth, times 16.5%',
      q5: '13.8% tenants in this fifth, times 12.0%',
    },
    ' of spending',
  ),
});
const shared2 = list.of({ q1: 0.122, q2: 0.0694, q3: 0.0516, q4: 0.0328, q5: 0.018 }, 2024, {
  at: words(
    'Filled: ',
    {
      q1: '36.7% tenants in this fifth, times 33.3%',
      q2: '30.6% tenants in this fifth, times 22.7%',
      q3: '25.4% tenants in this fifth, times 20.4%',
      q4: '19.8% tenants in this fifth, times 16.5%',
      q5: '15.0% tenants in this fifth, times 12.0%',
    },
    ' of spending',
  ),
});
const shared3 = list.of({ q1: 0.0471, q2: 0.0283, q3: 0.0273, q4: 0.0218, q5: 0.015 }, 2024, {
  at: words(
    'Filled: ',
    {
      q1: '14.1% tenants in this fifth, times 33.3%',
      q2: '12.5% tenants in this fifth, times 22.7%',
      q3: '13.4% tenants in this fifth, times 20.4%',
      q4: '13.2% tenants in this fifth, times 16.5%',
      q5: '12.5% tenants in this fifth, times 12.0%',
    },
    ' of spending',
  ),
});

export const rentByIncome = {
  AFG: shared,
  AGO: list.of({ q1: 0.0605, q2: 0.0364, q3: 0.0351, q4: 0.028, q5: 0.0192 }, 2024),
  ALB: list.of({ q1: 0.0316, q2: 0.019, q3: 0.0183, q4: 0.0146, q5: 0.01 }, 2023, {
    at: words(
      'Filled: ',
      {
        q1: '9.5% tenants in this fifth, times 33.3%',
        q2: '8.4% tenants in this fifth, times 22.7%',
        q3: '9.0% tenants in this fifth, times 20.4%',
        q4: '8.8% tenants in this fifth, times 16.5%',
        q5: '8.4% tenants in this fifth, times 12.0%',
      },
      ' of spending',
    ),
  }),
  ARE: shared2,
  ARG: list.of({ q1: 0.0752, q2: 0.0452, q3: 0.0436, q4: 0.0348, q5: 0.0239 }, 2022, {
    at: words(
      'Filled: ',
      {
        q1: '22.6% tenants in this fifth, times 33.3%',
        q2: '19.9% tenants in this fifth, times 22.7%',
        q3: '21.4% tenants in this fifth, times 20.4%',
        q4: '21.0% tenants in this fifth, times 16.5%',
        q5: '19.9% tenants in this fifth, times 12.0%',
      },
      ' of spending',
    ),
  }),
  ARM: list.of({ q1: 0.0115, q2: 0.0069, q3: 0.0067, q4: 0.0053, q5: 0.0037 }, 2011, {
    at: words(
      'Filled: ',
      {
        q1: '3.5% tenants in this fifth, times 33.3%',
        q2: '3.1% tenants in this fifth, times 22.7%',
        q3: '3.3% tenants in this fifth, times 20.4%',
        q4: '3.2% tenants in this fifth, times 16.5%',
        q5: '3.1% tenants in this fifth, times 12.0%',
      },
      ' of spending',
    ),
  }),
  AUS: list.of({ q1: 0.1338, q2: 0.0832, q3: 0.065, q4: 0.0423, q5: 0.0242 }, 2024, {
    at: words(
      'Filled: ',
      {
        q1: '40.2% tenants in this fifth, times 33.3%',
        q2: '36.6% tenants in this fifth, times 22.7%',
        q3: '31.9% tenants in this fifth, times 20.4%',
        q4: '25.6% tenants in this fifth, times 16.5%',
        q5: '20.2% tenants in this fifth, times 12.0%',
      },
      ' of spending',
    ),
  }),
  AZE: list.of({ q1: 0.0066, q2: 0.004, q3: 0.0038, q4: 0.0031, q5: 0.0021 }, 2019, {
    at: words(
      'Filled: ',
      {
        q1: '2.0% tenants in this fifth, times 33.3%',
        q2: '1.8% tenants in this fifth, times 22.7%',
        q3: '1.9% tenants in this fifth, times 20.4%',
        q4: '1.9% tenants in this fifth, times 16.5%',
        q5: '1.8% tenants in this fifth, times 12.0%',
      },
      ' of spending',
    ),
  }),
  BDI: list.of({ q1: 0.0305, q2: 0.0183, q3: 0.0177, q4: 0.0141, q5: 0.0097 }, 2008, {
    at: words(
      'Filled: ',
      {
        q1: '9.2% tenants in this fifth, times 33.3%',
        q2: '8.1% tenants in this fifth, times 22.7%',
        q3: '8.7% tenants in this fifth, times 20.4%',
        q4: '8.5% tenants in this fifth, times 16.5%',
        q5: '8.1% tenants in this fifth, times 12.0%',
      },
      ' of spending',
    ),
  }),
  BEN: list.of({ q1: 0.0605, q2: 0.0364, q3: 0.0351, q4: 0.028, q5: 0.0192 }, 2024),
  BFA: list.of({ q1: 0.0337, q2: 0.0202, q3: 0.0195, q4: 0.0156, q5: 0.0107 }, 2006, {
    at: words(
      'Filled: ',
      {
        q1: '10.1% tenants in this fifth, times 33.3%',
        q2: '8.9% tenants in this fifth, times 22.7%',
        q3: '9.6% tenants in this fifth, times 20.4%',
        q4: '9.4% tenants in this fifth, times 16.5%',
        q5: '8.9% tenants in this fifth, times 12.0%',
      },
      ' of spending',
    ),
  }),
  BGD: list.of({ q1: 0.0619, q2: 0.0372, q3: 0.0359, q4: 0.0287, q5: 0.0197 }, 2022, {
    at: words(
      'Filled: ',
      {
        q1: '18.6% tenants in this fifth, times 33.3%',
        q2: '16.4% tenants in this fifth, times 22.7%',
        q3: '17.7% tenants in this fifth, times 20.4%',
        q4: '17.3% tenants in this fifth, times 16.5%',
        q5: '16.4% tenants in this fifth, times 12.0%',
      },
      ' of spending',
    ),
  }),
  BHR: shared2,
  BHS: list.of({ q1: 0.1669, q2: 0.095, q3: 0.0706, q4: 0.0449, q5: 0.0246 }, 2010, {
    at: words(
      'Filled: ',
      {
        q1: '50.2% tenants in this fifth, times 33.3%',
        q2: '41.8% tenants in this fifth, times 22.7%',
        q3: '34.7% tenants in this fifth, times 20.4%',
        q4: '27.2% tenants in this fifth, times 16.5%',
        q5: '20.6% tenants in this fifth, times 12.0%',
      },
      ' of spending',
    ),
  }),
  BIH: shared3,
  BLR: shared3,
  BLZ: list.of({ q1: 0.0718, q2: 0.0432, q3: 0.0417, q4: 0.0332, q5: 0.0228 }, 2022, {
    at: words(
      'Filled: ',
      {
        q1: '21.6% tenants in this fifth, times 33.3%',
        q2: '19.0% tenants in this fifth, times 22.7%',
        q3: '20.5% tenants in this fifth, times 20.4%',
        q4: '20.1% tenants in this fifth, times 16.5%',
        q5: '19.1% tenants in this fifth, times 12.0%',
      },
      ' of spending',
    ),
  }),
  BOL: list.of({ q1: 0.0591, q2: 0.0355, q3: 0.0343, q4: 0.0273, q5: 0.0188 }, 2012, {
    at: words(
      'Filled: ',
      {
        q1: '17.7% tenants in this fifth, times 33.3%',
        q2: '15.6% tenants in this fifth, times 22.7%',
        q3: '16.8% tenants in this fifth, times 20.4%',
        q4: '16.5% tenants in this fifth, times 16.5%',
        q5: '15.7% tenants in this fifth, times 12.0%',
      },
      ' of spending',
    ),
  }),
  BRA: estimated(
    share({ q1: 0.046, q2: 0.0391, q3: 0.0279, q4: 0.0249, q5: 0.0175 }),
    method.actualRentShare,
    from.ibgePof.at(
      words(
        'IBGE POF 2017-2018, tables 6715 and 6977: seven classes of family income weighted to fifth ',
        { q1: '1', q2: '2', q3: '3', q4: '4', q5: '5' },
        ' of families by their number: rent paid in money (2.1.2.1.1), over consumption spending (2.1)',
      ),
      2018,
      'The survey shows classes of income, not fifths. Families within a class are taken as alike.',
    ),
  ),
  BRB: shared2,
  BRN: list.of({ q1: 0.1179, q2: 0.0671, q3: 0.0499, q4: 0.0317, q5: 0.0174 }, 2011, {
    at: words(
      'Filled: ',
      {
        q1: '35.4% tenants in this fifth, times 33.3%',
        q2: '29.6% tenants in this fifth, times 22.7%',
        q3: '24.5% tenants in this fifth, times 20.4%',
        q4: '19.2% tenants in this fifth, times 16.5%',
        q5: '14.5% tenants in this fifth, times 12.0%',
      },
      ' of spending',
    ),
  }),
  BTN: list.of({ q1: 0.1251, q2: 0.0752, q3: 0.0726, q4: 0.0579, q5: 0.0398 }, 2017, {
    at: words(
      'Filled: ',
      {
        q1: '37.6% tenants in this fifth, times 33.3%',
        q2: '33.1% tenants in this fifth, times 22.7%',
        q3: '35.7% tenants in this fifth, times 20.4%',
        q4: '35.0% tenants in this fifth, times 16.5%',
        q5: '33.2% tenants in this fifth, times 12.0%',
      },
      ' of spending',
    ),
  }),
  BWA: list.of({ q1: 0.1236, q2: 0.0743, q3: 0.0717, q4: 0.0572, q5: 0.0393 }, 2011, {
    at: words(
      'Filled: ',
      {
        q1: '37.2% tenants in this fifth, times 33.3%',
        q2: '32.7% tenants in this fifth, times 22.7%',
        q3: '35.2% tenants in this fifth, times 20.4%',
        q4: '34.6% tenants in this fifth, times 16.5%',
        q5: '32.8% tenants in this fifth, times 12.0%',
      },
      ' of spending',
    ),
  }),
  CAN: list.of({ q1: 0.1831, q2: 0.0885, q3: 0.0573, q4: 0.0301, q5: 0.0134 }, 2024, {
    at: words(
      'Filled: ',
      {
        q1: '55.0% tenants in this fifth, times 33.3%',
        q2: '39.0% tenants in this fifth, times 22.7%',
        q3: '28.1% tenants in this fifth, times 20.4%',
        q4: '18.2% tenants in this fifth, times 16.5%',
        q5: '11.2% tenants in this fifth, times 12.0%',
      },
      ' of spending',
    ),
  }),
  CHE: list.of({ q1: 0.2252, q2: 0.1541, q3: 0.1327, q4: 0.0903, q5: 0.0578 }, 2024, {
    at: words(
      'Filled: ',
      {
        q1: '67.7% tenants in this fifth, times 33.3%',
        q2: '67.9% tenants in this fifth, times 22.7%',
        q3: '65.2% tenants in this fifth, times 20.4%',
        q4: '54.6% tenants in this fifth, times 16.5%',
        q5: '48.2% tenants in this fifth, times 12.0%',
      },
      ' of spending',
    ),
  }),
  CHL: list.of({ q1: 0.0545, q2: 0.0508, q3: 0.0543, q4: 0.0524, q5: 0.0432 }, 2024, {
    at: words(
      'Filled: ',
      {
        q1: '16.4% tenants in this fifth, times 33.3%',
        q2: '22.4% tenants in this fifth, times 22.7%',
        q3: '26.7% tenants in this fifth, times 20.4%',
        q4: '31.7% tenants in this fifth, times 16.5%',
        q5: '36.0% tenants in this fifth, times 12.0%',
      },
      ' of spending',
    ),
  }),
  CHN: list.of({ q1: 0.0428, q2: 0.0257, q3: 0.0248, q4: 0.0198, q5: 0.0136 }, 2010, {
    at: words(
      'Filled: ',
      {
        q1: '12.9% tenants in this fifth, times 33.3%',
        q2: '11.3% tenants in this fifth, times 22.7%',
        q3: '12.2% tenants in this fifth, times 20.4%',
        q4: '12.0% tenants in this fifth, times 16.5%',
        q5: '11.4% tenants in this fifth, times 12.0%',
      },
      ' of spending',
    ),
  }),
  CIV: list.of({ q1: 0.0605, q2: 0.0364, q3: 0.0351, q4: 0.028, q5: 0.0192 }, 2024),
  CMR: list.of({ q1: 0.0605, q2: 0.0364, q3: 0.0351, q4: 0.028, q5: 0.0192 }, 2024),
  COD: shared,
  COG: list.of({ q1: 0.0605, q2: 0.0364, q3: 0.0351, q4: 0.028, q5: 0.0192 }, 2024),
  COL: list.of({ q1: 0.1455, q2: 0.0874, q3: 0.0845, q4: 0.0673, q5: 0.0462 }, 2024, {
    at: words(
      'Filled: ',
      {
        q1: '43.7% tenants in this fifth, times 33.3%',
        q2: '38.5% tenants in this fifth, times 22.7%',
        q3: '41.5% tenants in this fifth, times 20.4%',
        q4: '40.7% tenants in this fifth, times 16.5%',
        q5: '38.6% tenants in this fifth, times 12.0%',
      },
      ' of spending',
    ),
  }),
  COM: list.of({ q1: 0.0605, q2: 0.0364, q3: 0.0351, q4: 0.028, q5: 0.0192 }, 2024),
  CPV: shared3,
  CRI: list.of({ q1: 0.0453, q2: 0.0469, q3: 0.0414, q4: 0.0362, q5: 0.022 }, 2024, {
    at: words(
      'Filled: ',
      {
        q1: '13.6% tenants in this fifth, times 33.3%',
        q2: '20.7% tenants in this fifth, times 22.7%',
        q3: '20.3% tenants in this fifth, times 20.4%',
        q4: '21.9% tenants in this fifth, times 16.5%',
        q5: '18.4% tenants in this fifth, times 12.0%',
      },
      ' of spending',
    ),
  }),
  CUB: shared3,
  DJI: list.of({ q1: 0.0605, q2: 0.0364, q3: 0.0351, q4: 0.028, q5: 0.0192 }, 2024),
  DOM: list.of({ q1: 0.1377, q2: 0.0827, q3: 0.0799, q4: 0.0637, q5: 0.0438 }, 2022, {
    at: words(
      'Filled: ',
      {
        q1: '41.4% tenants in this fifth, times 33.3%',
        q2: '36.4% tenants in this fifth, times 22.7%',
        q3: '39.3% tenants in this fifth, times 20.4%',
        q4: '38.5% tenants in this fifth, times 16.5%',
        q5: '36.5% tenants in this fifth, times 12.0%',
      },
      ' of spending',
    ),
  }),
  DZA: shared3,
  ECU: list.of({ q1: 0.075, q2: 0.0451, q3: 0.0435, q4: 0.0347, q5: 0.0238 }, 2022, {
    at: words(
      'Filled: ',
      {
        q1: '22.5% tenants in this fifth, times 33.3%',
        q2: '19.8% tenants in this fifth, times 22.7%',
        q3: '21.4% tenants in this fifth, times 20.4%',
        q4: '21.0% tenants in this fifth, times 16.5%',
        q5: '19.9% tenants in this fifth, times 12.0%',
      },
      ' of spending',
    ),
  }),
  EGY: list.of({ q1: 0.0476, q2: 0.0286, q3: 0.0276, q4: 0.022, q5: 0.0151 }, 2017, {
    at: words(
      'Filled: ',
      {
        q1: '14.3% tenants in this fifth, times 33.3%',
        q2: '12.6% tenants in this fifth, times 22.7%',
        q3: '13.6% tenants in this fifth, times 20.4%',
        q4: '13.3% tenants in this fifth, times 16.5%',
        q5: '12.6% tenants in this fifth, times 12.0%',
      },
      ' of spending',
    ),
  }),
  ETH: shared,
  FJI: shared3,
  GAB: shared3,
  GEO: list.of({ q1: 0.0042, q2: 0.0025, q3: 0.0024, q4: 0.0019, q5: 0.0013 }, 2014, {
    at: words(
      'Filled: ',
      {
        q1: '1.3% tenants in this fifth, times 33.3%',
        q2: '1.1% tenants in this fifth, times 22.7%',
        q3: '1.2% tenants in this fifth, times 20.4%',
        q4: '1.2% tenants in this fifth, times 16.5%',
        q5: '1.1% tenants in this fifth, times 12.0%',
      },
      ' of spending',
    ),
  }),
  GHA: list.of({ q1: 0.1114, q2: 0.0669, q3: 0.0646, q4: 0.0515, q5: 0.0354 }, 2010, {
    at: words(
      'Filled: ',
      {
        q1: '33.5% tenants in this fifth, times 33.3%',
        q2: '29.5% tenants in this fifth, times 22.7%',
        q3: '31.8% tenants in this fifth, times 20.4%',
        q4: '31.2% tenants in this fifth, times 16.5%',
        q5: '29.5% tenants in this fifth, times 12.0%',
      },
      ' of spending',
    ),
  }),
  GIN: list.of({ q1: 0.0605, q2: 0.0364, q3: 0.0351, q4: 0.028, q5: 0.0192 }, 2024),
  GMB: shared,
  GNB: list.of({ q1: 0.076, q2: 0.0456, q3: 0.0441, q4: 0.0351, q5: 0.0241 }, 2009, {
    at: words(
      'Filled: ',
      {
        q1: '22.8% tenants in this fifth, times 33.3%',
        q2: '20.1% tenants in this fifth, times 22.7%',
        q3: '21.7% tenants in this fifth, times 20.4%',
        q4: '21.2% tenants in this fifth, times 16.5%',
        q5: '20.2% tenants in this fifth, times 12.0%',
      },
      ' of spending',
    ),
  }),
  GTM: shared3,
  GUM: list.of({ q1: 0.2378, q2: 0.1353, q3: 0.1006, q4: 0.064, q5: 0.0351 }, 2010, {
    at: words(
      'Filled: ',
      {
        q1: '71.5% tenants in this fifth, times 33.3%',
        q2: '59.6% tenants in this fifth, times 22.7%',
        q3: '49.4% tenants in this fifth, times 20.4%',
        q4: '38.7% tenants in this fifth, times 16.5%',
        q5: '29.3% tenants in this fifth, times 12.0%',
      },
      ' of spending',
    ),
  }),
  GUY: shared2,
  HKG: list.of({ q1: 0.2278, q2: 0.1296, q3: 0.0964, q4: 0.0613, q5: 0.0336 }, 2021, {
    at: words(
      'Filled: ',
      {
        q1: '68.5% tenants in this fifth, times 33.3%',
        q2: '57.1% tenants in this fifth, times 22.7%',
        q3: '47.3% tenants in this fifth, times 20.4%',
        q4: '37.1% tenants in this fifth, times 16.5%',
        q5: '28.0% tenants in this fifth, times 12.0%',
      },
      ' of spending',
    ),
  }),
  HND: list.of({ q1: 0.0605, q2: 0.0364, q3: 0.0351, q4: 0.028, q5: 0.0192 }, 2024),
  HTI: list.of({ q1: 0.0605, q2: 0.0364, q3: 0.0351, q4: 0.028, q5: 0.0192 }, 2024),
  IDN: list.of({ q1: 0.0214, q2: 0.0129, q3: 0.0124, q4: 0.0099, q5: 0.0068 }, 2020, {
    at: words(
      'Filled: ',
      {
        q1: '6.4% tenants in this fifth, times 33.3%',
        q2: '5.7% tenants in this fifth, times 22.7%',
        q3: '6.1% tenants in this fifth, times 20.4%',
        q4: '6.0% tenants in this fifth, times 16.5%',
        q5: '5.7% tenants in this fifth, times 12.0%',
      },
      ' of spending',
    ),
  }),
  IND: list.of({ q1: 0.0469, q2: 0.0282, q3: 0.0272, q4: 0.0217, q5: 0.0149 }, 2018, {
    at: words(
      'Filled: ',
      {
        q1: '14.1% tenants in this fifth, times 33.3%',
        q2: '12.4% tenants in this fifth, times 22.7%',
        q3: '13.4% tenants in this fifth, times 20.4%',
        q4: '13.1% tenants in this fifth, times 16.5%',
        q5: '12.5% tenants in this fifth, times 12.0%',
      },
      ' of spending',
    ),
  }),
  IRN: shared3,
  IRQ: shared3,
  ISL: list.of({ q1: 0.1059, q2: 0.0541, q3: 0.0309, q4: 0.0171, q5: 0.0119 }, 2024, {
    at: words(
      'Filled: ',
      {
        q1: '31.8% tenants in this fifth, times 33.3%',
        q2: '23.8% tenants in this fifth, times 22.7%',
        q3: '15.2% tenants in this fifth, times 20.4%',
        q4: '10.3% tenants in this fifth, times 16.5%',
        q5: '10.0% tenants in this fifth, times 12.0%',
      },
      ' of spending',
    ),
  }),
  ISR: list.of({ q1: 0.1555, q2: 0.0885, q3: 0.0658, q4: 0.0418, q5: 0.0229 }, 2022, {
    at: words(
      'Filled: ',
      {
        q1: '46.7% tenants in this fifth, times 33.3%',
        q2: '39.0% tenants in this fifth, times 22.7%',
        q3: '32.3% tenants in this fifth, times 20.4%',
        q4: '25.3% tenants in this fifth, times 16.5%',
        q5: '19.1% tenants in this fifth, times 12.0%',
      },
      ' of spending',
    ),
  }),
  ITA: list.of({ q1: 0.0849, q2: 0.0544, q3: 0.039, q4: 0.0229, q5: 0.0086 }, 2024, {
    at: words(
      'Filled: ',
      {
        q1: '25.5% tenants in this fifth, times 33.3%',
        q2: '24.0% tenants in this fifth, times 22.7%',
        q3: '19.1% tenants in this fifth, times 20.4%',
        q4: '13.8% tenants in this fifth, times 16.5%',
        q5: '7.2% tenants in this fifth, times 12.0%',
      },
      ' of spending',
    ),
  }),
  JAM: list.of({ q1: 0.0726, q2: 0.0436, q3: 0.0421, q4: 0.0336, q5: 0.0231 }, 2011, {
    at: words(
      'Filled: ',
      {
        q1: '21.8% tenants in this fifth, times 33.3%',
        q2: '19.2% tenants in this fifth, times 22.7%',
        q3: '20.7% tenants in this fifth, times 20.4%',
        q4: '20.3% tenants in this fifth, times 16.5%',
        q5: '19.3% tenants in this fifth, times 12.0%',
      },
      ' of spending',
    ),
  }),
  JOR: shared3,
  KAZ: list.of({ q1: 0.0466, q2: 0.028, q3: 0.027, q4: 0.0216, q5: 0.0148 }, 2021, {
    at: words(
      'Filled: ',
      {
        q1: '14.0% tenants in this fifth, times 33.3%',
        q2: '12.3% tenants in this fifth, times 22.7%',
        q3: '13.3% tenants in this fifth, times 20.4%',
        q4: '13.0% tenants in this fifth, times 16.5%',
        q5: '12.4% tenants in this fifth, times 12.0%',
      },
      ' of spending',
    ),
  }),
  KEN: list.of({ q1: 0.1387, q2: 0.0833, q3: 0.0805, q4: 0.0642, q5: 0.0441 }, 2019, {
    at: words(
      'Filled: ',
      {
        q1: '41.7% tenants in this fifth, times 33.3%',
        q2: '36.7% tenants in this fifth, times 22.7%',
        q3: '39.5% tenants in this fifth, times 20.4%',
        q4: '38.8% tenants in this fifth, times 16.5%',
        q5: '36.8% tenants in this fifth, times 12.0%',
      },
      ' of spending',
    ),
  }),
  KGZ: list.of({ q1: 0.0139, q2: 0.0083, q3: 0.008, q4: 0.0064, q5: 0.0044 }, 2009, {
    at: words(
      'Filled: ',
      {
        q1: '4.2% tenants in this fifth, times 33.3%',
        q2: '3.7% tenants in this fifth, times 22.7%',
        q3: '4.0% tenants in this fifth, times 20.4%',
        q4: '3.9% tenants in this fifth, times 16.5%',
        q5: '3.7% tenants in this fifth, times 12.0%',
      },
      ' of spending',
    ),
  }),
  KHM: list.of({ q1: 0.0224, q2: 0.0134, q3: 0.013, q4: 0.0103, q5: 0.0071 }, 2019, {
    at: words(
      'Filled: ',
      {
        q1: '6.7% tenants in this fifth, times 33.3%',
        q2: '5.9% tenants in this fifth, times 22.7%',
        q3: '6.4% tenants in this fifth, times 20.4%',
        q4: '6.3% tenants in this fifth, times 16.5%',
        q5: '5.9% tenants in this fifth, times 12.0%',
      },
      ' of spending',
    ),
  }),
  KOR: list.of({ q1: 0.1292, q2: 0.0858, q3: 0.0787, q4: 0.0709, q5: 0.0398 }, 2024, {
    at: words(
      'Filled: ',
      {
        q1: '38.8% tenants in this fifth, times 33.3%',
        q2: '37.8% tenants in this fifth, times 22.7%',
        q3: '38.6% tenants in this fifth, times 20.4%',
        q4: '42.8% tenants in this fifth, times 16.5%',
        q5: '33.2% tenants in this fifth, times 12.0%',
      },
      ' of spending',
    ),
  }),
  KWT: list.of({ q1: 0.271, q2: 0.1546, q3: 0.115, q4: 0.0731, q5: 0.0401 }, 2011, {
    at: words(
      'Filled: ',
      {
        q1: '81.7% tenants in this fifth, times 33.3%',
        q2: '68.1% tenants in this fifth, times 22.7%',
        q3: '56.5% tenants in this fifth, times 20.4%',
        q4: '44.2% tenants in this fifth, times 16.5%',
        q5: '33.5% tenants in this fifth, times 12.0%',
      },
      ' of spending',
    ),
    note: {
      q1: 'Cut to all that this fifth spends on rent, with the rent that owners save.',
      rest: '',
    },
  }),
  LAO: list.of({ q1: 0.0605, q2: 0.0364, q3: 0.0351, q4: 0.028, q5: 0.0192 }, 2024),
  LBN: list.of({ q1: 0.0605, q2: 0.0364, q3: 0.0351, q4: 0.028, q5: 0.0192 }, 2024),
  LBR: list.of({ q1: 0.0586, q2: 0.0352, q3: 0.034, q4: 0.0271, q5: 0.0186 }, 2008, {
    at: words(
      'Filled: ',
      {
        q1: '17.6% tenants in this fifth, times 33.3%',
        q2: '15.5% tenants in this fifth, times 22.7%',
        q3: '16.7% tenants in this fifth, times 20.4%',
        q4: '16.4% tenants in this fifth, times 16.5%',
        q5: '15.5% tenants in this fifth, times 12.0%',
      },
      ' of spending',
    ),
  }),
  LBY: shared3,
  LCA: list.of({ q1: 0.0574, q2: 0.0345, q3: 0.0333, q4: 0.0265, q5: 0.0182 }, 2022, {
    at: words(
      'Filled: ',
      {
        q1: '17.2% tenants in this fifth, times 33.3%',
        q2: '15.2% tenants in this fifth, times 22.7%',
        q3: '16.4% tenants in this fifth, times 20.4%',
        q4: '16.1% tenants in this fifth, times 16.5%',
        q5: '15.2% tenants in this fifth, times 12.0%',
      },
      ' of spending',
    ),
  }),
  LKA: list.of({ q1: 0.0304, q2: 0.0183, q3: 0.0177, q4: 0.0141, q5: 0.0097 }, 2012, {
    at: words(
      'Filled: ',
      {
        q1: '9.2% tenants in this fifth, times 33.3%',
        q2: '8.1% tenants in this fifth, times 22.7%',
        q3: '8.7% tenants in this fifth, times 20.4%',
        q4: '8.5% tenants in this fifth, times 16.5%',
        q5: '8.1% tenants in this fifth, times 12.0%',
      },
      ' of spending',
    ),
  }),
  LSO: list.of({ q1: 0.0669, q2: 0.0402, q3: 0.0389, q4: 0.031, q5: 0.0213 }, 2016, {
    at: words(
      'Filled: ',
      {
        q1: '20.1% tenants in this fifth, times 33.3%',
        q2: '17.7% tenants in this fifth, times 22.7%',
        q3: '19.1% tenants in this fifth, times 20.4%',
        q4: '18.7% tenants in this fifth, times 16.5%',
        q5: '17.8% tenants in this fifth, times 12.0%',
      },
      ' of spending',
    ),
  }),
  MAC: list.of({ q1: 0.0931, q2: 0.053, q3: 0.0394, q4: 0.0251, q5: 0.0137 }, 2021, {
    at: words(
      'Filled: ',
      {
        q1: '28.0% tenants in this fifth, times 33.3%',
        q2: '23.3% tenants in this fifth, times 22.7%',
        q3: '19.4% tenants in this fifth, times 20.4%',
        q4: '15.2% tenants in this fifth, times 16.5%',
        q5: '11.5% tenants in this fifth, times 12.0%',
      },
      ' of spending',
    ),
  }),
  MAR: list.of({ q1: 0.0668, q2: 0.0401, q3: 0.0387, q4: 0.0309, q5: 0.0212 }, 2004, {
    at: words(
      'Filled: ',
      {
        q1: '20.1% tenants in this fifth, times 33.3%',
        q2: '17.7% tenants in this fifth, times 22.7%',
        q3: '19.0% tenants in this fifth, times 20.4%',
        q4: '18.7% tenants in this fifth, times 16.5%',
        q5: '17.7% tenants in this fifth, times 12.0%',
      },
      ' of spending',
    ),
  }),
  MDA: list.of({ q1: 0.0127, q2: 0.0076, q3: 0.0074, q4: 0.0059, q5: 0.004 }, 2014, {
    at: words(
      'Filled: ',
      {
        q1: '3.8% tenants in this fifth, times 33.3%',
        q2: '3.4% tenants in this fifth, times 22.7%',
        q3: '3.6% tenants in this fifth, times 20.4%',
        q4: '3.6% tenants in this fifth, times 16.5%',
        q5: '3.4% tenants in this fifth, times 12.0%',
      },
      ' of spending',
    ),
  }),
  MDG: shared,
  MDV: list.of({ q1: 0.0514, q2: 0.0309, q3: 0.0298, q4: 0.0238, q5: 0.0163 }, 2006, {
    at: words(
      'Filled: ',
      {
        q1: '15.4% tenants in this fifth, times 33.3%',
        q2: '13.6% tenants in this fifth, times 22.7%',
        q3: '14.6% tenants in this fifth, times 20.4%',
        q4: '14.4% tenants in this fifth, times 16.5%',
        q5: '13.6% tenants in this fifth, times 12.0%',
      },
      ' of spending',
    ),
  }),
  MEX: list.of({ q1: 0.0309, q2: 0.0321, q3: 0.0317, q4: 0.028, q5: 0.0225 }, 2024, {
    at: words(
      'Filled: ',
      {
        q1: '9.3% tenants in this fifth, times 33.3%',
        q2: '14.1% tenants in this fifth, times 22.7%',
        q3: '15.6% tenants in this fifth, times 20.4%',
        q4: '17.0% tenants in this fifth, times 16.5%',
        q5: '18.8% tenants in this fifth, times 12.0%',
      },
      ' of spending',
    ),
  }),
  MLI: shared,
  MMR: list.of({ q1: 0.0265, q2: 0.0159, q3: 0.0154, q4: 0.0123, q5: 0.0084 }, 2014, {
    at: words(
      'Filled: ',
      {
        q1: '8.0% tenants in this fifth, times 33.3%',
        q2: '7.0% tenants in this fifth, times 22.7%',
        q3: '7.6% tenants in this fifth, times 20.4%',
        q4: '7.4% tenants in this fifth, times 16.5%',
        q5: '7.0% tenants in this fifth, times 12.0%',
      },
      ' of spending',
    ),
  }),
  MNG: list.of({ q1: 0.0131, q2: 0.0079, q3: 0.0076, q4: 0.0061, q5: 0.0042 }, 2020, {
    at: words(
      'Filled: ',
      {
        q1: '3.9% tenants in this fifth, times 33.3%',
        q2: '3.5% tenants in this fifth, times 22.7%',
        q3: '3.7% tenants in this fifth, times 20.4%',
        q4: '3.7% tenants in this fifth, times 16.5%',
        q5: '3.5% tenants in this fifth, times 12.0%',
      },
      ' of spending',
    ),
  }),
  MOZ: shared,
  MRT: list.of({ q1: 0.0605, q2: 0.0364, q3: 0.0351, q4: 0.028, q5: 0.0192 }, 2024),
  MUS: list.of({ q1: 0.0234, q2: 0.0141, q3: 0.0136, q4: 0.0108, q5: 0.0074 }, 2022, {
    at: words(
      'Filled: ',
      {
        q1: '7.0% tenants in this fifth, times 33.3%',
        q2: '6.2% tenants in this fifth, times 22.7%',
        q3: '6.7% tenants in this fifth, times 20.4%',
        q4: '6.5% tenants in this fifth, times 16.5%',
        q5: '6.2% tenants in this fifth, times 12.0%',
      },
      ' of spending',
    ),
  }),
  MWI: list.of({ q1: 0.0414, q2: 0.0249, q3: 0.024, q4: 0.0191, q5: 0.0131 }, 2018, {
    at: words(
      'Filled: ',
      {
        q1: '12.4% tenants in this fifth, times 33.3%',
        q2: '10.9% tenants in this fifth, times 22.7%',
        q3: '11.8% tenants in this fifth, times 20.4%',
        q4: '11.6% tenants in this fifth, times 16.5%',
        q5: '11.0% tenants in this fifth, times 12.0%',
      },
      ' of spending',
    ),
  }),
  MYS: shared3,
  NAM: list.of({ q1: 0.0768, q2: 0.0461, q3: 0.0446, q4: 0.0355, q5: 0.0244 }, 2023, {
    at: words(
      'Filled: ',
      {
        q1: '23.1% tenants in this fifth, times 33.3%',
        q2: '20.3% tenants in this fifth, times 22.7%',
        q3: '21.9% tenants in this fifth, times 20.4%',
        q4: '21.5% tenants in this fifth, times 16.5%',
        q5: '20.4% tenants in this fifth, times 12.0%',
      },
      ' of spending',
    ),
  }),
  NCL: shared2,
  NER: shared,
  NGA: list.of({ q1: 0.0814, q2: 0.0489, q3: 0.0473, q4: 0.0377, q5: 0.0259 }, 2006, {
    at: words(
      'Filled: ',
      {
        q1: '24.5% tenants in this fifth, times 33.3%',
        q2: '21.5% tenants in this fifth, times 22.7%',
        q3: '23.2% tenants in this fifth, times 20.4%',
        q4: '22.8% tenants in this fifth, times 16.5%',
        q5: '21.6% tenants in this fifth, times 12.0%',
      },
      ' of spending',
    ),
  }),
  NIC: list.of({ q1: 0.0605, q2: 0.0364, q3: 0.0351, q4: 0.028, q5: 0.0192 }, 2024),
  NPL: list.of({ q1: 0.0458, q2: 0.0275, q3: 0.0266, q4: 0.0212, q5: 0.0145 }, 2021, {
    at: words(
      'Filled: ',
      {
        q1: '13.8% tenants in this fifth, times 33.3%',
        q2: '12.1% tenants in this fifth, times 22.7%',
        q3: '13.0% tenants in this fifth, times 20.4%',
        q4: '12.8% tenants in this fifth, times 16.5%',
        q5: '12.1% tenants in this fifth, times 12.0%',
      },
      ' of spending',
    ),
  }),
  NZL: list.of({ q1: 0.1981, q2: 0.1128, q3: 0.0838, q4: 0.0533, q5: 0.0292 }, 2024, {
    at: words(
      'Filled: ',
      {
        q1: '59.6% tenants in this fifth, times 33.3%',
        q2: '49.7% tenants in this fifth, times 22.7%',
        q3: '41.2% tenants in this fifth, times 20.4%',
        q4: '32.2% tenants in this fifth, times 16.5%',
        q5: '24.4% tenants in this fifth, times 12.0%',
      },
      ' of spending',
    ),
  }),
  OMN: shared2,
  PAK: list.of({ q1: 0.0425, q2: 0.0256, q3: 0.0247, q4: 0.0197, q5: 0.0135 }, 2023, {
    at: words(
      'Filled: ',
      {
        q1: '12.8% tenants in this fifth, times 33.3%',
        q2: '11.3% tenants in this fifth, times 22.7%',
        q3: '12.1% tenants in this fifth, times 20.4%',
        q4: '11.9% tenants in this fifth, times 16.5%',
        q5: '11.3% tenants in this fifth, times 12.0%',
      },
      ' of spending',
    ),
  }),
  PAN: list.of({ q1: 0.0628, q2: 0.0357, q3: 0.0266, q4: 0.0169, q5: 0.0093 }, 2023, {
    at: words(
      'Filled: ',
      {
        q1: '18.9% tenants in this fifth, times 33.3%',
        q2: '15.7% tenants in this fifth, times 22.7%',
        q3: '13.0% tenants in this fifth, times 20.4%',
        q4: '10.2% tenants in this fifth, times 16.5%',
        q5: '7.7% tenants in this fifth, times 12.0%',
      },
      ' of spending',
    ),
  }),
  PER: list.of({ q1: 0.0585, q2: 0.0351, q3: 0.0339, q4: 0.0271, q5: 0.0186 }, 2017, {
    at: words(
      'Filled: ',
      {
        q1: '17.6% tenants in this fifth, times 33.3%',
        q2: '15.5% tenants in this fifth, times 22.7%',
        q3: '16.7% tenants in this fifth, times 20.4%',
        q4: '16.4% tenants in this fifth, times 16.5%',
        q5: '15.5% tenants in this fifth, times 12.0%',
      },
      ' of spending',
    ),
  }),
  PHL: list.of({ q1: 0.0391, q2: 0.0235, q3: 0.0227, q4: 0.0181, q5: 0.0124 }, 2020, {
    at: words(
      'Filled: ',
      {
        q1: '11.7% tenants in this fifth, times 33.3%',
        q2: '10.3% tenants in this fifth, times 22.7%',
        q3: '11.1% tenants in this fifth, times 20.4%',
        q4: '10.9% tenants in this fifth, times 16.5%',
        q5: '10.4% tenants in this fifth, times 12.0%',
      },
      ' of spending',
    ),
  }),
  PNG: list.of({ q1: 0.0605, q2: 0.0364, q3: 0.0351, q4: 0.028, q5: 0.0192 }, 2024),
  PRI: list.of({ q1: 0.1357, q2: 0.0772, q3: 0.0574, q4: 0.0365, q5: 0.02 }, 2010, {
    at: words(
      'Filled: ',
      {
        q1: '40.8% tenants in this fifth, times 33.3%',
        q2: '34.0% tenants in this fifth, times 22.7%',
        q3: '28.2% tenants in this fifth, times 20.4%',
        q4: '22.1% tenants in this fifth, times 16.5%',
        q5: '16.7% tenants in this fifth, times 12.0%',
      },
      ' of spending',
    ),
  }),
  PRY: shared3,
  PSE: list.of({ q1: 0.0317, q2: 0.0191, q3: 0.0184, q4: 0.0147, q5: 0.0101 }, 2007, {
    at: words(
      'Filled: ',
      {
        q1: '9.5% tenants in this fifth, times 33.3%',
        q2: '8.4% tenants in this fifth, times 22.7%',
        q3: '9.0% tenants in this fifth, times 20.4%',
        q4: '8.9% tenants in this fifth, times 16.5%',
        q5: '8.4% tenants in this fifth, times 12.0%',
      },
      ' of spending',
    ),
  }),
  PYF: list.of({ q1: 0.103, q2: 0.0586, q3: 0.0436, q4: 0.0277, q5: 0.0152 }, 2022, {
    at: words(
      'Filled: ',
      {
        q1: '31.0% tenants in this fifth, times 33.3%',
        q2: '25.8% tenants in this fifth, times 22.7%',
        q3: '21.4% tenants in this fifth, times 20.4%',
        q4: '16.8% tenants in this fifth, times 16.5%',
        q5: '12.7% tenants in this fifth, times 12.0%',
      },
      ' of spending',
    ),
  }),
  QAT: list.of({ q1: 0.271, q2: 0.1647, q3: 0.1224, q4: 0.0779, q5: 0.0427 }, 2010, {
    at: words(
      'Filled: ',
      {
        q1: '87.0% tenants in this fifth, times 33.3%',
        q2: '72.5% tenants in this fifth, times 22.7%',
        q3: '60.2% tenants in this fifth, times 20.4%',
        q4: '47.1% tenants in this fifth, times 16.5%',
        q5: '35.6% tenants in this fifth, times 12.0%',
      },
      ' of spending',
    ),
    note: {
      q1: 'Cut to all that this fifth spends on rent, with the rent that owners save.',
      rest: '',
    },
  }),
  RUS: shared2,
  RWA: list.of({ q1: 0.08, q2: 0.0481, q3: 0.0464, q4: 0.037, q5: 0.0254 }, 2022, {
    at: words(
      'Filled: ',
      {
        q1: '24.0% tenants in this fifth, times 33.3%',
        q2: '21.2% tenants in this fifth, times 22.7%',
        q3: '22.8% tenants in this fifth, times 20.4%',
        q4: '22.4% tenants in this fifth, times 16.5%',
        q5: '21.2% tenants in this fifth, times 12.0%',
      },
      ' of spending',
    ),
  }),
  SAU: list.of({ q1: 0.2209, q2: 0.1257, q3: 0.0935, q4: 0.0594, q5: 0.0326 }, 2010, {
    at: words(
      'Filled: ',
      {
        q1: '66.4% tenants in this fifth, times 33.3%',
        q2: '55.4% tenants in this fifth, times 22.7%',
        q3: '45.9% tenants in this fifth, times 20.4%',
        q4: '35.9% tenants in this fifth, times 16.5%',
        q5: '27.2% tenants in this fifth, times 12.0%',
      },
      ' of spending',
    ),
  }),
  SDN: shared,
  SEN: list.of({ q1: 0.0605, q2: 0.0364, q3: 0.0351, q4: 0.028, q5: 0.0192 }, 2024),
  SGP: list.of({ q1: 0.0553, q2: 0.0315, q3: 0.0234, q4: 0.0149, q5: 0.0082 }, 2010, {
    at: words(
      'Filled: ',
      {
        q1: '16.6% tenants in this fifth, times 33.3%',
        q2: '13.9% tenants in this fifth, times 22.7%',
        q3: '11.5% tenants in this fifth, times 20.4%',
        q4: '9.0% tenants in this fifth, times 16.5%',
        q5: '6.8% tenants in this fifth, times 12.0%',
      },
      ' of spending',
    ),
  }),
  SLB: list.of({ q1: 0.0605, q2: 0.0364, q3: 0.0351, q4: 0.028, q5: 0.0192 }, 2024),
  SLE: shared,
  SLV: shared3,
  SOM: shared,
  STP: list.of({ q1: 0.0523, q2: 0.0314, q3: 0.0304, q4: 0.0242, q5: 0.0166 }, 2012, {
    at: words(
      'Filled: ',
      {
        q1: '15.7% tenants in this fifth, times 33.3%',
        q2: '13.8% tenants in this fifth, times 22.7%',
        q3: '14.9% tenants in this fifth, times 20.4%',
        q4: '14.6% tenants in this fifth, times 16.5%',
        q5: '13.9% tenants in this fifth, times 12.0%',
      },
      ' of spending',
    ),
  }),
  SUR: shared3,
  SWZ: list.of({ q1: 0.0664, q2: 0.0399, q3: 0.0385, q4: 0.0307, q5: 0.0211 }, 2007, {
    at: words(
      'Filled: ',
      {
        q1: '20.0% tenants in this fifth, times 33.3%',
        q2: '17.6% tenants in this fifth, times 22.7%',
        q3: '18.9% tenants in this fifth, times 20.4%',
        q4: '18.6% tenants in this fifth, times 16.5%',
        q5: '17.6% tenants in this fifth, times 12.0%',
      },
      ' of spending',
    ),
  }),
  TCD: shared,
  TGO: list.of({ q1: 0.113, q2: 0.0679, q3: 0.0656, q4: 0.0523, q5: 0.0359 }, 2022, {
    at: words(
      'Filled: ',
      {
        q1: '34.0% tenants in this fifth, times 33.3%',
        q2: '29.9% tenants in this fifth, times 22.7%',
        q3: '32.2% tenants in this fifth, times 20.4%',
        q4: '31.6% tenants in this fifth, times 16.5%',
        q5: '30.0% tenants in this fifth, times 12.0%',
      },
      ' of spending',
    ),
  }),
  THA: list.of({ q1: 0.0623, q2: 0.0374, q3: 0.0362, q4: 0.0288, q5: 0.0198 }, 2010, {
    at: words(
      'Filled: ',
      {
        q1: '18.7% tenants in this fifth, times 33.3%',
        q2: '16.5% tenants in this fifth, times 22.7%',
        q3: '17.8% tenants in this fifth, times 20.4%',
        q4: '17.4% tenants in this fifth, times 16.5%',
        q5: '16.5% tenants in this fifth, times 12.0%',
      },
      ' of spending',
    ),
  }),
  TJK: list.of({ q1: 0.0605, q2: 0.0364, q3: 0.0351, q4: 0.028, q5: 0.0192 }, 2024),
  TKM: shared3,
  TLS: list.of({ q1: 0.0108, q2: 0.0065, q3: 0.0063, q4: 0.005, q5: 0.0034 }, 2022, {
    at: words(
      'Filled: ',
      {
        q1: '3.2% tenants in this fifth, times 33.3%',
        q2: '2.9% tenants in this fifth, times 22.7%',
        q3: '3.1% tenants in this fifth, times 20.4%',
        q4: '3.0% tenants in this fifth, times 16.5%',
        q5: '2.9% tenants in this fifth, times 12.0%',
      },
      ' of spending',
    ),
  }),
  TON: list.of({ q1: 0.0156, q2: 0.0094, q3: 0.0091, q4: 0.0072, q5: 0.005 }, 2021, {
    at: words(
      'Filled: ',
      {
        q1: '4.7% tenants in this fifth, times 33.3%',
        q2: '4.1% tenants in this fifth, times 22.7%',
        q3: '4.5% tenants in this fifth, times 20.4%',
        q4: '4.4% tenants in this fifth, times 16.5%',
        q5: '4.1% tenants in this fifth, times 12.0%',
      },
      ' of spending',
    ),
  }),
  TTO: shared2,
  TUN: list.of({ q1: 0.0605, q2: 0.0364, q3: 0.0351, q4: 0.028, q5: 0.0192 }, 2024),
  TWN: shared2,
  TZA: list.of({ q1: 0.0716, q2: 0.043, q3: 0.0416, q4: 0.0331, q5: 0.0228 }, 2022, {
    at: words(
      'Filled: ',
      {
        q1: '21.5% tenants in this fifth, times 33.3%',
        q2: '19.0% tenants in this fifth, times 22.7%',
        q3: '20.4% tenants in this fifth, times 20.4%',
        q4: '20.0% tenants in this fifth, times 16.5%',
        q5: '19.0% tenants in this fifth, times 12.0%',
      },
      ' of spending',
    ),
  }),
  UGA: list.of({ q1: 0.0522, q2: 0.0313, q3: 0.0303, q4: 0.0241, q5: 0.0166 }, 2002, {
    at: words(
      'Filled: ',
      {
        q1: '15.7% tenants in this fifth, times 33.3%',
        q2: '13.8% tenants in this fifth, times 22.7%',
        q3: '14.9% tenants in this fifth, times 20.4%',
        q4: '14.6% tenants in this fifth, times 16.5%',
        q5: '13.8% tenants in this fifth, times 12.0%',
      },
      ' of spending',
    ),
  }),
  UKR: shared3,
  URY: list.of({ q1: 0.0993, q2: 0.0565, q3: 0.042, q4: 0.0267, q5: 0.0146 }, 2011, {
    at: words(
      'Filled: ',
      {
        q1: '29.8% tenants in this fifth, times 33.3%',
        q2: '24.9% tenants in this fifth, times 22.7%',
        q3: '20.6% tenants in this fifth, times 20.4%',
        q4: '16.2% tenants in this fifth, times 16.5%',
        q5: '12.2% tenants in this fifth, times 12.0%',
      },
      ' of spending',
    ),
  }),
  UZB: list.of({ q1: 0.0605, q2: 0.0364, q3: 0.0351, q4: 0.028, q5: 0.0192 }, 2024),
  VCT: list.of({ q1: 0.0471, q2: 0.0283, q3: 0.0273, q4: 0.0218, q5: 0.015 }, 2001, {
    at: words(
      'Filled: ',
      {
        q1: '14.1% tenants in this fifth, times 33.3%',
        q2: '12.5% tenants in this fifth, times 22.7%',
        q3: '13.4% tenants in this fifth, times 20.4%',
        q4: '13.2% tenants in this fifth, times 16.5%',
        q5: '12.5% tenants in this fifth, times 12.0%',
      },
      ' of spending',
    ),
  }),
  VEN: list.of({ q1: 0.0375, q2: 0.0225, q3: 0.0217, q4: 0.0173, q5: 0.0119 }, 2011, {
    at: words(
      'Filled: ',
      {
        q1: '11.3% tenants in this fifth, times 33.3%',
        q2: '9.9% tenants in this fifth, times 22.7%',
        q3: '10.7% tenants in this fifth, times 20.4%',
        q4: '10.5% tenants in this fifth, times 16.5%',
        q5: '9.9% tenants in this fifth, times 12.0%',
      },
      ' of spending',
    ),
  }),
  VNM: list.of({ q1: 0.041, q2: 0.0246, q3: 0.0238, q4: 0.019, q5: 0.013 }, 2019, {
    at: words(
      'Filled: ',
      {
        q1: '12.3% tenants in this fifth, times 33.3%',
        q2: '10.8% tenants in this fifth, times 22.7%',
        q3: '11.7% tenants in this fifth, times 20.4%',
        q4: '11.5% tenants in this fifth, times 16.5%',
        q5: '10.9% tenants in this fifth, times 12.0%',
      },
      ' of spending',
    ),
  }),
  VUT: list.of({ q1: 0.0605, q2: 0.0364, q3: 0.0351, q4: 0.028, q5: 0.0192 }, 2024),
  WSM: list.of({ q1: 0.0085, q2: 0.0051, q3: 0.005, q4: 0.0039, q5: 0.0027 }, 2016, {
    at: words(
      'Filled: ',
      {
        q1: '2.6% tenants in this fifth, times 33.3%',
        q2: '2.3% tenants in this fifth, times 22.7%',
        q3: '2.4% tenants in this fifth, times 20.4%',
        q4: '2.4% tenants in this fifth, times 16.5%',
        q5: '2.3% tenants in this fifth, times 12.0%',
      },
      ' of spending',
    ),
  }),
  YEM: shared,
  ZAF: list.of({ q1: 0.0895, q2: 0.0538, q3: 0.052, q4: 0.0414, q5: 0.0285 }, 2011, {
    at: words(
      'Filled: ',
      {
        q1: '26.9% tenants in this fifth, times 33.3%',
        q2: '23.7% tenants in this fifth, times 22.7%',
        q3: '25.5% tenants in this fifth, times 20.4%',
        q4: '25.0% tenants in this fifth, times 16.5%',
        q5: '23.8% tenants in this fifth, times 12.0%',
      },
      ' of spending',
    ),
  }),
  ZMB: list.of({ q1: 0.0788, q2: 0.0474, q3: 0.0457, q4: 0.0365, q5: 0.025 }, 2010, {
    at: words(
      'Filled: ',
      {
        q1: '23.7% tenants in this fifth, times 33.3%',
        q2: '20.9% tenants in this fifth, times 22.7%',
        q3: '22.5% tenants in this fifth, times 20.4%',
        q4: '22.0% tenants in this fifth, times 16.5%',
        q5: '20.9% tenants in this fifth, times 12.0%',
      },
      ' of spending',
    ),
  }),
  ZWE: list.of({ q1: 0.0798, q2: 0.0479, q3: 0.0463, q4: 0.0369, q5: 0.0254 }, 2002, {
    at: words(
      'Filled: ',
      {
        q1: '24.0% tenants in this fifth, times 33.3%',
        q2: '21.1% tenants in this fifth, times 22.7%',
        q3: '22.7% tenants in this fifth, times 20.4%',
        q4: '22.3% tenants in this fifth, times 16.5%',
        q5: '21.2% tenants in this fifth, times 12.0%',
      },
      ' of spending',
    ),
  }),
  ABW: list.of({ q1: 0.138, q2: 0.0785, q3: 0.0584, q4: 0.0371, q5: 0.0204 }, 2010, {
    at: words(
      'Filled: ',
      {
        q1: '41.5% tenants in this fifth, times 33.3%',
        q2: '34.6% tenants in this fifth, times 22.7%',
        q3: '28.7% tenants in this fifth, times 20.4%',
        q4: '22.5% tenants in this fifth, times 16.5%',
        q5: '17.0% tenants in this fifth, times 12.0%',
      },
      ' of spending',
    ),
  }),
  AIA: list.of({ q1: 0.1272, q2: 0.0764, q3: 0.0738, q4: 0.0588, q5: 0.0404 }, 2011, {
    at: words(
      'Filled: ',
      {
        q1: '38.2% tenants in this fifth, times 33.3%',
        q2: '33.7% tenants in this fifth, times 22.7%',
        q3: '36.3% tenants in this fifth, times 20.4%',
        q4: '35.6% tenants in this fifth, times 16.5%',
        q5: '33.7% tenants in this fifth, times 12.0%',
      },
      ' of spending',
    ),
  }),
  ALA: list.of({ q1: 0.1046, q2: 0.0629, q3: 0.0607, q4: 0.0484, q5: 0.0333 }, 2020, {
    at: words(
      'Filled: ',
      {
        q1: '31.4% tenants in this fifth, times 33.3%',
        q2: '27.7% tenants in this fifth, times 22.7%',
        q3: '29.8% tenants in this fifth, times 20.4%',
        q4: '29.3% tenants in this fifth, times 16.5%',
        q5: '27.8% tenants in this fifth, times 12.0%',
      },
      ' of spending',
    ),
  }),
  ATG: list.of({ q1: 0.1588, q2: 0.0903, q3: 0.0672, q4: 0.0427, q5: 0.0234 }, 2001, {
    at: words(
      'Filled: ',
      {
        q1: '47.7% tenants in this fifth, times 33.3%',
        q2: '39.8% tenants in this fifth, times 22.7%',
        q3: '33.0% tenants in this fifth, times 20.4%',
        q4: '25.8% tenants in this fifth, times 16.5%',
        q5: '19.5% tenants in this fifth, times 12.0%',
      },
      ' of spending',
    ),
  }),
  BMU: list.of({ q1: 0.2271, q2: 0.1292, q3: 0.0961, q4: 0.0611, q5: 0.0335 }, 2016, {
    at: words(
      'Filled: ',
      {
        q1: '68.3% tenants in this fifth, times 33.3%',
        q2: '56.9% tenants in this fifth, times 22.7%',
        q3: '47.2% tenants in this fifth, times 20.4%',
        q4: '36.9% tenants in this fifth, times 16.5%',
        q5: '28.0% tenants in this fifth, times 12.0%',
      },
      ' of spending',
    ),
  }),
  COK: list.of({ q1: 0.0608, q2: 0.0365, q3: 0.0353, q4: 0.0281, q5: 0.0193 }, 2011, {
    at: words(
      'Filled: ',
      {
        q1: '18.3% tenants in this fifth, times 33.3%',
        q2: '16.1% tenants in this fifth, times 22.7%',
        q3: '17.3% tenants in this fifth, times 20.4%',
        q4: '17.0% tenants in this fifth, times 16.5%',
        q5: '16.1% tenants in this fifth, times 12.0%',
      },
      ' of spending',
    ),
  }),
  CYM: list.of({ q1: 0.2515, q2: 0.1431, q3: 0.1064, q4: 0.0677, q5: 0.0371 }, 2021, {
    at: words(
      'Filled: ',
      {
        q1: '75.6% tenants in this fifth, times 33.3%',
        q2: '63.0% tenants in this fifth, times 22.7%',
        q3: '52.3% tenants in this fifth, times 20.4%',
        q4: '40.9% tenants in this fifth, times 16.5%',
        q5: '31.0% tenants in this fifth, times 12.0%',
      },
      ' of spending',
    ),
  }),
  GGY: list.of({ q1: 0.1161, q2: 0.0661, q3: 0.0491, q4: 0.0312, q5: 0.0171 }, 2016, {
    at: words(
      'Filled: ',
      {
        q1: '34.9% tenants in this fifth, times 33.3%',
        q2: '29.1% tenants in this fifth, times 22.7%',
        q3: '24.1% tenants in this fifth, times 20.4%',
        q4: '18.9% tenants in this fifth, times 16.5%',
        q5: '14.3% tenants in this fifth, times 12.0%',
      },
      ' of spending',
    ),
  }),
  KIR: list.of({ q1: 0.0301, q2: 0.0181, q3: 0.0175, q4: 0.0139, q5: 0.0096 }, 2015, {
    at: words(
      'Filled: ',
      {
        q1: '9.1% tenants in this fifth, times 33.3%',
        q2: '8.0% tenants in this fifth, times 22.7%',
        q3: '8.6% tenants in this fifth, times 20.4%',
        q4: '8.4% tenants in this fifth, times 16.5%',
        q5: '8.0% tenants in this fifth, times 12.0%',
      },
      ' of spending',
    ),
  }),
  LIE: list.of({ q1: 0.2472, q2: 0.1407, q3: 0.1046, q4: 0.0665, q5: 0.0365 }, 2020, {
    at: words(
      'Filled: ',
      {
        q1: '74.3% tenants in this fifth, times 33.3%',
        q2: '62.0% tenants in this fifth, times 22.7%',
        q3: '51.4% tenants in this fifth, times 20.4%',
        q4: '40.2% tenants in this fifth, times 16.5%',
        q5: '30.4% tenants in this fifth, times 12.0%',
      },
      ' of spending',
    ),
  }),
  MAF: list.of({ q1: 0.191, q2: 0.1409, q3: 0.1361, q4: 0.1085, q5: 0.0745 }, 2021, {
    at: words(
      'Filled: ',
      {
        q1: '70.5% tenants in this fifth, times 33.3%',
        q2: '62.1% tenants in this fifth, times 22.7%',
        q3: '66.9% tenants in this fifth, times 20.4%',
        q4: '65.6% tenants in this fifth, times 16.5%',
        q5: '62.2% tenants in this fifth, times 12.0%',
      },
      ' of spending',
    ),
    note: {
      q1: 'Cut to all that this fifth spends on rent, with the rent that owners save.',
      rest: '',
    },
  }),
  MCO: list.of({ q1: 0.271, q2: 0.1751, q3: 0.1302, q4: 0.0828, q5: 0.0454 }, 2016, {
    at: words(
      'Filled: ',
      {
        q1: '92.5% tenants in this fifth, times 33.3%',
        q2: '77.1% tenants in this fifth, times 22.7%',
        q3: '63.9% tenants in this fifth, times 20.4%',
        q4: '50.0% tenants in this fifth, times 16.5%',
        q5: '37.9% tenants in this fifth, times 12.0%',
      },
      ' of spending',
    ),
    note: {
      q1: 'Cut to all that this fifth spends on rent, with the rent that owners save.',
      rest: '',
    },
  }),
  NIU: list.of({ q1: 0.0578, q2: 0.0329, q3: 0.0245, q4: 0.0156, q5: 0.0085 }, 2017, {
    at: words(
      'Filled: ',
      {
        q1: '17.4% tenants in this fifth, times 33.3%',
        q2: '14.5% tenants in this fifth, times 22.7%',
        q3: '12.0% tenants in this fifth, times 20.4%',
        q4: '9.4% tenants in this fifth, times 16.5%',
        q5: '7.1% tenants in this fifth, times 12.0%',
      },
      ' of spending',
    ),
  }),
  SPM: list.of({ q1: 0.0923, q2: 0.0526, q3: 0.0391, q4: 0.0248, q5: 0.0136 }, 2021, {
    at: words(
      'Filled: ',
      {
        q1: '27.8% tenants in this fifth, times 33.3%',
        q2: '23.1% tenants in this fifth, times 22.7%',
        q3: '19.2% tenants in this fifth, times 20.4%',
        q4: '15.0% tenants in this fifth, times 16.5%',
        q5: '11.4% tenants in this fifth, times 12.0%',
      },
      ' of spending',
    ),
  }),
  SXM: list.of({ q1: 0.191, q2: 0.1306, q3: 0.1262, q4: 0.1006, q5: 0.0691 }, 2011, {
    at: words(
      'Filled: ',
      {
        q1: '65.3% tenants in this fifth, times 33.3%',
        q2: '57.5% tenants in this fifth, times 22.7%',
        q3: '62.0% tenants in this fifth, times 20.4%',
        q4: '60.8% tenants in this fifth, times 16.5%',
        q5: '57.7% tenants in this fifth, times 12.0%',
      },
      ' of spending',
    ),
    note: {
      q1: 'Cut to all that this fifth spends on rent, with the rent that owners save.',
      rest: '',
    },
  }),
  SYC: list.of({ q1: 0.0932, q2: 0.053, q3: 0.0394, q4: 0.0251, q5: 0.0137 }, 2010, {
    at: words(
      'Filled: ',
      {
        q1: '28.0% tenants in this fifth, times 33.3%',
        q2: '23.4% tenants in this fifth, times 22.7%',
        q3: '19.4% tenants in this fifth, times 20.4%',
        q4: '15.2% tenants in this fifth, times 16.5%',
        q5: '11.5% tenants in this fifth, times 12.0%',
      },
      ' of spending',
    ),
  }),
} satisfies ByCountry;
