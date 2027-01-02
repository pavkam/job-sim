/**
 * What the state owes: to whom, and at what rate. Every loan keeps the rate of the day it was taken. A part falls due each month and
 * is borrowed again at the rate of that day. So a cut of the central bank reaches the state slowly. Lenders don't ask for more here
 * from a state that owes more: that belongs together with a state that answers by saving, which no state does yet.
 * Everything here is what the shock changes: without one no loan costs more or less than at the start, and nobody lends more.
 */

import { readFacts } from './readFacts';
import { type Country } from '../../contract';

/** Who holds the debt, as public_debt_held_by names them. */
export const HOLDERS = ['abroad', 'central_bank', 'banks', 'funds', 'others'] as const;
export type Holder = (typeof HOLDERS)[number];
/** Those of them who live here and keep what they get. */
export const HOLDERS_HERE = ['banks', 'funds', 'others'] as const satisfies readonly Holder[];

/** Who holds the debt of this country at the start. Where nobody knows, all of it counts as held abroad: nobody here is said to get it. */
export function holdersOf(
  country: Country,
  inputs = readFacts(country),
): Readonly<Record<Holder, number>> {
  const parts = HOLDERS.map(id => Math.max(0, inputs.or(0, 'public_debt_held_by', id)));
  const all = parts.reduce((sum, part) => sum + part, 0);
  return Object.fromEntries(
    HOLDERS.map((id, k) => [id, all > 0 ? parts[k]! / all : Number(id === 'abroad')]),
  ) as Record<Holder, number>;
}

export interface StateDebtSetup {
  /** What the state owes at the start, dollars. */
  readonly owed0: number;
  /** What it pays on its debt at the start, a share a year, and the inflation that people expect. */
  readonly rate0: number;
  readonly inflation: number;
  /**
   * How fast GDP grows here without the shock, after prices, where the state answers what it owes. All figures of a run are against a country
   * that grows as it did, so what was borrowed once weighs less against it each year. Without it, as if nothing ever grew.
   */
  readonly grows?: number | undefined;
  /** Mean years until a loan falls due. */
  readonly years: number;
  /** Share of opening principal due in the first twelve months. Zero is observed. */
  readonly dueWithinYear?: number;
  /** Share that resets without replacing principal. Applies only to a dated schedule. */
  readonly floating?: number;
  /** Who holds it at the start. Adds up to 1. */
  readonly heldBy: Readonly<Record<Holder, number>>;
}

/** What a month brings to the debt. */
export interface DebtMonth {
  /** What the state borrows in the month, below 0 where it pays back, dollars at prices of the start. */
  readonly borrows: number;
  /** Prices of the month before over those of this month: loans are owed in money. */
  readonly weighsMore: number;
  /** How far the rate that lenders expect of the central bank, over the years of a loan, has moved since the start. */
  readonly expectedMoved: number;
}

/** What the state pays more than at the start, dollars a year. */
export interface InterestNow {
  readonly byHolder: Readonly<Record<Holder, number>>;
  /** Because the central bank moved its rate. The rest is more debt at the start's rate. */
  readonly byBank: number;
  /** What the central bank pays more to banks on the money it made to buy its part of the debt. */
  readonly onReserves: number;
  /**
   * What households here have more to spend of it and still own as much, through their funds or as holders themselves: what the state
   * pays them on added debt, after inflation. What banks get stays with the banks. What the central bank's rate brings them is left out: rate_on_gdp was measured with it.
   */
  readonly toSpend: number;
  /** The interest on that part before inflation takes its share: the state taxes all of it. */
  readonly taxed: number;
}

export interface StateDebt {
  /** What is paid on the loans taken so far. `bankMoved`: how far the central bank's rate stands from its start. */
  interest(bankMoved: number): InterestNow;
  /** Remaining principal by holder after the last payment. */
  principal(): Readonly<Record<Holder, number>>;
  /** Ends a month: some loans fall due, others are taken. */
  borrow(month: DebtMonth): void;
  /** What rising prices take this month from the debt added since the start, dollars. The debt of the start is kept as it is. */
  wornAway(): number;
  /** What it owes to those who live here more than at the start, dollars, and what a year takes from that. */
  toHere(): { readonly owed: number; readonly worn: number };
}

/** Only a complete schedule for the year of the opening debt can replace the mean-term rule. */
export function openingSchedule(
  country: Country,
  inputs = readFacts(country),
): Pick<StateDebtSetup, 'dueWithinYear' | 'floating'> {
  const dueWithinYear = inputs.whenKnown('state_debt_due_year', 'the average term of public debt');
  if (dueWithinYear === undefined) {
    return {};
  }
  const year = country.facts.state_debt_due_year?.year;
  if (year === undefined || year !== country.facts.public_debt?.year) {
    inputs.missing('state_debt_due_year', 'the average term because the debt dates differ');
    return {};
  }
  return { dueWithinYear, floating: inputs.or(0, 'state_debt_floating') };
}

