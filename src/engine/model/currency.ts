/**
 * The money of a country, as an object that carries its own rule. The engine never asks which kind it is: it begins it, and asks for
 * prices and the rate each month.
 */
import type { MoneyRegime, RunMoney } from '../../contract';
import { follows, leansAgainst, type BankRule } from './centralBank';

/** What the run says about who sets the rate. */
export type Decides = Pick<RunMoney, 'decidedBy' | 'members'>;

export interface Currency {
  readonly kind: MoneyRegime | 'none';
  /** Its rate at the start, a share a year. */
  readonly rate: number;
  /** Absent where prices and the rate stand still: nothing is known of how this money works. */
  readonly bank?: BankRule;
  readonly decides: Decides;
}

/** A currency of one country, whose bank decides for that country alone. */
export const ownCurrency = (rate: number): Currency => ({
  kind: 'target',
  rate,
  bank: leansAgainst(1),
  decides: { decidedBy: 'the country’s own central bank' },
});

/** A currency that several countries share. Their bank looks at all of them: `weight` is this country's part of their GDP. */
export const sharedCurrency = (rate: number, weight: number, decides: Decides): Currency => ({
  kind: 'union',
  rate,
  bank: leansAgainst(weight),
  decides,
});

/** Money that follows other money, or is other money: the rate comes from abroad, which a slump here doesn't move. */
export const followingCurrency = (
  kind: 'peg' | 'basket' | 'dollarised',
  rate: number,
  decides: Decides,
): Currency => ({ kind, rate, bank: follows, decides });

/** Nothing is known of how this money works, so prices and the rate stay as they are, and nothing reads the rate. */
export const stillMoney: Currency = { kind: 'none', rate: 0, decides: {} };
