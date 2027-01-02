// Held-out 2023 and 2025 observations. --apply records two independent readings.
import assert from 'node:assert/strict';
import { readFileSync, writeFileSync } from 'node:fs';
import { review } from './lib/review-edition.mjs';
import { series, travel } from './lib/trade-values.mjs';
import { pdfText } from './lib/pdf.mjs';
import {
  impliedGdp,
  canShareGdp,
  libyanCredit,
  maldivesDebit,
  reconstructedTravel,
} from './lib/travel-comparison.ts';

const r = await review(travel),
  wdi = series('tourism');
const source = {
  source_id: 'cbl_travel_2023',
  title: 'Libya’s Balance of Payments 2023, current account, travel credit, PDF pages 31 and 32',
  publisher: 'Central Bank of Libya',
  url: 'https://cbl.gov.ly/micifaf/2025/05/%D9%83%D8%AA%D9%8A%D8%A8-%D9%85%D9%8A%D9%80%D9%80%D9%80%D9%80%D8%B2%D8%A7%D9%86-%D9%85%D8%AF%D9%81%D9%88%D8%B9%D8%A7%D8%AA-%D9%84%D9%8A%D8%A8%D9%8A%D8%A7-%D9%84%D8%B9%D8%A7%D9%85-2023-%D9%85.pdf',
  accessed: '2027-01-02',
  licence: 'quoted for one reported credit with attribution. No table reproduced.',
};
const dollars = libyanCredit(pdfText('data/raw/review44/libya.pdf'));
assert.equal(dollars, 0);
const maldives = {
  source_id: 'mma_travel_debit',
  title: 'Travel, debit, annual, series 4143, 2025',
  publisher: 'Maldives Monetary Authority',
  url: 'https://database.mma.gov.mv/viya/series/4143',
  accessed: '2027-01-02',
  licence: 'quoted for a single annual debit with attribution. No table reproduced.',
};
let mdvEvidence;
const missing = [];
const note =
  'Central Bank of Libya, 2023 current account, travel credit. The table gives 0.0 million US dollars to one decimal place. This agrees at the reported precision. A small positive amount could also round to zero.';
