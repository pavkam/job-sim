/** For the large tables that scripts write. Their names are checked by the build, which costs less than by type. */
import type { By } from './names';
import type { Quantity, Unit } from './number';

/** A table as it is read: the columns once, then a line for each row. A line with a number too many or too few doesn't compile. */
export const table =
  <U extends Unit, const C extends readonly string[]>(unit: U, columns: C) =>
  <R extends string>(
    rows: Readonly<Record<R, { readonly [K in keyof C]: number }>>,
  ): Quantity<U, By<R, By<C[number]>>> => ({
    unit,
    value: Object.fromEntries(
      Object.entries<readonly number[]>(rows).map(([row, line]) => [
        row,
        Object.fromEntries(columns.map((column, k) => [column, line[k]!])),
      ]),
    ) as By<R, By<C[number]>>,
  });
/** A list of a table: one number for each name. */
export const list = <U extends Unit, V>(unit: U, value: V): Quantity<U, V> => ({ unit, value });
