import { GROUP_IDS } from '../../contract';
import type { SectorStart } from './start';

/**
 * Who works for an employer. Nobody can lay off people who work for themselves: a company lets go only those it employs. Read under the
 * new rules only (NewRules in simulation.ts). Equations: docs/model/equations.md, W14 to W18.
 */
export interface Employed {
  /** For each kind of business, the part of its people who have an employer. */
  readonly ofKind: Float64Array;
  /** The same for each group of workers. */
  readonly ofGroup: Float64Array;
  /** People of a group who work for themselves at the start. */
  readonly forThemselves: Float64Array;
  /** How much more of a group's lost jobs a kind loses than its share of the group: more where more have an employer. */
  readonly losesMore: (kind: number, group: number) => number;
  /** The same for pay. An employee earns more than who works alone in the same kind, so more goes with each job there. */
  readonly takesMore: (kind: number, group: number) => number;
  /** For each kind of business, the part of its sales that places with a staff make. */
  readonly soldByPlaces: Float64Array;
}

/**
 * `jobs` by kind and group, all groups of the first kind first. Who works for themselves is known for each kind of business, not for each
 * group in it, so every group of a kind has the same part.
 */
export function employedOf(
  jobs: ArrayLike<number>,
  forThemselves: readonly number[],
  jobs0: ArrayLike<number>,
  split?: readonly OwnSplit[],
): Employed {
  const groups = jobs0.length;
  const ofKind = Float64Array.from(forThemselves, own => 1 - Math.min(1, Math.max(0, own)));
  const ofGroup = Float64Array.from({ length: groups }, (_, g) => {
    let all = 0;
    let own = 0;
    ofKind.forEach((employed, s) => {
      all += jobs[s * groups + g]!;
      own += jobs[s * groups + g]! * (1 - employed);
    });
    return all > 0 ? Math.max(0, 1 - own / all) : 1;
  });
  return {
    ofKind,
    ofGroup,
    forThemselves: ofGroup.map((employed, g) => (1 - employed) * jobs0[g]!),
    losesMore: (kind, group) => (ofGroup[group]! > 0 ? ofKind[kind]! / ofGroup[group]! : 1),
    takesMore: (kind, group) =>
      ofGroup[group]! > 0 ? (split ? 1 - split[kind]!.ofPay : ofKind[kind]!) / ofGroup[group]! : 1,
    soldByPlaces: split ? Float64Array.from(split, ({ ofSales }) => 1 - ofSales) : ofKind,
  };
}

/**
 * What machines and buildings those have who work alone. The accounts give only what all machines and buildings of a kind of business
 * earn, so there are two ends. 'alike': as much for each dollar of pay as places have. 'none': only places have any.
 */
export const OWN_CAPITAL = ['alike', 'none'] as const;
export type OwnCapital = (typeof OWN_CAPITAL)[number];

/** Who works alone in one kind of business at the start, and what places with a staff have there. */
export interface OwnSplit {
  readonly farmHouseholds?: { readonly people: number; readonly pay: number };
  /** Of all that is earned by work in the kind, the part that they earn. */
  readonly ofPay: number;
  /** Of all that the kind sells, the part that they sell. */
  readonly ofSales: number;
  /** Of a dollar sold, what is left after goods bought. Both sorts buy alike for a dollar that they sell. */
  readonly added: number;
  /** Of a dollar that they sell, what they pay whatever they sell: wear of their tools and what is asked for the money in them. */
  readonly standing: number;
  /** The accounts can't be right for both sorts here, so everybody is taken to earn the same. */
  readonly alike: boolean;
}

/**
 * What one earns who works alone, against one with an employer in the same kind: outside these two the accounts are taken to contradict
 * each other. Pay comes from one publisher and all income from work from another, and what lies between them falls on who works alone.
 * Judgement: nobody stays alone for a twentieth of the pay next door, and nobody takes a job for a fifth of what one earns alone.
 */
const BELIEVED = { low: 0.05, high: 5 } as const;

/**
 * Splits each kind of business into who works alone and places with a staff. Everything that reads one of the two reads it from here, so
 * nobody is in both. Where nobody works alone all is the places'. `forThemselves` is the part of the people of each kind.
 */
export function splitOwnWork(
  {
    jobs,
    pay,
    paid,
    valueAdded,
    sales,
  }: Pick<SectorStart, 'jobs' | 'pay' | 'paid' | 'valueAdded' | 'sales'>,
  gdp: number,
  forThemselves: ArrayLike<number>,
  capital: OwnCapital = 'alike',
): OwnSplit[] {
  const groups = GROUP_IDS.length;
  const work = Array.from(
    valueAdded,
    (_, s) =>
      GROUP_IDS.reduce((sum, _id, g) => sum + jobs[s * groups + g]! * pay[s * groups + g]!, 0) /
      gdp,
  );
  // Where the accounts hold as much pay of employees as all income from work, or more, they can't be right for both and leave nothing
  // to who works alone. Until they are mended (task 1409) everybody in a kind earns the same there.
  const contradict =
    paid.reduce((sum, one) => sum + one, 0) >= work.reduce((sum, one) => sum + one, 0);
  return work.map((earned, s) => {
    const added = sales[s]! > 0 ? valueAdded[s]! / sales[s]! : 1;
    if (!(forThemselves[s]! > 0) || !(earned > 0) || !(valueAdded[s]! > 0)) {
      return { ofPay: 0, ofSales: 0, added, standing: 0, alike: false };
    }
    const alone = Math.min(1, forThemselves[s]!);
    const rest = Math.max(0, 1 - paid[s]! / earned);
    // Where nobody has an employer there is nobody to compare with.
    const against = alone < 1 && rest < 1 ? (rest * (1 - alone)) / ((1 - rest) * alone) : 1;
    const alike = contradict || against < BELIEVED.low || against > BELIEVED.high;
    const ofPay = alike ? alone : rest;
    // What work earns of what the kind adds. The rest goes to machines and buildings.
    const byWork = Math.min(1, earned / valueAdded[s]!);
    return capital === 'alike'
      ? { ofPay, ofSales: ofPay, added, standing: added * (1 - byWork), alike }
      : { ofPay, ofSales: ofPay * byWork, added, standing: 0, alike };
  });
}
