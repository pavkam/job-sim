// Household debt from the IMF Global Debt Database (loans and debt securities of households, % of GDP, all countries),
// split into mortgage and other debt with the share of house-purchase loans in bank loans to households from the ECB (euro-area countries).
// Other countries get the median share of the euro-area countries (estimated).
// Run: node scripts/data/economy_household_debt.mjs. Writes data/facts/economy_household_debt.csv and data/checks/economy_household_debt.csv.
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { median } from './lib/fill.mjs';

const UA = 'Mozilla/5.0 (compatible; open-data-research/1.0)';
const today = new Date().toISOString().slice(0, 10);
const q = (s) => (/[",\n]/.test(String(s)) ? '"' + String(s).replace(/"/g, '""') + '"' : String(s));
mkdirSync('data/raw/economy', { recursive: true });
const get = (url, headers = []) => execFileSync('curl', ['-s', '-f', '-m', '180', '-A', UA, ...headers, url], { maxBuffer: 1 << 28 }).toString();
const keep = new Set(JSON.parse(readFileSync('data/raw/economy/countries_kept.json', 'utf8')));
const iso2to3 = new Map(JSON.parse(readFileSync('data/raw/economy/countries.json', 'utf8'))[1].map((c) => [c.iso2Code, c.id]));
iso2to3.set('EL', 'GRC'); // Eurostat's own code for Greece

// 1. IMF GDD: household debt, % of GDP
const gddText = get('https://api.imf.org/external/sdmx/2.1/data/IMF.FAD,GDD/*.F3T4_S14_POGDP_PT.A?startPeriod=2015', ['-H', 'Accept: application/vnd.sdmx.data+csv;version=1.0.0']);
writeFileSync('data/raw/economy/gdd_household.csv', gddText);
const gl = gddText.split('\n');
const gh = (gl[0] ?? '').split(',');
const gi = (n) => gh.indexOf(n);
const debt = new Map();
for (const l of gl.slice(1)) {
  const c = l.split(',');
  if (c.length < 8 || c[gi('OBS_VALUE')] === '') {
    continue;
  }
  const iso = c[gi('COUNTRY')] ?? '';
  const y = Number(c[gi('TIME_PERIOD')]);
  if (keep.has(iso) && (!debt.has(iso) || y > debt.get(iso).y)) {
    debt.set(iso, { y, v: Number(c[gi('OBS_VALUE')]) / 100 });
  }
}

// 2. ECB monetary statistics: loans of banks in each euro-area country to households, for house purchase, consumer credit and other, outstanding amounts
const EA = ['DE', 'FR', 'IT', 'ES', 'NL', 'BE', 'AT', 'PT', 'GR', 'IE', 'FI', 'SK', 'SI', 'LT', 'LV', 'EE', 'LU', 'MT', 'CY', 'HR'];
const ecbUrl = 'https://data-api.ecb.europa.eu/service/data/BSI/M.' + EA.join('+') + '.N.A.A22+A21+A23.A.1.U2.2250.Z01.E?lastNObservations=1&format=csvdata';
const ecb = get(ecbUrl, ['--compressed']);
writeFileSync('data/raw/economy/ecb_household_loans.csv', ecb);
const el = ecb.split('\n');
const eh = (el[0] ?? '').split(',');
const ei = (n) => eh.indexOf(n);
const parts = new Map();
for (const l of el.slice(1)) {
  const c = l.split(',');
  if (c.length < eh.length || c[ei('OBS_VALUE')] === '') {
    continue;
  }
  const iso = iso2to3.get(c[ei('REF_AREA')] ?? '');
  if (!iso) {
    continue;
  }
  if (!parts.has(iso)) {
    parts.set(iso, { y: c[ei('TIME_PERIOD')], v: {} });
  }
  parts.get(iso).v[c[ei('BS_ITEM')]] = Number(c[ei('OBS_VALUE')]);
}
const share = new Map();
for (const [iso, p] of parts) {
  const t = (p.v.A22 ?? 0) + (p.v.A21 ?? 0) + (p.v.A23 ?? 0);
  if (p.v.A22 !== undefined && t > 0) {
    share.set(iso, { y: p.y, v: p.v.A22 / t });
  }
}
const donors = [...share.values()].map((s) => s.v).sort((a, b) => a - b);
const med = median(donors) ?? 0.7;
const facts = [];
const checks = [];
const chk = (iso, ind, check, res, note, sv = '', diff = '') => checks.push([iso, ind, '', check, '', sv, diff, res, 'job-shock-research-2', today, note].map(q).join(','));
// The United States publishes its own split: the New York Fed's report on household debt from credit records.
const nyfed = readFileSync('data/raw/countries/us_nyfed_hhdc_2025q4.txt', 'utf8').replace(/\s+/g, ' ');
const nyNum = (re) => {
  const m = re.exec(nyfed);
  if (!m) {
    throw new Error('New York Fed report: ' + re + ' not found');
  }
  return Number(m[1]);
};
const usTotal = nyNum(/Balances now stand at \$([\d.]+) trillion/);
const usMortgage = nyNum(/totaled \$([\d.]+) trillion at the end of December/);
const usHeloc = nyNum(/There is now \$(\d+) billion in outstanding HELOC balances/) / 1000;
share.set('USA', { y: '2025-Q4', v: (usMortgage + usHeloc) / usTotal, nyfed: true });
for (const [iso, d] of [...debt].sort()) {
  const s = share.get(iso);
  const m = s ? s.v : med;
  const why = s?.nyfed
    ? 'Mortgages ($' + usMortgage + ' trillion) and home equity lines ($' + usHeloc + ' trillion) are ' + (m * 100).toFixed(1) + '% of household debt ($' + usTotal + ' trillion) at end-2025 (New York Fed, Household Debt and Credit Report Q4 2025, p. 2)'
    : s
    ? 'Banks lent ' + (m * 100).toFixed(0) + '% of their household loans for house purchase in ' + s.y + ' (ECB BSI, A22 over A21+A22+A23)'
    : 'Mortgage share of ' + (m * 100).toFixed(0) + '% is the median of ' + donors.length + ' euro-area countries: this country publishes no split';
  const loc = 'IMF Global Debt Database GDD, F3T4_S14_POGDP_PT (household loans and debt securities, % of GDP)';
  facts.push([iso, 'mortgage_debt', '', +(d.v * m).toPrecision(5), 'share_of_gdp', d.y, 'imf_gdd', loc + '; times mortgage share', s ? 'modelled' : 'estimated', 'm_household_split', why].map(q).join(','));
  facts.push([iso, 'consumer_debt', '', +(d.v * (1 - m)).toPrecision(5), 'share_of_gdp', d.y, 'imf_gdd', loc + '; times one minus mortgage share', s ? 'modelled' : 'estimated', 'm_household_split', why].map(q).join(','));
  for (const ind of ['mortgage_debt', 'consumer_debt']) {
    chk(iso, ind, 'range', d.v > 0 && d.v < 2.5 ? 'agrees' : 'differs_open', 'Household debt between 0 and 250% of GDP');
    chk(iso, ind, 'second_source', 'no_second_source', 'Only the IMF total and the Eurostat split were read');
  }
}
writeFileSync('data/facts/economy_household_debt.csv', 'iso3,indicator,category,value,unit,year,source_id,locator,quality,method_id,note\n' + facts.join('\n') + '\n');
writeFileSync('data/checks/economy_household_debt.csv', 'iso3,indicator,category,check,second_source_id,second_value,difference_pct,result,checked_by,checked_on,note\n' + checks.join('\n') + '\n');
console.log('countries with debt', debt.size, 'with Eurostat share', share.size, 'median share', med.toFixed(2));
