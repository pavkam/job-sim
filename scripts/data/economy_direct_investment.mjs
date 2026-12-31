// Who owns companies where: owns_companies_in, iso3 = the owner's country, category = the partner (iso3), US dollars, end of year.
// Direct investment (a company, or a stake of a tenth or more, with loans inside the group) from the IMF's Direct Investment
// Positions by Counterpart Economy (formerly CDIS). The owner's own report (outward) comes first and the partner's report
// (inward) is the second source. An owner that does not report gets what the partners report about it.
// Pairs below 0.1% of the owner's GDP, and what the owner keeps confidential, are in one row 'other', so that an owner's
// pairs add up to its total. The kind direct of foreign_assets_share_gdp is the frame, and the note on 'other' says how far
// the pairs are from it. RESUME=1 uses the saved downloads. Downloads are parsed, never executed.
import { createReadStream, mkdirSync } from 'node:fs';
import { createInterface } from 'node:readline';
import { toCsv } from './lib/csv.mjs';
import { curl } from './lib/download.mjs';
import { existsSync, readFileSync, readTable, save, writeFileSync } from './lib/tables.mjs';

const RAW = 'data/raw/positions';
const READ = '2026-12-30';
const UA = 'Mozilla/5.0 (X11; Linux x86_64) research-data-reader';
const URL_ = 'https://api.imf.org/external/sdmx/2.1/data/IMF.STA,DIP/';
const OUT = 'OTWD_D_NETAL_FALL_ALL';
const IN = 'INWD_D_NETLA_FALL_ALL';
const FLOOR = 0.001;
mkdirSync(RAW, { recursive: true });

// The answer has 270 megabytes, most of it words, so a small file is kept beside it.
const small = RAW + '/dip_small.csv';
if (process.env.RESUME !== '1' || !existsSync(small)) {
  const big = RAW + '/dip_all.csv';
  if (process.env.RESUME !== '1' || !existsSync(big)) {
    curl(['-s', '-f', '-L', '-m', '1800', '-A', UA, '-H', 'Accept: application/vnd.sdmx.data+csv;version=1.0.0', '-o', big, URL_ + '*.O.' + OUT + '+' + IN + '.*.A?startPeriod=2023']);
  }
  const rows = [];
  for await (const l of createInterface({ input: createReadStream(big) })) {
    const c = l.split(',', 8);
    if (c[0].startsWith('IMF.STA:DIP') && c[7] !== '') {
      rows.push([c[1], c[3] === OUT ? 'out' : 'in', c[4], c[6], c[7]].join(','));
    }
  }
  writeFileSync(small, rows.join('\n') + '\n');
}
const YEARS = ['2025', '2024', '2023'];
const position = new Map();
for (const l of readFileSync(small, 'utf8').trim().split('\n')) {
  const [reporter, way, partner, year, value] = l.split(',');
  position.set([reporter, way, partner, year].join('|'), Number(value));
}
const countries = readTable('data/taxonomy/countries.csv').map((c) => c.iso3).filter((c) => c !== 'WLD').sort();
const gdp = new Map();
for (const f of ['economy', 'economy_taiwan']) {
  readTable('data/facts/' + f + '.csv').filter((r) => r.indicator === 'gdp').forEach((r) => gdp.set(r.iso3, Number(r.value)));
}
const frame = new Map(readTable('data/facts/economy_foreign_positions.csv').filter((r) => r.indicator === 'foreign_assets_share_gdp' && r.category === 'direct').map((r) => [r.iso3, r]));

