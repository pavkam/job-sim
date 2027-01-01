/** Share of the unemployed who receive unemployment benefits. */
import { asEstimated, middle } from '../../kit/estimate';
import { estimated } from '../../kit/number';
import * as method from '../../methods';
import * as note from '../../notes';
import * as from from '../../sources';
import type { ByCountry } from '../../kit/estimate';

const americasHighIncome = asEstimated(
  middle('benefit_coverage', 'share', [''], (value, where) =>
    estimated(value, method.fillMedian, from.ourFill.at(where, 2025, note.benefitCoverage)),
  ),
);

export const benefitReaches = {
  CRI: americasHighIncome,
  GUM: americasHighIncome,
  ISL: americasHighIncome,
  MAR: americasHighIncome,
  PYF: americasHighIncome,
  TKM: americasHighIncome,
  TWN: americasHighIncome,
} satisfies ByCountry;
