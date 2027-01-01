/** Average yearly interest the state pays on its debt. */
import { asEstimated, middle } from '../../kit/estimate';
import { estimated } from '../../kit/number';
import * as method from '../../methods';
import * as note from '../../notes';
import * as from from '../../sources';
import type { ByCountry } from '../../kit/estimate';

const americasUpperMiddleIncome = asEstimated(
  middle('interest_rate_debt', 'share', [''], (value, where) =>
    estimated(value, method.fillMedian, from.ourFill.at(where, 2025, note.interestRateDebt)),
  ),
);

export const interestPaid = {
  CUB: americasUpperMiddleIncome,
  GUM: americasUpperMiddleIncome,
  HKG: americasUpperMiddleIncome,
  KWT: americasUpperMiddleIncome,
  MAC: americasUpperMiddleIncome,
  NCL: americasUpperMiddleIncome,
  PSE: americasUpperMiddleIncome,
  PYF: americasUpperMiddleIncome,
  SOM: americasUpperMiddleIncome,
  TKM: americasUpperMiddleIncome,
  TWN: americasUpperMiddleIncome,
  VEN: americasUpperMiddleIncome,
  YEM: americasUpperMiddleIncome,
} satisfies ByCountry;
