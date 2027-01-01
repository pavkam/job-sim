import { groups } from './groups.ts';
import { occupations } from './occupations.ts';
import { sectors } from './sectors.ts';
import { countries } from './countries.ts';
import { isco08 } from './isco08.ts';
import { isic4 } from './isic4.ts';
import { cohorts } from './cohorts.ts';
import { spending_kinds } from './spending_kinds.ts';

export const lists = {
  countries,
  groups,
  occupations,
  sectors,
  isco08,
  isic4,
  cohorts,
  spending_kinds,
} as const;
export type ListName = keyof typeof lists;

/** Compatibility for scripts that accept strings at the boundary. Return fresh rows, including when a caller changes a cell. */
export function taxonomyRows(name: ListName): Record<string, string>[] {
  return lists[name].map(row =>
    Object.fromEntries(
      Object.entries(row).map(([field, value]: [string, unknown]) => [
        field,
        Array.isArray(value)
          ? value.join(field === 'coicop' ? ' ' : ';')
          : typeof value === 'boolean'
            ? String(Number(value))
            : String(value),
      ]),
    ),
  );
}
