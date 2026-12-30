/** Share of bank loans that are not being repaid. */
import { noneKnown } from '../../kit/number';
import { guesses } from '../../kit/series';
import * as method from '../../methods';
import * as from from '../../sources';
import type { ByCountry } from '../../kit/estimate';

const list = guesses('share', from.ourFill, 'Median of 16 countries: Africa, Lower-middle income', {
  error: noneKnown,
  note: 'Estimated, not measured; donors have values from different years, reference year {year}',
  method: method.fillMedian,
});

const asiaAndThePacificHighIncome = list.of(0.0130642, 2025, {
  at: 'Median of 7 countries: Asia and the Pacific, High income',
});
const asiaAndThePacificLowerMiddleIncome = list.of(0.054189, 2025, {
  at: 'Median of 9 countries: Asia and the Pacific, Lower-middle income',
});
const europeAndCentralAsiaUpperMiddleIncome = list.of(0.0254272, 2025, {
  at: 'Median of 13 countries: Europe and Central Asia, Upper-middle income',
});

export const badLoans = {
  BEN: list.of(0.0743036, 2025),
  BFA: list.of(0.0500913, 2025, { at: 'Median of 12 countries: Africa, Low income' }),
  BHR: list.of(0.020037, 2025, { at: 'Median of 58 countries: High income' }),
  BHS: list.of(0.023999, 2025, { at: 'Median of 11 countries: Americas, High income' }),
  CIV: list.of(0.0743036, 2025),
  CPV: list.of(0.0605529, 2025, { at: 'Median of 6 countries: Africa, Upper-middle income' }),
  CUB: list.of(0.0387755, 2025, { at: 'Median of 15 countries: Americas, Upper-middle income' }),
  EGY: list.of(0.0743036, 2025),
  GNB: list.of(0.0500913, 2025, { at: 'Median of 12 countries: Africa, Low income' }),
  GUM: asiaAndThePacificHighIncome,
  GUY: list.of(0.023999, 2025, { at: 'Median of 11 countries: Americas, High income' }),
  HTI: list.of(0.0656318, 2025, { at: 'Median of 33 countries: Lower-middle income' }),
  IRN: list.of(0.0345152, 2025, {
    at: 'Median of 13 countries: Asia and the Pacific, Upper-middle income',
  }),
  JAM: list.of(0.0387755, 2025, { at: 'Median of 15 countries: Americas, Upper-middle income' }),
  LAO: asiaAndThePacificLowerMiddleIncome,
  LBR: list.of(0.0500913, 2025, { at: 'Median of 12 countries: Africa, Low income' }),
  LBY: list.of(0.0605529, 2025, { at: 'Median of 6 countries: Africa, Upper-middle income' }),
  MLI: list.of(0.0500913, 2025, { at: 'Median of 12 countries: Africa, Low income' }),
  MMR: asiaAndThePacificLowerMiddleIncome,
  MRT: list.of(0.0743036, 2025),
  NCL: asiaAndThePacificHighIncome,
  NER: list.of(0.0500913, 2025, { at: 'Median of 12 countries: Africa, Low income' }),
  NZL: asiaAndThePacificHighIncome,
  OMN: list.of(0.020037, 2025, { at: 'Median of 58 countries: High income' }),
  PRI: list.of(0.023999, 2025, { at: 'Median of 11 countries: Americas, High income' }),
  PYF: asiaAndThePacificHighIncome,
  QAT: list.of(0.020037, 2025, { at: 'Median of 58 countries: High income' }),
  SDN: list.of(0.0500913, 2025, { at: 'Median of 12 countries: Africa, Low income' }),
  SEN: list.of(0.0743036, 2025),
  SLE: list.of(0.0500913, 2025, { at: 'Median of 12 countries: Africa, Low income' }),
  SRB: europeAndCentralAsiaUpperMiddleIncome,
  SUR: list.of(0.0387755, 2025, { at: 'Median of 15 countries: Americas, Upper-middle income' }),
  TGO: list.of(0.0743036, 2025),
  TKM: europeAndCentralAsiaUpperMiddleIncome,
  TLS: asiaAndThePacificLowerMiddleIncome,
  TUN: list.of(0.0743036, 2025),
  TWN: asiaAndThePacificHighIncome,
  VEN: list.of(0.0656318, 2025, { at: 'Median of 33 countries: Lower-middle income' }),
  YEM: list.of(0.0509546, 2025, { at: 'Median of 13 countries: Low income' }),
  ZWE: list.of(0.0743036, 2025),
} satisfies ByCountry;
