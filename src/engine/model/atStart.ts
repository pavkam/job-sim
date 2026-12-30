/** What a country's money and people come to before anything happens: the value that every series starts from, and what they share. */
import type { Country, IndicatorId, MetricId } from '../../contract';
import type { Effects } from './effects';
import { clamp, sumOf } from './numbers';
import type { Rules } from './rules';
import { societyStart } from './society';
import type { Start } from './start';
import { HOLDERS_HERE, holdersOf } from './stateDebt';

export function valuesAtStart(
  country: Country,
  start: Start,
  e: Rules,
  effects: Effects,
  fact: (indicator: IndicatorId, ...category: readonly string[]) => number,
  /** The rate of the bank that decides about this country's money, a share a year. */
  bankRate: number,
) {
  const { total, gdp: gdp0 } = start;
  const working0 = sumOf(start.jobs);
  const unemployed0 = start.onBenefits + start.noIncome;

  // Money before the shock
  const share = (indicator: IndicatorId): number => fact(indicator) * gdp0;
  const profits0 = gdp0 - start.labourIncome;
  /** Part of the profits that belongs to owners abroad. */
  const ownedAbroad = clamp(fact('profit_owned_abroad'), 0, 1);
  /** What owners at home get of the profits, against the countries in which that was measured. */
  const ownedHere = (1 - ownedAbroad) * e.perOwnedHere;
  const debts = {
    homes: share('mortgage_debt'),
    other: share('consumer_debt'),
    offices: share('office_loans'),
  };
  const allDebts = Math.max(1, debts.homes + debts.other + debts.offices);
  const stateSpending = share('government_spending');
  const stateIncome = stateSpending + share('government_balance');
  const { taxes } = start;
  const debtInterest = share('public_debt') * fact('interest_rate_debt');
  const heldAtStart = holdersOf(country);
  const taxOnPay = start.payTax.total;
  const taxOnSpending = taxes.consumption + taxes.trade;
  const policing = share('police_spending') + share('prison_spending');
  const societyAt = societyStart(fact, effects);
  const { gini0, distrust, unrest0 } = societyAt;
  const healthPerIll = (e.illCost * share('health_spending')) / fact('population');
  const vacancy0 = fact('office_vacancy');
  const base: Record<MetricId, number> = {
    employed: working0,
    unemploymentRate: unemployed0 / total,
    jobsLostShock: 0,
    jobsLostKnockOn: 0,
    jobsCreated: 0,
    averagePay: (start.labourIncome / working0) * start.payPart,
    labourIncome: start.labourIncome,
    informalIncome: 0,
    consumption: start.consumption,
    investment: start.investment,
    capacity: gdp0,
    gdp: gdp0,
    profits: profits0,
    taxRevenue: sumOf(Object.values(taxes)),
    taxOnPay,
    taxOnSpending,
    taxOnProfits: taxes.profit,
    otherStateIncome: stateIncome - taxOnPay - taxOnSpending - taxes.profit,
    welfareCost: share('welfare_spending'),
    healthCost: share('health_spending'),
    policingCost: policing,
    interestCost: debtInterest,
    interestHere:
      debtInterest * HOLDERS_HERE.reduce((sum, id) => sum + heldAtStart[id], 0) +
      share('public_debt') * heldAtStart.central_bank * bankRate,
    interestAbroad: debtInterest * heldAtStart.abroad,
    otherStateSpending:
      stateSpending -
      share('welfare_spending') -
      share('health_spending') -
      policing -
      debtInterest,
    policyCost: 0,
    budgetBalance: share('government_balance'),
    debtOwed: share('public_debt'),
    publicDebt: fact('public_debt'),
    crimeCost: share('business_crime_cost'),
    insuranceLosses: share('insured_theft_losses'),
    officeVacancy: vacancy0,
    mortgageDefaults: fact('mortgage_default_rate'),
    badLoans: fact('bad_loans'),
    bankLosses: e.bankLoss * fact('bad_loans') * allDebts,
    bankRescue: 0,
    housePrices: 1,
    gini: gini0,
    worry: 0,
    resentment: distrust,
    unrestChance: unrest0,
    unrestCost: unrest0 * e.unrestDamage * gdp0,
    infantDeaths: 0,
  };
  return {
    profits0,
    ownedAbroad,
    ownedHere,
    debts,
    allDebts,
    heldAtStart,
    taxOnPay,
    policing,
    societyAt,
    healthPerIll,
    vacancy0,
    base,
  };
}
