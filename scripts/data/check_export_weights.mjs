// A fresh calculation of the nine small export weights whose four-place rounding made the previous comparison look stale.
// Only reads the World Bank files in data/raw/check_trade_debt. --apply saves the comparisons.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { keep, model, ownIn } from '../world/records.mjs';
import { measuresByYear } from './lib/partner-exports.mjs';
const selected = { fuel: 'BFA COM HND LUX NCL VCT', metals: 'IRQ TLS', food: 'VEN' };
const code = { fuel: 'FUEL', metals: 'MMTL', food: 'FOOD' };
const { rows } = await model();
const indicator = 'world_price_share_exports';
const eligible = ownIn(rows, 'checks', k => k === indicator);
const checks = [];
const series = new Map();
function read(id, iso3) {
  if (!series.has(id)) {
    const [meta, data] = JSON.parse(
      readFileSync('data/raw/check_trade_debt/' + id + '.json', 'utf8'),
    );
    assert.equal(meta.lastupdated, '2026-12-16');
    assert.equal(meta.pages, 1);
    assert(data.every(r => r.indicator.id === id));
    series.set(id, new Map(data.map(r => [r.countryiso3code + r.date, r.value])));
  }
  return y => series.get(id).get(iso3 + y);
}
for (const [category, list] of Object.entries(selected))
  {for (const iso3 of list.split(' ')) {
    const f = rows.facts.find(
      r =>
        r.cells.iso3 === iso3 && r.cells.indicator === indicator && r.cells.category === category,
    ).cells;
    const goods = 'TX.VAL.' + code[category] + '.ZS.UN';
    const total = 'BX.GSR.GNFS.CD';
    assert.equal(f.source_id, 'wb_world_price_goods');
    assert(
      f.locator.startsWith(
        'World Bank ' + goods + ' x TX.VAL.MRCH.CD.WT / ' + total + ', mean of ',
      ),
    );
    const years = f.locator.match(/20\d\d/g);
    assert.equal(years.length, 3);
    assert.equal(years.at(-1), f.year);
    const second = measuresByYear(
      years,
      read(goods, iso3),
      read('TX.VAL.MRCH.CD.WT', iso3),
      read(total, iso3),
    );
    assert.equal(Number(second.toFixed(4)), Number(f.value));
    const result = {
      iso3,
      indicator,
      category,
      check: 'recalculated',
      result: 'agrees',
      checked_by: 'lead',
      checked_on: '2027-01-02',
      seen_value: f.value,
      second_value: second,
      second_source_id: f.source_id,
      second_year: f.year,
      difference_pct: 100 * (second / Number(f.value) - 1),
      note:
        'WDI, 16 December 2026. In ' +
        years.join(', ') +
        ', multiply ' +
        goods +
        ' divided by 100 by merchandise exports over the larger of merchandise and total exports (' +
        total +
        '). The mean agrees at four decimals. The percentage gap uses the unrounded mean.',
    };
    assert(!eligible(result), iso3 + ' already entered by this reviewer');
    checks.push(result);
    console.log(iso3, category, years.join('/'), second, 'stored', f.value);
  }}
assert.equal(checks.length, 9);
if (process.argv.includes('--apply')) {await keep({ by: 'lead', mine: () => false, checks });}
