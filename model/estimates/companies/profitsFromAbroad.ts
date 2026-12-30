/** Profits that owners here get from companies abroad, as a share of GDP. */
import { noneKnown } from '../../kit/number';
import { guesses } from '../../kit/series';
import * as method from '../../methods';
import * as note from '../../notes';
import * as from from '../../sources';
import type { ByCountry } from '../../kit/estimate';

const listImfPayments = guesses(
  'of GDP',
  from.imfPayments,
  'median of the 58 countries with a measured share, High income',
  { error: noneKnown, note: note.profitReceivedAbroad2, method: method.profitReceivedAbroadFill },
);
const listImfPaymentsProfitReceivedAbroadIncome = guesses(
  'of GDP',
  from.imfPayments,
  'IMF BOP, credit (CD_T): IN1 (primary income), 2021, 2022, {year}, over GDP, times 0.477, the median equity part of primary income received in High income countries',
  { error: noneKnown, note: note.profitReceivedAbroad3, method: method.profitReceivedAbroadIncome },
);

const lowIncome = listImfPayments.of(0, 2023, {
  at: 'median of the 15 countries with a measured share, Low income',
});
const lowerMiddleIncome = listImfPayments.of(0.0007, 2023, {
  at: 'median of the 38 countries with a measured share, Lower-middle income',
});
const upperMiddleIncome = listImfPayments.of(0.0017, 2023, {
  at: 'median of the 48 countries with a measured share, Upper-middle income',
});
const lowerMiddleIncome2 = listImfPaymentsProfitReceivedAbroadIncome.of(0.0002, 2023, {
  at: 'IMF BOP, credit (CD_T): IN1 (primary income), 2021, 2022, 2023, over GDP, times 0.076, the median equity part of primary income received in Lower-middle income countries',
});

export const profitsFromAbroad = {
  AFG: lowIncome,
  ARE: listImfPayments.of(0.0272, 2023),
  BHS: listImfPaymentsProfitReceivedAbroadIncome.of(0.0019, 2023),
  BRB: listImfPayments.of(0.0272, 2023),
  BRN: listImfPaymentsProfitReceivedAbroadIncome.of(0.0256, 2023),
  CHN: listImfPaymentsProfitReceivedAbroadIncome.of(0.0021, 2023, {
    at: 'IMF BOP, credit (CD_T): IN1 (primary income), 2021, 2022, 2023, over GDP, times 0.129, the median equity part of primary income received in Upper-middle income countries',
  }),
  COG: lowerMiddleIncome,
  COM: listImfPaymentsProfitReceivedAbroadIncome.of(0.0007, 2023, {
    at: 'IMF BOP, credit (CD_T): IN1 (primary income), 2021, 2022, 2023, over GDP, times 0.076, the median equity part of primary income received in Lower-middle income countries',
  }),
  CUB: upperMiddleIncome,
  DJI: listImfPaymentsProfitReceivedAbroadIncome.of(0.0042, 2023, {
    at: 'IMF BOP, credit (CD_T): IN1 (primary income), 2021, 2022, 2023, over GDP, times 0.076, the median equity part of primary income received in Lower-middle income countries',
  }),
  GAB: upperMiddleIncome,
  GUM: listImfPayments.of(0.0272, 2023),
  GUY: listImfPaymentsProfitReceivedAbroadIncome.of(0.0031, 2023),
  HTI: lowerMiddleIncome2,
  IRN: upperMiddleIncome,
  JAM: listImfPaymentsProfitReceivedAbroadIncome.of(0.0032, 2023, {
    at: 'IMF BOP, credit (CD_T): IN1 (primary income), 2021, 2022, 2023, over GDP, times 0.129, the median equity part of primary income received in Upper-middle income countries',
  }),
  JOR: listImfPaymentsProfitReceivedAbroadIncome.of(0.0031, 2023, {
    at: 'IMF BOP, credit (CD_T): IN1 (primary income), 2021, 2022, 2023, over GDP, times 0.129, the median equity part of primary income received in Upper-middle income countries',
  }),
  LSO: listImfPaymentsProfitReceivedAbroadIncome.of(0.0188, 2023, {
    at: 'IMF BOP, credit (CD_T): IN1 (primary income), 2021, 2022, 2023, over GDP, times 0.076, the median equity part of primary income received in Lower-middle income countries',
  }),
  MMR: lowerMiddleIncome,
  MWI: listImfPaymentsProfitReceivedAbroadIncome.of(0, 2023, {
    at: 'IMF BOP, credit (CD_T): IN1 (primary income), 2021, 2022, 2023, over GDP, times 0.006, the median equity part of primary income received in Low income countries',
  }),
  NCL: listImfPayments.of(0.0272, 2023),
  PRI: listImfPayments.of(0.0272, 2023),
  PSE: lowerMiddleIncome,
  PYF: listImfPayments.of(0.0272, 2023),
  QAT: listImfPaymentsProfitReceivedAbroadIncome.of(0.0312, 2023),
  RUS: listImfPaymentsProfitReceivedAbroadIncome.of(0.012, 2023),
  SAU: listImfPaymentsProfitReceivedAbroadIncome.of(0.012, 2023),
  SGP: listImfPaymentsProfitReceivedAbroadIncome.of(0.1613, 2023),
  SOM: lowIncome,
  TCD: lowIncome,
  TGO: lowerMiddleIncome,
  TKM: upperMiddleIncome,
  TWN: listImfPayments.of(0.0272, 2023),
  TZA: lowerMiddleIncome2,
  VNM: listImfPaymentsProfitReceivedAbroadIncome.of(0.0008, 2023, {
    at: 'IMF BOP, credit (CD_T): IN1 (primary income), 2021, 2022, 2023, over GDP, times 0.129, the median equity part of primary income received in Upper-middle income countries',
  }),
  YEM: lowIncome,
  FRO: listImfPaymentsProfitReceivedAbroadIncome.of(0.0321, 2023),
  PLW: listImfPaymentsProfitReceivedAbroadIncome.of(0.045, 2023),
} satisfies ByCountry;
