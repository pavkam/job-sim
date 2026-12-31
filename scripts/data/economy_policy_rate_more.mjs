// Central bank policy rates for the places that target inflation but that the BIS file (economy_policy_rate.mjs) lacks,
// for the money block (docs/MONEY.md, sections 3 and 4). First the IMF's Monetary and Financial Statistics (MFS_IR,
// indicator MFS166, the monetary policy-related interest rate, monthly), newest month; where the IMF has none, the
// central bank's own page, read with a pattern that must match or the script stops.
// Run: node scripts/data/economy_policy_rate_more.mjs (RESUME=1 reuses the downloads in data/raw/money/).
// Writes data/facts/economy_policy_rate_more.csv and data/checks/economy_policy_rate_more.csv. Downloads are parsed, never executed.
import { mkdirSync } from 'node:fs';
import { curl } from './lib/download.mjs';
import { existsSync, readFileSync, save, writeFileSync } from './lib/tables.mjs';

const UA = 'Mozilla/5.0 (X11; Linux x86_64; rv:128.0) Gecko/20100101 Firefox/128.0';
const today = new Date().toISOString().slice(0, 10);
const RAW = 'data/raw/money';
mkdirSync(RAW + '/imf', { recursive: true });
mkdirSync(RAW + '/cb', { recursive: true });
const q = (s) => (/[",\n]/.test(String(s)) ? '"' + String(s).replace(/"/g, '""') + '"' : String(s));
const get = (url, file) => {
  const path = RAW + '/' + file;
  if (!(process.env.RESUME === '1' && existsSync(path))) {
    curl(['-s', '-f', '-L', '-m', '300', '-A', UA, '-H', 'Accept: application/vnd.sdmx.data+csv;version=1.0.0', '-o', path, url]);
  }
  return readFileSync(path, 'utf8');
};
const text = (html) =>
  html
    .replace(/<script[\s\S]*?<\/script>/gi, ' ')
    .replace(/<style[\s\S]*?<\/style>/gi, ' ')
    .replace(/<[^>]*>/g, ' ')
    .replace(/&nbsp;|&#160;/g, ' ')
    .replace(/&#8211;/g, '-')
    .replace(/\s+/g, ' ');

// The 22 places that target inflation (economy_monetary_regime.csv) and have no BIS rate.
const PLACES = ['ALB', 'ARM', 'CRI', 'DOM', 'EGY', 'GEO', 'GHA', 'GTM', 'JAM', 'KAZ', 'KEN', 'LKA', 'MDA', 'MNG', 'MUS', 'PRY', 'TZA', 'UGA', 'UKR', 'URY', 'UZB', 'ZMB'];
const bis = new Set(readFileSync('data/facts/economy_policy_rate.csv', 'utf8').split('\n').slice(1).map((l) => l.split(',')[0]));
for (const p of PLACES) {
  if (bis.has(p)) {
    throw new Error(p + ' has a BIS rate now: take it out of this list');
  }
}

const facts = [];
const checks = [];
const add = (iso3, percent, period, source, locator, note) => {
  facts.push([iso3, 'policy_rate', '', String(+(percent / 100).toPrecision(6)), 'share', period.slice(0, 4), source, locator, 'measured', '', note].map(q).join(','));
  const ok = percent > -1 && percent < 100;
  checks.push([iso3, 'policy_rate', '', 'range', '', '', '', ok ? 'no_second_source' : 'differs_open', 'researcher-2', today, ok ? 'Between -1% and 100% a year; no second source read yet' : 'Outside -1% to 100% a year'].map(q).join(','));
};

// IMF MFS_IR: CSV with COUNTRY, INDICATOR, TIME_PERIOD (2026-M09), OBS_VALUE.
const csv = get('https://api.imf.org/external/sdmx/2.1/data/IMF.STA,MFS_IR/' + PLACES.join('+') + '..M?startPeriod=2024', 'imf/mfs_ir.csv');
const [head = '', ...lines] = csv.split('\n');
const cols = head.split(',');
const at = (name) => cols.indexOf(name);
const newest = new Map();
for (const line of lines) {
  const c = line.split(',');
  if (c[at('INDICATOR')] !== 'MFS166_RT_PT_A_PT' || (c[at('OBS_VALUE')] ?? '') === '') {
    continue;
  }
  const iso3 = c[at('COUNTRY')] ?? '';
  const period = c[at('TIME_PERIOD')] ?? '';
  if (!newest.has(iso3) || period > newest.get(iso3).period) {
    newest.set(iso3, { period, value: Number(c[at('OBS_VALUE')]) });
  }
}
for (const [iso3, o] of [...newest].sort()) {
  const whole = Math.abs(o.value * 100 - Math.round(o.value * 100)) < 1e-6;
  add(iso3, whole ? o.value : Number(o.value.toFixed(2)), o.period, 'imf_mfs_ir_monthly', 'IMF MFS_IR, MFS166_RT_PT_A_PT (monetary policy-related interest rate), monthly, ' + o.period, whole ? '' : 'The IMF figure for this month lies between two rates, probably an average over a month in which the rate changed');
}

// Central banks' own pages, where the IMF has no rate. Each pattern must find the rate and its date.
const PAGES = [
  ['JAM', 'cb_boj_jamaica', 'https://boj.org.jm/monetary-policy-press-release-november-2026/', /increase the policy rate[^.]*?to (\d+\.\d+) per cent, effective (\d+ \w+ (\d{4}))/, 'Bank of Jamaica, monetary policy press release of November 2026'],
  ['KAZ', 'cb_nbk_kazakhstan', 'https://nationalbank.kz/en/news/press-relizy', /base rate at (\d+\.\d+)% following the forecast round Base rate (\d\d\.\d\d\.(\d{4}))/, 'National Bank of Kazakhstan, list of press releases'],
  ['LKA', 'cb_cbsl_srilanka', 'https://www.cbsl.gov.lk/en/news/monetary-policy-review-no-6-of-2026', /Overnight Policy Rate \(OPR\) by 25 basis points \(bps\) to (\d+\.\d+)%[\s\S]*?property="dc:date" datatype="xsd:dateTime" content="((\d{4})-\d\d-\d\d)/, 'Central Bank of Sri Lanka, Monetary Policy Review No. 6 of 2026: Overnight Policy Rate'],
  ['UKR', 'cb_nbu_ukraine', 'https://bank.gov.ua/en/monetary/stages/archive-rish', /(\d+ \w+ (\d{4})) \d\d:\d\d NBU Leaves Its Key Policy Rate Unchanged at (\d+(?:\.\d+)?)%/, 'National Bank of Ukraine, monetary policy decisions: key policy rate'],
];
for (const [iso3, source, url, rx, where] of PAGES) {
  if (newest.has(iso3)) {
    continue;
  }
  const html = get(url, 'cb/' + iso3 + '.html');
  const m = rx.exec(text(html)) ?? rx.exec(html.replace(/<[^>]*\bp>/g, ' ').replace(/\s+/g, ' '));
  if (!m) {
    throw new Error(iso3 + ': the rate is no longer where it was on ' + url);
  }
  const [rate, date, year] = iso3 === 'UKR' ? [m[3], m[1], m[2]] : [m[1], m[2], m[3]];
  add(iso3, Number(rate), year ?? '', source, where + ', ' + date, '');
}
const missing = PLACES.filter((p) => !facts.some((f) => f.startsWith(p + ',')));
facts.sort();
checks.sort();
writeFileSync('data/facts/economy_policy_rate_more.csv', 'iso3,indicator,category,value,unit,year,source_id,locator,quality,method_id,note\n' + facts.join('\n') + '\n');
writeFileSync('data/checks/economy_policy_rate_more.csv', 'iso3,indicator,category,check,second_source_id,second_value,difference_pct,result,checked_by,checked_on,note\n' + checks.join('\n') + '\n');
console.log('policy_rate', facts.length, 'places; still without a rate:', missing.join(' ') || 'none');
await save();
