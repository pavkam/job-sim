/** All taxes and social contributions. */
import { asEstimated, middle } from '../../kit/estimate';
import { estimated, noneKnown } from '../../kit/number';
import { guesses } from '../../kit/series';
import * as method from '../../methods';
import * as note from '../../notes';
import * as from from '../../sources';
import type { ByCountry } from '../../kit/estimate';

const list = guesses(
  'of GDP',
  from.imfWorld,
  'IMF WoRLD, sector S13, 2024: taxes G11 + social contributions estimated as 29% of taxes, the median of the countries in the same coverage that publish them, at most the revenue besides taxes, 23.52% of GDP; over IMF WoRLD revenue G1 2024 (27.82% of GDP): 84.5% of the state income; times the state income of the WEO, 25.76% of GDP ({year})',
  {
    error: noneKnown,
    note: 'In the coverage the IMF uses for this country: the central government. The IMF publishes no social contributions for this country: they are estimated',
    method: method.stateTaxCoverage,
  },
);

const asiaAndThePacificHighIncome = asEstimated(
  middle('tax_revenue', 'of GDP', [''], (value, where) =>
    estimated(value, method.fillMedian, from.ourFill.at(where, 2025, note.taxRevenue)),
  ),
);

export const income = {
  ARE: list.of(0.217752, 2025, {
    note: 'In the coverage the IMF uses for this country: the whole state. The IMF publishes no social contributions for this country: they are estimated',
  }),
  BRN: list.of(0.0539397, 2025, {
    at: 'IMF WoRLD, sector S1311MIXED, 2024: taxes G11 + social contributions estimated as 0% of taxes, the median of the countries in the same coverage that publish them, at most the revenue besides taxes, 6.07% of GDP; over IMF WoRLD revenue G1 2024 (17.10% of GDP): 35.5% of the state income; times the state income of the WEO, 15.18% of GDP (2025)',
  }),
  GUM: asiaAndThePacificHighIncome,
  NCL: asiaAndThePacificHighIncome,
  PRI: asiaAndThePacificHighIncome,
  PSE: asiaAndThePacificHighIncome,
  PYF: asiaAndThePacificHighIncome,
  TKM: list.of(0.142093, 2025, {
    at: 'IMF WoRLD, sector S13, 2024: taxes G11 + social contributions estimated as 29% of taxes, the median of the countries in the same coverage that publish them, at most the revenue besides taxes, 14.44% of GDP; over IMF WoRLD revenue G1 2024 (14.44% of GDP): 100.0% of the state income; times the state income of the WEO, 14.21% of GDP (2025)',
    note: 'In the coverage the IMF uses for this country: the whole state. The IMF publishes no social contributions for this country: they are estimated. Taxes are all the income: capped at it',
  }),
  ZWE: list.of(0.128299, 2025, {
    at: 'IMF WoRLD, sector S1311MIXED, 2024: taxes G11 + social contributions estimated as 0% of taxes, the median of the countries in the same coverage that publish them, at most the revenue besides taxes, 11.59% of GDP; over IMF WoRLD revenue G1 2024 (12.94% of GDP): 89.6% of the state income; times the state income of the WEO, 14.32% of GDP (2025)',
  }),
  FSM: list.of(0.19727, 2025, {
    at: 'IMF WoRLD, sector S13, 2024: taxes G11 + social contributions estimated as 29% of taxes, the median of the countries in the same coverage that publish them, at most the revenue besides taxes, 21.27% of GDP; over IMF WoRLD revenue G1 2024 (64.67% of GDP): 32.9% of the state income; times the state income of the WEO, 59.99% of GDP (2025)',
    note: 'In the coverage the IMF uses for this country: the whole state. The IMF publishes no social contributions for this country: they are estimated',
  }),
  SMR: list.of(0.0940998, 2025, {
    at: 'IMF WoRLD, sector S1311MIXED, 2024: taxes G11 + social contributions estimated as 0% of taxes, the median of the countries in the same coverage that publish them, at most the revenue besides taxes, 17.62% of GDP; over IMF WoRLD revenue G1 2024 (40.48% of GDP): 43.5% of the state income; times the state income of the WEO, 21.62% of GDP (2025)',
  }),
} satisfies ByCountry;
