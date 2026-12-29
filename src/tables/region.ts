/** The sheet behind a region in the table of countries. */
import { WORLD } from '../contract';
import type { SheetRequest } from '../provenance/openSheet';
import { weakest, type Column, type Row } from './cells';

/** A region has no records of its own, so the sheet says which countries count and how. */
export function behindRegion(
  { name, cells, members }: Row,
  columns: readonly Column[],
): SheetRequest {
  const steps = columns.flatMap(({ name: column, region }, index) => {
    if (!cells[index] || !region) {
      return [];
    }
    const count = members.filter(member => member.cells[index]).length;
    const which =
      count === members.length
        ? `all ${count} countries`
        : `${count} of ${members.length} countries`;
    return [{ text: `${column}: ${region}, from ${which}.` }];
  });
  const what =
    'Made from the countries of this region that have a number. Each country has its own records: click its row.';
  return {
    name,
    what,
    question: { kind: 'facts', iso3: WORLD, keys: [] },
    tab: 'origin',
    known: {
      title: name,
      what,
      quality: weakest(cells.flatMap(cell => (cell ? [cell.quality] : []))),
      steps,
      facts: [],
      effects: [],
      causes: [],
      limits: '',
    },
  };
}
