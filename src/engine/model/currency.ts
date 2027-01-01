/**
 * The money of a country, as an object that carries its own rule. The engine never asks which kind it is: it begins it, and asks for
 * prices and the rate each month.
 */
import type { MoneyRegime, RunMoney } from '../../contract';
import { follows, leansAgainst, type BankRule } from './centralBank';
import { plansMoney, type Holding, type Plan } from './moneyPlan';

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
  /** The currency that people here pay with, where another country makes it. */
  readonly paysIn?: string;
  /** The currency whose bank sets the rate here too. */
  readonly follows?: string;
  /** Where several countries share it, this one's part of their GDP. */
  readonly weight?: number;
  /** The currency that its bank holds it close to. It is worth what that one is, and the rate here is its own. */
  readonly heldTo?: string;
  /** Whether the trade of a country that follows another's money pulls at that money too. */
  readonly pullsAtOther?: boolean;
  /** What is known of a bank without a goal for prices. Read only by `byItsPlan`. */
  readonly managed?: {
    /** Its rate today, where it plans how much money there is. */
    readonly rate?: number;
    /** Its rate today where it watches several signs without a published target. */
    readonly bySigns?: number;
    readonly heldTo?: string;
    /** What it is where its bank holds it close to another and that leaves no choice, or where the bank names a goal for prices. */
    readonly as?: Currency;
  };
  /** Whether lenders move it by its rate, for a kind that doesn't say so. */
  readonly answersRate?: boolean;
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
  codes: Pick<Currency, 'follows' | 'code' | 'paysIn'> = {},
): Currency => ({
  kind,
  ...(rate !== undefined && { rate }),
  bank: follows,
  decides,
  ...codes,
});

/**
 * Nothing is known of how the bank of this money decides, so the rate stays as it is. Prices need no bank to move: they follow what
 * companies can't sell and what it costs to make it, as everywhere.
 */
export const stillMoney: Currency = { kind: 'none', bank: follows, decides: {} };

/** What theory leaves open about a bank that plans how much money there is (docs/model/managed-money.md). */
export interface PlanEnd {
  readonly plan: Plan;
  readonly holding: Holding;
}
/**
 * The same money by the rules for banks without a goal for prices: the rate that goes with its plan, and the worth of the money that it is
 * held close to. A plan alone says nothing of a money that is held, so it needs the second too. Of a money that is
 * tied to another by a promise the second says that its trade counts for both. Any other stays as it is.
 */
export function byItsPlan(
  currency: Currency,
  end: PlanEnd | undefined,
  heldClose = false,
  watches = false,
): Currency {
  if (heldClose && currency.follows !== undefined) {
    return { ...currency, pullsAtOther: true };
  }
  const { rate, heldTo, as, bySigns } = currency.managed ?? {};
  if (as !== undefined) {
    return heldClose ? as : currency;
  }
  const held = heldClose ? heldTo : undefined;
  // The other end for a bank with discretion. Apply the same response to prices
  // and idle capacity as at a bank with a target, without claiming it has one.
  const from = bySigns ?? rate;
  if (watches && from !== undefined && heldTo === held) {
    return {
      ...currency,
      rate: from,
      bank: leansAgainst(1),
      decides: { decidedBy: 'the country’s own central bank' },
      answersRate: held === undefined,
      ...(held !== undefined && { heldTo: held }),
    };
  }
  const plans = end !== undefined && rate !== undefined && heldTo === held;
  return plans || held !== undefined
    ? {
        ...currency,
        ...(plans && {
          rate,
          bank: plansMoney(rate, end.holding, end.plan),
          decides: { decidedBy: 'the country’s own central bank' },
          // Lenders don't move what a bank holds.
          answersRate: held === undefined,
        }),
        ...(held !== undefined && { heldTo: held }),
      }
    : currency;
}

/** What people here pay with, where it is known by a code: a debt or a bill in it is one in their own money. */
export const ownCode = ({ code, paysIn }: Currency): string | undefined => paysIn ?? code;
