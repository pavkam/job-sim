/** The state's books and its debt. */
import { sharesOf, timesOf } from '../claims';
import { ownCode } from '../currency';
import type { Labour } from '../labour';
import type { PeopleNow, Wanted, Work } from '../month';
import type { Output } from '../output';
import { beginState } from '../state';
import { beginStateDebt, openingSchedule } from '../stateDebt';
import type { Households } from './households';
import type { Prices } from './money';
import type { Setting } from './setting';

export function beginStateBooks(
  setting: Setting,
  labour: Labour,
  { benefits }: Households,
  { dealings, last, raw, materialRate }: Prices,
  { undelivered }: Pick<Output, 'undelivered'>,
) {
  const {
    country,
    definition,
    start,
    fact,
    gdp0,
    profits0,
    heldAtStart,
    taxOnPay,
    base,
    taxes,
    kept,
    stateCut,
    profitTaxHigher,
    childCare,
    stateActs,
    stateGrows,
    book,
    probe,
    ownHere,
  } = setting;
  const { savedCost, statePay } = labour;

  const taxesAtWork = definition.taxation.rule({ brings: taxes, onPay: taxOnPay });
  const debtYears = setting.inputs.or(1, 'debt_maturity');
  const stateDebt = beginStateDebt({
    ...openingSchedule(country, setting.inputs),
    owed0: base.debtOwed,
    rate0: fact('interest_rate_debt'),
    inflation: setting.inputs.or(0, 'inflation_expected'),
    years: debtYears,
    grows: stateGrows,
    heldBy: heldAtStart,
  });
  // Under the new rules lenders go by the path of the rate that everybody expects. Without them what the central bank does to its rate
  // doesn't reach what the state pays: with the old rule lenders would take each cut to last for ever (docs/model/expected-path.md).
  const rate = probe?.newRules?.rate ? last : (): undefined => undefined;
  const bankMoved = (): number => rate()?.rateMoved ?? 0;
  const expectedMoved = (): number => rate()?.expectedMoved(debtYears) ?? 0;
  const interestReceived = (month: number): number =>
    setting.holders?.privateInterest[month] ?? setting.abroad?.interestReceived?.[month] ?? 0;
  const state = beginState({
    raw,
    ...(setting.fund && { fund: setting.fund }),
    ...(setting.markets && {
      localSales: {
        households: setting.markets.buyers.households,
        selfEmployed: setting.markets.selfEmployed,
        imports: setting.markets.border?.extraImports,
      },
    }),
    interestReceived,
    property: month => setting.holders?.state[month] ?? 0,
    undelivered,
    start,
    taxes: setting.homeMarket?.tax
      ? { ...taxesAtWork, onHomes: setting.homeMarket.tax }
      : taxesAtWork,
    kept,
    priceLevel: () => last()?.homePrice ?? 1,
    owes: timesOf(
      fact('public_debt') * gdp0,
      sharesOf(
        country,
        'state_debt_in_currency',
        ownCode(definition.money.currency),
        setting.inputs,
      ),
    ),
    weigh: dealings.weigh,
    gdp0,
    profits0,
    benefits,
    debt: stateDebt,
    bankMoved,
    expectedMoved,
    rateOnDebt: fact('interest_rate_debt'),
    holding: dealings.holding,
    stateCut: month => stateCut(month) + (childCare?.stateKeeps(month) ?? 0),
    profitTaxHigher,
    statePay,
    savedCost,
  });

  const machinesHaveMakers = probe?.newRules?.machines === 'paid to makers';
  let machinesPaid = 0;
  return {
    state,
    machinesPaid: (): number => machinesPaid,
    /** What those who hold its debt here have more to spend from the interest, after tax, dollars a year. */
    interestHere: (month: number): number => {
      const { toSpend, taxed } = stateDebt.interest(bankMoved());
      const received = interestReceived(month);
      const paid = setting.holders?.interest[month] ?? received;
      return toSpend + paid - taxesAtWork.onInterest(taxed + received, start.labourIncome);
    },
    keepTheBooks: (month: number, work: Work, wanted: Wanted, now: PeopleNow): void => {
      // What it owed before it borrows: that is what prices and growth take from this month.
      const owed = stateDebt.toHere();
      state.step(month, work, wanted, now, book);
      ownHere?.close(book, month, wanted.capitalReplaced, owed);
      stateActs?.learn(month, book, {
        expectedMoved: years => rate()?.expectedMoved(years) ?? 0,
        worn: 12 * stateDebt.wornAway(),
      });
      machinesPaid = machinesHaveMakers ? 0 - book.part('gdp', 'machines', month) : 0;
      const interest = setting.abroad?.interestReceived
        ? (setting.abroad.interestReceived[month] ?? 0) - state.interestSent()
        : 0;
      dealings.trade(
        month,
        wanted.lostAbroad,
        machinesPaid,
        interest,
        setting.markets?.trade[month],
        raw().gain,
        setting.fund?.releasedAbroad(month),
        materialRate(),
      );
    },
  };
}
export type StateBooks = ReturnType<typeof beginStateBooks>;
