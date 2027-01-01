/**
 * What those who work alone earn in a run: ownEarnings.ts for each kind of business, month by month. It reads who buys and what places with
 * a staff saved a month ago, and says by group of workers what is left of their earnings. Behind the switch `ownEarns`. Equations:
 * docs/model/equations.md, "What people earn who work alone".
 */
import { GROUP_IDS } from '../../contract';
import { customersOfPlaces, eachPlaceSells, type OwnMoved } from './customersOfPlaces';
import { sumOf } from './numbers';
import { beginOwnEarnings, type Buyers } from './ownEarnings';
import type { OwnSplit } from './ownWork';
import type { SectorStart } from './start';

/** With no separate harvest scenario, farm income continues to move with pay. */
const WAITS: readonly string[] = ['agri'];

export interface OwnMonth {
  /** What each kind of business sells with its newcomers in it, and what the shock left of it, both against the start. */
  readonly sales: ArrayLike<number>;
  readonly left: ArrayLike<number>;
  /** What places in each kind save because machines do the work, less what the machines cost, US dollars a year. */
  readonly saved: ArrayLike<number>;
  /** By how much the pay of employees is lower than agreed, a part of all of it at the start. */
  readonly lowerPay: number;
  /** By group, the part of them that is still there. Undefined where nobody can leave. */
  readonly still: ArrayLike<number> | undefined;
  /** What newcomers sell in each kind to customers of its places, against what it sold at the start. Undefined where nobody can start. */
  readonly started?: ArrayLike<number> | undefined;
}

export interface OwnIncome {
  step(month: OwnMonth): void;
  /** For each group what those who follow this rule earn at the start, US dollars a year, and what is left now of what each earns. */
  readonly start: Float64Array;
  now(group: number): number;
  /** How many they are at the start, by group. */
  readonly people: Float64Array;
  /** Who left own work in a kind or began it, as of the last step. */
  moved(kind: number): OwnMoved;
  /** What a place of a kind sells against the start where nobody counts places, when all of the kind sells `sales` (customersOfPlaces.ts). */
  placesSell(kind: number, sales: number, left?: number): number;
  /**
   * What all buyers of each kind gain where its places save so much, both in dollars a year. Where who works alone has to sell at the price
   * of the places it is more, and they pay the rest themselves. Where machines cost places more than they save, nobody follows them.
   */
  forBuyers(saved: ArrayLike<number>): Float64Array;
  readonly buyers: Buyers;
  /** By kind of business, what all who work alone there earn together against the start, as long as nobody comes or goes. */
  readonly together: ArrayLike<number>;
  /** By kind of business, who works alone there at the start by group, and what all of them earn, US dollars a year. Farms are not in it. */
  readonly kinds: readonly {
    readonly s: number;
    readonly people: readonly number[];
    readonly own: readonly number[];
    /** The part of what the kind sells that they sell. */
    readonly sells: number;
  }[];
}

export function beginOwnIncome(setup: {
  readonly sectors: Pick<SectorStart, 'jobs' | 'pay' | 'sales'>;
  readonly ids: readonly string[];
  readonly gdp: number;
  readonly split: readonly OwnSplit[];
  /** For each kind of business, the part of its people who work alone. */
  readonly alone: readonly number[];
  readonly buyers: Buyers;
  /** The part of a saving that reaches prices in the end, and the months it takes. */
  readonly passOn: number;
  readonly within: number;
}): OwnIncome {
  const { sectors, ids, gdp, split, alone, buyers, passOn, within } = setup;
  const groups = GROUP_IDS.length;
  const waits = (s: number) => !split[s]?.farmHouseholds && WAITS.includes(ids[s]!);
  const kinds = split.flatMap(({ ofPay, ofSales, added, standing, farmHouseholds }, s) => {
    const share = farmHouseholds?.pay ?? ofPay;
    if (!(share > 0) || waits(s)) {
      return [];
    }
    const pay = GROUP_IDS.map(
      (_, g) => sectors.jobs[s * groups + g]! * sectors.pay[s * groups + g]!,
    );
    const all = pay.reduce((sum, one) => sum + one, 0);
    const byPlaces = sectors.sales[s]! * gdp * (1 - ofSales);
    return [
      {
        s,
        own: pay.map(one => one * share),
        people: GROUP_IDS.map(
          (_, g) => sectors.jobs[s * groups + g]! * (farmHouseholds?.people ?? alone[s]!),
        ),
        sells: ofSales,
        byPlaces,
        // Of a dollar that places sell, what their staff gets.
        staff: byPlaces > 0 ? (all * (1 - ofPay)) / byPlaces : 0,
        earns: beginOwnEarnings({ part: ofSales, added, standing }, buyers),
        passed: 0,
        left: 1,
      },
    ];
  });
  const start = Float64Array.from({ length: groups }, (_, g) =>
    kinds.reduce((sum, { own }) => sum + own[g]!, 0),
  );
  const gain = split.map(({ ofSales }, s) =>
    buyers === 'one price' && ofSales < 1 && !waits(s) ? 1 / (1 - ofSales) : 1,
  );
  const people = Float64Array.from({ length: groups }, (_, g) =>
    kinds.reduce((sum, kind) => sum + kind.people[g]!, 0),
  );
  const gaveUp = new Float64Array(split.length);
  const began = new Float64Array(split.length);
  const moved = (s: number): OwnMoved => ({ gaveUp: gaveUp[s]!, started: began[s]! });
  const together = new Float64Array(split.length).fill(1);
  return {
    together,
    kinds,
    start,
    people,
    moved,
    placesSell: (s, sales, left = 1) =>
      eachPlaceSells({ sales, left, sellHere: 1 - split[s]!.ofSales, ...moved(s) }),
    buyers,
    forBuyers: saved => Float64Array.from(saved, (one, s) => (one > 0 ? one * gain[s]! : one)),
    step({ sales, left, saved, lowerPay, still, started }) {
      for (const kind of kinds) {
        const { s, byPlaces, staff } = kind;
        const byMachines = byPlaces > 0 ? Math.max(0, saved[s]!) / byPlaces : 0;
        kind.passed += (passOn * (byMachines + staff * lowerPay) - kind.passed) / within;
        // Who left did so with what they sold. Their customers go to everybody who is still there.
        const all = sumOf(kind.own);
        gaveUp[s] =
          still && all > 0
            ? kind.own.reduce((sum, one, g) => sum + one * (1 - still[g]!), 0) / all
            : 0;
        began[s] = started?.[s] ?? 0;
        const { alone: customers } = customersOfPlaces({
          sales: sales[s]!,
          left: left[s]!,
          sellHere: 1 - kind.sells,
          ...moved(s),
        });
        // What suppliers save makes the goods cheaper that both sorts buy, and the price by as much. So only the rest is told here.
        kind.left =
          customers === 1 && kind.passed === 0
            ? 1
            : kind.earns({
                customers,
                price: 1 - kind.passed,
                byMachines: -kind.passed,
                goods: 1,
                standing: 1,
              }).earns;
        together[s] = kind.left;
      }
    },
    now: g =>
      start[g]! > 0 ? kinds.reduce((sum, { own, left }) => sum + own[g]! * left, 0) / start[g]! : 1,
  };
}
