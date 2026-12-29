// The ILO's survey tables, read again from ILOSTAT (type=code, both sexes, since 2012), and our own split of them.
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { occupations, root, sectors } from './facts.mjs';

/** country|survey|year -> code -> thousands of people. The first eight columns never hold a comma. */
export function survey(id, column, pick) {
  const all = new Map();
  for (const line of readFileSync(join(root, `data/raw/again-ilostat/${id}.csv`), 'utf8').split('\n')) {
    const cells = line.split(',');
    const code = pick(cells);
    if (code === undefined) {continue;}
    const value = Number(cells[column + 1]);
    if (cells[column + 1] === '' || !Number.isFinite(value)) {continue;}
    const key = `${cells[0]}|${cells[1]}|${cells[column]}`;
    if (!all.has(key)) {all.set(key, new Map());}
    all.get(key).set(code, value);
  }
  return all;
}
const after = (text, start) => (text?.startsWith(start) ? text.slice(start.length) : undefined);
export const byOccupation = () => survey('EMP_TEMP_SEX_OC2_NB_A', 5, c => after(c[4], 'OC2_ISCO08_'));
export const byBusiness = () => survey('EMP_TEMP_SEX_EC2_NB_A', 5, c => after(c[4], 'EC2_ISIC4_'));
export const byBoth = () =>
  survey('EMP_TEMP_SEX_OCU_EC2_NB_A', 6, c => {
    const [major, division] = [after(c[4], 'OCU_ISCO08_'), after(c[5], 'EC2_ISIC4_')];
    return major === undefined || division === undefined ? undefined : `${major}|${division}`;
  });

/** Two-digit ISCO code -> our occupation, and ISIC division -> our kind of business. */
export const occupationOf = new Map(occupations.filter(o => o.parent === '').flatMap(o => o.isco08.split(';').map(code => [code, o])));
export const sectorOf = new Map(sectors.flatMap(s => s.isic4.split(';').map(code => [code, s])));

/** The survey a record says it was made from. */
export function surveyOf(fact) {
  const found = /\(survey ([^,]+), (\d{4})\)/.exec(fact.locator);
  return found && `${fact.iso3}|${found[1]}|${found[2]}`;
}
