/** The religions of a country. The source rounds its shares, so small groups must not look counted. */
import { RELIGION_NAMES, type Country } from '../contract';
import { read, times, type Cell, type Row } from './cells';
import { tableNumber } from './text';

/** Pew prints five digits after the point, so a share can be off by half of the last one. */
const OFF_BY = 0.000005;

/** The next 1, 2 or 5 with only zeros after it: 7,300 becomes 10,000. Nobody needs to know less than ten people. */
export function plainBound(value: number): number {
  const size = 10 ** Math.floor(Math.log10(Math.max(value, 10)));
  return [1, 2, 5, 10].map(step => step * size).find(step => step >= value)!;
}

/** No finer than the rounding of the share allows: 2,860 that could be 1,430 more or fewer is 3,000. */
export function roundTo(value: number, off: number): number {
  const step = 10 ** Math.max(0, Math.floor(Math.log10(2 * off)));
  return Math.round(value / step) * step;
}

const percent = (share: number) =>
  `${(share * 100).toLocaleString('en-US', { maximumFractionDigits: 3 })}%`;

function groupOf(country: Country, id: string, name: string): Row {
  const row = { id, name, iso3: country.iso3, members: [] };
  const share = read(country, 'religion', id);
  const everyone = read(country, 'population');
  const people = times(everyone, share);
  if (!share || !everyone || !people) {
    return { ...row, cells: [share, people] };
  }
  const lived = tableNumber(everyone.value, 'people');
  const off = everyone.value * OFF_BY;
  const years = `The people are those of ${country.facts.population!.year}, the share is of ${country.facts[`religion:${id}`]!.year}.`;
  if (share.value === 0) {
    const bound = plainBound(off);
    const none: Cell = {
      ...share,
      said: {
        table: tableNumber(share.value + OFF_BY, 'share'),
        file: `under ${OFF_BY.toFixed(6)}`,
      },
    };
    const few: Cell = {
      ...people,
      said: { table: `under ${tableNumber(bound, 'people')}`, file: `under ${bound}` },
    };
    return {
      ...row,
      cells: [none, few],
      steps: [
        'The source says 0%, rounded to a thousandth of a percent.',
        `Of ${lived} people, that means under ${tableNumber(bound, 'people')}, not that nobody is there.`,
        years,
      ],
    };
  }
  const rounded: Cell = { ...people, value: roundTo(people.value, off) };
  return {
    ...row,
    cells: [share, rounded],
    steps: [
      `${lived} people times ${percent(share.value)} is about ${tableNumber(rounded.value, 'people')}.`,
      years,
    ],
  };
}

export const religionRows = (country: Country): readonly Row[] =>
  Object.entries(RELIGION_NAMES).map(([id, name]) => groupOf(country, id, name));
