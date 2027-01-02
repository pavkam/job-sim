// Update the affected estimates after an input revision. Leave existing
// source comparisons at their recorded values and date the new total checks.
import assert from 'node:assert/strict';
import { records, keep } from '../../world/records.mjs';
export async function refreshGroups(rows) {
  const id = r => [r.iso3, r.indicator, r.category].join('/');
  const old = new Map(
    (await records('facts')).filter(r => r.source_id === 'team_labour_groups').map(r => [id(r), r]),
  );
  const facts = [],
    checks = [];
  for (const [key, group] of Map.groupBy(rows, r => r.iso3 + '/' + r.indicator)) {
    const current = group.filter(r => old.has(id(r)));
    if (!current.length) {continue;}
    const total = group.reduce((a, r) => a + Number(r.value), 0);
    assert(
      current.length === 8 &&
        group.length === 8 &&
        Math.abs(total - 1) < 0.000005 &&
        group.every(r => Number(r.value) >= 0),
      key,
    );
    for (const row of current) {
      const before = old.get(id(row));
      assert(before.quality === 'estimated' && before.method_id === row.method_id, key);
      if (Number(before.value) === row.value && Number(before.year) === Number(row.year)) {continue;}
      facts.push(row);
      checks.push({
        iso3: row.iso3,
        indicator: row.indicator,
        category: row.category,
        check: 'total',
        result: 'agrees',
        checked_by: 'lead',
        checked_on: '2027-01-02',
        seen_value: row.value,
        note:
          'Recalculated after updating industry shares. The eight group shares sum to ' +
          total.toFixed(6) +
          ' after rounding.',
      });
    }
  }
  console.log(
    'Recalculated',
    facts.length,
    'estimates in',
    new Set(facts.map(r => r.iso3)).size,
    'countries',
    Object.fromEntries(
      [...Map.groupBy(facts, r => r.indicator)].map(([key, v]) => [key, v.length]),
    ),
  );
  if (facts.length && process.argv.includes('--refresh')) {
    const ids = new Set(facts.map(id));
    await keep({ by: 'lead', mine: r => ids.has(id(r)), facts, checks });
  }
}
