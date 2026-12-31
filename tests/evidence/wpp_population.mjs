// Third source for population: UN World Population Prospects 2024 (medium variant), total population in thousands.
// Adds a second_source row per population fact and lets it arbitrate the open differences between the World Bank and the IMF WEO in data/checks/economy_review.csv.
// Usage: node tests/evidence/wpp_population.mjs data/raw/wpp/total.csv.gz
import { execFileSync } from 'node:child_process';
import { parseCsv, readCsv, save, writeCsv } from './lib.mjs';

const text = execFileSync('gzip', ['-dc', process.argv[2]], { maxBuffer: 1 << 30 })
  .toString('utf8')
  .replace(/^\uFEFF/, '');
const wpp = {};
for (const r of parseCsv(text)) {
  if (r.Variant === 'Medium' && r.ISO3_code) {
    wpp[r.ISO3_code + '|' + r.Time] = Number(r.PopTotal) * 1000;
  }
}
const facts = readCsv('data/facts/economy.csv').filter(
  f => f.indicator === 'population' && f.quality !== 'estimated',
);
const reviewFile = 'data/checks/economy_review.csv';
const review = readCsv(reviewFile);
const header = Object.keys(review[0]);
const imfOpen = new Map(
  review
    .filter(
      r =>
        r.indicator === 'population' &&
        r.second_source_id === 'imf_weo' &&
        r.result === 'differs_open',
    )
    .map(r => [r.iso3, r]),
);
const rows = [];
const tally = {};
const sided = { world_bank: [], imf: [], neither: [] };
for (const f of facts) {
  const w = wpp[f.iso3 + '|' + f.year];
  if (w === undefined) {
    tally.none = (tally.none || 0) + 1;
    continue;
  }
  const ours = Number(f.value);
  const d = ((w - ours) / ours) * 100;
  const ok = Math.abs(d) <= 3;
  const result = ok ? 'agrees' : 'differs_open';
  tally[result] = (tally[result] || 0) + 1;
  rows.push({
    iso3: f.iso3,
    indicator: 'population',
    category: '',
    check: 'second_source',
    second_source_id: 'un_wpp_2024',
    second_value: w,
    difference_pct: d.toFixed(3),
    result,
    checked_by: 'reviewer-1',
    checked_on: '2026-12-29',
    note:
      'UN World Population Prospects 2024, medium variant, ' +
      f.year +
      ' (an estimate up to 2023, a projection after). Tolerance 3 percent.',
  });
  const imf = imfOpen.get(f.iso3);
  if (imf) {
    const imfV = Number(imf.second_value);
    const dImf = ((w - imfV) / imfV) * 100;
    if (ok) {
      imf.result = 'differs_explained';
      imf.note +=
        ' Third source UN WPP 2024 (' +
        Math.round(w) +
        ') is within 3 percent of the World Bank figure (' +
        ours +
        ') and ' +
        dImf.toFixed(1) +
        ' percent from the IMF, so the World Bank figure stays.';
      sided.world_bank.push(f.iso3);
    } else if (Math.abs(dImf) <= 3) {
      imf.note +=
        ' Third source UN WPP 2024 (' +
        Math.round(w) +
        ') is within 3 percent of the IMF figure and ' +
        d.toFixed(1) +
        ' percent from the World Bank figure: the IMF or UN figure should replace ours.';
      sided.imf.push(f.iso3);
    } else {
      imf.note += ' Third source UN WPP 2024 (' + Math.round(w) + ') differs from both.';
      sided.neither.push(f.iso3);
    }
  }
}
writeCsv(reviewFile, header, review);
writeCsv('data/checks/economy_review_wpp.csv', header, rows);
process.stdout.write(
  JSON.stringify({
    tally,
    imfOpen: imfOpen.size,
    world_bank: sided.world_bank.length,
    imf: sided.imf.length,
    neither: sided.neither.length,
  }) + '\n',
);
process.stdout.write(
  'IMF side: ' + sided.imf.join(' ') + '\nNeither: ' + sided.neither.join(' ') + '\n',
);
await save();
