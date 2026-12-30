/** Share of all income, by tenth of the people, and of the top 1%. */
import { TENTHS } from '../../kit/names';
import { noneKnown } from '../../kit/number';
import { guesses } from '../../kit/series';
import { row } from '../../kit/table';
import * as method from '../../methods';
import * as from from '../../sources';
import type { ByCountry } from '../../kit/estimate';

const list = guesses(
  'share',
  from.ourFill,
  'Median of 4 countries: Asia and the Pacific, High income',
  {
    error: noneKnown,
    note: 'Estimated, not measured; donors have values from different years, reference year {year}',
    method: method.fillMedian,
  },
);

const americasUpperMiddleIncome = list.of(
  row(TENTHS)([
    0.020392, 0.0345324, 0.0444059, 0.0538328, 0.0644505, 0.076904, 0.093674, 0.118581, 0.160357,
    0.33287,
  ]),
  2025,
  { at: 'Median of 14 countries: Americas, Upper-middle income' },
);
const highIncome = list.of(
  row(TENTHS)([
    0.0283795, 0.0462294, 0.0580626, 0.0687926, 0.0792218, 0.0914561, 0.104392, 0.122042, 0.150622,
    0.250802,
  ]),
  2025,
  { at: 'Median of 49 countries: High income' },
);
const americasHighIncome = list.of(
  row(TENTHS)([
    0.0213427, 0.0340681, 0.0448898, 0.056012, 0.0685371, 0.0831663, 0.100401, 0.122044, 0.161423,
    0.308116,
  ]),
  2025,
  { at: 'Median of 9 countries: Americas, High income' },
);
const asiaAndThePacificHighIncome = list.of(
  row(TENTHS)([
    0.0271598, 0.0457005, 0.0573261, 0.0674484, 0.0776709, 0.089998, 0.104781, 0.124223, 0.153438,
    0.252255,
  ]),
  2025,
);

export const income = {
  AFG: list.of(
    row(TENTHS)([
      0.0294589, 0.0427856, 0.0518036, 0.0609218, 0.0712425, 0.0824649, 0.0962926, 0.117134,
      0.152004, 0.295892,
    ]),
    2025,
    { at: 'Median of 21 countries: Low income' },
  ),
  ARG: americasUpperMiddleIncome,
  BHR: highIncome,
  BHS: americasHighIncome,
  BRN: asiaAndThePacificHighIncome,
  CUB: americasUpperMiddleIncome,
  GUM: asiaAndThePacificHighIncome,
  HKG: asiaAndThePacificHighIncome,
  KHM: list.of(
    row(TENTHS)([
      0.0364938, 0.0506107, 0.0601722, 0.0687325, 0.0789948, 0.0887565, 0.100671, 0.118042,
      0.146276, 0.251252,
    ]),
    2025,
    { at: 'Median of 12 countries: Asia and the Pacific, Lower-middle income' },
  ),
  KWT: highIncome,
  LBY: list.of(
    row(TENTHS)([
      0.0224584, 0.0381993, 0.0481251, 0.0585522, 0.0696812, 0.0830158, 0.096551, 0.11931, 0.164628,
      0.299479,
    ]),
    2025,
    { at: 'Median of 7 countries: Africa, Upper-middle income' },
  ),
  MAC: asiaAndThePacificHighIncome,
  NCL: asiaAndThePacificHighIncome,
  NZL: asiaAndThePacificHighIncome,
  OMN: highIncome,
  PRI: americasHighIncome,
  PYF: asiaAndThePacificHighIncome,
  SAU: highIncome,
  SGP: asiaAndThePacificHighIncome,
  SOM: list.of(
    row(TENTHS)([
      0.0293911, 0.0425318, 0.0510583, 0.0604875, 0.0712208, 0.0825559, 0.0961982, 0.117264,
      0.152172, 0.297121,
    ]),
    2025,
    { at: 'Median of 19 countries: Africa, Low income' },
  ),
  TWN: asiaAndThePacificHighIncome,
  VCT: americasUpperMiddleIncome,
} satisfies ByCountry;
