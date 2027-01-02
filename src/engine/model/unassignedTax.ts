/**
 * A trial of who might have paid the income tax that no source assigns. The app doesn't use it: this tax stays in other taxes. Each way
 * is a supposition, none is an estimate of who paid. See docs/research/unallocated_income.md.
 */
import type { TAX_IDS } from '../../contract';

type Taxes = Readonly<Record<(typeof TAX_IDS)[number], number>>;

export const WAYS = ['kept', 'people', 'companies', 'as the known part'] as const;
export type Way = (typeof WAYS)[number];

export interface Unassigned {
  /** Income tax without a known payer, in the unit of the taxes. */
  readonly amount: number;
  /** Of the income tax with a known payer, what people paid. */
  readonly byPeople: number;
}
export interface Assigned {
  readonly taxes: Taxes;
  readonly toPeople: number;
  readonly toCompanies: number;
  /** What other taxes couldn't give, because corrections below zero are in them too. */
  readonly left: number;
}

const PEOPLE: Readonly<Record<Way, (byPeople: number) => number>> = {
  kept: () => 0,
  people: () => 1,
  companies: () => 0,
  'as the known part': byPeople => byPeople,
};

/** Moves it out of other taxes, never more than is in there. All taxes together stay the same. */
export function assign(taxes: Taxes, { amount, byPeople }: Unassigned, way: Way): Assigned {
  if (!(amount >= 0 && byPeople >= 0 && byPeople <= 1)) {
    throw new Error('An unassigned tax is zero or more, and the part of people a share');
  }
  const moved = way === 'kept' ? 0 : Math.min(amount, Math.max(0, taxes.other));
  const toPeople = moved * PEOPLE[way](byPeople);
  const toCompanies = moved - toPeople;
  return {
    taxes: {
      ...taxes,
      income: taxes.income + toPeople,
      profit: taxes.profit + toCompanies,
      other: taxes.other - moved,
    },
    toPeople,
    toCompanies,
    left: way === 'kept' ? 0 : amount - moved,
  };
}
