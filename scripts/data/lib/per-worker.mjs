// What a worker adds in law and accounting, and in the other professional services, in countries whose accounts tell the two apart.
// Six publish them. For 27 more the business statistics of Eurostat split a published sum (economy_law_firms.mjs), and those tell it
// better than the six alone. Three countries split it by people. They would only give back what we put in.
import { median } from './fill.mjs';

export const LAW = ['legal_account', 'prof_other'];
/** Whether a row of value added says what a worker adds in its kind of business. */
export const tells = ({ category, quality, method_id: method, note }) =>
  quality === 'measured' || (LAW.includes(category) && method === 'm_law_firms' && note.includes('value added of the two in the business statistics'));

/** The middle of the countries for one kind of business. people(iso3) is its part of all workers there. */
export function middleOf(rows, people) {
  const ratios = rows.map(({ iso3, value }) => Number(value) / (people(iso3) ?? NaN)).filter(one => Number.isFinite(one) && one > 0);
  return { worker: median(ratios), size: median(rows.map(({ value }) => Number(value))), countries: ratios.length };
}
