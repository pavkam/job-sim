/**
 * What farms that use only the family's own hands could produce, as a scenario for the farm rule (farmMix.ts). No run takes it by itself.
 * How many work there, who owns the farm and what it produces are three questions. See docs/model/family-farms.md.
 */
import { factOf, type Country } from '../../contract';
import type { Farms } from './farmMix';

export interface FarmCell {
  /** Euros of standard output, or `null` where it is hidden or wasn't asked. */
  readonly value: number | null;
  /** As the publisher marks it: C is hidden, u is of low reliability. */
  readonly flag?: string;
}
export interface FamilyFarmRow {
  readonly iso3: string;
  readonly year: number;
  readonly all: FarmCell;
  /** By how much of the work the family does: none, under half, half or more, all. */
  readonly byLabour: Readonly<Record<'none' | 'underHalf' | 'overHalf' | 'all', FarmCell>>;
  /** The same total in the table by legal form. */
  readonly byForm: FarmCell;
}
export type YearShare =
  | {
      readonly year: number;
      readonly is: 'matched';
      readonly share: number;
      readonly flags: string;
    }
  /** The two tables have other totals, and nobody knows why. */
  | { readonly year: number; readonly is: 'unresolved'; readonly apart: number }
  | { readonly year: number; readonly is: 'hidden' };

/** Euros. Each cell is rounded to ten of them. */
const ROUNDED = 20;

export function shareOf({ year, all, byLabour, byForm }: FamilyFarmRow): YearShare {
  const parts = Object.values(byLabour).map(({ value }) => value);
  const family = byLabour.all.value;
  if (!all.value || !byForm.value || family === null || parts.includes(null)) {
    // No part is worked out from the others: then a secret of the office would be told.
    return { year, is: 'hidden' };
  }
  const sum = parts.reduce<number>((total, part) => total + (part ?? 0), 0);
  if (Math.abs(sum - all.value) > ROUNDED || all.value !== byForm.value) {
    return { year, is: 'unresolved', apart: all.value / byForm.value - 1 };
  }
  const flags = [all, ...Object.values(byLabour)].map(({ flag }) => flag ?? '').join('');
  return { year, is: 'matched', share: family / all.value, flags: [...new Set(flags)].join('') };
}

const NEWEST = 2023;
export interface FamilyFarms {
  readonly years: readonly YearShare[];
  /** `scenario`: may be tried in a run. `other year`: only an older survey holds. */
  readonly use: 'scenario' | 'unresolved' | 'other year' | 'not in the survey';
}
export function familyFarmsOf(rows: readonly FamilyFarmRow[], iso3: string): FamilyFarms {
  const years = rows.filter(row => row.iso3 === iso3).map(shareOf);
  const newest = years.find(({ year }) => year === NEWEST);
  if (years.length === 0) {
    return { years, use: 'not in the survey' };
  }
  const isOlder = years.some(({ is, year }) => is === 'matched' && year !== NEWEST);
  return {
    years,
    use:
      newest?.is === 'matched'
        ? 'scenario'
        : newest?.is === 'unresolved'
          ? 'unresolved'
          : isOlder
            ? 'other year'
            : 'unresolved',
  };
}

/** One way to fill in the farm rule, each marked as our estimate. */
export interface FarmScenario {
  readonly farms: Farms;
  readonly year?: number;
  readonly estimated: true;
  readonly says: string;
}
/**
 * Every year that holds is a scenario of its own, so two of them show how much depends on the survey. They are examples and no range of
 * what is likely. Undefined where the newest survey gives nothing: no other country stands in.
 */
export function farmScenarios(found: FamilyFarms): readonly FarmScenario[] | undefined {
  if (found.use !== 'scenario') {
    return undefined;
  }
  return found.years.flatMap(one =>
    one.is === 'matched'
      ? [
          {
            farms: { householdOutput: one.share },
            year: one.year,
            estimated: true as const,
            says: `Estimated from farms that used only the family's own work in ${one.year}`,
          },
        ]
      : [],
  );
}

/** The numbers that stand side by side and measure different things. Undefined is unknown. */
export interface FarmViews {
  /** People who work on their own or help the family, of all who work on farms, forests and fishing included. */
  readonly people: number | undefined;
  /** What the rule takes for their output as long as nothing else is said: everybody produces the same. */
  readonly equalOutput: number | undefined;
  /** By who owns the farm. It can hire. */
  readonly familyOwned: number | undefined;
  readonly familyOnly: FamilyFarms;
}
export function farmViews(country: Country, rows: readonly FamilyFarmRow[]): FarmViews {
  const share = (status: string) => factOf(country, 'farm_workers_by_status', status)?.value;
  const parts = ['employees', 'employers', 'alone', 'helping'].map(share);
  const all = parts.reduce<number>((sum, part) => sum + (part ?? 0), 0);
  const isWhole = parts[0] !== undefined && Math.abs(all - 1) <= 0.001;
  const people = isWhole ? ((parts[2] ?? 0) + (parts[3] ?? 0)) / all : undefined;
  return {
    people,
    equalOutput: people,
    familyOwned: factOf(country, 'farm_family_output_share')?.value,
    familyOnly: familyFarmsOf(rows, country.iso3),
  };
}
