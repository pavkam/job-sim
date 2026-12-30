/**
 * Cheap and dear places within one kind of business, where research measured them: restaurants and shops. A dollar at the dearer
 * places pays more people (tier_jobs_ratio_*), so the same sales can keep fewer jobs when buyers move to cheap places
 * (trading_down_*), and fewer still when those who cut give up mostly the dearer meals out (Start.eatingOutTilt).
 */
import { GROUP_IDS, type Cause, type GroupId, type Series } from '../../contract';
import { RENT, SPENDING_KINDS } from '../spendingKinds';
import type { Effects } from './effects';
import { BUYERS, EVERYONE, OWNERS } from './month';
import { clamp } from './numbers';

/** Kinds of business with price tiers in data/effects/spending_tiers.csv. */
export const TIERED = ['food_service', 'retail'] as const;

/** The effects that the tiers read, for the (i). */
export const TIER_EFFECTS: readonly string[] = TIERED.flatMap(id => [
  `tier_basic_share_${id}`,
  `tier_jobs_ratio_${id}`,
  `trading_down_${id}`,
]);

export interface Tier {
  readonly id: (typeof TIERED)[number];
  /** Index of the kind of business. */
  readonly sector: number;
  /** Share of its sales at the cheap places at the start. */
  readonly basic0: number;
  /** People per dollar of sales at the dearer places over the cheap ones. */
  readonly ratio: number;
  /** Share of all its sales that moves to the cheap places per 1% that households spend less than at the start, back if more. */
  readonly down: number;
  /** Whether households' cuts there follow their budgets for cheap and dear meals out. */
  readonly byBudget: boolean;
}

export function tiersOf(sectorIds: readonly string[], effects: Effects): readonly Tier[] {
  return TIERED.flatMap(id => {
    const sector = sectorIds.indexOf(id);
    return sector < 0
      ? []
      : [
          {
            id,
            sector,
            basic0: clamp(effects.of(`tier_basic_share_${id}`), 0.01, 0.99),
            ratio: Math.max(0, effects.of(`tier_jobs_ratio_${id}`)),
            down: Math.max(0, effects.of(`trading_down_${id}`)) / 100,
            byBudget: id === 'food_service',
          },
        ];
  });
}

/** What a buyer cuts at the cheap places, as a share of what it cuts there in all, from its tilt against the average household. */
export const basicPartOf = (basic0: number, tilt: number): number =>
  (basic0 * tilt) / (basic0 * tilt + 1 - basic0);

/**
 * Sales of the cheap and the dear places, each against all sales of the kind at the start, so that they add up to its sales.
 * `moved` is the change of all its sales, `fromHomes` the part of it that households' cuts make, `basicOfHomes` the part of
 * that at the cheap places, `below` how many per cent households spend less than at the start.
 */
export function splitTiers(
  tier: Tier,
  moved: number,
  fromHomes: number,
  basicOfHomes: number,
  below: number,
): { basic: number; higher: number; moved: number; forJobs: number } {
  const others = moved - fromHomes;
  const total = Math.max(0, 1 + moved);
  // Spending more than at the start moves buyers back to the dear places, by the same rule.
  const shift = tier.down * below * total;
  const basic = clamp(tier.basic0 + basicOfHomes + others * tier.basic0 + shift, 0, total);
  const higher = total - basic;
  // Sales weighted by the people each dollar pays, 1 at the start: what the jobs there follow.
  const forJobs = (basic + tier.ratio * higher) / (tier.basic0 + tier.ratio * (1 - tier.basic0));
  return { basic, higher, moved: shift, forJobs };
}

/** Sales of one tier by month, against its own at the start, and what each buyer and the move between the tiers changed in them. */
export interface TierSales {
  readonly values: Float64Array;
  /** By buyer as in Wanted.byBuyer. */
  readonly by: readonly Float64Array[];
  readonly moved: Float64Array;
  /** What buyers take to people in informal work instead. */
  readonly toInformal: Float64Array;
}

export const tierSalesOf = (months: number): TierSales => ({
  values: new Float64Array(months + 1).fill(1),
  by: Array.from({ length: BUYERS }, () => new Float64Array(months + 1)),
  moved: new Float64Array(months + 1),
  toInformal: new Float64Array(months + 1),
});

const WHO: Readonly<Record<GroupId, string>> = {
  farming: 'People in farming and fishing',
  factory: 'People in factories',
  trades: 'People in building and transport',
  services: 'People in shops, food and hotels',
  care: 'People in care, health and teaching',
  office: 'People in office work',
  knowledge: 'Professionals',
  executive: 'Managers and lawmakers',
};

/** What households cut first, of the kinds of spending that reach this kind of business. */
const cutsAt = (id: string): string[] =>
  [...SPENDING_KINDS]
    .filter(([kind, parts]) => kind !== RENT && parts.some(({ sector }) => sector === id))
    .flatMap(([kind]) => [`spending_cut_${kind}_lower`, `spending_cut_${kind}_upper`]);

/** The sales of one tier with their causes, which add up to its change. */
export function tierSeries(
  { id }: Tier,
  isCheap: boolean,
  { values, by, moved, toInformal }: TierSales,
  cut: (values: Float64Array) => Float64Array,
): Series {
  const rest = values.map(
    (value, month) =>
      value -
      1 -
      moved[month]! -
      toInformal[month]! -
      by.reduce((sum, one) => sum + one[month]!, 0),
  );
  const cause = (
    name: string,
    up: string,
    down: string,
    own: Float64Array,
    effects: readonly string[],
    moves?: Cause['moves'],
  ): Cause => ({
    id: name,
    up,
    down,
    effects,
    // Households spend less in all: there the chain of the (i) goes on.
    ...(moves && { from: 'consumption' as const, moves }),
    values: cut(own),
  });
  const spends = (who: string, name: string, own: Float64Array) =>
    cause(name, `${who} spend more here`, `${who} spend less here`, own, cutsAt(id), 'same');
  return {
    values: cut(values),
    baseline: 1,
    causes: [
      ...GROUP_IDS.map((group, g) => spends(WHO[group], group, by[g]!)),
      spends('Owners of companies', 'owners', by[OWNERS]!),
      cause(
        'everyone',
        'Prices, interest and what homes and debts are worth leave everyone more to spend',
        'Prices, interest and what homes and debts are worth leave everyone less to spend',
        by[EVERYONE]!,
        [],
        'same',
      ),
      cause(
        'moved',
        isCheap
          ? 'Buyers come from the expensive places'
          : 'Buyers come back from the cheap places',
        isCheap
          ? 'Buyers go back to the expensive places'
          : 'Buyers go to the cheap places instead',
        moved,
        [`trading_down_${id}`, `tier_basic_share_${id}`, `tier_jobs_ratio_${id}`],
        isCheap ? 'opposite' : 'same',
      ),
      cause(
        'informal',
        'Cheaper informal work leaves buyers more to spend here',
        'Buyers go to people in informal work instead',
        toInformal,
        ['informal_pay_crowding', 'nonwork_time_value'],
      ),
      cause(
        'others',
        'Companies, the state and buyers abroad buy more',
        'Companies, the state and buyers abroad buy less',
        rest,
        [],
      ),
    ],
  };
}
