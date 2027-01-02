/**
 * Who lent to companies, from one balance sheet: lenders abroad, banks and other monetary institutions here, and all others here. It splits
 * a loss that is already known and never changes its size. Where the accounts don't agree with each other, the loss stays in one sum. See
 * docs/model/company-creditors.md.
 */
export interface Instrument {
  /** All that companies here owe, what of it residents hold, and what monetary institutions here hold. */
  readonly owed: number;
  readonly residents: number;
  readonly monetary: number;
  /** The same debt in the yearly accounts. */
  readonly annual: number;
  /** What the other side says it holds from abroad. Only for bonds. */
  readonly abroad?: number;
}
export interface CreditorSheet {
  readonly iso3: string;
  readonly year: number;
  readonly loans: Instrument;
  readonly bonds: Instrument;
}
/** Parts of all loans and bonds. They add up to 1. */
export interface CreditorParts {
  readonly abroad: number;
  /** Loans of the central bank, banks and money market funds here. Their bonds are among the others. */
  readonly monetaryLoans: number;
  readonly others: number;
}
export type Creditors =
  | { readonly is: 'aligned'; readonly parts: CreditorParts }
  | { readonly is: 'combined'; readonly why: string; readonly seen?: CreditorParts };

/** Million euros. The publisher rounds to a tenth, and two tables may differ by a last digit. */
const SAME = 1;

export function creditorsOf({ loans, bonds }: CreditorSheet): Creditors {
  const all = loans.owed + bonds.owed;
  const held = [loans, bonds];
  if (
    !(all > 0) ||
    !Number.isFinite(all) ||
    held.some(one =>
      [one.owed, one.annual, one.residents, one.monetary, one.abroad ?? 0].some(
        amount => !Number.isFinite(amount) || amount < 0,
      ),
    )
  ) {
    return { is: 'combined', why: 'No debt, or a holding below 0' };
  }
  if (held.some(one => one.residents > one.owed + SAME || one.monetary > one.residents + SAME)) {
    return {
      is: 'combined',
      why: 'Lenders hold more than is owed: the numbers are of different sheets',
    };
  }
  const abroad = held.reduce((sum, one) => sum + Math.max(0, one.owed - one.residents), 0) / all;
  const monetaryLoans = loans.monetary / all;
  if (abroad + monetaryLoans > 1) {
    return {
      is: 'combined',
      why: 'Holdings exceed total debt even after reconciling the two instruments',
    };
  }
  const seen = { abroad, monetaryLoans, others: 1 - (abroad + monetaryLoans) };
  if (bonds.abroad !== undefined && Math.abs(bonds.owed - bonds.residents - bonds.abroad) > SAME) {
    return { is: 'combined', why: 'Both sides of the bonds disagree', seen };
  }
  if (held.some(one => Math.abs(one.owed - one.annual) > SAME)) {
    return { is: 'combined', why: 'The quarterly and the yearly accounts disagree', seen };
  }
  return { is: 'aligned', parts: seen };
}

export type LossByCreditor =
  | { readonly all: number }
  | {
      readonly all: number;
      readonly abroad: number;
      readonly monetary: number;
      readonly others: number;
    };

/** The same loss by who lent. All are taken to lose the same part of what they lent, as everywhere in this rule. */
export function splitLoss(all: number, creditors: Creditors | undefined): LossByCreditor {
  if (creditors?.is !== 'aligned') {
    return { all };
  }
  const [abroad, monetary] = [all * creditors.parts.abroad, all * creditors.parts.monetaryLoans];
  return { all, abroad, monetary, others: all - abroad - monetary };
}
