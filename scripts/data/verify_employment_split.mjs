// Recompute the 70 industry estimates with an independent grouping of the two source files.
// See docs/research/checking_jobs.md for the two inputs. By default, no writes.
import { DatabaseSync } from 'node:sqlite';
import { readTable } from './lib/csv.mjs';
import { industryShare, method, maths } from './lib/employment-split.mjs';

const db = new DatabaseSync('data/build/job-shock.sqlite', { readOnly: true });
const current = db
  .prepare("select * from facts where method_id='m_tim_split' order by iso3,category")
  .all();
const existing = db
  .prepare("select * from checks where indicator='employment_by_sector' and checked_by='lead'")
  .all();
db.close();
const codes = {
  C10T12: 'mfg_food',
  C13T15: 'mfg_light',
  C16T18: 'mfg_light',
  C31T33: 'mfg_light',
  C19: 'mfg_process',
  C20_21: 'mfg_process',
  C22: 'mfg_process',
  C23: 'mfg_process',
  C24_25: 'mfg_metal',
  C28: 'mfg_metal',
  C26_27: 'mfg_elec_veh',
  C29_30: 'mfg_elec_veh',
  H49: 'transport',
  H50: 'transport',
  H51: 'transport',
  H52: 'logistics',
  H53: 'logistics',
};
const ilostat = readTable('data/raw/tiva/ilo_employment_by_sector.csv');
const oecd = readTable('data/raw/tiva/tim_empn.csv');
const checks = [];
const sum = values => values.reduce((a, b) => a + b, 0);
const requireMatch = (test, why) => {
  if (!test) {
    throw new Error(why);
  }
};
const byPlace = Map.groupBy(current, r => r.iso3);
requireMatch(
  [...byPlace.keys()].join(' ') === 'CAN CHL CHN KAZ MYS NZL RUS SAU TWN ZAF',
  'Review the country list',
);
for (const [iso3, industry] of byPlace) {
  const persons = oecd.filter(
    r =>
      r.MEASURE === 'EMPN' &&
      r.TIME_PERIOD === '2022' &&
      r.REF_AREA === iso3 &&
      r.COUNTERPART_AREA === 'W' &&
      Object.hasOwn(codes, r.ACTIVITY),
  );
  requireMatch(
    persons.length === Object.keys(codes).length &&
      new Set(persons.map(r => r.ACTIVITY)).size === persons.length,
    'Missing or duplicate OECD activities in ' + iso3,
  );
  requireMatch(
    persons.every(
      r =>
        r.STRUCTURE_ID === 'OECD.STI.PIE:DSD_TIM_2025@DF_TIM_2025(1.0)' &&
        r.FREQ === 'A' &&
        r.UNIT_MEASURE === 'PS' &&
        r.UNIT_MULT === '3' &&
        r.OBS_VALUE.trim() !== '' &&
        Number(r.OBS_VALUE) >= 0,
    ),
    'Check the TiM edition or units in ' + iso3,
  );
  for (const [section, group] of Map.groupBy(persons, r => r.ACTIVITY[0])) {
    const counts = Map.groupBy(group, r => codes[r.ACTIVITY]);
    const base = ilostat.filter(
      r => r.iso3 === iso3 && r.indicator === 'employment_by_sector' && counts.has(r.category),
    );
    requireMatch(
      base.length === counts.size &&
        new Set(base.map(r => r.category)).size === counts.size &&
        base.every(
          r =>
            r.unit === 'share' &&
            r.source_id === 'ilostat_modelled_2026nov' &&
            r.year === '2025' &&
            r.value.trim() !== '' &&
            Number(r.value) >= 0,
        ),
      'Review the earlier ILO series in ' + iso3,
    );
    const total = sum(base.map(r => Math.round(Number(r.value) * 1e6))) / 1e6;
    const people = rows => sum(rows.map(r => Math.round(Number(r.OBS_VALUE) * 1000)));
    const denominator = people(group);
    for (const [category, rows] of counts) {
      const value = industryShare(total, people(rows), denominator);
      const item = industry.find(r => r.category === category);
      requireMatch(
        item?.value === value &&
          item.year === 2022 &&
          item.source_id === 'oecd_tim_2025' &&
          item.unit === 'share' &&
          item.locator.includes('over section ' + section + ',') &&
          rows.every(r => item.locator.includes(r.ACTIVITY)),
        [iso3, category, item?.value, value].join(' '),
      );
      checks.push({
        iso3,
        indicator: item.indicator,
        category,
        check: 'recalculated',
        second_source_id: 'oecd_tim_2025',
        second_value: value,
        second_year: 2022,
        difference_pct: 0,
        result: 'agrees',
        checked_by: 'lead',
        checked_on: '2027-01-02',
        seen_value: item.value,
        note:
          'The ILO share for section ' +
          section +
          ' in the earlier 2025 series is ' +
          total +
          '. Multiply it by ' +
          people(rows) +
          ' / ' +
          denominator +
          ' people in OECD TiM 2025 (EMPN, 2022, world). The result agrees to five significant digits.',
      });
    }
  }
}
requireMatch(checks.length === 70 && current.length === 70, 'Review coverage');
console.log(
  'Recomputed ' +
    checks.length +
    ' jobs shares across ' +
    byPlace.size +
    ' economies. All agree at five significant digits.',
);
if (process.argv.includes('--apply')) {
  const { keepEach } = await import('../world/records.mjs');
  const mine = r => r.method_id === method.method_id;
  requireMatch(
    existing.every(
      r =>
        !checks.some(
          c =>
            r.iso3 === c.iso3 &&
            r.category === c.category &&
            r.check === c.check &&
            r.second_source_id === c.second_source_id,
        ) || r.checked_on === '2027-01-02',
    ),
    'Keep later reviews intact',
  );
  await keepEach([{ by: 'lead', mine, checks, methods: [method], formulas: [maths] }]);
}
