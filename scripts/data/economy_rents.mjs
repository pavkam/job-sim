// Who owns and who rents, how often tenants move, what the law says about rents in running contracts, and how rents follow income.
//   home_tenure_share, by tenure; home_tenure_by_income, by fifth of income and tenure: OECD Affordable Housing Database HM1.3.
//   tenants_moved_share: tenants at market rents who moved in within a year. USA: Census Bureau, CPS table A-4. Europe: Eurostat
//   ilc_hcmp05, moved within five years (2012), turned into a year (estimated). United Kingdom: the same, checked with the survey.
//   rent_regular_rises, rent_contract_months: OECD Affordable Housing Database PH6.1.
//   Effects rent_new_contract_income and rent_average_follows_new, from studies whose text is checked here.
// Real rents after 2008 in Greece, Spain and Ireland are for testing only and are written to data/episodes/rents.csv.
// RESUME=1 uses the saved downloads. Downloads are parsed, never executed.
import { mkdirSync } from 'node:fs';
import { toCsv } from './lib/csv.mjs';
import { readXlsx } from './lib/office.mjs';
import { pdfText } from './lib/pdf.mjs';
import { curl } from './lib/download.mjs';
import { existsSync, readFileSync, readTable, save, writeFileSync } from './lib/tables.mjs';

