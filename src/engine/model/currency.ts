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
  /** Its rate at the start, a share a year. Absent where nobody publishes it: then the run shows no rate. */
  readonly rate?: number;
  /** Absent where prices and the rate stand still: nothing is known of how this money works. */
  readonly bank?: BankRule;
  readonly decides: Decides;
  /** The currency that people here pay with, where others hold on to it, use it or share it: USD. */
  readonly code?: string;
  /** The currency whose bank sets the rate here too. */
  readonly follows?: string;
  /** Where several countries share it, this one's part of their GDP. */
  readonly weight?: number;
}

/** A currency of one country, whose bank decides for that country alone. */
export const ownCurrency = (rate: number, code?: string): Currency => ({
  kind: 'target',
  rate,
  ...(code !== undefined && { code }),
  bank: leansAgainst(1),
  decides: { decidedBy: 'the country’s own central bank' },
});

/** A currency that several countries share. Their bank looks at all of them: `weight` is this country's part of their GDP. */
export const sharedCurrency = (
  rate: number,
  weight: number,
  decides: Decides,
  code?: string,
): Currency => ({
  kind: 'union',
  rate,
  bank: leansAgainst(weight),
  decides,
  weight,
  ...(code !== undefined && { code }),
});

/**
 * Money that follows other money, or is other money: the rate comes from abroad, by the bank of `follows`, which a slump here doesn't
 * move. Where its own rate isn't known, that bank's rate is taken for it, which is our assumption.
 */
export const followingCurrency = (
  kind: 'peg' | 'basket' | 'dollarised',
  rate: number | undefined,
  decides: Decides,
  codes: Pick<Currency, 'follows' | 'code'> = {},
): Currency => ({
  kind,
  ...(rate !== undefined && { rate }),
  bank: follows,
  decides,
  ...codes,
});

/** Nothing is known of how this money works, so prices and the rate stay as they are, and nothing reads the rate. */
export const stillMoney: Currency = { kind: 'none', decides: {} };
