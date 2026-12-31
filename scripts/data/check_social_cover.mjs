// The second look at who gets a pension or a disability benefit (pension_coverage, disability_coverage), by somebody who did not enter them.
// Reads the table of the ILO anew and holds every number against its year there, and against the last years before it in the same country. Writes checks, no facts.
// Run: node scripts/data/check_social_cover.mjs (RESUME=1 reuses the download in data/raw/pensions, DRY=1 writes nothing)
import { existsSync, mkdirSync } from 'node:fs';
import { keep, records } from '../world/records.mjs';
import { readTable } from './lib/csv.mjs';
import { curl } from './lib/download.mjs';

const WHO = 'researcher-1';
const READ = '2026-12-31';
const RAW = 'data/raw/pensions';
const FILE = `${RAW}/ilo.csv`;
const PARTS = { pension_coverage: 'SOC_CONTIG_PENSION', disability_coverage: 'SOC_CONTIG_DISAB' };
/** The records have three decimals, the ILO one decimal of a percent. */
const ROUNDED = 0.00051;
/**
 * At first every number was held against the middle of all other years. That found 37, nearly all of them countries where ever more people were
 * taken in over twenty years, such as Mexico and Peru. So only a jump within a short time counts.
 */
const APART = 0.2;
const SOON = 3;

mkdirSync(RAW, { recursive: true });
if (process.env.RESUME !== '1' || !existsSync(FILE)) {
  curl(['-sS', '-L', '--fail', '-m', '280', '-o', FILE, 'https://rplumber.ilo.org/data/indicator/?id=SDG_0131_SEX_SOC_RT_A&format=.csv']);
}
const published = Map.groupBy(
  readTable(FILE).filter(row => row.sex === 'SEX_T' && row.obs_value !== ''),
  row => `${row.ref_area}|${row.classif1}`,
);
const checks = [];
for (const { iso3, indicator, value, year, source_id: source } of await records('facts')) {
  if (!(indicator in PARTS) || source !== 'ilo_siq') {
    continue;
  }
  const rows = published.get(`${iso3}|${PARTS[indicator]}`) ?? [];
  const same = rows.find(row => row.time === year);
  const newest = rows.map(row => row.time).sort().at(-1);
  const isSame = same !== undefined && Math.abs(Number(same.obs_value) / 100 - Number(value)) <= ROUNDED;
  const base = { iso3, indicator, category: '', second_source_id: '', second_value: '', difference_pct: '', checked_by: WHO, checked_on: READ };
  checks.push({
    ...base, check: 'source_reread', result: isSame && newest === year ? 'agrees' : 'differs_open',
    note: isSame
      ? newest === year ? 'Read anew at the ILO: the same number, and no newer year' : `Read anew at the ILO: the same number, but ${newest} is there too`
      : `Read anew at the ILO: ${same ? `${same.obs_value}% for ${year}` : `nothing for ${year}`}`,
  });
  const before = rows.filter(row => row.time < year && Number(year) - Number(row.time) <= SOON).sort((a, b) => b.time - a.time)[0];
  if (before && Math.abs(Number(value) - Number(before.obs_value) / 100) > APART) {
    checks.push({
      ...base, check: 'range', result: 'differs_open',
      note: `The ILO has ${Number(before.obs_value).toFixed(0)}% for ${before.time}. So the law or the way of counting changed, or one of the two is wrong`,
    });
  }
}
console.log([...Map.groupBy(checks, one => `${one.indicator} ${one.check} ${one.result}`)].map(([kind, list]) => `${kind} ${list.length}`).join(', '));
for (const one of checks.filter(({ result }) => result !== 'agrees')) {
  console.log(one.iso3, one.indicator, one.note);
}
if (process.env.DRY !== '1') {
  await keep({ by: WHO, mine: () => false, checks });
}
