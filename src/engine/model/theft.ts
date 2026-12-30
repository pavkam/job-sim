/**
 * What is stolen more than at the start. Theft is a payment that nobody agreed to: those stolen from have less, and those who steal
 * have it. Shops lose goods, and insurers pay households for burgled homes and stolen cars, so both come out of what companies earn.
 */
import type { Book } from './book';

export interface TheftSetup {
  /** Rise of theft per share of the workforce without work because of the shock. */
  readonly perWithout: number;
  /** What companies lose to it at the start, and what insurers pay for it, dollars a year. */
  readonly fromCompanies0: number;
  readonly fromInsurers0: number;
}

export interface Theft {
  step(month: number, without: number, book: Book): void;
  /** Rise of theft against the start, a share. At least -1: nothing is stolen any more. */
  rise(): number;
  /** What those who steal have more than at the start and companies have less, dollars a year. */
  stolen(): number;
}

export function beginTheft({ perWithout, fromCompanies0, fromInsurers0 }: TheftSetup): Theft {
  let rise = 0;
  return {
    step(month, without, book) {
      rise = Math.max(-1, perWithout * without);
      book.add('crimeCost', month, { crime: fromCompanies0 * rise });
      book.add('insuranceLosses', month, { crime: fromInsurers0 * rise });
    },
    rise: () => rise,
    stolen: () => (fromCompanies0 + fromInsurers0) * rise,
  };
}
