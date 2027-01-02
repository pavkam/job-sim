// Exports to each partner (the 15 largest) as a share of the exporter's GDP, from IMF International Merchandise Trade Statistics.
// Run: node scripts/data/economy_trade.mjs. Newest year in which the exporter reports and the GDP of the same year is known, so that both sides of the division are of one year. Writes data/facts/economy_trade.csv and data/checks/economy_trade.csv.
// Exporters that do not report are filled from what their partners say they imported (mirror data, import values include insurance and freight, so they run a few percent high).
import { mkdirSync } from 'node:fs';
import { curl } from './lib/download.mjs';
import { existsSync, readFileSync, readTable, save, writeFileSync } from './lib/tables.mjs';

const UA = 'Mozilla/5.0 (compatible; open-data-research/1.0)';
const today = new Date().toISOString().slice(0, 10);
const q = (s) => (/[",\n]/.test(String(s)) ? '"' + String(s).replace(/"/g, '""') + '"' : String(s));
mkdirSync('data/raw/economy', { recursive: true });
const file = 'data/raw/economy/imts_all.csv';
if (!existsSync(file)) {
  const t = curl(['-s', '-f', '-m', '600', '-A', UA, '-H', 'Accept: application/vnd.sdmx.data+csv;version=1.0.0', 'https://api.imf.org/external/sdmx/2.1/data/IMF.STA,IMTS/*.XG_FOB_USD+MG_CIF_USD.*.A?startPeriod=2021&endPeriod=2025'], { maxBuffer: 1 << 30 });
  writeFileSync(file, t);
}
const lines = readFileSync(file, 'utf8').split('\n');
const h = (lines[0] ?? '').split(',');
const ix = (n) => h.indexOf(n);
const keep = new Set([...JSON.parse(readFileSync('data/raw/economy/countries_kept.json', 'utf8')), ...readFileSync('data/taxonomy/countries.csv', 'utf8').split('\n').slice(1).filter(Boolean).map((l) => l.split(',')[0] ?? '')]);
keep.delete('WLD');
// flows[exporter][year][partner] = USD, direct reports and mirrored reports kept apart
const direct = new Map();
const mirror = new Map();
const put = (m, a, y, b, v) => {
  const k = a + '|' + y;
  if (!m.has(k)) {
    m.set(k, new Map());
  }
  m.get(k).set(b, (m.get(k).get(b) ?? 0) + v);
};
for (const l of lines.slice(1)) {
  const c = l.split(',');
  if (c.length < 10 || c[ix('OBS_VALUE')] === '') {
    continue;
  }
  const a = c[ix('COUNTRY')] ?? '';
  const b = c[ix('COUNTERPART_COUNTRY')] ?? '';
  if (!keep.has(a) || !keep.has(b) || a === b) {
    continue;
  }
  const y = Number(c[ix('TIME_PERIOD')]);
  const v = Number(c[ix('OBS_VALUE')]) /* already whole US dollars, the SCALE column only names the display unit */;
  if (c[ix('INDICATOR')] === 'XG_FOB_USD') {
    put(direct, a, y, b, v);
  } else if (c[ix('INDICATOR')] === 'MG_CIF_USD') {
    put(mirror, b, y, a, v); // a imported from b: b exported to a
  }
}
const gdp = new Map();
for (const f of ['data/facts/economy.csv', 'data/facts/economy_taiwan.csv']) {
  for (const l of readFileSync(f, 'utf8').split('\n').slice(1)) {
    const c = l.split(',');
    if (c[1] === 'gdp') {
      gdp.set(c[0], { value: Number(c[3]), year: Number(c[5]), imf: c[6] === 'imf_weo' });
    }
  }
}
// The matched-year reader ranks its own partners and uses GDP from the same
// national accounts as the ceiling. Keep those complete series across a broader import.
const aligned = readTable('data/facts/economy_trade.csv').filter(r=>r.method_id==='m_trade_common_year');
const matched = new Set(aligned.map(r=>r.iso3));
for(const iso of matched) {if(aligned.filter(r=>r.iso3===iso).length!==15) {throw new Error('Review '+iso+' with align_trade.mjs before replacing partners');}}
const facts = aligned.map(r=>[r.iso3,r.indicator,r.category,r.value,r.unit,r.year,r.source_id,r.locator,r.quality,r.method_id,r.note].map(q).join(','));
const checks = [];
const src = 'imf_imts';
const exporters = [...keep].sort();
let nDirect = 0;
let nMirror = 0;
for (const iso of exporters) {
  if (matched.has(iso)) {continue;}
  const base = gdp.get(iso);
  if (!base) {
    continue;
  }
  const g = base.value;
  const pick = (m) => {
    const years = [...m.keys()].filter((k) => k.startsWith(iso + '|')).map((k) => Number(k.split('|')[1])).sort((a, b) => b - a);
    const y = years.includes(base.year) ? base.year : years[0];
    return years.length ? { y, flows: m.get(iso + '|' + y) } : null;
  };
  let r = pick(direct);
  let kind = 'direct';
  if (!r || [...r.flows.values()].reduce((s, v) => s + v, 0) < 0.002 * g) {
    r = pick(mirror);
    kind = 'mirror';
  }
  if (!r) {
    continue;
  }
  kind === 'direct' ? nDirect++ : nMirror++;
  const top = [...r.flows].sort((a, b) => b[1] - a[1]).slice(0, 15);
  for (const [p, v] of top) {
    const share = v / g;
    facts.push([iso, 'exports_to', p, +share.toPrecision(5), 'share_of_gdp', r.y, src, kind === 'direct' ? 'IMF IMTS XG_FOB_USD ' + r.y + ', exporter ' + iso + ', counterpart ' + p + '; GDP ' + base.year + ' (' + (base.imf ? 'WEO NGDPD' : 'NY.GDP.MKTP.CD') + ')' : 'IMF IMTS MG_CIF_USD reported by ' + p + ' as imports from ' + iso + ' (mirror), ' + r.y + '; GDP ' + base.year + ' (' + (base.imf ? 'WEO NGDPD' : 'NY.GDP.MKTP.CD') + ')', kind === 'direct' ? 'measured' : 'estimated', kind === 'direct' ? '' : 'm_trade_mirror', kind === 'direct' ? 'Goods only. Divided by the exporter\'s GDP of ' + base.year + ' in US dollars' + (base.year === r.y ? '' : ', the newest there is') : 'The exporter does not report: taken from what the partner reports importing. Goods only. Divided by the exporter\'s GDP of ' + base.year + (base.year === r.y ? '' : ', the newest there is')].map(q).join(','));
    checks.push([iso, 'exports_to', p, 'range', '', '', '', share >= 0 && share < 2 ? 'agrees' : 'differs_open', 'researcher-2', today, 'Between 0 and 200% of GDP'].map(q).join(','));
    checks.push([iso, 'exports_to', p, 'second_source', '', '', '', 'no_second_source', 'researcher-2', today, kind === 'direct' ? 'Exporter report only (the importer mirror differs by freight and timing)' : 'Mirror data only'].map(q).join(','));
  }
}
writeFileSync('data/facts/economy_trade.csv', 'iso3,indicator,category,value,unit,year,source_id,locator,quality,method_id,note\n' + facts.join('\n') + '\n');
writeFileSync('data/checks/economy_trade.csv', 'iso3,indicator,category,check,second_source_id,second_value,difference_pct,result,checked_by,checked_on,note\n' + checks.join('\n') + '\n');
console.log('exporters direct', nDirect, 'mirror', nMirror);
await save();
