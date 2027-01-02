// Read-only. Run against a fresh acquisition made under the normal source policy.
import { readPolicyFile, missingRates, atYearEnd } from './lib/policyPeriods.ts';
import { CRISES } from '../../src/engine/crises.ts';
import { records } from '../world/records.mjs';
import assert from 'node:assert/strict';
const numbers = (await records('episodes')).filter(row => row.indicator === 'policy_rate');
const month = '2026-12';
const file = await readPolicyFile(
  process.argv[2] ?? 'data/raw/money/bis/WS_CBPOL_csv_flat.csv',
  month,
);
const areas = { GRC: 'XM', ESP: 'XM', DEU: 'XM', USA: 'US', BRA: 'BR', SAU: 'SA', THA: 'TH' };
for (const { iso3, from, to } of CRISES) {
  const rates = [];
  for (let year = from; year <= to; year++) {
    const read = atYearEnd(file, areas[iso3], year);
    const record = numbers.find(row => row.iso3 === iso3 && Number(row.year) === year);
    if (iso3 === 'THA') {
      assert.equal(read, undefined);
      assert.equal(record, undefined);
    } else {
      assert.ok(
        record && read !== undefined && Math.abs(record.value - read) < 1e-10,
        iso3 + ' ' + year + ' found ' + read + ' expected ' + record?.value,
      );
    }
    rates.push(read ?? 'missing');
  }
  console.log(iso3, from, to, ...rates);
}
console.log(
  month,
  [...file.monthly.values()].filter(r => r.period === month).length,
  'monthly observations',
);
console.log('Absent or stopped', missingRates(file, month).join(' '));
for (const [area, day] of [...file.daily].sort()) {
  const last = file.monthly.get(area);
  if (day.period >= '2026-10' && last && day.value !== last.value) {
    console.log(area, last.period, last.value, day.period, day.value);
  }
}
