/**
 * All firms and all employers of Eurostat for 2021 to 2024, and the same by legal form. Writes model/businessPopulation.json, which tests the
 * closings that we use. See docs/model/closures-check.md.
 * Save these first with scripts/data/lib/download.mjs in data/raw/lives/, where API is https://ec.europa.eu/eurostat/api/dissemination:
 * all.csv        API/sdmx/2.1/data/bd_size/A.TOTAL.TOTAL.ENT_NR+ENT_BRTH_NR+ENT_DTH_NR.B-S_X_O_S94.?format=SDMX-CSV&startPeriod=2021&endPeriod=2024
 * employers.csv  the same of bd_salge1_size, with ENT_SALGE1_NR+ENT_SALGE1_BRTH_NR+ENT_SALGE1_DTH_NR
 * all_form.json  API/statistics/1.0/data/bd_l_form?lang=en&nace_r2=B-S_X_O_S94&time=2021&time=2022&time=2023&time=2024
 * employers_form.json  the same of bd_salge1_l_form
 * Run: node scripts/data/business_population.mjs
 */
import { readFileSync, writeFileSync } from 'node:fs';
import { parseLine } from './lib/csv.mjs';
import { records } from '../world/records.mjs';
import { reader } from './lib/spendingDraws.mjs';

const RAW = 'data/raw/lives/';
const WHAT = { active: 'NR', opened: 'BRTH_NR', closed: 'DTH_NR' };
const SETS = {
  businesses: { file: 'all', code: 'ENT_', source: 'eurostat_bd_size' },
  employers: { file: 'employers', code: 'ENT_SALGE1_', source: 'eurostat_bd_salge1_size' },
};
const FORMS = ['ENT_SOLE', 'ENT_PA', 'ENT_LL'];
/** Places by the code of Eurostat, from the facts that already name it. */
const iso = new Map([['EU27_2020', 'EU27']]);
for (const { iso3, indicator, locator } of await records('facts')) {
  if (/^(businesses|employers)_opening$/.test(indicator) && locator.startsWith('bd_')) {
    iso.set(locator.split(', ')[2], iso3);
  }
}
const out = { cells: 0, rows: {}, byForm: { compared: 0, equal: 0, sums: 0, sumsEqual: 0, sumsOffByOne: 0 } };
for (const [who, { file, code }] of Object.entries(SETS)) {
  const [head, ...lines] = readFileSync(RAW + file + '.csv', 'utf8').split(/\r?\n/).filter(Boolean);
  const names = parseLine(head);
  const cells = new Map(
    lines
      .map(line => Object.fromEntries(parseLine(line).map((cell, k) => [names[k], cell])))
      .filter(row => row.OBS_VALUE !== '')
      .map(row => [[row.indic_sbs, row.geo, row.TIME_PERIOD].join('|'), { value: Number(row.OBS_VALUE), flag: row.OBS_FLAG }]),
  );
  out.cells += cells.size;
  const at = (what, geo, year) => cells.get([code + WHAT[what], geo, year].join('|'));
  const geos = [...new Set([...cells.keys()].map(key => key.split('|')[1]))];
  out.rows[who] = geos.flatMap(geo =>
    [2021, 2022, 2023].flatMap(year => {
      const four = [at('active', geo, year), at('opened', geo, year + 1), at('active', geo, year + 1), at('closed', geo, year)];
      if (!four.every(Boolean)) {
        return [];
      }
      const [before, opened, after, closed] = four.map(cell => cell.value);
      const flags = [...new Set(four.flatMap(cell => [...cell.flag]))].sort().join('');
      return [{ iso3: iso.get(geo) ?? geo, year, before, opened, after, closed, ...(flags && { flags }) }];
    }),
  );
  const own = JSON.parse(readFileSync(RAW + file + '_form.json', 'utf8'));
  const form = reader(own);
  const hasPlace = geo => geo in own.dimension.geo.category.index;
  for (const [key, { value }] of cells) {
    const [indic_sbs, geo, time] = key.split('|');
    if (!hasPlace(geo)) {
      continue;
    }
    const read = leg_form => form({ freq: 'A', nace_r2: 'B-S_X_O_S94', indic_sbs, geo, time, leg_form });
    const total = read('TOTAL');
    if (Number.isFinite(total)) {
      out.byForm.compared++;
      out.byForm.equal += Number(total === value);
      const parts = FORMS.map(read);
      if (parts.every(Number.isFinite)) {
        const off = Math.abs(parts.reduce((a, b) => a + b, 0) - total);
        out.byForm.sums++;
        out.byForm.sumsEqual += Number(off === 0);
        out.byForm.sumsOffByOne += Number(off === 1);
      }
    }
  }
}
writeFileSync(
  'model/businessPopulation.json',
  JSON.stringify(
    {
      from: { sources: Object.values(SETS).map(one => one.source), tables: ['bd_size', 'bd_salge1_size', 'bd_l_form', 'bd_salge1_l_form'], read: '2027-01-02' },
      covers: 'B-S_X_O_S94, all sizes and ages. Each row: active in the year, opened in the next, active in the next, recorded as closed in the year',
      ...out,
    },
    undefined,
    2,
  ) + '\n',
);
console.log(out.cells, JSON.stringify(out.byForm));
