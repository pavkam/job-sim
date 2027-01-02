// Match every published amount and flag by its labelled dimensions, including missing cells.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { table } from './lib/households/sole_tables.mjs';
const ISO2 = {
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
  IS: 'ISL',
  NO: 'NOR',
  RS: 'SRB',
};

const report = JSON.parse(readFileSync('model/familyFarmOutput.json', 'utf8'));
assert.deepEqual(report.from.sources, ['eurostat_farm_labour', 'eurostat_farm_form']);
const rows = new Map(report.rows.map(p => [p.iso3 + p.year, p]));
assert.equal(rows.size, report.rows.length);
const counts = { observed: 0, absent: 0 };
const sheets = ['lf', 'leg'].map(s => table('data/raw/farm/' + s + '.json'));
for (const [geo, iso] of Object.entries(ISO2)) {
  for (const time of ['2020', '2023']) {
    const row = rows.get(iso + time);
    const scope = {
      geo,
      time,
      leg_form: 'TOTAL',
      farmtype: 'TOTAL',
      statinfo: 'ABVTH',
      unit: 'EUR',
    };
    const matches = (value, cell) => {
      assert.equal(value?.value, cell?.value ?? undefined, iso + time);
      if (value) {
        assert.equal(value.status.replaceAll('|', ''), cell?.flag ?? '', iso + time);
        counts.observed++;
      } else {
        counts.absent++;
      }
    };
    matches(sheets[1]({ ...scope, uaarea: 'TOTAL', so_eur: 'TOTAL' }), row?.byForm);
    const family = fam_farm => sheets[0]({ ...scope, fam_farm, age: 'TOTAL', sex: 'T' });
    matches(family('TOTAL'), row?.all);
    for (const [code, name] of Object.entries({
      PC0: 'none',
      PC100: 'all',
      'PC50-99': 'overHalf',
      'PC_GT0-49': 'underHalf',
    })) {
      matches(family(code), row?.byLabour[name]);
    }
    rows.delete(iso + time);
  }
}
assert.equal(rows.size, 0);
console.log(counts);
