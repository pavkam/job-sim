/**
 * The loans that people and companies of a country already have, read from its facts, and what a move of the bank's rate does to
 * them month by month (runningLoans.ts). Interest that borrowers pay less, their lenders get less. Of all of them only
 * people who are short of money change what they spend: owners and savers with something put aside answer to the rate itself
 * (ownersSpend.ts), and must not lower their spending a second time. Equations: docs/model/equations.md, "Loans that are running".
 */
import { readFacts, type ReadFacts } from './readFacts';
import { type Country, type IndicatorId, type RunInterest } from '../../contract';
import { referenceSchedule } from './referenceRate';
import { calmingOf } from './calming';
import type { MoneyNow } from './month';
import { clamp } from './numbers';
import { beginRunningLoans, type Borrower, type LoanKind } from './runningLoans';

/** Loans of one kind here, and who of those that owe them would spend a dollar less of interest. */
export interface LoansOf {
  readonly kind: LoanKind;
  /** Part of these loans that is owed by people who are short of money. Companies are none of them. */
  readonly byShort: number;
}

/**
 * Where nobody knows how fast the other loans get a new rate, only those that follow the bank are counted: then this is the least that
 * moves. Loans in foreign money are left out: the bank here doesn't set their rate, now or when they are renewed. `follows` and `byLaw`
 * are parts of what is owed in home money, and `aYear` of the rest of it. Who lent it, banks here, funds or somebody abroad, isn't known by
 * country.
 */
function kindOf(
  owedBy: Borrower,
  owed0: number,
  inForeignMoney: number,
  follows: number,
  byLaw: number,
  aYear: number | undefined,
  indexed = 0,
): LoanKind {
  const known = aYear !== undefined && aYear > 0;
  const atHome = owed0 * (1 - inForeignMoney);
  return {
    owedBy,
    // If renewal is unknown, the indexed contracts still move by their law.
    owed0: known || indexed > 0 ? atHome : atHome * follows,
    follows: known || indexed > 0 ? follows : 1,
    byLaw: known || indexed > 0 ? byLaw : 0,
    setAnew: known ? Math.min(1, aYear / 12) : 0,
    // A part 1/n of loans whose rate is set for n years comes due in a year.
    years: known ? 1 / aYear : 0,
    // How many loans fail in a year isn't known by country, so a point for the bank is taken for a point on a loan.
    failing: 0,
    lost: 0,
    byFunds: 0,
    fromAbroad: 0,
  };
}

/**
 * What people here owe to every lender, and companies to banks. A kind of which nobody knows what follows the bank is left out. Where
 * nobody knows how much is in foreign money, all of it counts as home money.
 */
