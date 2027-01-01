/** Public spending on health. */
import { asEstimated, middle } from '../../kit/estimate';
import { estimated } from '../../kit/number';
import * as method from '../../methods';
import * as note from '../../notes';
import * as from from '../../sources';
import type { ByCountry } from '../../kit/estimate';

const asiaAndThePacificHighIncome = asEstimated(
  middle('health_spending', 'of GDP', [''], (value, where) =>
    estimated(value, method.fillMedian, from.ourFill.at(where, 2025, note.healthSpending)),
  ),
);

export const onHealth = {
  GUM: asiaAndThePacificHighIncome,
  HKG: asiaAndThePacificHighIncome,
  MAC: asiaAndThePacificHighIncome,
  NCL: asiaAndThePacificHighIncome,
  PRI: asiaAndThePacificHighIncome,
  PYF: asiaAndThePacificHighIncome,
  TWN: asiaAndThePacificHighIncome,
} satisfies ByCountry;
