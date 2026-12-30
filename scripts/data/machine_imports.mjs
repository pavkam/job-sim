// What share of the software, computers and electronics, and machinery a country uses comes from abroad (asked by the money
// architect, 2026-12-30): what companies pay for AI and robots is income of their makers at home, the rest an import. From Eurostat's
// FIGARO inter-country tables (industry by industry, naio_10_fcp_ii4): flows of the products of J62_63, C26 and C28 into each
// country, to every use (industries and final use), from abroad over from everywhere. Countries outside FIGARO get the median of the
// FIGARO countries of their World Bank income group (estimated). Usage: node scripts/data/machine_imports.mjs (RESUME=1 reuses
// data/raw/machine_imports).
import { execFileSync } from 'node:child_process';
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { quote } from './lib/csv.mjs';

const READ = '2026-12-30';
const WHO = 'job-shock-research-2';
const UA = 'Mozilla/5.0 (data research)';
const RAW = 'data/raw/machine_imports/';
const API = 'https://ec.europa.eu/eurostat/api/dissemination/statistics/1.0/data/naio_10_fcp_ii4?format=JSON&lang=EN&ind_ava=J62_63&ind_ava=C26&ind_ava=C28';
const PRODUCTS = ['J62_63', 'C26', 'C28'];
const YEARS = ['2023', '2022'];
mkdirSync(RAW, { recursive: true });
const get = (url, file) => {
  if (!(process.env.RESUME === '1' && existsSync(RAW + file))) {
    execFileSync('curl', ['-sS', '-f', '-m', '300', '-A', UA, '-o', RAW + file, url]);
  }
  return JSON.parse(readFileSync(RAW + file, 'utf8'));
};
const FIGARO = 'BE BG CZ DK DE EE IE EL ES FR HR IT CY LV LT LU HU MT NL AT PL PT RO SI SK FI SE NO CH UK ME MK AL RS TR RU ZA CA US MX AR BR CN JP KR IN ID SA AU'.split(' ');
const wbc = JSON.parse(execFileSync('curl', ['-sS', '-f', '-m', '120', '-A', UA, 'https://api.worldbank.org/v2/country?format=json&per_page=400']).toString())[1].filter((c) => c.region.id !== 'NA');
const iso3 = Object.fromEntries(wbc.map((c) => [c.iso2Code, c.id]));
iso3.EL = 'GRC';
iso3.UK = 'GBR';
const facts = [];
const checks = [];
const measured = {};
for (const two of FIGARO) {
  let found = null;
  for (const year of YEARS) {
    const j = get(API + '&c_dest=' + two + '&time=' + year, two + '_' + year + '.json');
    if (Object.keys(j.value ?? {}).length > 100) {
      found = { year, j };
      break;
    }
  }
  if (!found) {
    throw new Error('FIGARO has no table for ' + two);
  }
  const { year, j } = found;
  const at = (dim) => Object.fromEntries(Object.entries(j.dimension[dim].category.index).map(([k, i]) => [i, k]));
  const names = Object.fromEntries(j.id.map((d) => [d, at(d)]));
  const sums = Object.fromEntries(PRODUCTS.map((p) => [p, { all: 0, home: 0 }]));
  for (const [flat, v] of Object.entries(j.value)) {
    let rest = Number(flat);
    const pos = {};
    for (let i = j.id.length - 1; i >= 0; i--) {
      pos[j.id[i]] = names[j.id[i]][rest % j.size[i]];
      rest = Math.floor(rest / j.size[i]);
    }
    const s = sums[pos.ind_ava];
    s.all += v;
    if (pos.c_orig === two || pos.c_orig === 'DOM') {
      s.home += v;
    }
  }
  const all = PRODUCTS.reduce((a, p) => a + sums[p].all, 0);
  const home = PRODUCTS.reduce((a, p) => a + sums[p].home, 0);
  const share = (all - home) / all;
  const iso = iso3[two];
  measured[iso] = share;
  const parts = PRODUCTS.map((p) => p + ' ' + ((sums[p].all - sums[p].home) / sums[p].all).toFixed(2)).join(', ');
  facts.push([iso, 'machine_import_share', '', Number(share.toFixed(4)), 'share', Number(year), 'eurostat_figaro_ii', 'naio_10_fcp_ii4; c_dest=' + two + '; ind_ava=J62_63+C26+C28; all ind_use; ' + year, 'measured', 'm_machine_import_share', 'Imported over all use of software and computer services, computers and electronics, and machinery (' + parts + ')']);
  const ok = share > 0 && share < 1 && home > 0;
  checks.push([iso, 'machine_import_share', '', 'total', '', '', '', ok ? 'agrees' : 'differs_open', WHO, READ, 'Imports and home supply add up to all use, and the share lies between 0 and 1 (' + parts + '). No second source splits use by origin for these products', '', '']);
}
// Fill: the median of the FIGARO countries of the same World Bank income group.
const byGroup = {};
for (const c of wbc) {
  if (measured[c.id] !== undefined) {
    (byGroup[c.incomeLevel.id === 'HIC' ? 'HIC' : 'other'] ??= []).push(measured[c.id]);
  }
}
const median = (xs) => {
  const s = [...xs].sort((a, b) => a - b);
  return s.length % 2 ? s[(s.length - 1) / 2] : (s[s.length / 2 - 1] + s[s.length / 2]) / 2;
};
for (const c of wbc) {
  const group = c.incomeLevel.id === 'HIC' ? 'HIC' : 'other';
  if (measured[c.id] !== undefined || !byGroup[group] || !['HIC', 'UMC', 'LMC', 'LIC'].includes(c.incomeLevel.id)) {
    continue;
  }
  const g = byGroup[group];
  checks.push([c.id, 'machine_import_share', '', 'range', '', '', '', 'no_second_source', WHO, READ, 'Estimated by method m_machine_import_fill; no publisher gives this share for the country', '', '']);
  facts.push([c.id, 'machine_import_share', '', Number(median(g).toFixed(4)), 'share', 2023, 'eurostat_figaro_ii', 'median of ' + g.length + ' FIGARO countries, ' + (group === 'HIC' ? 'high income' : 'middle income'), 'estimated', 'm_machine_import_fill', 'Not in FIGARO: the median of the ' + (group === 'HIC' ? 'high-income' : 'middle-income') + ' FIGARO countries; this country is ' + c.incomeLevel.value]);
}
const LOW = 'FIGARO has one lower-middle-income country (India) and no low-income one, so all countries that are not high income get the middle value of the 12 middle-income FIGARO countries. Small countries buy more from abroad than large ones, so for a small poor country this is probably too low.';
const METHODS = [
  ['m_machine_import_share', 'Share of machines and software bought from abroad', 'Of all the software and computer services, computers and electronics, and machinery a country uses, in its businesses and in final use, the share made abroad. From the FIGARO tables of Eurostat, which follow each product from the country that makes it to the country that uses it.', 'machine_import_share = (all use - use from home) / all use, summed over J62_63, C26 and C28', 'machine_import_share'],
  ['m_machine_import_fill', 'Machines from abroad where FIGARO has no table', 'FIGARO covers 49 countries. For the others we take the middle value of the high-income FIGARO countries for a high-income country. ' + LOW + ' It is a guess, marked as one.', 'machine_import_share = median of machine_import_share over FIGARO countries, high income or not', 'machine_import_share'],
];
const csv = (h, list) => h + '\n' + list.map((r) => r.map(quote).join(',')).join('\n') + '\n';
writeFileSync('data/facts/economy_machine_imports.csv', csv('iso3,indicator,category,value,unit,year,source_id,locator,quality,method_id,note', facts));
writeFileSync('data/checks/economy_machine_imports.csv', csv('iso3,indicator,category,check,second_source_id,second_value,difference_pct,result,checked_by,checked_on,note,second_year,compared_value', checks));
writeFileSync('data/methods/machine_imports.csv', csv('method_id,title,explanation,formula,inputs', METHODS));
writeFileSync('data/sources/machine_imports.csv', csv('source_id,title,publisher,url,accessed,licence', [['eurostat_figaro_ii', 'FIGARO inter-country input-output tables, industry by industry, flows by country of origin and of use', 'Eurostat', 'https://ec.europa.eu/eurostat/web/esa-supply-use-input-tables/database', READ, 'CC BY 4.0 (Eurostat reuse policy)']]));
const TEX = [
  ['m_machine_import_share', '\\text{machine import share} = \\frac{\\text{all use} - \\text{use from home}}{\\text{all use}}', 'summed over software and computer services, computers and electronics, and machinery'],
  ['m_machine_import_fill', '\\text{machine import share} = \\operatorname{median}_{\\text{high income or not}} \\text{machine import share}', 'over the FIGARO countries, high-income ones for a high-income country, middle-income ones for the rest'],
];
// A formula that someone has since written in symbols stays as it is: only a missing one is added.
const formulas = readFileSync('data/formulas/methods.csv', 'utf8').split('\n').filter(Boolean);
const have = new Set(formulas.map((l) => l.split(',')[0]));
writeFileSync('data/formulas/methods.csv', [...formulas, ...TEX.filter((t) => !have.has(t[0])).map((t) => t.map(quote).join(','))].join('\n') + '\n');
console.log(JSON.stringify({ measured: Object.keys(measured).length, filled: facts.length - Object.keys(measured).length, groups: Object.fromEntries(Object.entries(byGroup).map(([k, v]) => [k, [v.length, median(v).toFixed(2)]])), some: ['USA', 'DEU', 'IND', 'CHN', 'MEX', 'IRL'].map((i) => [i, measured[i]?.toFixed(3)]) }));