export function loansOf(
  country: Country,
  gdp0: number,
  inputs = readFacts(country),
  onReference = 0,
): LoansOf[] {
  const known = (
    id: IndicatorId,
    why = 'the movement of rates on this class of loans is left out',
  ): number | undefined => inputs.whenKnown(id, why);
  const owed = (id: IndicatorId): number => Math.max(0, inputs.or(0, id)) * gdp0;
  const [homes, other, companies] = [
    owed('mortgage_debt'),
    owed('consumer_debt'),
    owed('bank_loans_companies'),
  ];
  // Nobody looked for such loans in most countries, so none are taken out there.
  const byLaw = {
    homes: clamp(inputs.or(0, 'home_loans_rate_by_law'), 0, 1),
    other: clamp(inputs.or(0, 'other_household_loans_rate_by_law'), 0, 1),
    companies: clamp(inputs.or(0, 'company_loans_rate_by_law'), 0, 1),
  };
  const ofPeople = known('household_loans_moving_rate');
  // How much gets a new rate in a year. With loans by law in it the average is too slow for the rest, so theirs is taken where it is known.
  const anew = known('household_loans_set_anew', 'only known household rate changes are counted');
  // A home loan whose rate the law sets doesn't follow the bank, so where nearly all are such, few are left that can.
  const ofHomes =
    known('home_loans_owed_moving_rate', 'the household share, excluding mortgages set by law') ??
    (ofPeople !== undefined && byLaw.homes > 0 ? Math.min(ofPeople, 1 - byLaw.homes) : undefined);
  // Where home loans have a part of their own, the other loans have the rest of what follows.
  const ofOther =
    ofPeople === undefined || ofHomes === undefined || other === 0
      ? ofPeople
      : clamp((ofPeople * (homes + other) - ofHomes * homes) / other, 0, 1);
  const ofCompanies = known('company_loans_moving_rate');
  const inForeignMoney = (owedBy: Borrower): number =>
    clamp(inputs.or(0, 'loans_in_foreign_currency_by_borrower', owedBy), 0, 1);
  const loans: LoansOf[] = [];
  const add = (
    owedBy: Borrower,
    owed0: number,
    follows: number | undefined,
    setByLaw: number,
    aYear: number | undefined,
    byShort: number | undefined,
    indexed = 0,
  ): void => {
    if (follows !== undefined && byShort !== undefined) {
      const kind = kindOf(
        owedBy,
        owed0,
        inForeignMoney(owedBy),
        follows,
        Math.min(setByLaw, 1 - follows),
        aYear,
        indexed,
      );
      if (indexed > kind.byLaw) {
        throw new Error(
          country.iso3 + ' has more indexed home loans than loans at a rate set by law',
        );
      }
      loans.push({ kind: indexed > 0 ? { ...kind, indexed } : kind, byShort });
    }
  };
  add(
    'households',
    homes,
    ofHomes ?? ofPeople,
    byLaw.homes,
    known('home_loans_set_anew', 'the household renewal rate, where known') ?? anew,
    known('short_of_money_owe_home_loans'),
    onReference,
  );
  add(
    'households',
    other,
    ofOther,
    byLaw.other,
    known('other_household_loans_free_set_anew', 'the household renewal rate, where known') ?? anew,
    known('short_of_money_owe_other_loans'),
  );
  add(
    'companies',
    companies,
    ofCompanies,
    byLaw.companies,
    known('company_loans_free_set_anew', 'the company renewal rate, where known') ??
      known('company_loans_set_anew'),
    0,
  );
  return loans;
}

export interface LoansHereSetup {
  readonly byLaw?: boolean;
  readonly inputs?: ReadFacts;
  readonly country: Country;
  readonly from: number;
  readonly months: number;
  readonly gdp0: number;
  /** How much prices rise in a year where nobody publishes a path for them. */
  readonly usualRise: number;
  /** Of a dollar more, what people who are short of money spend. */
  readonly spentByShort: number;
}

export interface LoansHere {
  /** What people spend more this month because they pay less interest, dollars a year. Months in order, each once. */
  readonly spend: (
    month: number,
    money: Pick<MoneyNow, 'inflation' | 'rateMoved' | 'expectedMoved'>,
  ) => number;
  readonly interest: RunInterest;
}

export function beginLoansHere(setup: LoansHereSetup): LoansHere {
  const { country, from, months, gdp0, usualRise, spentByShort } = setup;
  const schedule = setup.byLaw ? referenceSchedule(country, from, setup.inputs) : undefined;
  const loans = loansOf(country, gdp0, setup.inputs, schedule?.share);
  const running = beginRunningLoans(
    loans.map(({ kind }) => kind),
    [],
  );
  const calming = calmingOf(country, from);
  // As much is owed as at the start, after inflation. So where prices rise, a part of what is owed is always new.
  const owed = loans.map(({ kind }) => kind.owed0);
  const line = (owedBy: Borrower): Float64Array | undefined =>
    loans.some(({ kind }) => kind.owedBy === owedBy) ? new Float64Array(months + 1) : undefined;
  const [households, companies] = [line('households'), line('companies')];
  const lenders = new Float64Array(months + 1);
  return {
    interest: {
      paid: { ...(households && { households }), ...(companies && { companies }) },
      got: { lenders },
    },
    spend(month, { inflation, rateMoved, expectedMoved }) {
      const usual = calming?.inflation(month) ?? usualRise;
      const { paid, got, byKind } = running.step({
        bankMoved: rateMoved,
        ...(schedule && {
          referenceMoved: schedule.change(month, calming?.usualRate(month) ?? 0, rateMoved),
        }),
        expectedMoved,
        weighsMore: ((1 + usual) * (1 + inflation)) ** (-1 / 12),
        owed,
        held: [],
      });
      households?.set([paid.households], month);
      companies?.set([paid.companies], month);
      lenders[month] = got.banks;
      return -spentByShort * byKind.reduce((sum, more, k) => sum + more * loans[k]!.byShort, 0);
    },
  };
}