export function beginStateDebt(setup: StateDebtSetup): StateDebt {
  const { heldBy, owed0, rate0 } = setup;
  /** The part of what is owed in money that a year of rising prices takes. */
  const wears = setup.inflation / (1 + setup.inflation);
  /** The same with growth. What holders can spend goes by prices alone. */
  const wearsAll =
    setup.grows === undefined ? wears : 1 - 1 / ((1 + setup.inflation) * (1 + setup.grows));
  const due = 1 / Math.max(1, setup.years * 12);
  const others = 1 - heldBy.central_bank;
  const firstYear = setup.dueWithinYear;
  const floating = firstYear === undefined ? 0 : (setup.floating ?? 0);
  if ([firstYear, floating].some(n => n !== undefined && !(n >= 0 && n <= 1))) {
    throw new Error('Public debt shares must lie between zero and one.');
  }
  let months = 0;
  const loans = HOLDERS.map(id => ({
    id,
    start: owed0 * heldBy[id],
    owed: owed0 * heldBy[id],
    // During year one only. Net new loans have their usual renewal schedule immediately.
    opening: owed0 * heldBy[id],
    replaced: 0,
    onReplacements: 0,
    // The central bank buys bonds by its own rule only, never because the state borrows more.
    ofNew: id === 'central_bank' ? 0 : others > 0 ? heldBy[id] / others : Number(id === 'abroad'),
    /** What these loans cost above the rate of the start, dollars a year. */
    byBank: 0,
  }));
  const sum = (part: (one: (typeof loans)[number]) => number): number =>
    loans.reduce((all, one) => all + part(one), 0);
  /** What funds and other holders here are owed more than at the start. */
  const owedToPeople = (): number =>
    sum(one => (one.id === 'funds' || one.id === 'others' ? one.owed - one.start : 0));

  return {
    principal: () =>
      Object.fromEntries(loans.map(one => [one.id, one.owed])) as Record<Holder, number>,
    interest(bankMoved) {
      // A floating coupon responds once to today's rate. The cost of funding the central
      // bank's own holdings is in onReserves independently of their issue dates.
      const move = Math.max(bankMoved, -Math.max(0, rate0));
      const extra = (one: (typeof loans)[number]) =>
        one.id === 'central_bank' || floating === 0
          ? one.byBank
          : (1 - floating) * one.byBank + floating * one.owed * move;
      const gets = (one: (typeof loans)[number]): number =>
        (one.owed - one.start) * rate0 + extra(one);
      const bank = loans.find(({ id }) => id === 'central_bank')!;
      return {
        byHolder: Object.fromEntries(loans.map(one => [one.id, gets(one)])) as Record<
          Holder,
          number
        >,
        byBank: sum(extra),
        // It made as much money as it holds of the debt, and pays its own rate on it.
        onReserves: (bank.owed - bank.start) * rate0 + bank.owed * bankMoved,
        toSpend: owedToPeople() * (rate0 - wears),
        taxed: owedToPeople() * rate0,
      };
    },
    wornAway: () => sum(one => (one.owed - one.start) * wearsAll) / 12,
    toHere() {
      const here: readonly Holder[] = HOLDERS_HERE;
      const owed = sum(one => (here.includes(one.id) ? one.owed - one.start : 0));
      return { owed, worn: owed * wearsAll };
    },
    borrow({ borrows, weighsMore, expectedMoved }) {
      // Nobody pays a state to borrow from it: in money the rate of a new loan stays at zero or above.
      const byBank = Math.max(expectedMoved, -Math.max(0, rate0));
      // Divide the original amount evenly. The surviving opening stock shrinks each
      // month, so its conditional share rises. Early repayments reduce future amounts.
      const scheduled =
        firstYear !== undefined && months < 12 ? firstYear / (12 - months * firstYear) : undefined;
      months++;
      for (const one of loans) {
        const before = one.owed;
        one.owed = before * weighsMore - ((before - one.start) * wearsAll) / 12;
        const keeps = before > 0 ? one.owed / before : 1;
        one.byBank *= keeps;
        let fallsDue: number;
        if (scheduled === undefined) {
          fallsDue = Math.max(0, one.owed) * due;
          one.byBank *= 1 - due;
        } else {
          one.opening *= keeps;
          one.replaced *= keeps;
          one.onReplacements *= keeps;
          const original = one.opening * scheduled;
          const ordinary = Math.max(0, one.owed - one.opening - one.replaced);
          fallsDue = original + ordinary * due;
          one.opening -= original;
          // Prior replacements keep their own coupons until the opening calendar ends.
          one.byBank -= (one.byBank - one.onReplacements) * due;
          const renewed = Math.min(original, Math.max(0, fallsDue + borrows * one.ofNew));
          one.replaced += renewed;
          one.onReplacements += renewed * byBank;
        }
        const taken = fallsDue + borrows * one.ofNew;
        if (taken >= 0) {
          one.byBank += taken * byBank;
        } else {
          // Paid back before it falls due: the loans of all days alike.
          const left = Math.max(1e-9, one.owed - fallsDue);
          const stays = Math.max(0, 1 + taken / left);
          one.byBank *= stays;
          if (scheduled !== undefined) {
            one.opening *= stays;
            one.replaced *= stays;
            one.onReplacements *= stays;
          }
        }
        one.owed += borrows * one.ofNew;
      }
    },
  };
}
