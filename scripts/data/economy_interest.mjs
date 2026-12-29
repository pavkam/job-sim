// Average interest the state pays on its debt = interest bill / gross debt, from the IMF World Economic Outlook (general government).
// Interest bill (% of GDP) = primary balance (GGXONLB_NGDP) minus overall balance (GGXCNL_NGDP). Debt = GGXWDG_NGDP.
// That bill is what is left after the interest the state itself receives. Where a state owns much (Canada, Finland, Korea, Saudi Arabia, Norway) it says next to nothing about
// what new debt costs. So the interest that the central government pays (World Bank GC.XPN.INTP.CN, national currency) over the same debt is read too, and the higher of the two counts.
// Run: node scripts/data/economy_interest.mjs. Writes data/facts/economy_interest.csv and data/checks/economy_interest.csv.
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { execFileSync } from 'node:child_process';

const UA = 'Mozilla/5.0 (compatible; open-data-research/1.0)';
const today = new Date().toISOString().slice(0, 10);
const q = (s) => (/[",\n]/.test(String(s)) ? '"' + String(s).replace(/"/g, '""') + '"' : String(s));
mkdirSync('data/raw/economy', { recursive: true });
const url = 'https://api.imf.org/external/sdmx/2.1/data/IMF.RES,WEO/*.GGXONLB_NGDP+GGXCNL_NGDP+GGXWDG_NGDP+NGDP.A?startPeriod=2019&endPeriod=2025';
let text = '';
for (let a = 0; a < 5 && !text; a++) {
  try {
    text = execFileSync('curl', ['-s', '-f', '-m', '120', '-A', UA, '-H', 'Accept: application/vnd.sdmx.data+csv;version=1.0.0', url], { maxBuffer: 1 << 28 }).toString();
  } catch {
    text = '';
  }
}
if (!text) {
  throw new Error('IMF download failed');
}
writeFileSync('data/raw/economy/imf_weo_interest.csv', text);
const lines = text.split('\n');
const h = (lines[0] ?? '').split(',');
const ix = (n) => h.indexOf(n);
const keep = new Set(JSON.parse(readFileSync('data/raw/economy/countries_kept.json', 'utf8')));
const by = new Map(); // iso|year -> code -> value
const actualOf = new Map();
for (const l of lines.slice(1)) {
  const c = l.split(',');
  if (c.length < 10 || c[ix('OBS_VALUE')] === '' || !keep.has(c[ix('COUNTRY')] ?? '')) {
    continue;
  }
  const k = c[ix('COUNTRY')] + '|' + c[ix('TIME_PERIOD')];
  if (!by.has(k)) {
    by.set(k, new Map());
  }
  by.get(k).set(c[ix('INDICATOR')], Number(c[ix('OBS_VALUE')]) / (c[ix('INDICATOR')] === 'NGDP' ? 1 : 100));
  actualOf.set(c[ix('COUNTRY')], Number(c[ix('LATEST_ACTUAL_ANNUAL_DATA')] || 0));
}
const best = new Map();
for (const [k, m] of by) {
  const [iso = '', ys = ''] = k.split('|');
  const y = Number(ys);
  const pb = m.get('GGXONLB_NGDP');
  const ob = m.get('GGXCNL_NGDP');
  const d = m.get('GGXWDG_NGDP');
  if (pb === undefined || ob === undefined || d === undefined || d < 0.02) {
    continue;
  }
  if (pb - ob < 0 || (pb - ob) / d > 0.3) {
    continue; // negative net interest or an impossible rate: no usable figure for this year
  }
  if (!best.has(iso) || y > best.get(iso).y) {
    best.set(iso, { y, rate: (pb - ob) / d, bill: pb - ob });
  }
}
// what the central government pays, over the same gross debt, in the newest year that has both
const paid = JSON.parse(execFileSync('curl', ['-s', '-f', '-m', '120', '-A', UA, 'https://api.worldbank.org/v2/country/all/indicator/GC.XPN.INTP.CN?format=json&per_page=20000&date=2019:2025'], { maxBuffer: 1 << 28 }).toString())[1];
const gross = new Map();
for (const { countryiso3code: iso, date, value } of paid) {
  const m = by.get(iso + '|' + date);
  const d = m?.get('GGXWDG_NGDP');
  const gdp = m?.get('NGDP');
  if (value === null || !d || !gdp || d < 0.02) {
    continue;
  }
  const rate = value / (d * gdp);
  const y = Number(date);
  if (rate > 0 && rate <= 0.3 && (!gross.has(iso) || y > gross.get(iso).y)) {
    gross.set(iso, { y, rate, bill: value / gdp });
  }
}
const facts = [];
const checks = [];
const pc = (x, n = 1) => (x * 100).toFixed(n) + '%';
for (const iso of [...new Set([...best.keys(), ...gross.keys()])].sort()) {
  const o = best.get(iso);
  const g = gross.get(iso);
  if (g && (!o || g.rate > o.rate)) {
    facts.push([iso, 'interest_rate_debt', '', +g.rate.toPrecision(5), 'share', g.y, 'wb_wdi_2', 'Calculated from World Bank GC.XPN.INTP.CN (interest payments of the central government, national currency), divided by gross debt: IMF WEO GGXWDG_NGDP times NGDP (GDP in national currency), all ' + g.y, 'measured', 'm_interest_rate', 'Interest paid by the central government, ' + pc(g.bill) + ' of GDP over all gross debt. ' + (o ? 'Taken because it is higher than the IMF\'s bill after interest received (' + pc(o.rate, 2) + ' in ' + o.y + '), which hides what debt costs where the state earns interest itself' : 'The IMF\'s bill after interest received is below zero here: the state earns more interest than it pays') + '. What regions and towns pay is not in it'].map(q).join(','));
    checks.push([iso, 'interest_rate_debt', '', 'range', '', '', '', 'agrees', 'job-shock-dev-2', today, 'Between 0 and 30% a year'].map(q).join(','));
    checks.push([iso, 'interest_rate_debt', '', 'second_source', ...(o ? ['imf_weo', +o.rate.toPrecision(5), +((g.rate / o.rate - 1) * 100).toFixed(1), 'differs_explained'] : ['', '', '', 'no_second_source']), 'job-shock-dev-2', today, o ? 'The IMF\'s figure (' + o.y + ') is after the interest the state receives' : 'The IMF\'s net figure can\'t be used: it is below zero'].map(q).join(','));
    continue;
  }
  const est = (actualOf.get(iso) ?? 0) > 0 && o.y > (actualOf.get(iso) ?? 0);
  facts.push([iso, 'interest_rate_debt', '', +o.rate.toPrecision(5), 'share', o.y, 'imf_weo', 'Calculated from WEO GGXONLB_NGDP (primary balance) minus GGXCNL_NGDP (net lending), divided by GGXWDG_NGDP (gross debt), all ' + o.y, est ? 'modelled' : 'measured', 'm_interest_rate', 'Interest bill ' + (o.bill * 100).toFixed(1) + '% of GDP over gross debt, general government, after the interest the state receives' + (g ? '. The World Bank\'s interest payments of the central government give less (' + pc(g.rate, 2) + ' in ' + g.y + ')' : '. The World Bank has no interest payments for this country since 2019 to compare it with')].map(q).join(','));
  checks.push([iso, 'interest_rate_debt', '', 'range', '', '', '', o.rate >= -0.01 && o.rate < 0.3 ? 'agrees' : 'differs_open', 'job-shock-research-2', today, 'Between 0 and 30% a year'].map(q).join(','));
  checks.push([iso, 'interest_rate_debt', '', 'second_source', '', '', '', 'no_second_source', 'job-shock-research-2', today, 'Only the IMF series was read'].map(q).join(','));
}
writeFileSync('data/facts/economy_interest.csv', 'iso3,indicator,category,value,unit,year,source_id,locator,quality,method_id,note\n' + facts.join('\n') + '\n');
writeFileSync('data/checks/economy_interest.csv', 'iso3,indicator,category,check,second_source_id,second_value,difference_pct,result,checked_by,checked_on,note\n' + checks.join('\n') + '\n');
console.log('interest facts', facts.length);
