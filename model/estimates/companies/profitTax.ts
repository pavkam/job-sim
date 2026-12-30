/** The tax on company profits in the law, of the state, regions and towns together. */
import { noneKnown } from '../../kit/number';
import { guesses } from '../../kit/series';
import * as method from '../../methods';
import * as note from '../../notes';
import * as from from '../../sources';
import type { ByCountry } from '../../kit/estimate';

const list = guesses(
  'share',
  from.oecdProfitTaxLaw,
  'Median of 23 countries: Lower-middle income',
  { error: noneKnown, note: note.profitTaxRate, method: method.fillMedian },
);

const europeAndCentralAsiaUpperMiddleIncome = list.of(0.15, 2025, {
  at: 'Median of 12 countries: Europe and Central Asia, Upper-middle income',
});
const europeAndCentralAsiaHighIncome = list.of(0.21, 2025, {
  at: 'Median of 39 countries: Europe and Central Asia, High income',
});
const asiaAndThePacificUpperMiddleIncome = list.of(0.245, 2025, {
  at: 'Median of 12 countries: Asia and the Pacific, Upper-middle income',
});

export const profitTax = {
  AFG: list.of(0.263, 2025, { at: 'Median of 4 countries: Low income' }),
  BDI: list.of(0.263, 2025, { at: 'Median of 4 countries: Africa, Low income' }),
  BGD: list.of(0.28, 2025),
  BLR: europeAndCentralAsiaUpperMiddleIncome,
  BOL: list.of(0.28, 2025),
  BTN: list.of(0.28, 2025),
  COM: list.of(0.28, 2025, { at: 'Median of 17 countries: Africa, Lower-middle income' }),
  CUB: list.of(0.28, 2025, { at: 'Median of 16 countries: Americas, Upper-middle income' }),
  CYP: europeAndCentralAsiaHighIncome,
  DZA: list.of(0.22, 2025, { at: 'Median of 5 countries: Africa, Upper-middle income' }),
  ECU: list.of(0.28, 2025, { at: 'Median of 16 countries: Americas, Upper-middle income' }),
  ETH: list.of(0.263, 2025, { at: 'Median of 4 countries: Africa, Low income' }),
  GHA: list.of(0.28, 2025, { at: 'Median of 17 countries: Africa, Lower-middle income' }),
  GIN: list.of(0.28, 2025, { at: 'Median of 17 countries: Africa, Lower-middle income' }),
  GMB: list.of(0.263, 2025, { at: 'Median of 4 countries: Africa, Low income' }),
  GNB: list.of(0.263, 2025, { at: 'Median of 4 countries: Africa, Low income' }),
  GUM: list.of(0.23, 2025, { at: 'Median of 8 countries: Asia and the Pacific, High income' }),
  GUY: list.of(0.25, 2025, { at: 'Median of 18 countries: Americas, High income' }),
  IRN: asiaAndThePacificUpperMiddleIncome,
  IRQ: list.of(0.23, 2025, { at: 'Median of 46 countries: Upper-middle income' }),
  KGZ: list.of(0.28, 2025),
  KHM: list.of(0.28, 2025),
  LAO: list.of(0.28, 2025),
  LBN: list.of(0.28, 2025),
  LBY: list.of(0.22, 2025, { at: 'Median of 5 countries: Africa, Upper-middle income' }),
  LSO: list.of(0.28, 2025, { at: 'Median of 17 countries: Africa, Lower-middle income' }),
  MDG: list.of(0.263, 2025, { at: 'Median of 4 countries: Africa, Low income' }),
  MLI: list.of(0.263, 2025, { at: 'Median of 4 countries: Africa, Low income' }),
  MMR: list.of(0.28, 2025),
  MOZ: list.of(0.263, 2025, { at: 'Median of 4 countries: Africa, Low income' }),
  MWI: list.of(0.263, 2025, { at: 'Median of 4 countries: Africa, Low income' }),
  NCL: list.of(0.23, 2025, { at: 'Median of 8 countries: Asia and the Pacific, High income' }),
  NER: list.of(0.263, 2025, { at: 'Median of 4 countries: Africa, Low income' }),
  NIC: list.of(0.28, 2025),
  NPL: list.of(0.28, 2025),
  PRI: list.of(0.25, 2025, { at: 'Median of 18 countries: Americas, High income' }),
  PSE: list.of(0.28, 2025),
  PYF: list.of(0.23, 2025, { at: 'Median of 8 countries: Asia and the Pacific, High income' }),
  RUS: europeAndCentralAsiaHighIncome,
  RWA: list.of(0.263, 2025, { at: 'Median of 4 countries: Africa, Low income' }),
  SDN: list.of(0.263, 2025, { at: 'Median of 4 countries: Africa, Low income' }),
  SLB: list.of(0.28, 2025),
  SLV: list.of(0.28, 2025, { at: 'Median of 16 countries: Americas, Upper-middle income' }),
  SOM: list.of(0.263, 2025, { at: 'Median of 4 countries: Africa, Low income' }),
  STP: list.of(0.28, 2025, { at: 'Median of 17 countries: Africa, Lower-middle income' }),
  SUR: list.of(0.28, 2025, { at: 'Median of 16 countries: Americas, Upper-middle income' }),
  TCD: list.of(0.263, 2025, { at: 'Median of 4 countries: Africa, Low income' }),
  TJK: list.of(0.28, 2025),
  TKM: europeAndCentralAsiaUpperMiddleIncome,
  TLS: list.of(0.28, 2025),
  TON: asiaAndThePacificUpperMiddleIncome,
  TWN: list.of(0.23, 2025, { at: 'Median of 8 countries: Asia and the Pacific, High income' }),
  TZA: list.of(0.28, 2025, { at: 'Median of 17 countries: Africa, Lower-middle income' }),
  UGA: list.of(0.263, 2025, { at: 'Median of 4 countries: Africa, Low income' }),
  VEN: list.of(0.28, 2025),
  VUT: list.of(0.28, 2025),
  YEM: list.of(0.263, 2025, { at: 'Median of 4 countries: Low income' }),
  ZWE: list.of(0.28, 2025, { at: 'Median of 17 countries: Africa, Lower-middle income' }),
} satisfies ByCountry;
