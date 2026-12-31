// Reread rows that compared our value with a World Bank figure that was later replaced (e.g. by the UN).
// Such a row must not say "agrees" beside a different number: it becomes a second-source row with the real difference.
import { readdirSync } from '../../scripts/data/lib/tables.mjs';
import { readCsv, save, writeCsv } from './lib.mjs';

const file = 'data/checks/economy_review.csv';
const rows = readCsv(file);
const facts = new Map();
for (const f of readdirSync('data/facts').filter(n => /^economy.*\.csv$/.test(n))) {
  for (const r of readCsv('data/facts/' + f)) {
    facts.set(r.iso3 + '|' + r.indicator + '|' + r.category, r);
  }
}
let changed = 0;
const seen = {};
for (const r of rows) {
  if (r.check !== 'source_reread' || r.second_source_id !== 'wb_wdi_2' || r.result !== 'agrees') {
    continue;
  }
  const f = facts.get(r.iso3 + '|' + r.indicator + '|' + r.category);
  if (!f || f.source_id === 'wb_wdi_2' || f.source_id === 'wb_wdi') {
    continue;
  }
  const second = Number(r.second_value);
  const ours = Number(f.value);
  const scale = /factor of 100/.test(r.note) ? 100 : 1;
  const theirs = second / scale;
  const diff = theirs === 0 ? 0 : ((ours - theirs) / Math.abs(theirs)) * 100;
  if (Math.abs(diff) < 0.5) {
    continue;
  }
  r.difference_pct = diff.toFixed(1);
  r.check = 'second_source';
  r.result = 'differs_explained';
  r.note =
    'Our figure was replaced by ' +
    f.source_id +
    ' (' +
    ours.toPrecision(4) +
    '); the World Bank figure read again is ' +
    theirs.toPrecision(4) +
    '. Reason, tested: the replacement was made because the UN parts add up to GDP and the World Bank series does not (see the fact note and economy_review_sna.csv).';
  seen[r.iso3] = (seen[r.iso3] || 0) + 1;
  changed++;
}
writeCsv(
  file,
  [
    'iso3',
    'indicator',
    'category',
    'check',
    'second_source_id',
    'second_value',
    'difference_pct',
    'result',
    'checked_by',
    'checked_on',
    'note',
  ],
  rows,
);
process.stdout.write(changed + ' rows changed; countries: ' + JSON.stringify(seen) + '\n');
await save();
