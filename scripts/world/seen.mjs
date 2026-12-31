/**
 * A look at a whole table once some of its numbers are others: one look for each number that it saw. `now` gives for each category that
 * is still there the old number where it is another one today, else undefined. What the look never saw has no place in `now`.
 */
export const lookByNumber = (row, now) =>
  [...now].map(([category, old]) => ({
    at: row.at,
    cells: { ...row.cells, category, seen_value: old ?? row.cells.seen_value ?? '' },
  }));
