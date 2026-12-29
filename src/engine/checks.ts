import type { CheckRecord } from '../contract';
import type { LibraryFile, PackedCheck } from './files';

/** The checks of a record as the (i) shows them, each with its second source. */
export function checksOf(packed: readonly PackedCheck[], { sources }: LibraryFile): CheckRecord[] {
  return packed.map(({ source: second, value, by, on, ...check }) => {
    const secondSource = second === undefined ? undefined : sources[second];
    return {
      ...check,
      ...(secondSource && { secondSource }),
      ...(value !== undefined && { secondValue: value }),
      checkedBy: by,
      checkedOn: on,
    };
  });
}
