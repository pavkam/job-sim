// People aged 80 and over in 2025, by the United Nations' table of single years of age. They go to lib/age/from80.json. The three age
// shares of the model stay as they are, as these people are in the oldest of them already. See docs/research/care_at_eighty.md.
// Run: node scripts/data/people_from_80.mjs FILE, with the packed table WPP2024_PopulationBySingleAgeSex_Medium_2024-2100.csv.gz.
// The site's rules for programs couldn't be read on 2 January 2027, so this doesn't fetch it. Eurostat's shares for the comparison are fetched.
import { spawn } from 'node:child_process';
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { createInterface } from 'node:readline';
import { records } from '../world/records.mjs';
import { parseLine } from './lib/csv.mjs';
import { curl } from './lib/download.mjs';
import { compared, peopleFrom80 } from './lib/age/from80.ts';

const YEAR = '2025';
const [, , table] = process.argv;
if (!table || !existsSync(table)) {
  throw new Error('Name the packed table of people by single years of age');
}
const rows = [];
let names;
for await (const line of createInterface({ input: spawn('gunzip', ['-c', table]).stdout })) {
  if (!names) {
    names = parseLine(line.slice(line.indexOf('SortOrder')));
  } else if (line.includes(',' + YEAR + ',')) {
    const row = Object.fromEntries(parseLine(line).map((cell, k) => [names[k], cell]));
    const iso3 = row.LocTypeName === 'World' ? 'WLD' : row.ISO3_code;
    if (row.Time === YEAR && row.Variant === 'Medium' && iso3) {
      rows.push({ iso3, age: Number(row.AgeGrpStart), thousands: Number(row.PopTotal), women: Number(row.PopFemale), men: Number(row.PopMale) });
    }
  }
}
const all = peopleFrom80(rows);
const [women, men] = ['women', 'men'].map(sex => peopleFrom80(rows.map(row => ({ ...row, thousands: row[sex] }))));
const bySex = Math.max(...[...all].map(([iso3, { from80 }]) => Math.abs(from80 - women.get(iso3).from80 - men.get(iso3).from80)));

/** Eurostat's codes of the places that it has a share for. */
const EUROPE = { AD: 'AND', AL: 'ALB', AM: 'ARM', AT: 'AUT', AZ: 'AZE', BA: 'BIH', BE: 'BEL', BG: 'BGR', BY: 'BLR', CH: 'CHE', CY: 'CYP', CZ: 'CZE', DE: 'DEU', DK: 'DNK', EE: 'EST', EL: 'GRC', ES: 'ESP', FI: 'FIN', FR: 'FRA', GE: 'GEO', HR: 'HRV', HU: 'HUN', IE: 'IRL', IS: 'ISL', IT: 'ITA', LI: 'LIE', LT: 'LTU', LU: 'LUX', LV: 'LVA', MC: 'MCO', MD: 'MDA', ME: 'MNE', MK: 'MKD', MT: 'MLT', NL: 'NLD', NO: 'NOR', PL: 'POL', PT: 'PRT', RO: 'ROU', RS: 'SRB', RU: 'RUS', SE: 'SWE', SI: 'SVN', SK: 'SVK', SM: 'SMR', TR: 'TUR', UA: 'UKR', UK: 'GBR', XK: 'XKX' };
const RAW = 'data/raw/care/eighty.json';
mkdirSync('data/raw/care', { recursive: true });
if (!(process.env.RESUME && existsSync(RAW))) {
  curl(['-sS', '-f', '-L', '-m', '200', '-o', RAW, 'https://ec.europa.eu/eurostat/api/dissemination/statistics/1.0/data/demo_pjanind?lang=en&freq=A&indic_de=PC_Y80_MAX&time=' + YEAR]);
}
const { dimension, value, status = {} } = JSON.parse(readFileSync(RAW, 'utf8'));
const eurostat = Object.entries(dimension.geo.category.index).flatMap(([geo, at]) => {
  const iso3 = EUROPE[geo];
  return iso3 && all.has(iso3) && Number.isFinite(value[at]) ? [{ iso3, percent: value[at], flag: status[at] ?? '' }] : [];
});
const ours = new Map((await records('facts')).filter(({ indicator, iso3 }) => indicator === 'population' && iso3 !== 'WLD').map(row => [row.iso3, Number(row.value)]));
const { missing, apart } = compared(ours, all);
const places = [...all].sort(([a], [b]) => a.localeCompare(b)).map(([iso3, one]) => '    "' + iso3 + '": ' + JSON.stringify({ all: Math.round(one.all), from65: Math.round(one.from65), from80: Math.round(one.from80) }));
const about = {
  source: 'United Nations, World Population Prospects 2024, people by single years of age, medium variant, CC BY 3.0 IGO',
  on: '1 July ' + YEAR + ', a projection',
  // Ours without a row, and those whose total is more than 5% from ours. Neither goes to another place.
  missing, apart, eurostat,
};
writeFileSync('scripts/data/lib/age/from80.json', JSON.stringify(about, null, 2).slice(0, -2) + ',\n  "places": {\n' + places.join(',\n') + '\n  }\n}\n');
console.log({ places: all.size, bySex, missing, apart, ours: ours.size, eurostat: eurostat.length });