const report = [
  '# Travel receipts and spending across editions',
  '',
  'Reproduce with `node scripts/data/compare_travel.mjs --verify`. The [original importer](../../scripts/data/tourism.mjs) divided each IMF BPM6 SD travel flow in US dollars by the same year’s WDI GDP and retained six significant digits. The source observations of that IMF edition are unavailable. The comparison uses [WDI](https://databank.worldbank.org/source/world-development-indicators) from 16 December 2026.',
  '',
  '## Can a different GDP explain both ratios for 2025?',
  '',
  'Multiply exports of services (BX.GSR.NFSV.CD) by their travel percentage (BX.GSR.TRVL.ZS) for credits. Use both BM series for debits. For each flow, divide the dollar amount by the stored share, allowing half of the last significant digit for rounding. This gives the range of GDP values that would reconcile each side **if only GDP changed**.',
  '',
  '| Place | Side | Services $m | Travel % of services | Travel $m | GDP $m | Stored % | Rebuilt % | GDP needed $m |',
  '| --- | --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |',
];
const mm = x => (x / 1e6).toFixed(2);
const pct = x => (x * 100).toFixed(5);
for (const iso of ['CAN', 'MDV', 'CUW', 'SXM', 'LBY']) {
  const year = iso === 'LBY' ? 2023 : 2025;
  const gdp = wdi('NY.GDP.MKTP.CD', iso)(year);
  assert(gdp > 0);
  const implied = [];
  for (const [i, name] of travel.entries()) {
    const f = r.known(iso, name),
      flow = i ? 'BM' : 'BX';
    assert(
      f &&
        +f.year === year &&
        f.source_id === 'imf_bop_travel' &&
        f.locator.includes(i ? 'DB_T' : 'CD_T'),
    );
    const services = wdi(flow + '.GSR.NFSV.CD', iso)(year),
      part = wdi(flow + '.GSR.TRVL.ZS', iso)(year);
    const amount = reconstructedTravel(services, part);
    if (amount === undefined) {
      missing.push(iso + flow);
      if (iso === 'LBY') {
        assert(!i && services > 0 && part === undefined);
        r.sources.push(source);
        r.add(f, dollars / gdp, note, { source: source.source_id, year, check: 'second_source' });
      } else {
        assert(services === undefined && part === undefined);
      }
      continue;
    }
    if (iso === 'LBY') {
      continue;
    }
    const stored = Number(f.value);
    if (iso === 'MDV' && flow === 'BM') {
      const reported = maldivesDebit(readFileSync('data/raw/review44/travel0.html', 'utf8'), year);
      const second = reported / gdp;
      const evidence =
        'The Maldives Monetary Authority reports $' +
        mm(reported) +
        ' million in travel debits in 2025. Using the December WDI GDP gives ' +
        pct(second) +
        '%. The WDI services calculation gives $' +
        mm(amount) +
        ' million, a gap of $' +
        mm(reported - amount) +
        ' million. The source of that difference remains open.';
      r.sources.push(maldives);
      r.add(f, second, evidence, {
        source: maldives.source_id,
        year,
        rounded: Number(second.toPrecision(6)),
        check: 'second_source',
      });
      mdvEvidence = evidence + ' [Annual debit, series 4143](' + maldives.url + ').';
    }
    const range = impliedGdp(amount, stored);
    const matches = Number((amount / gdp).toPrecision(6)) === stored;
    assert.equal(matches, iso === 'CAN' ? i === 1 : i === 0);
    implied.push(range);
    report.push(
      '| ' +
        [
          iso,
          i ? 'Debit' : 'Credit',
          mm(services),
          part.toFixed(5),
          mm(amount),
          mm(gdp),
          pct(stored),
          pct(amount / gdp),
          mm(range.low) + '–' + mm(range.high),
        ].join(' | ') +
        ' |',
    );
  }
  if (iso === 'CAN' || iso === 'MDV') {
    assert.equal(implied.length, 2);
    assert(!canShareGdp(...implied), iso);
  }
}
assert.deepEqual(missing, ['CUWBX', 'CUWBM', 'SXMBX', 'SXMBM', 'LBYBX']);
assert.equal(r.checks.length, 2);
assert(mdvEvidence);
report.push(
  '',
  'Neither country has a common range for both sides. A GDP revision alone cannot explain Canada’s credit or the Maldives’ debit. The opposite flow agrees to the stored precision in each case. Changes in services, travel composition, currency conversion or the publication vintage of the travel observation could still be involved. The original annual CD_T and DB_T amounts, the GDP edition and matching revisions to the services series are needed to distinguish them. Both discrepancies remain open.',
  '',
  mdvEvidence,
  '',
  '## Missing observations',
  '',
  'The [2023 Central Bank of Libya report](' +
    source.url +
    ') shows the units on PDF page 31 and the travel credit on page 32. ' +
    note +
    ' WDI reports services but leaves the travel percentage blank. Only the explicit credit is counted as a second reading.',
  '',
  'For Curaçao and Sint Maarten the GDP values exist, but the four 2025 directions each lack both WDI inputs. A joint balance, visitor counts, stay-over spending or a tourism satellite account cannot establish separate gross BPM6 travel credits and debits for each territory. All four await the corresponding original releases.',
);
const doc = 'docs/research/travel_editions.md',
  text = report.join('\n') + '\n';
console.log(report.filter(line => /^\| (CAN|MDV)/.test(line)).join('\n'));
if (process.argv.includes('--write')) {
  writeFileSync(doc, text);
}
if (process.argv.includes('--verify')) {
  assert.equal(readFileSync(doc, 'utf8'), text);
}
await r.save();