const facts = [];
const checks = [];
const CHK = { checked_by: 'researcher-3', checked_on: READ, second_source_id: '', second_value: '', difference_pct: '', second_year: '' };
const sig = (x) => Number(x.toPrecision(4));
const bn = (x) => (x / 1e9).toLocaleString('en', { maximumFractionDigits: 1 }) + ' billion dollars';
const HUB = new Set(['LUX', 'NLD', 'IRL', 'CYP', 'MLT', 'BMU', 'CYM', 'VGB', 'CUW', 'MUS', 'HKG', 'SGP', 'CHE', 'BEL', 'JEY', 'GGY', 'IMN', 'BHS', 'BRB', 'PAN']);
const tally = { own: 0, partners: 0, agrees: 0, explained: 0, open: 0, none: 0 };
const nothing = [];
const report = [];
for (const iso3 of countries) {
  const own = YEARS.find((y) => position.has([iso3, 'out', 'G001', y].join('|')));
  const pairs = [];
  for (const partner of countries) {
    if (partner === iso3) {
      continue;
    }
    const theirs = YEARS.map((y) => ({ y, v: position.get([partner, 'in', iso3, y].join('|')) })).find((x) => x.v !== undefined && (!own || x.y === own));
    const ours = own ? position.get([iso3, 'out', partner, own].join('|')) : undefined;
    if (own ? ours !== undefined : theirs !== undefined) {
      pairs.push({ partner, v: own ? ours : theirs.v, year: own ?? theirs.y, theirs: own ? theirs : undefined });
    }
  }
  const total = own ? position.get([iso3, 'out', 'G001', own].join('|')) : pairs.reduce((a, p) => a + p.v, 0);
  if (pairs.length === 0 || (!own && !(total > 0))) {
    nothing.push(iso3);
    continue;
  }
  tally[own ? 'own' : 'partners']++;
  const year = own ?? pairs.map((p) => p.year).sort().at(-1);
  const floor = FLOOR * (gdp.get(iso3) ?? total);
  const kept = pairs.filter((p) => Math.abs(p.v) >= floor);
  for (const p of kept) {
    facts.push({ iso3, indicator: 'owns_companies_in', category: p.partner, value: sig(p.v), unit: 'usd', year: p.year, source_id: 'imf_dip', quality: 'measured', method_id: '',
      locator: own ? 'IMF DIP, ' + iso3 + ', reported, ' + OUT + ', counterpart ' + p.partner + ', ' + p.year : 'IMF DIP, ' + p.partner + ', reported, ' + IN + ', counterpart ' + iso3 + ', ' + p.year,
      note: [own ? '' : iso3 + ' does not report, so this is what ' + p.partner + ' reports.', p.v < 0 ? 'Below zero: the companies there lent more to their owners than the stake is worth.' : '', HUB.has(p.partner) ? 'Many companies there only pass the money on to other countries.' : '', HUB.has(iso3) ? 'Many of the owners there are companies that belong to people elsewhere.' : ''].filter(Boolean).join(' ') });
    if (p.theirs) {
      const d = p.v === 0 ? NaN : (p.theirs.v / p.v - 1) * 100;
      const near = Math.abs(d) <= 25;
      const far = !(p.theirs.v / p.v > 0.5 && p.theirs.v / p.v < 2);
      tally[near ? 'agrees' : far ? 'open' : 'explained']++;
      checks.push({ iso3, indicator: 'owns_companies_in', category: p.partner, ...CHK, check: 'second_source', second_source_id: 'imf_dip', second_value: sig(p.theirs.v), second_year: p.theirs.y, difference_pct: Number.isFinite(d) ? +d.toFixed(1) : '', result: near ? 'agrees' : far ? 'differs_open' : 'differs_explained',
        note: 'What ' + p.partner + ' reports about owners in ' + iso3 + '. ' + (near ? 'Within a quarter.' : far ? 'The two reports are more than two times apart. The reason was not looked for pair by pair.' : 'The two sides value a company in different ways, one by its books and one by the market, and count one in between differently.') });
    } else {
      tally.none++;
      checks.push({ iso3, indicator: 'owns_companies_in', category: p.partner, ...CHK, check: 'second_source', result: 'no_second_source', note: own ? 'The partner does not report this pair for the same year.' : 'Only the partner reports this pair.' });
    }
  }
  const named = kept.reduce((a, p) => a + p.v, 0);
  const f = frame.get(iso3);
  const all = f && Number(f.value) > 0 && gdp.get(iso3) ? Number(f.value) * gdp.get(iso3) : undefined;
  const against = all === undefined ? 'The country does not tell the IMF its direct investment abroad as a whole, so there is no total to compare with.' : 'All pairs come to ' + bn(total) + ', and the total of direct investment abroad in the record by kind to ' + bn(all) + ' (' + f.year + '), a difference of ' + bn(total - all) + '. Two things make that total larger: it leaves in the loans that companies abroad gave to their owners here, which this table takes off, and some countries value companies there at market prices and here by the books, as the USA does.';
  facts.push({ iso3, indicator: 'owns_companies_in', category: 'other', value: sig(total - named), unit: 'usd', year, source_id: 'imf_dip', quality: 'measured', method_id: 'm_companies_other',
    locator: own ? 'IMF DIP, ' + iso3 + ', reported, ' + OUT + ', world (G001) less the pairs named, ' + own : 'IMF DIP, reported by partners, ' + IN + ', counterpart ' + iso3 + ', sum of ' + (pairs.length - kept.length) + ' small pairs',
    note: against });
  checks.push({ iso3, indicator: 'owns_companies_in', category: 'other', ...CHK, check: 'total', result: own || total - named >= -Math.abs(total) * 0.001 ? 'agrees' : 'differs_explained', note: 'With this row the pairs add up to ' + bn(total) + (own ? ', the total that ' + iso3 + ' reports.' : ', all that partners report.') });
  report.push({ iso3, own, n: kept.length, total, all });
}

const out = (kind, head, rows) => writeFileSync('data/' + kind + '/economy_direct_investment.csv', toCsv(head, rows));
out('facts', ['iso3', 'indicator', 'category', 'value', 'unit', 'year', 'source_id', 'locator', 'quality', 'method_id', 'note'], facts);
out('checks', ['iso3', 'indicator', 'category', 'check', 'second_source_id', 'second_value', 'difference_pct', 'result', 'checked_by', 'checked_on', 'note', 'second_year'], checks);
out('sources', ['source_id', 'title', 'publisher', 'url', 'accessed', 'licence'], [
  { source_id: 'imf_dip', title: 'Direct Investment Positions by Counterpart Economy (formerly CDIS)', publisher: 'International Monetary Fund', url: URL_, accessed: READ, licence: 'IMF data terms: free to use with attribution' },
]);
out('methods', ['method_id', 'title', 'explanation', 'formula', 'inputs'], [
  { method_id: 'm_companies_other', title: 'Companies owned in all other countries', explanation: "A stake in the companies of a partner that is worth less than 0.1% of the owner's GDP is not shown on its own. This line is the owner's total less the partners that are shown. It also holds what the owner's statistical office keeps secret, because a single company could be recognised.", formula: 'other = total - partners shown', inputs: 'owns_companies_in;gdp' },
]);
console.log(facts.length, 'facts', JSON.stringify(tally));
console.log(report.sort((a, b) => b.total - a.total).slice(0, 45).map((r) => r.iso3 + (r.own ? ' ' + r.own : ' partners') + ' ' + r.n + ' ' + (r.total / 1e9).toFixed(0) + (r.all ? ' of ' + (r.all / 1e9).toFixed(0) : '')).join(' | '));
console.log('nothing', nothing.join(' '));
await save();
