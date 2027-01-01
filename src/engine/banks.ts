/** Whose central bank decides for whom, so that a rate that one bank changes changes where others hold on to its money or share it. */
import type { Currency } from './model/currency';
import type { BankAbroad, MoneyTold } from './model/money';
import type { RatePath } from './model/ratePath';

export interface LinkedBanks {
  /** What the bank of each country hears, in their order. The months fill as the run goes on. */
  readonly heard: readonly (BankAbroad | undefined)[];
  /** After a month: what each country's money told, to be heard in `month`. */
  readonly pass: (told: readonly MoneyTold[], month: number) => void;
}

/**
 * Countries that share a currency are seen together by its bank, each by its part of their GDP. Who holds on to a currency or uses
 * another's hears the bank that sets its rate. Where that bank isn't in the run, its rate stays.
 */
export function linkBanks(currencies: readonly Currency[], months: number): LinkedBanks {
  const line = () => new Float64Array(months + 1);
  const unions = new Map<string, { members: number[]; weight: number }>();
  const issuers = new Map<string, number>();
  currencies.forEach(({ code, weight }, k) => {
    if (code === undefined) {
      return;
    }
    if (!issuers.has(code)) {
      issuers.set(code, k);
    }
    if (weight !== undefined) {
      const union = unions.get(code) ?? { members: [], weight: 0 };
      union.members.push(k);
      union.weight += weight;
      unions.set(code, union);
    }
  });
  // One member alone is what its own bank sees anyway, and sees without the month that news needs.
  const together = new Map(
    [...unions]
      .filter(([, { members, weight }]) => members.length > 1 && weight > 0)
      .map(([code, { members, weight }]) => [
        code,
        {
          members,
          weight,
          inflation: line(),
          outputGap: line(),
          short: line(),
          above: line(),
          felt: line(),
        },
      ]),
  );
  const anchors = new Map(
    [...issuers].map(([code, issuer]) => [
      code,
      {
        issuer,
        ...(currencies[issuer]!.rate !== undefined && { rate: currencies[issuer]!.rate }),
        change: line(),
        bonds: line(),
        lasts: line(),
        paths: [] as (RatePath | undefined)[],
      },
    ]),
  );
  return {
    heard: currencies.map(({ code, weight, follows, heldTo }) => {
      const union = weight === undefined || code === undefined ? undefined : together.get(code);
      const anchor = follows === undefined ? undefined : anchors.get(follows);
      return union !== undefined
        ? { together: union }
        : anchor !== undefined
          ? { anchor }
          : heldTo !== undefined && anchors.has(heldTo)
            ? { heldTo: anchors.get(heldTo)! }
            : undefined;
    }),
    pass: (told, month) => {
      for (const {
        members,
        weight,
        inflation,
        outputGap,
        short,
        above,
        felt,
      } of together.values()) {
        const mean = (of: (one: MoneyTold) => number) =>
          members.reduce((sum, k) => sum + currencies[k]!.weight! * of(told[k]!), 0) / weight;
        inflation[month] = mean(one => one.inflation);
        outputGap[month] = mean(one => one.outputGap);
        short[month] = mean(one => one.short);
        above[month] = mean(one => one.above);
        felt[month] = mean(one => one.felt);
      }
      for (const { issuer, change, bonds, lasts, paths } of anchors.values()) {
        const one = told[issuer]!;
        change[month] = one.change;
        bonds[month] = one.bonds;
        lasts[month] = one.lasts;
        paths[month] = one.path;
      }
    },
  };
}
