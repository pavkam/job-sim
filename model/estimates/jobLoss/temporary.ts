/** Share of all employees whose job has an end date. */
import { noneKnown } from '../../kit/number';
import { guesses } from '../../kit/series';
import * as method from '../../methods';
import * as note from '../../notes';
import * as from from '../../sources';
import type { ByCountry } from '../../kit/estimate';

const list = guesses(
  'share',
  from.ilostatContracts,
  'Median of 19 countries: Africa, Lower-middle income',
  { error: noneKnown, note: note.temporaryShare, method: method.fillMedian },
);

const europeAndCentralAsiaUpperMiddleIncome = list.of(0.1127, 2025, {
  at: 'Median of 10 countries: Europe and Central Asia, Upper-middle income',
});
const asiaAndThePacificLowerMiddleIncome = list.of(0.3383, 2025, {
  at: 'Median of 10 countries: Asia and the Pacific, Lower-middle income',
});
const asiaAndThePacificUpperMiddleIncome = list.of(0.2299, 2025, {
  at: 'Median of 10 countries: Asia and the Pacific, Upper-middle income',
});

export const temporary = {
  AFG: list.of(0.356, 2025, { at: 'Median of 18 countries: Low income' }),
  AZE: europeAndCentralAsiaUpperMiddleIncome,
  BEN: list.of(0.3218, 2025),
  BHR: list.of(0.09715, 2025, { at: 'Median of 52 countries: High income' }),
  BLZ: list.of(0.2417, 2025, { at: 'Median of 12 countries: Americas, Upper-middle income' }),
  BRA: list.of(0.2417, 2025, { at: 'Median of 12 countries: Americas, Upper-middle income' }),
  BRB: list.of(0.1184, 2025, { at: 'Median of 9 countries: Americas, High income' }),
  BTN: asiaAndThePacificLowerMiddleIncome,
  CHN: asiaAndThePacificUpperMiddleIncome,
  COG: list.of(0.3218, 2025),
  CUB: list.of(0.2417, 2025, { at: 'Median of 12 countries: Americas, Upper-middle income' }),
  GIN: list.of(0.3218, 2025),
  GUM: list.of(0.1172, 2025, { at: 'Median of 8 countries: Asia and the Pacific, High income' }),
  HKG: list.of(0.1172, 2025, { at: 'Median of 8 countries: Asia and the Pacific, High income' }),
  HND: list.of(0.3362, 2025, { at: 'Median of 34 countries: Lower-middle income' }),
  IRN: asiaAndThePacificUpperMiddleIncome,
  KAZ: europeAndCentralAsiaUpperMiddleIncome,
  KWT: list.of(0.09715, 2025, { at: 'Median of 52 countries: High income' }),
  LBN: list.of(0.3362, 2025, { at: 'Median of 34 countries: Lower-middle income' }),
  LBY: list.of(0.1876, 2025, { at: 'Median of 7 countries: Africa, Upper-middle income' }),
  LCA: list.of(0.2417, 2025, { at: 'Median of 12 countries: Americas, Upper-middle income' }),
  MAC: list.of(0.1172, 2025, { at: 'Median of 8 countries: Asia and the Pacific, High income' }),
  MAR: list.of(0.3218, 2025),
  MYS: asiaAndThePacificUpperMiddleIncome,
  OMN: list.of(0.09715, 2025, { at: 'Median of 52 countries: High income' }),
  PNG: asiaAndThePacificLowerMiddleIncome,
  PRI: list.of(0.1184, 2025, { at: 'Median of 9 countries: Americas, High income' }),
  PYF: list.of(0.1172, 2025, { at: 'Median of 8 countries: Asia and the Pacific, High income' }),
  QAT: list.of(0.09715, 2025, { at: 'Median of 52 countries: High income' }),
  SAU: list.of(0.09715, 2025, { at: 'Median of 52 countries: High income' }),
  SLB: asiaAndThePacificLowerMiddleIncome,
  STP: list.of(0.3218, 2025),
  TCD: list.of(0.3596, 2025, { at: 'Median of 17 countries: Africa, Low income' }),
  THA: asiaAndThePacificUpperMiddleIncome,
  TJK: list.of(0.3362, 2025, { at: 'Median of 34 countries: Lower-middle income' }),
  TKM: europeAndCentralAsiaUpperMiddleIncome,
  TTO: list.of(0.1184, 2025, { at: 'Median of 9 countries: Americas, High income' }),
  TWN: list.of(0.1172, 2025, { at: 'Median of 8 countries: Asia and the Pacific, High income' }),
  UKR: europeAndCentralAsiaUpperMiddleIncome,
  UZB: list.of(0.3362, 2025, { at: 'Median of 34 countries: Lower-middle income' }),
  VCT: list.of(0.2417, 2025, { at: 'Median of 12 countries: Americas, Upper-middle income' }),
  VEN: list.of(0.3362, 2025, { at: 'Median of 34 countries: Lower-middle income' }),
} satisfies ByCountry;
