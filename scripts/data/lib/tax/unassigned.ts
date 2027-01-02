/**
 * Income tax of which the OECD doesn't know who paid it: heading 1300 of its Revenue Statistics. People are 1100, companies 1200, and all
 * income taxes together 1000. docs/research/unallocated_income.md says what these can and can't tell.
 */

/** Published amounts of one state and year, in its own money. A heading that has no row is absent, which is not a zero. */
export interface Headings {
  readonly iso3: string;
  /** S13 is the whole state, S1311 the central government. */
  readonly sector: 'S13' | 'S1311';
  readonly year: number;
  readonly money: string;
  /** All taxes and social contributions. */
  readonly all: number;
  readonly income?: number;
  readonly people?: number;
  readonly companies?: number;
  readonly unassigned?: number;
  readonly payrolls?: number;
  /** Heading 6000: taxes of no other kind. Repayments and corrections can make it negative. */
  readonly rest?: number;
}

export type Kind = 'part' | 'whole sum' | 'zero' | 'no row' | 'adjustment';

export function kindOf({ income, people, companies, unassigned }: Headings): Kind {
  if (people === undefined && companies === undefined && (income ?? 0) > 0) {
    return 'whole sum';
  }
  if (unassigned === undefined) {
    return 'no row';
  }
  return unassigned === 0 ? 'zero' : unassigned < 0 ? 'adjustment' : 'part';
}

/** What we calculate from the published amounts. Only where a part of the income taxes has no payer and both others are there. */
export function worked(row: Headings) {
  const { all, income, people, companies, unassigned, payrolls = 0, rest = 0 } = row;
  if (kindOf(row) !== 'part' || !people || !companies || !unassigned || !income) {
    return undefined;
  }
  const apart = Math.abs(income - people - companies - unassigned) / income;
  if (apart > 1e-6) {
    throw new Error(`${row.iso3}: the parts of the income taxes don't add up`);
  }
  return {
    ofAll: unassigned / all,
    /** Of the income taxes with a known payer, what people paid. It says little about the others. */
    byPeople: people / (people + companies),
    /** What the model calls other taxes, over all taxes. Below `ofAll` where heading 6000 takes away more than 3000 brings. */
    other: (unassigned + payrolls + rest) / all,
  };
}
