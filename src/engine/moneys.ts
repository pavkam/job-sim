/** What each money of the world is worth, from all countries that use it or hold on to it. */
import type { Currency } from './model/currency';
import { holdTogether, mostThatPays } from './model/holdsMoney';
import {
  NOTHING_MOVED,
  settled,
  sumOfWorth,
  worthOf,
  type WorthNow,
  type WorthTold,
} from './model/worth';

/** Each turn, those who hold their money down see what the others bought of it. After some turns nothing is left to answer. */
const TURNS = 30;

/** For each country, in their order: why its money is worth more or less than at the start, against the average of all. */
export type PassWorth = (told: readonly WorthTold[]) => WorthNow[];

/**
 * Who shares a money or holds on to it has its worth. A basket holds the average of all, so it stays. The average is weighted by what
 * each country trades, and only the space between two moneys means anything: all worth more by the same is nothing.
 */
export function linkMoneys(currencies: readonly Currency[], trade: readonly number[]): PassWorth {
  const issuers = new Map<string, number>();
  currencies.forEach(({ code }, k) => {
    if (code !== undefined && !issuers.has(code)) {
      issuers.set(code, k);
    }
  });
  /** The country that stands for its money: itself, the first member of its union, or the one whose money it holds on to. */
  const standsFor = currencies.map(({ code, weight, follows, heldTo }, k) => {
    const seen = new Set<number>([k]);
    let at = weight !== undefined && code !== undefined ? issuers.get(code)! : k;
    const with_ = follows ?? heldTo;
    let next = with_ === undefined ? undefined : issuers.get(with_);
    while (next !== undefined && !seen.has(next)) {
      seen.add(next);
      at = next;
      const on: string | undefined = currencies[next]!.follows ?? currencies[next]!.heldTo;
      next = on === undefined ? undefined : issuers.get(on);
    }
    return at;
  });
  /** Who decides together what a money is worth: the members of a union, else the country that issues it. */
  const members = new Map<number, number[]>();
  currencies.forEach(({ code, weight }, k) => {
    const at = weight !== undefined && code !== undefined ? issuers.get(code)! : k;
    if (at === standsFor[k]) {
      members.set(at, [...(members.get(at) ?? []), k]);
    }
  });

  /**
   * Who holds its money close to that of another, by the country that stands for both. Where more is sold abroad than bought, its bank buys
   * the other money instead of letting its own rise. So trade moves the two by what it leaves for both together.
   */
  const holders = new Map<number, number[]>();
  currencies.forEach(({ heldTo, pullsAtOther }, k) => {
    const at = standsFor[k]!;
    if ((pullsAtOther || heldTo !== undefined) && at !== k) {
      holders.set(at, [...(holders.get(at) ?? []), k]);
    }
  });

  const last = currencies.map(() => 0);
  return told => {
    const worth = new Map(
      [...members].map(([at, who]) => {
        const { kind, answersRate = kind !== 'none' } = currencies[at]!;
        const close = holders.get(at) ?? [];
        return [
          at,
          // Held to several moneys at once, or to one that nobody names: it goes with the average.
          kind !== 'target' && kind !== 'union' && kind !== 'none'
            ? undefined
            : {
                ...worthOf(
                  who.map(k => told[k]!),
                  // Where nothing is known of how the bank decides, or the state steers the value, lenders don't move it.
                  answersRate,
                ),
                ...(close.length > 0 && {
                  trade: worthOf([...who, ...close].map(k => told[k]!)).trade,
                }),
              },
        ] as const;
      }),
    );
    const own = standsFor.map(at => worth.get(at));
    /** The mean of those who have it: lenders weigh only moneys that they are free to move between. */
    const average = (of: (one: WorthNow) => number | undefined): number => {
      let [sum, all] = [0, 0];
      own.forEach((one, k) => {
        const value = one && of(one);
        if (value !== undefined) {
          sum += trade[k]! * value;
          all += trade[k]!;
        }
      });
      return all > 0 ? sum / all : 0;
    };
    const all = {
      interest: average(one => one.interest),
      debts: average(one => one.debts),
      trade: average(one => one.trade),
      prices: average(one => one.prices),
    };
    const apart = own.map(one =>
      one === undefined
        ? undefined
        : {
            ...(one.interest !== undefined && { interest: one.interest - all.interest }),
            ...(one.debts !== undefined && { debts: one.debts - all.debts }),
            trade: one.trade - all.trade,
            prices: one.prices - all.prices,
          },
    );
    // A bank that sells its own money buys that of others, so what it keeps from rising makes theirs rise.
    const holding = standsFor.map(at => told[at]!.holds);
    /** The same from theory, where the countries tell it: what all sales together do to each. */
    const sold: number[] = [];
    const askedLess = standsFor.map(at => {
      const who = members.get(at) ?? [at];
      const gdp = who.reduce((sum, k) => sum + told[k]!.gdp, 0);
      return gdp > 0 ? who.reduce((sum, k) => sum + told[k]!.gdp * told[k]!.askedLess, 0) / gdp : 0;
    });
    if (told.some(one => one.sells !== undefined)) {
      const among = apart.flatMap((one, k) => (one === undefined ? [] : [k]));
      const both = holdTogether(
        among.map(k => {
          const at = standsFor[k]!;
          const who = members.get(at) ?? [at];
          const all = (of: (one: WorthTold) => number): number =>
            who.reduce((sum, one) => sum + of(told[one]!), 0);
          const { cut = 0, premium = 0, years = 0 } = told[at]!.sells ?? {};
          const { interest = 0, debts = 0 } = apart[k]!;
          const room = all(one => one.room) / all(one => one.gdp);
          return {
            cut,
            pays: mostThatPays(room, premium, years),
            rise: interest + debts,
            weight: trade[k]!,
          };
        }),
      );
      among.forEach((k, place) => (sold[k] = both[place]!));
    }
    let bought = 0;
    let held = apart.map(() => 0);
    for (
      let turn = 0;
      sold.length === 0 && turn < TURNS && holding.some(most => most > 0);
      turn++
    ) {
      held = apart.map((one, k) =>
        one === undefined ? 0 : Math.min(0, Math.max(-holding[k]!, -(sumOfWorth(one) + bought))),
      );
      const [gone, among] = apart.reduce(
        ([sum, all], one, k) =>
          one === undefined ? [sum, all] : [sum + trade[k]! * held[k]!, all + trade[k]!],
        [0, 0],
      );
      bought = among > 0 ? -gone / among : 0;
    }
    return apart.map((one, k) => {
      // Its own prices against those of all who decide on its money, or against all where its money goes with the average.
      const pricesApart = told[k]!.prices + (own[k]?.prices ?? all.prices);
      if (one === undefined) {
        return { ...NOTHING_MOVED, pricesApart };
      }
      const now = settled(last[k]!, { ...one, held: sold[k] ?? held[k]! + bought }, askedLess[k]!);
      last[k] = sumOfWorth(now);
      return { ...now, pricesApart };
    });
  };
}
