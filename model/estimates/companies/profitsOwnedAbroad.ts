/** Share of the profits of companies here that belongs to owners abroad. */
import { noneKnown } from '../../kit/number';
import { guesses } from '../../kit/series';
import * as method from '../../methods';
import * as note from '../../notes';
import * as from from '../../sources';
import type { ByCountry } from '../../kit/estimate';

const listImfPayments = guesses(
  'share',
  from.imfPayments,
  'median of the 50 countries of high income with a measured share',
  { error: noneKnown, note: note.profitOwnedAbroad2, method: method.profitOwnedAbroadFill },
);
const listImfPaymentsProfitOwnedAbroadIncome = guesses(
  'share',
  from.imfPayments,
  'IMF BOP, debit: IN1 (all primary income paid abroad), 2021, 2022, {year}, 0.0557 of GDP, times 0.6341, the median equity part of it in 61 countries of high income; over GDP times one minus the labour share (0.6679 of GDP)',
  { error: noneKnown, note: note.profitOwnedAbroad3, method: method.profitOwnedAbroadIncome },
);

const shared = listImfPayments.of(0.0255, 2023, {
  at: 'median of the 15 countries of low income with a measured share',
});
const shared2 = listImfPayments.of(0.0314, 2023, {
  at: 'median of the 41 countries of lower-middle income with a measured share',
});
const shared3 = listImfPayments.of(0.0601, 2023, {
  at: 'median of the 45 countries of upper-middle income with a measured share',
});

export const profitsOwnedAbroad = {
  AFG: shared,
  ARE: listImfPayments.of(0.1167, 2023),
  BRB: listImfPayments.of(0.1167, 2023),
  BRN: listImfPaymentsProfitOwnedAbroadIncome.of(0.0529, 2023),
  CHN: listImfPaymentsProfitOwnedAbroadIncome.of(0.0308, 2023, {
    at: 'IMF BOP, debit: IN1 (all primary income paid abroad), 2021, 2022, 2023, 0.0239 of GDP, times 0.628, the median equity part of it in 48 countries of upper-middle income; over GDP times one minus the labour share (0.4877 of GDP)',
  }),
  COG: shared2,
  CUB: shared3,
  ETH: listImfPaymentsProfitOwnedAbroadIncome.of(0.0036, 2023, {
    at: 'IMF BOP, debit: IN1 (all primary income paid abroad), 2021, 2022, 2023, 0.004 of GDP, times 0.5493, the median equity part of it in 15 countries of low income; over GDP times one minus the labour share (0.6148 of GDP)',
  }),
  GAB: shared3,
  GUM: listImfPayments.of(0.1167, 2023),
  HTI: listImfPaymentsProfitOwnedAbroadIncome.of(0.0017, 2023, {
    at: 'IMF BOP, debit: IN1 (all primary income paid abroad), 2021, 2022, 2023, 0.0014 of GDP, times 0.5715, the median equity part of it in 41 countries of lower-middle income; over GDP times one minus the labour share (0.4782 of GDP)',
  }),
  IRN: shared3,
  JAM: listImfPaymentsProfitOwnedAbroadIncome.of(0.0586, 2023, {
    at: 'IMF BOP, debit: IN1 (all primary income paid abroad), 2021, 2022, 2023, 0.0435 of GDP, times 0.628, the median equity part of it in 48 countries of upper-middle income; over GDP times one minus the labour share (0.4655 of GDP)',
  }),
  MMR: shared2,
  NCL: listImfPayments.of(0.1167, 2023),
  PRI: listImfPayments.of(0.1167, 2023),
  PSE: shared2,
  PYF: listImfPayments.of(0.1167, 2023),
  QAT: listImfPaymentsProfitOwnedAbroadIncome.of(0.081, 2023, {
    at: 'IMF BOP, debit: IN1 (all primary income paid abroad), 2021, 2022, 2023, 0.0923 of GDP, times 0.6341, the median equity part of it in 61 countries of high income; over GDP times one minus the labour share (0.7224 of GDP)',
  }),
  RUS: listImfPaymentsProfitOwnedAbroadIncome.of(0.0541, 2023, {
    at: 'IMF BOP, debit: IN1 (all primary income paid abroad), 2021, 2022, 2023, 0.0441 of GDP, times 0.6341, the median equity part of it in 61 countries of high income; over GDP times one minus the labour share (0.5169 of GDP)',
  }),
  SAU: listImfPaymentsProfitOwnedAbroadIncome.of(0.0155, 2023, {
    at: 'IMF BOP, debit: IN1 (all primary income paid abroad), 2021, 2022, 2023, 0.017 of GDP, times 0.6341, the median equity part of it in 61 countries of high income; over GDP times one minus the labour share (0.6977 of GDP)',
  }),
  SGP: listImfPaymentsProfitOwnedAbroadIncome.of(0.5795, 2023, {
    at: 'IMF BOP, debit: IN1 (all primary income paid abroad), 2021, 2022, 2023, 0.519 of GDP, times 0.6341, the median equity part of it in 61 countries of high income; over GDP times one minus the labour share (0.5678 of GDP)',
  }),
  SOM: shared,
  TCD: shared,
  TGO: shared2,
  TKM: shared3,
  TWN: listImfPayments.of(0.1167, 2023),
  VNM: listImfPaymentsProfitOwnedAbroadIncome.of(0.0656, 2023, {
    at: 'IMF BOP, debit: IN1 (all primary income paid abroad), 2021, 2022, 2023, 0.055 of GDP, times 0.628, the median equity part of it in 48 countries of upper-middle income; over GDP times one minus the labour share (0.5268 of GDP)',
  }),
  YEM: shared,
} satisfies ByCountry;
