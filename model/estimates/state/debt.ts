/** Debt of the state. */
import { asEstimated, middle } from '../../kit/estimate';
import { estimated } from '../../kit/number';
import * as method from '../../methods';
import * as note from '../../notes';
import * as from from '../../sources';
import type { ByCountry } from '../../kit/estimate';

const americasUpperMiddleIncome = asEstimated(
  middle('public_debt', 'of GDP', [''], (value, where) =>
    estimated(value, method.fillMedian, from.ourFill.at(where, 2025, note.publicDebt)),
  ),
);

export const debt = {
  CUB: americasUpperMiddleIncome,
  GUM: americasUpperMiddleIncome,
  MAC: americasUpperMiddleIncome,
  NCL: americasUpperMiddleIncome,
  PSE: americasUpperMiddleIncome,
  PYF: americasUpperMiddleIncome,
  SOM: americasUpperMiddleIncome,
  VEN: americasUpperMiddleIncome,
  YEM: americasUpperMiddleIncome,
} satisfies ByCountry;
