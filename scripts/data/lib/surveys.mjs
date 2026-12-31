// People at work by division of ISIC rev. 4 in every labour survey that the ILO has, as parts of each kind of business in its section.
import { spawnSync } from 'node:child_process';
import { existsSync, mkdirSync } from 'node:fs';
import { curl } from './download.mjs';
import { readTable } from './tables.mjs';

const RAW = 'data/raw/law_firms';
const FILE = `${RAW}/ec2.csv.gz`;
const ILO = 'https://rplumber.ilo.org/data/indicator/?id=EMP_TEMP_SEX_EC2_NB_A&type=code&format=.csv.gz&timefrom=2010';
mkdirSync(RAW, { recursive: true });
if (!existsSync(FILE)) {
  curl(['-sS', '-f', '-L', '-m', '280', '-o', FILE, ILO]);
}
/** A survey that leaves out the kind of business of more than one in twenty says too little. */
const WHOLE = 0.95;
const kindOf = new Map(readTable('data/taxonomy/sectors.csv').flatMap(({ id, isic4 }) => isic4.split(';').map(division => [division, id])));

const found = new Map();
const { stdout } = spawnSync('gzip', ['-dc', FILE], { maxBuffer: 2 ** 29, encoding: 'utf8' });
for (const [, iso3, survey, division, year, value] of stdout.matchAll(/^(\w{3}),([^,]*),[^,]*,SEX_T,EC2_ISIC4_(TOTAL|[A-U]\d\d),(\d{4}),([\d.]+)/gm)) {
  const all = found.get(iso3) ?? found.set(iso3, new Map()).get(iso3);
  const key = `${year}|${survey}`;
  const one = all.get(key) ?? all.set(key, { year: Number(year), total: 0, kinds: new Map() }).get(key);
  if (division === 'TOTAL') {
    one.total = Number(value);
  } else {
    one.kinds.set(kindOf.get(division), (one.kinds.get(kindOf.get(division)) ?? 0) + Number(value));
  }
}

/** The surveys of a country, the newest first, one a year: people by kind of business. */
export function surveysOf(iso3) {
  const years = new Map();
  for (const { year, total, kinds } of (found.get(iso3) ?? new Map()).values()) {
    const cover = [...kinds.values()].reduce((sum, people) => sum + people, 0) / total;
    if (cover >= WHOLE && cover > (years.get(year)?.cover ?? 0)) {
      years.set(year, { year, cover, kinds });
    }
  }
  return [...years.values()].sort((a, b) => b.year - a.year);
}
/** The part of a kind of business in the people of its section, in one survey. */
export function partIn({ kinds }, kind, section) {
  const all = section.reduce((sum, one) => sum + (kinds.get(one) ?? 0), 0);
  return all > 0 ? (kinds.get(kind) ?? 0) / all : undefined;
}
