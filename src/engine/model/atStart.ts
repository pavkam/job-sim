/** What a country's money and people come to before anything happens: the value that every series starts from, and what they share. */
import { equation } from './named';
import type { ReadFacts } from './readFacts';
import { BAND_IDS, type Country, type IndicatorId, type MetricId } from '../../contract';
import type { Effects } from './effects';
import { clamp, sumOf } from './numbers';
import { paidOutToOwners } from './paidOutToOwners';
import type { Rules } from './rules';
import { societyStart } from './society';
import { incomeHere, spentOfIncome } from './spentOfIncome';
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
  inputs: ReadFacts,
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
  const heldAtStart = holdersOf(country, inputs);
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
    averagePay: equation(
      'startingPay',
      (equation('totalAtStart', start.labourIncome) / equation('atWorkAtStart', working0)) *
        equation('wagePart', start.payPart),
    ),
    labourIncome: start.labourIncome,
    informalIncome: 0,
    consumption: start.consumption,
    investment: start.investment,
    capacity: gdp0,
    gdp: gdp0,
    profits: profits0,
    taxRevenue: sumOf(Object.values(taxes)),
    taxOnPay: equation('startingTax', taxOnPay),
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
    debtOwed: equation('startingDebt', equation('initialDebtShare', fact('public_debt')) * gdp0),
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
  // Missing wear and cross-border flows are left out and marked in the run. Only read these for the rules that use them.
  const known = (indicator: IndicatorId): number => inputs.or(0, indicator);
  const wearOfCompanies = (): number =>
    gdp0 * known('depreciation_rate') * known('business_capital_to_gdp');
  /** What owners here have after tax, less what their machines and buildings lose in a year. Under the new rules only, as below. */
  const ownersHave = (): number =>
    Math.max(
      0,
      (1 - ownedAbroad) * (profits0 - taxes.profit - taxOnSpending - wearOfCompanies()) +
        gdp0 * known('profit_received_abroad'),
    );
  /** The part of it that is paid out to households, as published figures of incomes count it. */
  const paidOut = (): number =>
    paidOutToOwners(
      BAND_IDS.filter(id => id !== 'top1').map(id => ({
        share: inputs.or(0, 'income_share_by_band', id),
        fromOwning: inputs.or(0, 'income_source_by_band', `${id}|capital`),
      })),
      start.labourIncome - taxOnPay + base.welfareCost,
      ownersHave(),
    );
  /**
   * Of what people here have after taxes and wear, the part they spend. Asked for under the new rules only, so that a run of today
   * names no fact that it doesn't use.
   */
  const partSpent = (): number => {
    const income = incomeHere({
      pay: start.labourIncome,
      taxes:
        taxOnPay +
        (1 - ownedAbroad) * (taxes.profit + taxOnSpending) +
        taxes.property +
        taxes.other,
      fromState: base.welfareCost + base.interestHere,
      profits: (1 - ownedAbroad) * profits0,
      fromAbroad:
        gdp0 *
        (known('remittances_in_share_gdp') -
          known('remittances_out_share_gdp') +
          known('profit_received_abroad')),
      wear: wearOfCompanies() + gdp0 * known('dwellings_wear') * known('dwellings_stock'),
    });
    return spentOfIncome(start.consumption, income);
  };
  return {
    partSpent,
    ownersHave,
    paidOut,
    profits0,
    ownedAbroad,
    ownedHere,
    debts,
    allDebts,
    heldAtStart,
    taxOnPay: equation('startingTax', taxOnPay),
    policing,
    societyAt,
    healthPerIll,
    vacancy0,
    base,
  };
}
