// What share of the software, computers and electronics, and machinery a country uses comes from abroad (asked by the money
// architect, 2026-12-30): what companies pay for AI and robots is income of their makers at home, the rest an import. From Eurostat's
// FIGARO inter-country tables (industry by industry, naio_10_fcp_ii4): flows of the products of J62_63, C26 and C28 into each
// country, to every use (industries and final use), from abroad over from everywhere. Countries outside FIGARO get the median of the
// FIGARO countries of their World Bank income group (estimated). And who makes what the world buys abroad (asked by the bank architect):
// each country's share of all exports of these products, from the same tables; what FIGARO only has as the rest of the world is split
// by the exports in OECD's TiVA, which is also the second source. Usage: node scripts/data/machine_imports.mjs (RESUME=1 reuses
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
/** What each country sells of these products to all other countries, in million euros; the rest of the world is WRL_REST. */
const sold = {};
let soldYear;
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
  if (soldYear !== undefined && soldYear !== year) {
    throw new Error('FIGARO: exports of different years');
  }
  soldYear = year;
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
    } else {
      sold[pos.c_orig] = (sold[pos.c_orig] ?? 0) + v;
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
// ---- exports: the rest of the world buys as well
{
  const j = get(API + '&c_dest=WRL_REST&time=' + soldYear, 'WRL_REST_' + soldYear + '.json');
  const names = Object.fromEntries(j.id.map((d) => [d, Object.fromEntries(Object.entries(j.dimension[d].category.index).map(([k, i]) => [i, k]))]));
  for (const [flat, v] of Object.entries(j.value)) {
    let rest = Number(flat);
    const pos = {};
    for (let i = j.id.length - 1; i >= 0; i--) {
      pos[j.id[i]] = names[j.id[i]][rest % j.size[i]];
      rest = Math.floor(rest / j.size[i]);
    }
    if (pos.c_orig !== 'WRL_REST' && pos.c_orig !== 'DOM') {
      sold[pos.c_orig] = (sold[pos.c_orig] ?? 0) + v;
    }
  }
}
const world = Object.values(sold).reduce((a, b) => a + b, 0);
if (!(process.env.RESUME === '1' && existsSync(RAW + 'tiva_exports.csv'))) {
  execFileSync('curl', ['-sS', '-f', '-L', '-m', '300', '-A', UA, '-o', RAW + 'tiva_exports.csv', 'https://sdmx.oecd.org/sti-public/rest/data/OECD.STI.PIE,DSD_TIVA_MAINLV@DF_MAINLV,1.2/EXGR..C26+C28+J62_63.W.USD.A?startPeriod=' + soldYear + '&endPeriod=' + soldYear + '&format=csvfile']);
}
const tiva = {};
{
  const [head, ...lines] = readFileSync(RAW + 'tiva_exports.csv', 'utf8').split(/\r?\n/).filter(Boolean).map((l) => l.split(','));
  const at = Object.fromEntries(head.map((h, i) => [h, i]));
  for (const l of lines) {
    if (l[at.TIME_PERIOD] !== soldYear || l[at.COUNTERPART_AREA] !== 'W' || !['C26', 'C28', 'J62_63'].includes(l[at.ACTIVITY])) {
      throw new Error('TiVA: a row that was not asked for');
    }
    tiva[l[at.REF_AREA]] = (tiva[l[at.REF_AREA]] ?? 0) + Number(l[at.OBS_VALUE]);
  }
}
const inFigaro = new Set(FIGARO.map((two) => iso3[two]));
const known = new Set(readFileSync('data/taxonomy/countries.csv', 'utf8').split('\n').slice(1).filter(Boolean).map((l) => l.split(',')[0]).filter((c) => c !== 'WLD'));
const tivaCountries = Object.keys(tiva).filter((c) => known.has(c));
// The table has no total that counts trade inside its groups of countries, so the world is the sum of the countries it names.
const tivaWorld = tivaCountries.reduce((a, c) => a + tiva[c], 0);
const outside = tivaCountries.filter((c) => !inFigaro.has(c));
const outsideAll = tivaWorld - tivaCountries.filter((c) => inFigaro.has(c)).reduce((a, c) => a + tiva[c], 0);
const shares = {};
for (const two of FIGARO) {
  const iso = iso3[two];
  const share = (sold[two] ?? 0) / world;
  shares[iso] = share;
  facts.push([iso, 'machine_export_share', '', Number(share.toFixed(6)), 'share', Number(soldYear), 'eurostat_figaro_ii', 'naio_10_fcp_ii4; c_orig=' + two + '; all c_dest but its own; ind_ava=J62_63+C26+C28; all ind_use; ' + soldYear, 'measured', 'm_machine_export_share', 'Its exports of software and computer services, computers and electronics, and machinery, over those of all countries']);
  const second = tiva[iso] === undefined ? undefined : tiva[iso] / tivaWorld;
  const off = second === undefined ? 0 : ((second - share) / share) * 100;
  checks.push(second === undefined
    ? [iso, 'machine_export_share', '', 'range', '', '', '', 'no_second_source', WHO, READ, 'Not in the tables of the OECD', '', '']
    : [iso, 'machine_export_share', '', 'second_source', 'oecd_tiva_exports', second.toFixed(6), off.toFixed(1), Math.abs(off) <= 25 ? 'agrees' : 'differs_open', WHO, READ, 'Gross exports of the same three industries in TiVA, share of all countries. ' + (Math.abs(off) <= 25 ? 'Within 25%.' : 'The OECD builds its tables on its own, from other trade data, and treats goods that only pass through or are made under contract in another way; which part of the gap that explains was not found'), soldYear, '']);
}
for (const iso of outside) {
  const share = ((sold.WRL_REST ?? 0) / world) * (tiva[iso] / outsideAll);
  shares[iso] = share;
  facts.push([iso, 'machine_export_share', '', Number(share.toFixed(6)), 'share', Number(soldYear), 'oecd_tiva_exports', 'TiVA 2026, EXGR, C26+C28+J62_63, counterpart W, ' + soldYear + '; scaled to the rest of the world in FIGARO, ' + (((sold.WRL_REST ?? 0) / world) * 100).toFixed(1) + '%', 'estimated', 'm_machine_export_split', 'FIGARO has it only in the rest of the world; split by the exports in the tables of the OECD']);
  checks.push([iso, 'machine_export_share', '', 'second_source', 'oecd_tiva_exports', (tiva[iso] / tivaWorld).toFixed(6), (((tiva[iso] / tivaWorld - share) / share) * 100).toFixed(1), 'differs_explained', WHO, READ, 'The share in the tables of the OECD alone. All countries of the rest of the world differ by the same percentage, since the total is from FIGARO', soldYear, '']);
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
// The World Bank does not list Taiwan; our list of countries has it as high income.
for (const c of [...wbc, { id: 'TWN', incomeLevel: { id: 'HIC', value: 'High income' } }]) {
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
  ['m_machine_export_share', 'Who makes the machines and software that others buy', 'When a country buys software, computers or machines abroad, somebody there makes and sells them. From the FIGARO tables of Eurostat we add up what each country sells of these three to all other countries, and divide by what all countries sell to others. What a country makes for itself is not in it.\n\nThe numbers of all countries add up to one. Countries without a number are in neither table by name. The little they sell is counted with the others.', 'machine_export_share = exports of the country / exports of all countries, summed over J62_63, C26 and C28', 'machine_export_share'],
  ['m_machine_export_split', 'Who makes the machines in the rest of the world', 'FIGARO has 49 countries and puts all others together. Taiwan, Vietnam, Singapore and Malaysia are among those. We split what this rest sells by what each of its countries exports in the tables of the OECD. Trade between two countries of the rest is not in the total from FIGARO, so the rest is rather too small.', 'machine_export_share = share of the rest of the world in FIGARO x exports of the country / exports of the rest of the world, both from the OECD', 'machine_export_share'],
  ['m_machine_import_fill', 'Machines from abroad where FIGARO has no table', 'FIGARO covers 49 countries. For the others we take the middle value of the high-income FIGARO countries for a high-income country. ' + LOW + ' It is a guess, marked as one.', 'machine_import_share = median of machine_import_share over FIGARO countries, high income or not', 'machine_import_share'],
];
const csv = (h, list) => h + '\n' + list.map((r) => r.map(quote).join(',')).join('\n') + '\n';
writeFileSync('data/facts/economy_machine_imports.csv', csv('iso3,indicator,category,value,unit,year,source_id,locator,quality,method_id,note', facts));
writeFileSync('data/checks/economy_machine_imports.csv', csv('iso3,indicator,category,check,second_source_id,second_value,difference_pct,result,checked_by,checked_on,note,second_year,compared_value', checks));
writeFileSync('data/methods/machine_imports.csv', csv('method_id,title,explanation,formula,inputs', METHODS));
writeFileSync('data/sources/machine_imports.csv', csv('source_id,title,publisher,url,accessed,licence', [['eurostat_figaro_ii', 'FIGARO inter-country input-output tables, industry by industry, flows by country of origin and of use', 'Eurostat', 'https://ec.europa.eu/eurostat/web/esa-supply-use-input-tables/database', READ, 'CC BY 4.0 (Eurostat reuse policy)'], ['oecd_tiva_exports', 'Trade in Value Added (TiVA) 2026 edition, principal indicators, levels: gross exports by industry (EXGR)', 'OECD', 'https://data-explorer.oecd.org/', READ, 'OECD terms: free to use with attribution']]));
const TEX = [
  ['m_machine_import_share', '\\text{machine import share} = \\frac{\\text{all use} - \\text{use from home}}{\\text{all use}}', 'summed over software and computer services, computers and electronics, and machinery'],
  ['m_machine_export_share', 'e = \\dfrac{X}{\\sum_c X_c}', 'e: share of all exports of machines and software [machine_export_share] | X: what the country sells of them to all others [exports of the country] | X_c: the same for each country c [exports of all countries]', '', ''],
  ['m_machine_export_split', 'e = r\\, \\dfrac{X}{\\sum_{c \\in R} X_c}', 'e: share of all exports of machines and software [machine_export_share] | r: share of the rest of the world in FIGARO [share of the rest of the world] | X: exports of the country, OECD [exports of the country] | R: the countries that FIGARO puts together as the rest of the world [rest of the world]', '', ''],
  ['m_machine_import_fill', '\\text{machine import share} = \\operatorname{median}_{\\text{high income or not}} \\text{machine import share}', 'over the FIGARO countries, high-income ones for a high-income country, middle-income ones for the rest'],
];
// A formula that someone has since written in symbols stays as it is: only a missing one is added.
const formulas = readFileSync('data/formulas/methods.csv', 'utf8').split('\n').filter(Boolean);
const have = new Set(formulas.map((l) => l.split(',')[0]));
writeFileSync('data/formulas/methods.csv', [...formulas, ...TEX.filter((t) => !have.has(t[0])).map((t) => t.map(quote).join(','))].join('\n') + '\n');
const sum = Object.values(shares).reduce((a, b) => a + b, 0);
if (Math.abs(sum - 1) > 1e-9) {
  throw new Error('The export shares add up to ' + sum);
}
console.log(JSON.stringify({ exports: Object.entries(shares).sort((a, b) => b[1] - a[1]).slice(0, 16).map(([k, v]) => k + ' ' + (100 * v).toFixed(1) + (tiva[k] ? ' / ' + ((100 * tiva[k]) / tivaWorld).toFixed(1) : '')), measured: Object.keys(measured).length, filled: facts.length - Object.keys(measured).length, groups: Object.fromEntries(Object.entries(byGroup).map(([k, v]) => [k, [v.length, median(v).toFixed(2)]])), some: ['USA', 'DEU', 'IND', 'CHN', 'MEX', 'IRL'].map((i) => [i, measured[i]?.toFixed(3)]) }));
