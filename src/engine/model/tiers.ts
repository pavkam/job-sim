/**
 * Cheap and dear places within one kind of business, where research measured them: restaurants and shops. A dollar at the dearer
 * places pays more people (tier_jobs_ratio_*), so the same sales can keep fewer jobs when buyers move to cheap places
 * (trading_down_*), and fewer still when those who cut give up mostly the dearer meals out (Start.eatingOutTilt).
 */
import type { Effects } from './effects';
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
): { basic: number; higher: number; forJobs: number } {
  const others = moved - fromHomes;
  const total = Math.max(0, 1 + moved);
  // Spending more than at the start moves buyers back to the dear places, by the same rule.
  const shift = tier.down * below * total;
  const basic = clamp(tier.basic0 + basicOfHomes + others * tier.basic0 + shift, 0, total);
  const higher = total - basic;
  // Sales weighted by the people each dollar pays, 1 at the start: what the jobs there follow.
  const forJobs = (basic + tier.ratio * higher) / (tier.basic0 + tier.ratio * (1 - tier.basic0));
  return { basic, higher, forJobs };
}
