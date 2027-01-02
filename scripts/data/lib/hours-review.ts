// How a second reader works out hours of work. Written from the method texts, shares no code with hours_by_occupation.mjs.
import { middle } from './middle.ts';

/** The week of an occupation over the week of all employees. Several parts count by their people. Undefined where a part is missing. */
export function hoursAgainstAll(
  parts: readonly { hours: number | undefined; people: number | undefined }[],
  all: number | undefined,
): number | undefined {
  const known = parts.filter(part => part.hours !== undefined);
  if (!all || known.length === 0) {
    return undefined;
  }
  if (known.length === 1) {
    return known[0]!.hours! / all;
  }
  if (known.some(part => part.people === undefined)) {
    return undefined;
  }
  const people = known.reduce((sum, part) => sum + part.people!, 0);
  return known.reduce((sum, part) => sum + part.hours! * part.people!, 0) / people / all;
}

/** The hours that stand for each band of the week. Everything from 35 on is full time. */
const BANDS: readonly (readonly [band: string, hours: number, full: boolean])[] = [
  ['H01-14', 8, false],
  ['H15-29', 22, false],
  ['H30-34', 32, false],
  ['H35-39', 37.5, true],
  ['H40-48', 42, true],
  ['HGE49', 56, true],
];

/** The week of those with 35 hours and more over the week of all. Undefined where a band is missing. */
export function weekAgainstAverage(people: ReadonlyMap<string, number>): number | undefined {
  if (!BANDS.every(([band]) => people.has(band))) {
    return undefined;
  }
  const week = (bands: typeof BANDS) =>
    bands.reduce((sum, [band, hours]) => sum + people.get(band)! * hours, 0) /
    bands.reduce((sum, [band]) => sum + people.get(band)!, 0);
  return week(BANDS.filter(([, , full]) => full)) / week(BANDS);
}

interface Place {
  region: string;
  income_level: string;
}
/** The middle of the closest countries: same region and income, then the same income, then all. Four are the fewest. */
export function closest(
  known: ReadonlyMap<string, number>,
  here: Place,
  about: (iso3: string) => Place,
) {
  const alike = [...known].filter(([iso3]) => about(iso3).income_level === here.income_level);
  const near = alike.filter(([iso3]) => about(iso3).region === here.region);
  const used = [near, alike, [...known]].find(list => list.length >= 4);
  if (!used) {
    throw new Error('Fewer than four countries');
  }
  return { value: middle(used.map(([, value]) => value)), countries: used.length };
}
