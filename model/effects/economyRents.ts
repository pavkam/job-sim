/** What studies found, or what we judge, each with its range. */
import { effect, type Effect } from '../kit/effect';
import * as from from '../sources';

export const economyRents: readonly Effect[] = [
  effect({
    id: 'rent_new_contract_income',
    cause: 'personal_income',
    outcome: 'rent_new_contracts',
    form: 'elasticity',
    default: 1,
    low: 0.32,
    high: 1.5,
    unit: '% change in the real rent of new contracts per 1% change in the real income of the people who live there, with the homes given',
    lagMonths: 0,
    appliesTo: 'WLD',
    locator:
      'Davis and Ortalo-Magne, abstract: "expenditure shares on housing are constant over time and across U.S. metropolitan statistical areas"; Albouy, Ehrlich and Liu, conclusion: "suggest that uncompensated own-price and income elasticities are close to two-thirds in absolute value"; section on time series: "imply an own-price elasticity of -0.55, an income elasticity of 0.61"; Louie, Mondragon and Wieland, "TABLE A21 Median Rent Growth and Change in Commuting Times (2000-2020) Panel A. Real Rent Growth (Annualized %)", row Income Growth: 0.315 0.332 0.316 0.375',
    confidence: 'low',
    note: 'Where the number of homes is given, rent has to move until people want just these homes: by the income elasticity of demand for homes over its price elasticity. If households spend a fixed part of their income on homes, that is 1. Albouy and others disagree with the fixed part, but find both elasticities near two thirds, which gives 1 again (1.1 over time). Low: across cities of the USA rents rose by only 0.32 to 0.38% per 1% more income over 20 years, but there homes were built and people moved, so it is a floor. High: ours, for demand that hardly answers the price (0.83 over 0.57, from the second set of values in Albouy and others). A loss that people take for passing should move rents less.',
    sources: [from.davisOrtaloMagne2011, from.albouy2016, from.louie2025],
  }),
  effect({
    id: 'rent_average_follows_new',
    cause: 'rent_new_contracts',
    outcome: 'rent_average',
    form: 'lag',
    default: 9,
    low: 9,
    high: 120,
    unit: 'months until the average rent of all tenants has followed the rent of new contracts',
    lagMonths: 9,
    appliesTo: 'WLD',
    locator:
      'Adams, Loewenstein, Montag and Verbrugge, results on Figure 3a: "the NTRR leads the ATRR by about three quarters, while it leads CPI rent by about four quarters"; ECB, Economic Bulletin 4/2019, box 5, footnote: "in Germany rents generally increase when tenants change, which occurs on average after a rental duration of approximately ten years"',
    confidence: 'low',
    note: 'Default and low: USA, where most contracts run for a year and are priced anew at their end, also for those who stay. High: Germany, where the rent moves mainly when the tenant changes. Better than one number for all is the share of tenants who move in a year (tenants_moved_share): where rents in running contracts are tied to an index or to the tenant, only that part of the average follows each year.',
    sources: [from.adams2023, from.ecbRents2019],
  }),
];
