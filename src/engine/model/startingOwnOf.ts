/**
 * Starting for want of a job in a country, from its own facts: what a start costs by kind of business, what people earn there and what jobs
 * pay. startingOwn.ts holds the rule, labour.ts moves the people. Design: docs/model/own-business.md, "The tie-in".
 */
import { factOf, GROUP_IDS, type Country } from '../../contract';
import { sumOf } from './numbers';
import type { OwnIncome } from './ownIncome';
import type { SectorStart } from './start';
import { beginStarting, type Shared, type Starting, type Taste } from './startingOwn';

/** What theory and the facts leave open, one end of it. */
export interface StartingEnd {
  /** How far apart people are in how much they sell. Asked from research (1667), until then a value of ours. */
  readonly differ: number;
  /** The chance a month to find out how good one is, and the chance a month to stop because of age, illness or moving. */
  readonly finds: number;
  readonly stops: number;
  /** How many of those without a job think of it in a month: as many as find a job in normal times, or all. */
  readonly could: 'as jobs are found' | 'all at once';
  readonly shared: Shared;
  /** What it is worth to be one's own master, as jobs get worse. In dollars without it. */
  readonly taste?: Taste;
}

export interface StartingHere {
  readonly rule: Starting;
  /** Of those without a job, the part that has the thought and the money in a month. */
  readonly could: number;
}

/** What a country lacks for it. */
export const startingLacks = (country: Country, ids: readonly string[]): readonly string[] => [
  ...(ids.some(id => factOf(country, 'own_business_start_money', id))
    ? []
    : ['own_business_start_money']),
  ...(factOf(country, 'households_short_of_money') ? [] : ['households_short_of_money']),
];

/** Undefined where the country lacks a fact for it. Nobody starts in a kind of business for which nobody knows what a start costs. */
export function startingHere(setup: {
  readonly country: Country;
  readonly ids: readonly string[];
  readonly sectors: Pick<SectorStart, 'pay'>;
  readonly ownIncome: OwnIncome;
  /** The return that people ask for, a share a month, and the chance a month to find a job in normal times. */
  readonly asked: number;
  readonly finding: number;
  readonly end: StartingEnd;
}): StartingHere | undefined {
  const { country, ids, sectors, ownIncome, asked, finding, end } = setup;
  const short = factOf(country, 'households_short_of_money')?.value;
  if (short === undefined || startingLacks(country, ids).length > 0) {
    return undefined;
  }
  const nobody = GROUP_IDS.map(() => 0);
  const kinds = ids.map((id, s) => {
    const kind = ownIncome.kinds.find(one => one.s === s);
    const count = kind ? sumOf(kind.people) : 0;
    return {
      people: kind?.people ?? nobody,
      earns: kind && count > 0 ? sumOf(kind.own) / count / 12 : 0,
      job: GROUP_IDS.map((_, g) => sectors.pay[s * GROUP_IDS.length + g]! / 12),
      cost: factOf(country, 'own_business_start_money', id)?.value ?? 0,
      places: kind && kind.sells > 0 ? (1 - kind.sells) / kind.sells : 0,
    };
  });
  const { differ, finds, stops } = end;
  return {
    rule: beginStarting({ differ, finds, stops, asked }, end.shared, kinds, end.taste),
    could: (1 - short) * (end.could === 'all at once' ? 1 : finding),
  };
}
