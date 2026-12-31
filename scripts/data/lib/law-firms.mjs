// Law and accounting (ISIC 69) and head offices with consulting (70) are one sum in most national accounts, and two kinds of business
// here. Eurostat's business statistics have the value added of each. Where they don't, the people at work in each share the sum.
import { spawnSync } from 'node:child_process';
import { existsSync, mkdirSync, readFileSync } from 'node:fs';
import { curl } from './download.mjs';
import { shareOf } from './shared-sum.mjs';

const RAW = 'data/raw/law_firms';
const EUROSTAT =
  'https://ec.europa.eu/eurostat/api/dissemination/statistics/1.0/data/sbs_ovw_act?nace_r2=M69&nace_r2=M70&indic_sbs=AV_MEUR&indic_sbs=EMP_ENT_NR&indic_sbs=EMP_NR&sinceTimePeriod=2021';
const ILO = 'https://rplumber.ilo.org/data/indicator/?id=EMP_TEMP_SEX_EC2_NB_A&type=code&format=.csv.gz&timefrom=2010';
const TWO_LETTERS = { ALB: 'AL', AUT: 'AT', BEL: 'BE', CYP: 'CY', CZE: 'CZ', DEU: 'DE', DNK: 'DK', ESP: 'ES', EST: 'EE', FIN: 'FI', FRA: 'FR', GRC: 'EL', HRV: 'HR', HUN: 'HU', IRL: 'IE', ISL: 'IS', ITA: 'IT', LUX: 'LU', LVA: 'LV', MKD: 'MK', MLT: 'MT', NLD: 'NL', NOR: 'NO', POL: 'PL', PRT: 'PT', ROU: 'RO', SRB: 'RS', SVK: 'SK', SVN: 'SI', SWE: 'SE' };
export const DIVISIONS = ['M69', 'M70'];
const KIND = { M69: 'legal_account', M70: 'prof_other' };

mkdirSync(RAW, { recursive: true });
for (const [url, name] of [
  [EUROSTAT, 'sbs.json'],
  [ILO, 'ec2.csv.gz'],
]) {
  if (!existsSync(`${RAW}/${name}`)) {
    curl(['-sS', '-f', '-L', '-m', '280', '-o', `${RAW}/${name}`, url]);
  }
}
const cube = JSON.parse(readFileSync(`${RAW}/sbs.json`, 'utf8'));
const added = where => {
  let at = 0;
  for (const [k, name] of cube.id.entries()) {
    const place = cube.dimension[name].category.index[where[name] ?? 'A'];
    if (place === undefined) {
      return undefined;
    }
    at = at * cube.size[k] + place;
  }
  return cube.value[at];
};
const YEARS = Object.keys(cube.dimension.time.category.index).sort().reverse();

/** country -> 'year|survey' -> division -> thousands of people */
const people = new Map();
const table = spawnSync('gzip', ['-dc', `${RAW}/ec2.csv.gz`], { maxBuffer: 2 ** 28, encoding: 'utf8' }).stdout;
for (const [, iso3, survey, division, year, value] of table.matchAll(/^(\w{3}),([^,]*),[^,]*,SEX_T,EC2_ISIC4_(M69|M70),(\d{4}),([\d.]+)/gm)) {
  const surveys = people.get(iso3) ?? people.set(iso3, new Map()).get(iso3);
  const key = `${year}|${survey}`;
  (surveys.get(key) ?? surveys.set(key, new Map()).get(key)).set(division, Number(value));
}

/** The part of law and accounting in the sum of both, or undefined where nobody tells them apart. */
export function lawPart(iso3) {
  const geo = TWO_LETTERS[iso3];
  const year = geo && YEARS.find(time => DIVISIONS.every(one => added({ nace_r2: one, indic_sbs: 'AV_MEUR', geo, time }) > 0));
  if (year) {
    const parts = shareOf(DIVISIONS, one => KIND[one], one => added({ nace_r2: one, indic_sbs: 'AV_MEUR', geo, time: year }));
    return { part: parts.legal_account, by: 'value added', year };
  }
  const newest = [...(people.get(iso3) ?? [])].filter(([, of]) => of.size === 2).sort(([a], [b]) => b.localeCompare(a))[0];
  if (newest) {
    const parts = shareOf(DIVISIONS, one => KIND[one], one => newest[1].get(one));
    return { part: parts.legal_account, by: 'people', year: newest[0].slice(0, 4) };
  }
  return undefined;
}

/** What law and accounting firms add in the business statistics, in millions of euros. */
export function lawSize(iso3, year) {
  const geo = TWO_LETTERS[iso3];
  return { geo, millions: added({ nace_r2: 'M69', indic_sbs: 'AV_MEUR', geo, time: year }) };
}

/** What the record says about its split. economy_law_firms.mjs reads the sum from here when it runs again. */
export function lawNote(kind, sum, { part, by, year }) {
  const note = `Law and accounting, head offices and consulting together are ${(sum * 100).toPrecision(5)}% of GDP. Law and accounting get ${(part * 100).toFixed(1)}% of that, their part of the ${by === 'people' ? 'people at work in the two' : 'value added of the two in the business statistics'} in ${year}`;
  return kind === 'legal_account' ? note : `${note}. The rest of it is here, with engineers, researchers, advertising and others`;
}
/** The published sum, where a note names it. */
export function sumIn(note) {
  const written = /consulting together are ([\d.]+)% of GDP/.exec(note);
  return written ? Number(written[1]) / 100 : undefined;
}
