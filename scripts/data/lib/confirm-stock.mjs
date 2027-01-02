// Optional, for the reviewed PWT 11.0 original only. No fallback release.
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { readXlsx } from './office.mjs';
import { localFile } from './releases.mjs';

export function dataPath(workbook, relations) {
  const sheet = workbook.match(/<sheet\b[^>]*\bname="Data"[^>]*>/g);
  assert.equal(sheet?.length, 1, 'Expected one Data worksheet');
  const id = /\br:id="([^"]+)"/.exec(sheet[0])?.[1];
  assert(id);
  const target = relations
    .match(/<Relationship\b[^>]*>/g)
    ?.filter(x => x.includes('Id="' + id + '"'));
  assert.equal(target?.length, 1);
  const part = /\bTarget="([^"]+)"/.exec(target[0])?.[1]?.replace(/^\/?xl\//, '');
  assert(/^worksheets\/sheet\d+\.xml$/.test(part), 'Unexpected worksheet path');
  return 'xl/' + part;
}

export function nationalPrices([labels, ...table]) {
  const cols = ['countrycode', 'year', 'rnna', 'rgdpna', 'delta'].map(id => {
    const at = labels.indexOf(id);
    assert(at >= 0 && at === labels.lastIndexOf(id), 'Expected exactly one ' + id);
    return at;
  });
  const found = new Map(),
    pairs = new Set();
  for (const row of table) {
    const [iso, year, capital, output, wear] = cols.map(i => row[i]);
    if (!iso) {
      continue;
    }
    assert(/^[A-Z]{3}$/.test(iso) && /^\d{4}$/.test(year));
    assert(!pairs.has(iso + year), 'Duplicate country year ' + iso + year);
    pairs.add(iso + year);
    if (![capital, output, wear].every(v => Number.isFinite(+v) && +v > 0)) {
      continue;
    }
    if ((found.get(iso)?.year ?? '') < year) {
      found.set(iso, { year, capital_output_ratio: +capital / +output, depreciation_rate: +wear });
    }
  }
  return found;
}

export function confirm(r) {
  const file = localFile('pwt11');
  const part = p => execFileSync('unzip', ['-p', file, p], { encoding: 'utf8' });
  const sheet = dataPath(part('xl/workbook.xml'), part('xl/_rels/workbook.xml.rels'));
  const rows = nationalPrices(readXlsx(file, sheet));
  for (const f of r.facts.filter(
    f =>
      f.source_id === 'pwt_110' &&
      ['capital_output_ratio', 'depreciation_rate'].includes(f.indicator) &&
      r.state(f) !== 'current',
  )) {
    const p = rows.get(f.iso3);
    assert.equal(p?.year, f.year, f.iso3);
    const v = p[f.indicator];
    r.add(
      f,
      v,
      'PWT 11.0 Data. Latest complete year for net capital and real GDP at 2021 national prices, and for the annual depreciation fraction calculated from asset composition.',
      { rounded: +v.toFixed(4) },
    );
  }
}
