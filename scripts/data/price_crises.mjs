// Four crises against which the price block is tested (asked by the money architect, 2026-12-30): unemployment and consumer price
// rises, one row a year, read live from the World Bank API. GRC 2008-2016, ESP 2008-2016, USA 2007-2012, JPN 1992-2012 for
// unemployment; prices from five years before each crisis, for the mean of the years before it. Second sources: Eurostat (une_rt_a,
// prc_hicp_aind) for Greece and Spain, OECD (monthly unemployment rates, annual; consumer prices) for the United States and Japan.
// Run: node scripts/data/price_crises.mjs (RESUME=1 reuses data/raw/crises/). Writes data/episodes/price_crises.csv and
// data/episodes/checks/price_crises.csv.
import { mkdirSync } from 'node:fs';
import { parseLine, quote } from './lib/csv.mjs';
import { curl } from './lib/download.mjs';
import { existsSync, readFileSync, save, writeFileSync } from './lib/tables.mjs';

const UA = 'Mozilla/5.0 (data research)';
const RAW = 'data/raw/crises/';
const WHO = 'researcher-2';
const READ = '2026-12-30';
mkdirSync(RAW, { recursive: true });
const fetchTo = (file, url) => {
  if (!(process.env.RESUME === '1' && existsSync(RAW + file))) {
    curl(['-sS', '-g', '-L', '--fail', '--max-time', '600', '-A', UA, '-o', RAW + file, url]);
  }
  return readFileSync(RAW + file, 'utf8');
};
export const UNEMPLOYMENT = { GRC: [2008, 2016], ESP: [2008, 2016], USA: [2007, 2012], JPN: [1992, 2012] };
export const PRICES = { GRC: [2003, 2016], ESP: [2003, 2016], USA: [2002, 2012], JPN: [1992, 2012] };
/** What the price-block test held before this file, from the same World Bank series: one value a year from the first year given. */
const HELD = {
  GRC: { u: [2008, [7.664, 9.546, 12.719, 17.973, 24.731, 27.686, 26.708, 24.981, 23.514]], p: [2009, [1.21, 4.71, 3.33, 1.5, -0.92, -1.31, -1.73, -0.84]] },
  ESP: { u: [2008, [11.254, 17.857, 19.86, 21.39, 24.789, 26.094, 24.441, 22.057, 19.635]], p: [2009, [-0.29, 1.8, 3.2, 2.45, 1.41, -0.15, -0.5, -0.2]] },
  JPN: { u: [1997, [3.4, 4.1, 4.7, 4.748, 5.02, 5.386, 5.251, 4.734, 4.446, 4.192, 3.888, 4.002, 5.068, 5.102, 4.55, 4.358]], p: [1998, [0.66, -0.34, -0.68, -0.74, -0.92, -0.26, -0.01, -0.28, 0.25, 0.06, 1.38, -1.35, -0.73, -0.27, -0.04]] },
  USA: { u: [2007, [4.622, 5.784, 9.254, 9.633, 8.949, 8.069]], p: [2008, [3.84, -0.36, 1.64, 3.16, 2.07]] },
};
const wb = (iso, code) => {
  const j = JSON.parse(fetchTo('wb_' + iso + '_' + code + '.json', 'https://api.worldbank.org/v2/country/' + iso + '/indicator/' + code + '?format=json&per_page=200&date=1990:2017'));
  return Object.fromEntries(j[1].filter((r) => r.value !== null).map((r) => [Number(r.date), r.value]));
};
const table = (text) => {
  const [h, ...rows] = text.split(/\r?\n/).filter(Boolean);
  const head = parseLine(h);
  return rows.map((l) => Object.fromEntries(parseLine(l).map((v, i) => [head[i], v])));
};
const eurostat = (code, q) => {
  const j = JSON.parse(fetchTo('eurostat_' + code + '.json', 'https://ec.europa.eu/eurostat/api/dissemination/statistics/1.0/data/' + code + '?format=JSON&lang=EN&geo=EL&geo=ES&sinceTimePeriod=2002&' + q));
  const geo = j.id.indexOf('geo');
  const time = j.id.indexOf('time');
  const geoOf = Object.fromEntries(Object.entries(j.dimension.geo.category.index).map(([k, i]) => [i, k]));
  const timeOf = Object.fromEntries(Object.entries(j.dimension.time.category.index).map(([k, i]) => [i, k]));
  const out = {};
  for (const [flat, v] of Object.entries(j.value)) {
    let rest = Number(flat);
    const pos = [];
    for (let i = j.id.length - 1; i >= 0; i--) {
      pos[i] = rest % j.size[i];
      rest = Math.floor(rest / j.size[i]);
    }
    ((out[{ EL: 'GRC', ES: 'ESP' }[geoOf[pos[geo]]]] ??= {})[Number(timeOf[pos[time]])] = v);
  }
  return out;
};
const oecd = (file, flow, key) => {
  const out = {};
  for (const r of table(fetchTo(file, 'https://sdmx.oecd.org/public/rest/data/OECD.SDD.TPS,' + flow + ',1.0/' + key + '?startPeriod=1990&endPeriod=2016&dimensionAtObservation=AllDimensions&format=csvfilewithlabels'))) {
    if (r.OBS_VALUE !== '') {
      (out[r.REF_AREA] ??= {})[Number(r.TIME_PERIOD)] = Number(r.OBS_VALUE);
    }
  }
  return out;
};
const second = {
  u: { ...eurostat('une_rt_a', 'age=Y15-74&sex=T&unit=PC_ACT'), ...oecd('oecd_une_a.csv', 'DSD_LFS@DF_IALFS_UNE_M', 'USA+JPN.UNE_LF_M.PT_LF_SUB._Z.N._T.Y_GE15..A') },
  p: { ...eurostat('prc_hicp_aind', 'coicop=CP00&unit=RCH_A_AVG'), ...oecd('oecd_cpi_a.csv', 'DSD_PRICES@DF_PRICES_ALL', 'USA+JPN.A.N.CPI.PA._T.N.GY') },
};
const SECOND_ID = { GRC: ['eurostat_lfs', 'eurostat_hicp_aind'], ESP: ['eurostat_lfs', 'eurostat_hicp_aind'], USA: ['oecd_ialfs', 'oecd_prices'], JPN: ['oecd_ialfs', 'oecd_prices'] };
const KIND = {
  u: { ind: 'unemployment_rate_national', code: 'SL.UEM.TOTL.NE.ZS', span: UNEMPLOYMENT, limit: 1, note: 'Unemployed as a share of the workforce, national estimate', what: 'unemployment' },
  p: { ind: 'inflation', code: 'FP.CPI.TOTL.ZG', span: PRICES, limit: 0.5, note: 'Rise of consumer prices over the year before, national index', what: 'consumer prices' },
};
const rows = [];
const checks = [];
const r6 = (x) => Number(x.toFixed(6));
for (const iso of Object.keys(UNEMPLOYMENT)) {
  for (const [k, kind] of Object.entries(KIND)) {
    const series = wb(iso, kind.code);
    const [from, to] = kind.span[iso];
    const [heldFrom, held] = HELD[iso][k];
    for (let y = from; y <= to; y++) {
      if (series[y] === undefined) {
        throw new Error(iso + ' ' + kind.code + ' has no value for ' + y);
      }
      const v = series[y];
      rows.push([iso, kind.ind, '', r6(v / 100), 'share', y, 'wb_wdi_crises', 'World Bank API, ' + kind.code + ', ' + iso + ', ' + y, 'measured', '', kind.note]);
      const s = second[k][iso]?.[y];
      const [sid] = k === 'u' ? SECOND_ID[iso] : SECOND_ID[iso].slice(1);
      if (s === undefined) {
        checks.push([iso, kind.ind, '', y, 'second_source', sid, '', '', 'no_second_source', WHO, READ, k === 'u' && sid === 'eurostat_lfs' ? 'Eurostat une_rt_a has no value for this year: its series by age 15 to 74 starts in 2009' : 'The second source has no value for this year', '']);
      } else {
        const gap = v - s;
        const harmonised = k === 'p' && sid === 'eurostat_hicp_aind';
        const result = Math.abs(gap) <= kind.limit ? 'agrees' : 'differs_explained';
        const why = k === 'u'
          ? (sid === 'eurostat_lfs' ? 'Eurostat une_rt_a, ages 15 to 74' : 'OECD monthly unemployment rates, annual, ages 15 or over, not seasonally adjusted') + ' against the national estimate. Difference in percentage points; ' + kind.limit + ' or less counts as agreeing.' + (result === 'agrees' ? '' : ' Further apart: the age range and the survey revision differ.')
          : (harmonised ? 'Eurostat HICP, all items, annual rate' : 'OECD consumer price index, all items, national, annual rate') + ' against the national index of the World Bank. Difference in percentage points; ' + kind.limit + ' or less counts as agreeing.' + (result === 'agrees' ? '' : harmonised ? ' Further apart: the HICP leaves out owner-occupied housing and weights goods differently from the national index.' : ' Further apart: the two publishers took the index in different vintages.');
        // A second value of 0 can't be compared as a share of ours: then both stand in the note.
        const zero = s === 0;
        checks.push([iso, kind.ind, '', y, 'second_source', sid, zero ? '' : r6(s / 100), gap.toFixed(2), result, WHO, READ, zero ? why + ' Ours ' + v.toFixed(2) + ', second source 0.' : why, '']);
      }
      const i = y - heldFrom;
      if (i >= 0 && i < held.length) {
        const gap = v - held[i];
        checks.push([iso, kind.ind, '', y, 'source_reread', 'wb_wdi_crises', r6(held[i] / 100), gap.toFixed(3), Math.abs(gap) < 0.006 ? 'agrees' : 'differs_open', WHO, READ, 'Against the value the price-block test held before it read this file, from the same World Bank series', '']);
      }
    }
  }
}
const csv = (h, list) => h + '\n' + list.map((r) => r.map(quote).join(',')).join('\n') + '\n';
writeFileSync('data/episodes/price_crises.csv', csv('iso3,indicator,category,value,unit,year,source_id,locator,quality,method_id,note', rows));
writeFileSync('data/episodes/checks/price_crises.csv', csv('iso3,indicator,category,year,check,second_source_id,second_value,difference_pct,result,checked_by,checked_on,note,second_year', checks));
const SOURCES = [
  ['wb_wdi_crises', 'World Development Indicators: unemployment, national estimate, and consumer price inflation', 'World Bank', 'https://data.worldbank.org/indicator/SL.UEM.TOTL.NE.ZS', READ, 'CC BY 4.0'],
  ['oecd_ialfs', 'Infra-annual labour statistics: monthly unemployment rates, annual averages', 'OECD', 'https://data-explorer.oecd.org/', READ, 'CC BY 4.0'],
  ['oecd_prices', 'Consumer price indices, all items, annual growth', 'OECD', 'https://data-explorer.oecd.org/', READ, 'CC BY 4.0'],
];
writeFileSync('data/sources/price_crises.csv', csv('source_id,title,publisher,url,accessed,licence', SOURCES));
const tally = {};
for (const c of checks) {
  tally[c[4] + ' ' + c[8]] = (tally[c[4] + ' ' + c[8]] ?? 0) + 1;
}
console.log(JSON.stringify({ rows: rows.length, tally }));
await save();
