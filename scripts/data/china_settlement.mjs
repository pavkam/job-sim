// Update the source trail of eight estimates. Leave the observed aggregate out of the invoice series.
import assert from 'node:assert/strict';
import { locator, method, noteFor, reports, settlement } from './lib/yuan-settlement.mjs';
import { records, keep } from '../world/records.mjs';
const mine = r =>
  r.iso3 === 'CHN' && ['exports_billed_in', 'imports_billed_in'].includes(r.indicator);
const facts = (await records('facts'))
  .filter(mine)
  .map(r => ({ ...r, locator, note: noteFor(r.indicator.split('_')[0]) }));
for (const side of ['exports', 'imports']) {
  const rows = facts.filter(f => f.indicator === side + '_billed_in');
  assert.deepEqual(rows.map(f => f.category).sort(), ['EUR', 'USD', 'other', 'own']);
  assert(
    rows.every(
      f =>
        f.method_id === method.method_id &&
        f.quality === 'estimated' &&
        Number(f.year) === settlement.year &&
        f.source_id === reports[0].source_id,
    ),
  );
  assert.equal(Number(rows.find(f => f.category === 'own').value), settlement.share);
  assert(Math.abs(rows.reduce((n, f) => n + Number(f.value), 0) - 1) < 0.0001);
}
if (process.argv.includes('--apply')) {
  await keep({ by: 'lead', mine, facts, sources: reports, methods: [method] });
}
