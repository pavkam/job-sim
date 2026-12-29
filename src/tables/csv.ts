import type { FactKey, FactRecord, Iso3 } from '../contract';
import { QUALITY_WORDS } from '../provenance/words';
import type { Column, Row } from './cells';

export type Records = ReadonlyMap<Iso3, ReadonlyMap<FactKey, FactRecord>>;

const HEAD = [
  'place',
  'group',
  'row',
  'column',
  'value',
  'unit',
  'quality',
  'years',
  'sources',
  'links',
  'place_in_source',
  'made_from',
];

/** Commas, quotes and new lines inside a field don't end it. */
const field = (text: string) => (/[",\n\r]/.test(text) ? `"${text.replaceAll('"', '""')}"` : text);

const joined = (values: readonly (string | undefined)[]) =>
  [...new Set(values.filter(value => value))].join('; ');

/** One line for each number of the table, with where it comes from. */
export function tableCsv(
  columns: readonly Column[],
  rows: readonly Row[],
  placeOf: (iso3: Iso3) => string,
  records: Records,
): string {
  const lines = [HEAD];
  const add = (row: Row, group: string) => {
    row.cells.forEach((cell, index) => {
      const { name, unit, how } = columns[index]!;
      if (!cell) {
        return;
      }
      const used = row.iso3
        ? cell.keys
            .map(key => records.get(row.iso3!)?.get(key))
            .filter(record => record !== undefined)
        : [];
      lines.push([
        row.iso3 ? placeOf(row.iso3) : row.name,
        group,
        row.name,
        name,
        cell.said?.file ?? String(cell.value),
        unit,
        QUALITY_WORDS[cell.quality],
        joined(used.map(({ year }) => String(year))),
        joined(used.map(({ source }) => source && `${source.publisher}: ${source.title}`)),
        joined(used.map(({ source }) => source?.url)),
        joined(used.map(({ locator }) => locator)),
        row.iso3 ? [cell.keys.join('; '), how].filter(Boolean).join('. ') : 'Its countries',
      ]);
    });
    row.members.forEach(member => add(member, row.name));
  };
  rows.forEach(row => add(row, ''));
  return `${lines.map(line => line.map(field).join(',')).join('\r\n')}\r\n`;
}
