// Renew just the occupations from the original surveys, after an employment revision.
// node scripts/data/temporary_refresh.mjs [--verify]    The nine inputs stay in data/raw/temporary_jobs.
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { readFileSync, writeFileSync } from 'node:fs';
import { compare, keep, records } from '../world/records.mjs';
import { readTable } from './lib/csv.mjs';

const all = await records('facts');
const id = ({ iso3, indicator, category }) => [iso3, indicator, category].join('/');
const byGroup = 'temporary_share_by_group';
const digest = lines => createHash('sha256').update(JSON.stringify(lines.sort())).digest('hex');
const fingerprint = rows =>
  Object.fromEntries(
    ['employment_by_sector', 'group_by_sector', 'temporary_share', byGroup].map(name => [
      name,
      digest(rows.filter(f => f.indicator === name).map(f => [id(f), Number(f.value)])),
    ]),
  );
const mark = rows => ({
  ...fingerprint(rows),
  countries: digest(readTable('data/taxonomy/countries.csv').map(r => r.iso3)),
  occupations: digest(readTable('data/taxonomy/occupations.csv').map(r => [r.isco08, r.group])),
  groups: digest(readTable('data/taxonomy/groups.csv').map(r => r.id)),
});
const stamp = new URL('temporary_inputs.json', import.meta.url);
const verify = process.argv.includes('--verify');
if (compare.on || verify) {
  // The job counts are committed, but the original surveys aren't. A change to either side requires a full replay.
  assert.deepEqual(
    mark(all),
    JSON.parse(readFileSync(stamp, 'utf8')),
    'Employment, survey totals or occupations changed. Rebuild with node scripts/data/temporary_refresh.mjs',
  );
}
if (!compare.on) {
  const { facts: calculated } = await import('./temporary_jobs.mjs');
  const held = new Map(
    all
      .filter(
        f =>
          f.indicator === byGroup ||
          (f.indicator === 'temporary_share' && f.quality === 'measured'),
      )
      .map(f => [id(f), f]),
  );
  const changes = new Map();
  for (const [
    iso3,
    indicator,
    category,
    value,
    unit,
    year,
    source,
    ,
    quality,
    method = '',
  ] of calculated) {
    const key = id({ iso3, indicator, category });
    const old = held.get(key);
    assert(old && held.delete(key), 'Unexpected or duplicate cell ' + key);
    assert.deepEqual(
      [unit, Number(year), source, quality, method],
      [old.unit, Number(old.year), old.source_id, old.quality, old.method_id],
      key,
    );
    assert(Number.isFinite(value) && value >= 0 && value <= 1, key);
    if (value === Number(old.value)) {
      continue;
    }
    assert(indicator === byGroup && quality === 'estimated', 'Survey total changed for ' + key);
    changes.set(key, { ...old, value: String(value) });
    if (Math.abs(value - Number(old.value)) > 0.01000001) {
      console.log(key, old.value, '->', value);
    }
  }
  assert.equal(held.size, 0, 'Missing cells ' + [...held.keys()].slice(0, 8).join(', '));
  console.log(calculated.length, 'comparisons,', changes.size, 'changed estimates');
  if (verify) {
    assert.equal(changes.size, 0);
  } else {
    const facts = [...changes.values()];
    if (facts.length) {
      await keep({
        by: 'lead',
        mine: f => changes.has(id(f)),
        facts,
        checks: facts.map(({ iso3, indicator, category }) => ({
          iso3,
          indicator,
          category,
          check: 'range',
          checked_by: 'lead',
          checked_on: '2027-01-02',
          result: 'no_second_source',
          note: 'Between 0 and 1 after updating the employment weights. No independent survey of this group.',
        })),
      });
    }
    writeFileSync(
      stamp,
      JSON.stringify(mark(all.map(f => changes.get(id(f)) ?? f)), null, 2) + '\n',
    );
  }
}