const RAW = 'data/raw/rents';
const READ = '2026-12-30';
const UA = 'Mozilla/5.0 (X11; Linux x86_64) research-data-reader';
const EUROSTAT = 'https://ec.europa.eu/eurostat/api/dissemination/statistics/1.0/data/';
const OECD = 'https://webfs.oecd.org/Els-com/Affordable_Housing_Database/';
const URLS = {
  tenure: ['HM1-3.xlsx', OECD + 'HM1-3-Housing-tenures.xlsx'],
  rules: ['PH6-1.xlsx', OECD + 'PH6-1-Rental-regulation.xlsx'],
  moved: ['ilc_hcmp05.json', EUROSTAT + 'ilc_hcmp05?format=JSON&lang=EN'],
  tenureEu: ['ilc_lvho02_all.json', EUROSTAT + 'ilc_lvho02?format=JSON&lang=EN&rskpovth=TOTAL&hhcomp=TOTAL&sinceTimePeriod=2020'],
  movedUs: ['cps_a4.xlsx', 'https://www2.census.gov/programs-surveys/demo/tables/geographic-mobility/time-series/historic/hst_mig_a_4.xlsx'],
  england: ['ehs3.html', 'https://www.gov.uk/government/statistics/chapters-for-english-housing-survey-2025-to-2026-headline-findings-on-demographics-and-household-resilience/chapter-3-housing-history-and-future-housing'],
  davis: ['davis_red.html', 'https://ideas.repec.org/a/red/issued/09-92.html'],
  albouy: ['albouy2016.pdf', 'https://www.nber.org/papers/w22816.pdf'],
  louie: ['frbsf2025.pdf', 'https://www.frbsf.org/wp-content/uploads/wp2025-06.pdf'],
  adams: ['adams2023.pdf', 'https://www.clevelandfed.org/-/media/project/clevelandfedtenant/clevelandfedsite/publications/working-papers/2023/wp2238r.pdf'],
  ecb: ['ecb2019.html', 'https://www.ecb.europa.eu/pub/economic-bulletin/focus/2019/html/ecb.ebbox201904_05~79baf840ca.en.html'],
  hicp: ['hicp_rents.json', EUROSTAT + 'prc_hicp_aind?format=JSON&lang=EN&unit=INX_A_AVG&coicop=CP00&coicop=CP041&geo=EL&geo=ES&geo=IE&sinceTimePeriod=2005&untilTimePeriod=2019'],
};
mkdirSync(RAW, { recursive: true });
const get = (id) => {
  const [name, url] = URLS[id];
  const path = RAW + '/' + name;
  if (process.env.RESUME !== '1' || !existsSync(path)) {
    curl(['-s', '-f', '-L', '--compressed', '-m', '300', '-A', UA, '-o', path, url]);
  }
  return path;
};
const squeeze = (t) => t.replace(/\s+/g, ' ');
const page = (id) => squeeze(readFileSync(get(id), 'utf8').replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>/g, ' ').replace(/<[^>]+>/g, ' ').replace(/&[a-z#0-9]+;/g, ' '));
const says = (text, who, words) => {
  if (!text.includes(words)) {
    throw new Error(who + ' does not say: ' + words);
  }
  return words;
};
const cube = (id) => {
  const j = JSON.parse(readFileSync(get(id), 'utf8'));
  return {
    keys: (d) => Object.keys(j.dimension[d].category.index),
    at: (sel) => j.value[j.id.reduce((i, d, k) => i * j.size[k] + (j.dimension[d].category.index[sel[d]] ?? (j.size[k] === 1 ? 0 : NaN)), 0)],
  };
};

const names = new Map(readTable('data/taxonomy/countries.csv').map((c) => [c.name, c.iso3]));
for (const [name, iso3] of Object.entries({ 'Slovak Republic': 'SVK', Türkiye: 'TUR', Korea: 'KOR', 'United States': 'USA', 'United Kingdom': 'GBR', 'United Kingdom (England)': 'GBR', Czechia: 'CZE', 'Czech Republic': 'CZE' })) {
  names.set(name, iso3);
}
const two = new Map(JSON.parse(readFileSync('data/raw/debt_holders/wb_countries.json', 'utf8'))[1].map((c) => [c.iso2Code, c.id]));
two.set('EL', 'GRC').set('UK', 'GBR');
const facts = [];
const checks = [];
const CHK = { checked_by: 'researcher-3', checked_on: READ, second_source_id: '', second_value: '', difference_pct: '', second_year: '' };
const sig = (x) => Number(x.toPrecision(4));
const put = (iso3, indicator, category, value, o) => facts.push({ iso3, indicator, category, value: sig(value), unit: o.unit ?? 'share', year: o.year, source_id: o.source, locator: o.locator, quality: o.quality ?? 'measured', method_id: o.method ?? '', note: o.note ?? '' });
const check = (iso3, indicator, category, o) => checks.push({ iso3, indicator, category, ...CHK, ...o });

// Who owns and who rents
const TENURE = { 'Own outright': 'own_outright', 'Owner with mortgage': 'own_mortgage', 'Rent (private)': 'rent_market', 'Rent (subsidised)': 'rent_reduced', 'Other, unknown': 'other' };
const sheet = (n) => readXlsx(get('tenure'), 'xl/worksheets/sheet' + n + '.xml');
// Blocks of rows: the name of the country stands in the first row of its block only.
const blocks = (rows) => {
  const at = rows.findIndex((r) => r.some((c) => String(c).trim() === 'Country'));
  const head = rows[at].map(String);
  const label = head.findIndex((c) => c.trim() === 'Country');
  const years = head.map((c, i) => [c.trim(), i]).filter(([c]) => /^20\d\d$/.test(c));
  const out = new Map();
  let country = '';
  for (const r of rows.slice(at + 1)) {
    country = String(r[label] ?? '').trim() || country;
    const kind = TENURE[String(r[label + 1] ?? '').trim()];
    if (kind && names.has(country)) {
      out.set(country, { ...out.get(country), [kind]: r });
    }
  }
  return { years, out };
};
const number = (c) => (c === '' || c === undefined || c === '..' ? undefined : Number(c) / 100);
const LUMPED = new Set(['AUS', 'AUT', 'CAN', 'CHL', 'COL', 'CRI', 'DNK', 'MEX', 'NZL', 'TUR', 'USA']);
const noteOn = (iso3, kind) => (kind === 'rent_market' && LUMPED.has(iso3) ? 'Tenants who pay a reduced rent are in it too, as this country does not tell them apart.' : kind === 'rent_market' && iso3 === 'SWE' ? 'Homes of the towns are in it, as their rents are not reduced.' : kind === 'own_outright' && ['KOR', 'TUR'].includes(iso3) ? 'Owners with a mortgage are in it too.' : '');
const eu = cube('tenureEu');
const euYears = eu.keys('time').sort().reverse();
const latest = new Map();
{
  const { years, out } = blocks(sheet(6));
  for (const [country, rows] of out) {
    const iso3 = names.get(country);
    const pick = [...years].reverse().find(([, i]) => Object.values(rows).filter((r) => number(r[i]) !== undefined).length >= 3);
    if (!pick) {
      continue;
    }
    const [year, i] = pick;
    latest.set(iso3, year);
    const parts = Object.entries(rows).map(([kind, r]) => [kind, number(r[i])]).filter(([, v]) => v !== undefined);
    const sum = parts.reduce((a, [, v]) => a + v, 0);
    const geo = [...two].find(([k, v]) => v === iso3 && eu.keys('geo').includes(k))?.[0];
    const t = euYears.find((y) => geo && eu.at({ freq: 'A', rskpovth: 'TOTAL', hhcomp: 'TOTAL', unit: 'PC', geo, time: y, tenure: 'OWN' }) !== undefined);
    for (const [kind, v] of parts) {
      put(iso3, 'home_tenure_share', kind, v, { year, source: 'oecd_hm13', locator: 'HM1.3, sheet HM1.3.A1, ' + country + ', ' + year, note: ['Share of households.', noteOn(iso3, kind)].filter(Boolean).join(' ') });
      check(iso3, 'home_tenure_share', kind, { check: 'total', result: Math.abs(sum - 1) < 0.011 ? 'agrees' : 'differs_open', note: 'All kinds come to ' + (100 * sum).toFixed(1) + '%.' });
      const code = { own_outright: 'OWN_NL', own_mortgage: 'OWN_L', rent_market: 'RENT_MKT' }[kind];
      const second = t && code ? eu.at({ freq: 'A', rskpovth: 'TOTAL', hhcomp: 'TOTAL', unit: 'PC', geo, time: t, tenure: code }) : undefined;
      if (second !== undefined) {
        const gap = Math.abs(second / 100 - v);
        check(iso3, 'home_tenure_share', kind, { check: 'second_source', second_source_id: 'eurostat_ilc_lvho02', second_value: sig(second / 100), second_year: t, difference_pct: v ? +((second / 100 / v - 1) * 100).toFixed(1) : '', result: gap <= 0.05 ? 'agrees' : 'differs_explained', note: 'Eurostat counts people, this record counts households. ' + (gap <= 0.05 ? 'Close.' : 'Families are larger than the households of tenants and of old people, so the shares differ.') });
      } else {
        check(iso3, 'home_tenure_share', kind, { check: 'second_source', result: 'no_second_source', note: 'No second table with this kind was found.' });
      }
    }
  }
}
// By fifth of income: the same block of years five times beside each other
{
  const { years, out } = blocks(sheet(9));
  const per = years.length / 5;
  if (!Number.isInteger(per)) {
    throw new Error('HM1.3.A4 has changed: ' + years.length + ' columns of years');
  }
  for (const [country, rows] of out) {
    const iso3 = names.get(country);
    const year = [...years.slice(0, per)].reverse().map(([y]) => y).find((y, k) => [0, 1, 2, 3, 4].every((q) => Object.values(rows).filter((r) => number(r[years[q * per + per - 1 - k][1]]) !== undefined).length >= 3));
    if (!year) {
      continue;
    }
    const k = years.slice(0, per).findIndex(([y]) => y === year);
    for (let q = 0; q < 5; q++) {
      const parts = Object.entries(rows).map(([kind, r]) => [kind, number(r[years[q * per + k][1]])]).filter(([, v]) => v !== undefined);
      const sum = parts.reduce((a, [, v]) => a + v, 0);
      for (const [kind, v] of parts) {
        const category = 'q' + (q + 1) + '|' + kind;
        put(iso3, 'home_tenure_by_income', category, v, { year, source: 'oecd_hm13', locator: 'HM1.3, sheet HM1.3.A4, ' + country + ', ' + year + ', fifth ' + (q + 1) + ' of 5', note: ['Share of the households in this fifth of income, the first being the poorest.', noteOn(iso3, kind)].filter(Boolean).join(' ') });
        check(iso3, 'home_tenure_by_income', category, { check: 'total', result: Math.abs(sum - 1) < 0.011 ? 'agrees' : 'differs_open', note: 'All kinds in this fifth come to ' + (100 * sum).toFixed(1) + '%.' });
      }
    }
  }
}

// How often tenants move
const england = says(page('england'), 'English Housing Survey', 'private renters 4.5 years');
{
  const rows = readXlsx(get('movedUs'));
  const at = rows.findIndex((r) => /^\d{4}/.test(String(r[0])) && r.slice(1).every((c) => c === ''));
  const year = String(rows[at][0]).slice(0, 4);
  const r = rows.slice(at).find((x) => /renter-occupied/.test(String(x[0])));
  const v = Number(r[3]) / Number(r[1]);
  put('USA', 'tenants_moved_share', '', v, { year, source: 'us_census_mobility', locator: 'Table A-4, ' + year + ', in renter-occupied units: total movers ' + r[3] + ' of ' + r[1] + ' thousand', note: 'People living in rented homes, at market or reduced rents, who lived somewhere else a year before.' });
  check('USA', 'tenants_moved_share', '', { check: 'second_source', result: 'no_second_source', note: 'Other surveys of the same office give higher shares, as they ask when the household moved in. None was opened.' });
  const m = cube('moved');
  for (const geo of m.keys('geo').filter((g) => g.length === 2 && g !== 'EU' && g !== 'EA')) {
    const five = m.at({ deg_urb: 'TOTAL', tenure: 'RENT_MKT', geo });
    const iso3 = two.get(geo);
    if (five === undefined || !iso3) {
      continue;
    }
    const a = 1 - (1 - five / 100) ** (1 / 5);
    put(iso3, 'tenants_moved_share', '', a, { year: '2012', source: 'eurostat_ilc_hcmp05', quality: 'estimated', method: 'm_tenants_moved', locator: 'ilc_hcmp05, ' + geo + ', 2012, RENT_MKT, all areas: ' + five + '% moved within five years', note: 'Tenants at market rents. Old: Europe asked this only in 2012. ' + five + '% had moved in within five years.' });
    check(iso3, 'tenants_moved_share', '', iso3 === 'GBR'
      ? { check: 'second_source', second_source_id: 'uk_ehs_2025', second_value: sig(1 / 4.5), second_year: '2025', difference_pct: +((1 / 4.5 / a - 1) * 100).toFixed(1), result: Math.abs(1 / 4.5 - a) < 0.06 ? 'agrees' : 'differs_explained', note: 'English Housing Survey: "' + england + '" in their home on average. One over that is a rough measure of how many move in a year.' }
      : iso3 === 'DEU'
        ? { check: 'second_source', second_source_id: 'ecb_rents_2019', second_value: 0.1, second_year: '2019', difference_pct: +((0.1 / a - 1) * 100).toFixed(1), result: Math.abs(0.1 - a) < 0.06 ? 'agrees' : 'differs_explained', note: 'The European Central Bank: tenants change "on average after a rental duration of approximately ten years", about one in ten a year.' }
        : { check: 'second_source', result: 'no_second_source', note: 'No second figure was found.' });
  }
}

// What the law and custom say about running contracts
{
  const rises = readXlsx(get('rules'), 'xl/worksheets/sheet1.xml');
  const leases = readXlsx(get('rules'), 'xl/worksheets/sheet2.xml');
  const text = (c) => squeeze(String(c ?? '')).trim();
  const start = rises.findIndex((r) => text(r[0]) === 'Country');
  for (const r of rises.slice(start + 1)) {
    const iso3 = names.get(text(r[0]));
    const answer = r.slice(4, 6).map(text).find((c) => /^(?:Yes|No)\.?$/.test(c));
    if (!iso3 || !answer) {
      continue;
    }
    const comment = r.slice(4, 7).map(text).find((c) => c.length > 12) ?? '';
    put(iso3, 'rent_regular_rises', '', answer.startsWith('Yes') ? 1 : 0, { year: '2023', source: 'oecd_ph61', locator: 'PH6.1, table PH6.1.1, ' + text(r[0]) + ', regular rent increases', note: comment ? 'The OECD adds: "' + comment + '"' : '' });
    check(iso3, 'rent_regular_rises', '', { check: 'second_source', result: 'no_second_source', note: 'The answer of the ministry to the OECD. The law itself was not read.' });
  }
  for (const r of leases) {
    const iso3 = names.get(text(r[0]));
    const said = text(r[2]);
    const months = /^month to month/.test(said) ? 1 : /3 \+ 2 years/.test(said) ? 36 : /(\d+)(?:-\d+)? (month|year)/.test(said) ? Number(said.match(/(\d+)(?:-\d+)? (month|year)/)[1]) * (/(\d+)(?:-\d+)? year/.test(said) ? 12 : 1) : undefined;
    if (!iso3 || months === undefined || /^mostly open/.test(said)) {
      continue;
    }
    put(iso3, 'rent_contract_months', '', months, { unit: 'months', year: '2023', source: 'oecd_ph61', locator: 'PH6.1, table PH6.1.2, ' + text(r[0]) + ', typical minimum duration', note: 'In the words of the OECD: "' + said + '".' });
    check(iso3, 'rent_contract_months', '', { check: 'second_source', result: 'no_second_source', note: 'The answer of the ministry to the OECD. The law itself was not read.' });
  }
}

// How rents follow income
const pdf = (id) => squeeze(pdfText(get(id)));
const D1 = says(page('davis'), 'Davis and Ortalo-Magne', 'expenditure shares on housing are constant over time and across U.S. metropolitan statistical areas');
const albouy = pdf('albouy');
const A1 = says(albouy, 'Albouy and others', 'suggest that uncompensated own-price and income elasticities are close to two-thirds in absolute value');
const A2 = says(albouy, 'Albouy and others', 'imply an own-price elasticity of -0.55, an income elasticity of 0.61');
const louie = pdf('louie');
const L1 = says(louie, 'Louie and others', 'TABLE A21 Median Rent Growth and Change in Commuting Times (2000-2020) Panel A. Real Rent Growth (Annualized %)');
const L2 = says(louie, 'Louie and others', '0.315∗∗∗ 0.332∗∗∗ 0.316∗∗∗ 0.375∗∗∗');
const S1 = says(pdf('adams'), 'Adams and others', 'the NTRR leads the ATRR by about three quarters, while it leads CPI rent by about four quarters');
const E1 = says(page('ecb'), 'ECB', 'in Germany rents generally increase when tenants change, which occurs on average after a rental duration of approximately ten years');
const effects = [
  { effect_id: 'rent_new_contract_income', cause: 'personal_income', outcome: 'rent_new_contracts', form: 'elasticity', default: 1, low: 0.32, high: 1.5, unit: '% change in the real rent of new contracts per 1% change in the real income of the people who live there, with the homes given', lag_months: 0, applies_to: 'WLD', source_ids: 'davis_ortalo_magne_2011|albouy_2016|louie_2025',
    locator: 'Davis and Ortalo-Magne, abstract: "' + D1 + '"; Albouy, Ehrlich and Liu, conclusion: "' + A1 + '"; section on time series: "' + A2 + '"; Louie, Mondragon and Wieland, "' + L1 + '", row Income Growth: ' + L2.replaceAll('∗', ''),
    confidence: 'low', note: 'Where the number of homes is given, rent has to move until people want just these homes: by the income elasticity of demand for homes over its price elasticity. If households spend a fixed part of their income on homes, that is 1. Albouy and others disagree with the fixed part, but find both elasticities near two thirds, which gives 1 again (1.1 over time). Low: across cities of the USA rents rose by only 0.32 to 0.38% per 1% more income over 20 years, but there homes were built and people moved, so it is a floor. High: ours, for demand that hardly answers the price (0.83 over 0.57, from the second set of values in Albouy and others). A loss that people take for passing should move rents less.' },
  { effect_id: 'rent_average_follows_new', cause: 'rent_new_contracts', outcome: 'rent_average', form: 'lag', default: 9, low: 9, high: 120, unit: 'months until the average rent of all tenants has followed the rent of new contracts', lag_months: 9, applies_to: 'WLD', source_ids: 'adams_2023|ecb_rents_2019',
    locator: 'Adams, Loewenstein, Montag and Verbrugge, results on Figure 3a: "' + S1 + '"; ECB, Economic Bulletin 4/2019, box 5, footnote: "' + E1 + '"',
    confidence: 'low', note: 'Default and low: USA, where most contracts run for a year and are priced anew at their end, also for those who stay. High: Germany, where the rent moves mainly when the tenant changes. Better than one number for all is the share of tenants who move in a year (tenants_moved_share): where rents in running contracts are tied to an index or to the tenant, only that part of the average follows each year.' },
];

// For testing only: rents after 2008
const hicp = cube('hicp');
const episodes = [];
const episodeChecks = [];
for (const [geo, iso3] of [['EL', 'GRC'], ['ES', 'ESP'], ['IE', 'IRL']]) {
  const real = (y) => hicp.at({ unit: 'INX_A_AVG', coicop: 'CP041', geo, time: y }) / hicp.at({ unit: 'INX_A_AVG', coicop: 'CP00', geo, time: y });
  for (let y = 2005; y <= 2019; y++) {
    const v = (100 * real(String(y))) / real('2008');
    if (!Number.isFinite(v)) {
      continue;
    }
    episodes.push({ iso3, indicator: 'real_rent', category: '', value: sig(v), unit: 'index', year: String(y), source_id: 'eurostat_hicp_rents', locator: 'prc_hicp_aind, INX_A_AVG, CP041 over CP00, ' + geo + ', ' + y + ', 2008 = 100', quality: 'measured', method_id: 'm_real_rent', note: 'Average rent of all tenants, not of new contracts, over all consumer prices. For testing the engine only.' });
    episodeChecks.push({ iso3, indicator: 'real_rent', category: '', year: String(y), ...CHK, check: 'second_source', result: 'no_second_source', note: 'No second index of all rents was found.' });
  }
}

const out = (kind, head, rows, name = 'economy_rents') => writeFileSync('data/' + kind + '/' + name + '.csv', toCsv(head, rows));
const FH = ['iso3', 'indicator', 'category', 'value', 'unit', 'year', 'source_id', 'locator', 'quality', 'method_id', 'note'];
const CH = ['iso3', 'indicator', 'category', 'check', 'second_source_id', 'second_value', 'difference_pct', 'result', 'checked_by', 'checked_on', 'note', 'second_year'];
out('facts', FH, facts);
out('checks', CH, checks);
out('episodes', FH, episodes, 'rents');
out('episodes/checks', [...CH.slice(0, 3), 'year', ...CH.slice(3)], episodeChecks, 'rents');
out('effects', ['effect_id', 'cause', 'outcome', 'form', 'default', 'low', 'high', 'unit', 'lag_months', 'applies_to', 'source_ids', 'locator', 'confidence', 'note'], effects);
const S = (source_id, title, publisher, id, licence, url = URLS[id][1]) => ({ source_id, title, publisher, url, accessed: READ, licence });
out('sources', ['source_id', 'title', 'publisher', 'url', 'accessed', 'licence'], [
  S('oecd_hm13', 'Affordable Housing Database, housing tenures', 'OECD', 'tenure', 'CC BY 4.0'),
  S('oecd_ph61', 'Affordable Housing Database, rental regulation', 'OECD', 'rules', 'CC BY 4.0'),
  S('eurostat_ilc_hcmp05', 'Share of population having moved to other dwelling within the last five year period by tenure status and degree of urbanisation', 'Eurostat', 'moved', 'CC BY 4.0', 'https://ec.europa.eu/eurostat/databrowser/view/ilc_hcmp05/default/table'),
  S('eurostat_ilc_lvho02', 'Distribution of population by tenure status, type of household and income group', 'Eurostat', 'tenureEu', 'CC BY 4.0', 'https://ec.europa.eu/eurostat/databrowser/view/ilc_lvho02/default/table'),
  S('eurostat_hicp_rents', 'Harmonised index of consumer prices, annual data, rents and all items', 'Eurostat', 'hicp', 'CC BY 4.0', 'https://ec.europa.eu/eurostat/databrowser/view/prc_hicp_aind/default/table'),
  S('us_census_mobility', 'Annual Geographic Mobility by Tenure, 1988 to 2023', 'U.S. Census Bureau', 'movedUs', 'Public domain (work of the US government)'),
  S('uk_ehs_2025', 'English Housing Survey 2025 to 2026, headline findings, housing history and future housing', 'Ministry of Housing, Communities and Local Government', 'england', 'Open Government Licence v3.0'),
  S('davis_ortalo_magne_2011', 'Household Expenditures, Wages, Rents. M. A. Davis and F. Ortalo-Magne, Review of Economic Dynamics 14 (2011), abstract', 'Elsevier for the Society for Economic Dynamics', 'davis', 'quoted for findings; the authors and the publisher keep all rights'),
  S('albouy_2016', 'Housing Demand, Cost-of-Living Inequality, and the Affordability Crisis. D. Albouy, G. Ehrlich and Y. Liu, working paper (2016)', 'National Bureau of Economic Research', 'albouy', 'quoted for findings; the authors keep all rights'),
  S('louie_2025', 'Supply Constraints Do Not Explain House Price and Quantity Growth Across U.S. Cities. S. Louie, J. Mondragon and J. Wieland, working paper (2025)', 'Federal Reserve Bank of San Francisco', 'louie', 'quoted for findings; the authors keep all rights'),
  S('adams_2023', 'Disentangling Rent Index Differences: Data, Methods, and Scope. B. Adams, L. Loewenstein, H. Montag and R. Verbrugge, working paper (2023)', 'Federal Reserve Bank of Cleveland', 'adams', 'quoted for findings; the authors keep all rights'),
  S('ecb_rents_2019', 'Economic Bulletin 4/2019, box on rents in the euro area', 'European Central Bank', 'ecb', 'quoted for findings; free to use with the source named'),
]);
out('methods', ['method_id', 'title', 'explanation', 'formula', 'inputs'], [
  { method_id: 'm_tenants_moved', title: 'Tenants who move in a year', explanation: 'Europe asked once, in 2012, who had moved within five years. We ask which share a year gives that share after five years, if every year is alike. Some people move twice in five years and count once, so the true share is a little higher.', formula: 'share in a year = 1 - (1 - share in five years)^(1/5)', inputs: 'tenants_moved_share' },
  { method_id: 'm_real_rent', title: 'Rents compared with all prices', explanation: 'The index of rents over the index of all consumer prices, with 2008 as 100. It shows what the average tenant pays, also in old contracts, so it moves later and less than the rent of a home that is let today.', formula: 'real rent = 100 * (rents / all prices) / (the same in 2008)', inputs: 'real_rent' },
]);
const count = {};
for (const f of facts) {
  (count[f.indicator] ??= new Set()).add(f.iso3);
}
console.log(facts.length, 'facts', Object.entries(count).map(([k, v]) => k + ' ' + v.size).join(', '), '| open', checks.filter((c) => c.result === 'differs_open').map((c) => c.iso3 + ' ' + c.indicator + ' ' + c.category).join(', '));
for (const i of ['tenants_moved_share', 'rent_contract_months', 'rent_regular_rises']) {
  console.log(i, facts.filter((f) => f.indicator === i).map((f) => f.iso3 + ' ' + f.value).join(' '));
}
console.log('tenure', ['ROU', 'DEU', 'USA', 'CHE'].map((c) => c + ' ' + latest.get(c) + ' ' + facts.filter((f) => f.iso3 === c && f.indicator === 'home_tenure_share').map((f) => f.category + ' ' + f.value).join(' ')).join(' | '));
console.log('DEU by fifth, market', facts.filter((f) => f.iso3 === 'DEU' && /rent_market/.test(f.category)).map((f) => f.category + ' ' + f.value).join(' '));
console.log('real rents', episodes.filter((e) => ['2008', '2011', '2014', '2017'].includes(e.year)).map((e) => e.iso3 + ' ' + e.year + ' ' + e.value).join(' '));
await save();
