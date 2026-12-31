// How fast and how far states have ever saved: fiscal_saving_most_a_year and fiscal_saving_most, limits for a state that nobody lends to.
// From the IMF's World Economic Outlook: the structural balance (without the business cycle and one-off items) plus interest paid,
// so the balance before interest. Only states with an advanced economy, as few others have the structural balance.
// Left out: 2020 to 2022, when aid for the pandemic ended by itself, and rises that only undo a fall of the year before.
// RESUME=1 uses the saved download. Downloads are parsed, never executed.
import { mkdirSync } from 'node:fs';
import { toCsv } from './lib/csv.mjs';
import { curl } from './lib/download.mjs';
import { existsSync, readFileSync, save, writeFileSync } from './lib/tables.mjs';

const RAW = 'data/raw/fiscal';
const READ = '2026-12-30';
const UA = 'Mozilla/5.0 (X11; Linux x86_64) research-data-reader';
const URL_ = 'https://api.imf.org/external/sdmx/2.1/data/IMF.RES,WEO/';
mkdirSync(RAW, { recursive: true });
const path = RAW + '/weo_structural.csv';
if (process.env.RESUME !== '1' || !existsSync(path)) {
  curl(['-s', '-f', '-L', '--compressed', '-m', '600', '-A', UA, '-H', 'Accept: application/vnd.sdmx.data+csv;version=1.0.0', '-o', path, URL_ + '*.GGSB_NPGDP+GGXONLB_NGDP+GGXCNL_NGDP.A?startPeriod=1980&endPeriod=2025']);
}
const RICH = ['AUS', 'AUT', 'BEL', 'CAN', 'CHE', 'CYP', 'CZE', 'DEU', 'DNK', 'ESP', 'EST', 'FIN', 'FRA', 'GBR', 'GRC', 'HRV', 'HUN', 'IRL', 'ISL', 'ITA', 'JPN', 'KOR', 'LTU', 'LUX', 'LVA', 'MLT', 'NLD', 'NZL', 'POL', 'PRT', 'ROU', 'SVK', 'SVN', 'SWE', 'USA'];
const PANDEMIC = new Set([2020, 2021, 2022]);
const data = new Map();
for (const l of readFileSync(path, 'utf8').split('\n').slice(1)) {
  const c = l.split(',', 7);
  if (c[5]) {
    data.set([c[1], c[2], c[4]].join('|'), Number(c[5]));
  }
}
const balance = (iso3, y) => data.get(iso3 + '|GGSB_NPGDP|' + y) + data.get(iso3 + '|GGXONLB_NGDP|' + y) - data.get(iso3 + '|GGXCNL_NGDP|' + y);
const rises = [];
const spells = [];
for (const iso3 of RICH) {
  let best;
  for (let y = 1981; y <= 2025; y++) {
    const rise = balance(iso3, y) - balance(iso3, y - 1);
    if (Number.isFinite(rise) && !PANDEMIC.has(y)) {
      const before = balance(iso3, y - 1) - balance(iso3, y - 2);
      if (!(rise > 0 && before < -rise / 2)) {
        rises.push({ iso3, y, rise });
      }
    }
    for (let from = Math.max(1980, y - 8); from < y; from++) {
      const total = balance(iso3, y) - balance(iso3, from);
      if (Number.isFinite(total) && !(y >= 2020 && from <= 2022) && (!best || total > best.total + 0.3)) {
        best = { iso3, from, to: y, total };
      }
    }
  }
  if (best) {
    spells.push(best);
  }
}
rises.sort((a, b) => a.rise - b.rise);
spells.sort((a, b) => a.total - b.total);
const at = (list, p, key) => list[Math.round(p * (list.length - 1))][key];
const r1 = (x) => Number(x.toFixed(1));
const name = (x) => x.iso3 + ' ' + (x.from ? x.from + ' to ' + x.to + ' ' + x.total.toFixed(1) : x.y + ' ' + x.rise.toFixed(1));
const top = rises.slice(-12).reverse().map(name).join(', ');
const far = spells.slice(-12).reverse().map(name).join(', ');
const years = [...spells].map((x) => x.to - x.from).sort((a, b) => a - b)[Math.floor(spells.length / 2)];
const last = spells.at(-1);
const locator = 'IMF WEO, GGSB_NPGDP + GGXONLB_NGDP - GGXCNL_NGDP, ' + spells.length + ' rich countries, 1980 to 2025. ';
const WHY = 'What a state saves is its balance without interest, and without what the business cycle and single events do to it, in the IMF\'s own count. ';
const effects = [
  { effect_id: 'fiscal_saving_most_a_year', cause: 'public_debt', outcome: 'primary_balance', form: 'points', default: r1(at(rises, 0.95, 'rise')), low: r1(at(rises, 0.9, 'rise')), high: r1(at(rises, 0.99, 'rise')), unit: 'most points of GDP by which a state raises taxes or cuts spending within one year', lag_months: 12, applies_to: 'WLD', source_ids: 'imf_weo_fiscal',
    locator: locator + rises.length + ' yearly changes, without 2020 to 2022 and without rises that undo a fall of the year before: 95th, 90th and 99th of 100. The largest: ' + top,
    confidence: 'medium', note: WHY + 'A rich state saved less than the default in 95 of 100 years, and more than the high value in one of 100. Greece saved over 7 points in 2010 and again in 2011, under a programme of its lenders. The figures of Croatia and Czechia hold single events that the IMF did not take out. A limit seen in the past, not a law of nature: it says how fast parliaments and offices have ever moved. Poorer countries are not in it, as few have this balance.' },
  { effect_id: 'fiscal_saving_most', cause: 'public_debt', outcome: 'primary_balance', form: 'points', default: r1(at(spells, 0.75, 'total')), low: r1(at(spells, 0.5, 'total')), high: r1(last.total), unit: 'most points of GDP by which a state improves its balance in one long effort of up to eight years', lag_months: 12 * years, applies_to: 'WLD', source_ids: 'imf_weo_fiscal',
    locator: locator + 'The largest rise within eight years in each country, not ending or beginning in the pandemic: 75th and 50th of 100, and the largest. The largest: ' + far,
    confidence: 'medium', note: WHY + 'For each country we took its greatest effort since 1980, half of them ' + years + ' years long or longer. Default: a quarter of the countries went further. High: ' + last.iso3 + ', ' + last.from + ' to ' + last.to + ', the hardest saving of all, with great harm to the people there. Many states never had to try, so the low value is no sign that they couldn\'t.' },
];
writeFileSync('data/effects/fiscal_saving.csv', toCsv(['effect_id', 'cause', 'outcome', 'form', 'default', 'low', 'high', 'unit', 'lag_months', 'applies_to', 'source_ids', 'locator', 'confidence', 'note'], effects));
writeFileSync('data/sources/fiscal_saving.csv', toCsv(['source_id', 'title', 'publisher', 'url', 'accessed', 'licence'], [
  { source_id: 'imf_weo_fiscal', title: 'World Economic Outlook, structural balance, balance and balance before interest of the state', publisher: 'International Monetary Fund', url: URL_, accessed: READ, licence: 'IMF data terms: free to use with attribution' },
]));
for (const e of effects) {
  console.log(e.effect_id, e.low, e.default, e.high, e.lag_months, e.locator);
}
await save();
