/** What the state takes in minus what it spends. */
import { asEstimated, middle } from '../../kit/estimate';
import { estimated } from '../../kit/number';
import * as method from '../../methods';
import * as note from '../../notes';
import * as from from '../../sources';
import type { ByCountry } from '../../kit/estimate';

const americasUpperMiddleIncome = asEstimated(
  middle('government_balance', 'of GDP', [''], (value, where) =>
    estimated(value, method.fillMedian, from.ourFill.at(where, 2025, note.governmentBalance)),
  ),
);

export const balance = {
  CUB: americasUpperMiddleIncome,
  GUM: americasUpperMiddleIncome,
  NCL: americasUpperMiddleIncome,
  PSE: americasUpperMiddleIncome,
  PYF: americasUpperMiddleIncome,
} satisfies ByCountry;
