// Who would have nothing to live on when a job goes, for Germany and 21 more countries of Europe as the German guess has it (no_choice_germany.mjs).
// A comparison with two ends. Nothing goes into the model: see docs/research/sole_earners_europe.md. Run: node scripts/data/sole_earners_europe.mjs
import { existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { curl } from './lib/download.mjs';
import { records } from '../world/records.mjs';
import {
  aloneAt,
  countsApart,
  missOf,
  MONTHS,
  newest,
  shortAfter,
  soleEarners,
  stepOf,
} from './lib/households/soleEarners.ts';
import { americanLevels, homesOf, savingsIn, table } from './lib/households/sole_tables.mjs';

const RAW = 'data/raw/sole/';
const EUROSTAT = 'https://ec.europa.eu/eurostat/api/dissemination/statistics/1.0/data/';
const FILES = {
  'people.json':
    EUROSTAT +
    'lfst_hhindws?lang=en&freq=A&age=Y_GE18&sex=T&unit=THS_PER&wstatus=EMP&time=2024&time=2025',
  'homes.json': EUROSTAT + 'lfst_hhwhnpt?lang=en&freq=A&unit=THS_PER&time=2024&time=2025',
  'oecd_wealth.csv':
    'https://sdmx.oecd.org/public/rest/data/OECD.WISE.INE,DSD_WEALTH@DF_WEALTH,/all?startPeriod=2009&dimensionAtObservation=AllDimensions&format=csvfile',
};
mkdirSync(RAW, { recursive: true });
for (const [name, url] of Object.entries(FILES)) {
  if (!existsSync(RAW + name)) {
    curl(['-sS', '-f', '-L', '-m', '300', '-o', RAW + name, url]);
  }
}
const GEO = {
  BE: 'BEL',
  BG: 'BGR',
  CZ: 'CZE',
  DK: 'DNK',
  DE: 'DEU',
  EE: 'EST',
  IE: 'IRL',
  EL: 'GRC',
  ES: 'ESP',
  FR: 'FRA',
  HR: 'HRV',
  IT: 'ITA',
  CY: 'CYP',
  LV: 'LVA',
  LT: 'LTU',
  LU: 'LUX',
  HU: 'HUN',
  MT: 'MLT',
  NL: 'NLD',
  AT: 'AUT',
  PL: 'POL',
  PT: 'PRT',
  RO: 'ROU',
  SI: 'SVN',
  SK: 'SVK',
  FI: 'FIN',
  SE: 'SWE',
  NO: 'NOR',
  UK: 'GBR',
  BA: 'BIH',
  ME: 'MNE',
  MK: 'MKD',
  RS: 'SRB',
  TR: 'TUR',
};
const [people, homes] = [table(RAW + 'people.json'), table(RAW + 'homes.json')];
const savings = savingsIn(RAW + 'oecd_wealth.csv');
const america = savings.USA;
const levels = americanLevels(await records('facts'), await records('errors'));
const round = (share, digits = 7) => Number(share.toPrecision(digits));
const all = ends =>
  Object.fromEntries(Object.entries(ends).map(([end, share]) => [end, round(share)]));
const counts = [];
const rows = [];
const refused = [];
for (const [geo, iso3] of Object.entries(GEO).sort(([, a], [, b]) => (a < b ? -1 : 1))) {
  const here = ['2024', '2025'].map(time => ({
    year: Number(time),
    homes: homesOf(people, homes, { geo, time }),
  }));
  for (const { year, homes: one } of here) {
    if (one) {
      counts.push({ iso3, year, apart: round(100 * countsApart(one), 3) });
    }
  }
  const now = here[1].homes;
  const saved = savings[iso3] ?? [];
  const why = !now
    ? 'Eurostat has no full counts of 2025'
    : !newest(saved)
      ? 'the OECD has no year with both three and six months'
      : Math.abs(countsApart(now)) > 0.005
        ? 'couples do not add up in 2025'
        : '';
  if (why !== '') {
    refused.push({ iso3, why });
    continue;
  }
  const { status, ...number } = now;
  const alone = soleEarners(number);
  rows.push({
    iso3,
    year: 2025,
    homes: number,
    homesStatus: status,
    savings: saved.map(one => ({
      ...one,
      ...(one.three && { three: round(one.three, 6) }),
      ...(one.six && { six: round(one.six, 6) }),
    })),
    alone: all(alone),
    miss: round(100 * missOf(saved, america), 3),
    levels: levels.map(level => ({
      alone: all(aloneAt(alone, level)),
      after: Object.fromEntries(
        MONTHS.map(months => [
          months,
          all(shortAfter(alone, level, stepOf(saved, america, months), months)),
        ]),
      ),
    })),
  });
}
// How far off the same step is in every country of the OECD's table, not only in these
const misses = Object.entries(savings)
  .filter(([place, years]) => place !== 'USA' && newest(years))
  .map(([place, years]) => [place, 100 * missOf(years, america)])
  .sort(([, a], [, b]) => Math.abs(a) - Math.abs(b));
writeFileSync(
  'scripts/data/lib/households/soleEarners.json',
  JSON.stringify(
    {
      read: '2027-01-02',
      source:
        'Eurostat lfst_hhindws and lfst_hhwhnpt of 10 December 2026, CC BY 4.0; OECD DSD_WEALTH@DF_WEALTH(1.0), SH_LFA_B, PL_25 and PL_50; the American count of the model',
      america,
      levels,
      counts,
      refused,
      misses: misses.map(([place, miss]) => [place, round(miss, 3)]),
      rows,
    },
    null,
    1,
  ) + '\n',
);
const show = ends => ['low', 'value', 'high'].map(end => (100 * ends[end]).toFixed(1)).join(' / ');
for (const one of rows) {
  console.log(
    one.iso3,
    newest(one.savings).year,
    one.homesStatus || '-',
    newest(one.savings).status || '-',
    show(one.alone),
    one.miss.toFixed(2),
    show(one.levels[0].after[3]),
  );
}
console.log(
  'counts apart',
  counts.filter(({ apart }) => Math.abs(apart) > 0.5),
  'refused',
  refused,
  misses.length,
  'middle miss',
  misses.slice(Math.floor((misses.length - 1) / 2), Math.floor(misses.length / 2) + 1),
);
