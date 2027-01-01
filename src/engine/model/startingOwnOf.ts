/**
 * Starting for want of a job in a country, from its own facts: what a start costs by kind of business, what people earn there and what jobs
 * pay. startingOwn.ts holds the rule, labour.ts moves the people. Design: docs/model/own-business.md, "The tie-in".
 */
import { readFacts, type ReadFacts } from './readFacts';
import { factOf, GROUP_IDS, type Country, type Occupation } from '../../contract';
import { cantWaitHere, cantWaitLacks, type CantWait, type WhoCantWait } from './cantWait';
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
  /** How far apart people are in what it is worth to them to be their own master, a part of what a job pays. 0 where all are alike. */
  readonly spread: number;
  /** Who can't wait for a job comes whatever they like: whom neither benefits nor support reach (cantWait.ts). Without it all go by what they like. */
  readonly noChoice?: WhoCantWait;
  /**
   * What a month without the business is worth to them, a part of what it is worth to who can choose. 1: they give up like all others, as
   * people in the United States do by a survey (0.23 to 1). 0: they would go on for whatever it brings. 1 without it.
   */
  readonly inNeed?: number;
}

export interface StartingHere {
  /** Absent where all go by what they like. */
  readonly noChoice?: CantWait | undefined;
  readonly rule: Starting;
  /** Of those who lost their job, the part that has the money for a start. Who lacks it this month lacks it next month too. */
  readonly able: number;
  /** Of them, the part that has the thought in a month. */
  readonly could: number;
}

/** What a country lacks for it. */
export const startingLacks = (
  country: Country,
  ids: readonly string[],
  who?: WhoCantWait,
): readonly string[] => [
  ...(ids.some(id => factOf(country, 'own_business_start_money', id))
    ? []
    : ['own_business_start_money']),
  ...(factOf(country, 'households_short_of_money') ? [] : ['households_short_of_money']),
  ...(who ? cantWaitLacks(country, who) : []),
];

/** Undefined where the country lacks a fact for it. Nobody starts in a kind of business for which nobody knows what a start costs. */
export function startingHere(setup: {
  readonly inputs?: ReadFacts;
  readonly country: Country;
  readonly ids: readonly string[];
  readonly occupations: readonly Occupation[];
  readonly sectors: Pick<SectorStart, 'pay' | 'jobs'>;
  readonly ownIncome: OwnIncome;
  /** The return that people ask for, a share a month, and the chance a month to find a job in normal times. */
  readonly asked: number;
  readonly finding: number;
  readonly end: StartingEnd;
}): StartingHere | undefined {
  const { country, ids, occupations, sectors, ownIncome, asked, finding, end } = setup;
  const short = factOf(country, 'households_short_of_money')?.value;
  const noChoice = end.noChoice && cantWaitHere(country, occupations, end.noChoice);
  if (short === undefined || startingLacks(country, ids, end.noChoice).length > 0) {
    return undefined;
  }
  const nobody = GROUP_IDS.map(() => 0);
  const inputs = setup.inputs ?? readFacts(country);
  const kinds = ids.map((id, s) => {
    const kind = ownIncome.kinds.find(one => one.s === s);
    const count = kind ? sumOf(kind.people) : 0;
    const cost = inputs.optionalFact('own_business_start_money', id);
    if (cost === undefined && count > 0) {
      inputs.missing('own_business_start_money', 'no new businesses in industries without a cost');
    }
    return {
      people: kind?.people ?? nobody,
      earns: kind && count > 0 ? sumOf(kind.own) / count / 12 : 0,
      job: GROUP_IDS.map((_, g) => sectors.pay[s * GROUP_IDS.length + g]! / 12),
      // A zero cost excludes the industry from beginStarting.
      cost: cost ?? 0,
      places: kind && kind.sells > 0 ? (1 - kind.sells) / kind.sells : 0,
    };
  });
  const { differ, finds, stops, spread } = end;
  const alone = GROUP_IDS.map((_, g) => {
    const all = sumOf(ids.map((_id, s) => sectors.jobs[s * GROUP_IDS.length + g]!));
    return all > 0 ? sumOf(kinds.map(({ people }) => people[g]!)) / all : 0;
  });
  return {
    rule: beginStarting(
      { differ, finds, stops, asked },
      end.shared,
      kinds,
      end.taste,
      { spread, alone },
      end.inNeed,
    ),
    able: 1 - short,
    could: end.could === 'all at once' ? 1 : finding,
    noChoice,
  };
}
