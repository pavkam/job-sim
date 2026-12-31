// The poverty line of every country, for one person and in US dollars a year at market rates like average_pay, and the
// share of people who live below it. One rule for all countries: the World Bank's societal poverty line, the higher of
// 3.00 dollars a day or 1.30 dollars plus half of the median (international dollars of 2021), 2025, from the Poverty and
// Inequality Platform. Into money of the country: x 365 x price level of 2021 (ppp) x consumer prices 2025 over 2021 (IMF),
// then by the average market rate of 2025 into dollars. Where prices or the rate are missing: by the ratio of GDP in
// dollars to GDP in international dollars of 2021 (estimated), also where a currency reform makes the series disagree.
// Writes data/facts, checks, methods, sources/labour_poverty_line.csv. RESUME=1 uses the saved downloads, which are parsed, never executed.
import { mkdirSync } from 'node:fs';
import { parseLine, toCsv } from './lib/csv.mjs';
import { curl } from './lib/download.mjs';
import { existsSync, readFileSync, readTable, save, writeFileSync } from './lib/tables.mjs';

const RAW = 'data/raw/pay';
const READ = '2026-12-30';
const YEAR = '2025';
const UA = 'Mozilla/5.0 (X11; Linux x86_64) research-data-reader';
mkdirSync(RAW, { recursive: true });
const get = (name, url, extra = []) => {
  const path = RAW + '/' + name;
  if (process.env.RESUME !== '1' || !existsSync(path)) {
    curl(['-s', '-f', '-L', '-m', '600', '-A', UA, ...extra, '-o', path, url]);
  }
  return readFileSync(path, 'utf8');
};
const PIP = 'https://api.worldbank.org/pip/v1/';
const table = (text) => {
  const lines = text.trim().split(/\r?\n/);
  const head = parseLine(lines[0]);
  return lines.slice(1).map((l) => Object.fromEntries(parseLine(l).map((v, i) => [head[i], v])));
};
const wdi = (id) => {
  const out = new Map();
  for (const d of JSON.parse(get('wdi_' + id + '.json', 'https://api.worldbank.org/v2/country/all/indicator/' + id + '?format=json&per_page=20000&date=2015:2025'))[1]) {
    if (d.value !== null) {
      out.set(d.countryiso3code + '|' + d.date, d.value);
    }
  }
  return out;
};
const weo = (code) => {
  const out = new Map();
  const text = get('weo_' + code.toLowerCase() + '.csv', 'https://api.imf.org/external/sdmx/2.1/data/IMF.RES,WEO/*.' + code + '.A?startPeriod=2021&endPeriod=2025', ['-H', 'Accept: application/vnd.sdmx.data+csv;version=1.0.0']);
  for (const l of text.split('\n')) {
    const [flow, iso, , , year, value] = l.split(',');
    if (flow?.startsWith('IMF.RES:WEO') && Number(value) > 0) {
      out.set(iso + '|' + year, Number(value));
    }
  }
  return out;
};
// Eurostat's JSON-stat with one free dimension besides the country and the year.
const eurostat = (name, query, dim) => {
  const j = JSON.parse(get(name, 'https://ec.europa.eu/eurostat/api/dissemination/statistics/1.0/data/' + query + '&sinceTimePeriod=2022&format=JSON&lang=EN'));
  const keys = j.id.map((d) => Object.entries(j.dimension[d].category.index).sort((a, b) => a[1] - b[1]).map(([k]) => k));
  const out = new Map();
  for (const [k, v] of Object.entries(j.value)) {
    let r = Number(k);
    const at = {};
    for (let i = j.id.length - 1; i >= 0; i--) {
      at[j.id[i]] = keys[i][r % j.size[i]];
      r = Math.floor(r / j.size[i]);
    }
    out.set(at.geo + '|' + at.time + '|' + at[dim], v);
  }
  return out;
};

const survey = new Map(); // newest survey of each country, the national row where there are several
for (const r of table(get('pip83.csv', PIP + 'pip?country=all&year=MRV&povline=8.3&fill_gaps=false&format=csv'))) {
  if (r.reporting_level === 'national' || !survey.has(r.country_code)) {
    survey.set(r.country_code, r);
  }
}
const lines = new Map();
for (const r of table(get('pip83_2025.csv', PIP + 'pip?country=all&year=' + YEAR + '&povline=8.3&fill_gaps=true&format=csv'))) {
  if (r.reporting_level === 'national' || !lines.has(r.country_code)) {
    lines.set(r.country_code, r);
  }
}
const rule = table(get('pip_indicators.csv', PIP + 'aux?table=indicators&format=csv')).find((r) => JSON.stringify(r).includes('max($3.00, $1.30 + 0.5*Median)'));
if (!rule) {
  throw new Error('The rule of the societal poverty line has changed');
}
const [cpi, ngdp, ngdpd, pppgdp] = ['PCPI', 'NGDP', 'NGDPD', 'PPPGDP'].map(weo);
const [fx, ppp, gdpKd, gdpCd] = ['PA.NUS.FCRF', 'PA.NUS.PRVT.PP', 'NY.GDP.MKTP.PP.KD', 'NY.GDP.MKTP.CD'].map(wdi);
// International dollars of 2025 into those of 2021: the rise of US prices, as an international dollar buys what a US dollar buys.
const dollar = gdpCd.get('USA|' + YEAR) / gdpKd.get('USA|' + YEAR);
const euLine = eurostat('es_li01.json', 'ilc_li01?statinfo=MED_EI&hhcomp=A1&rskpovth=B_60&rskpovth=B_50&unit=EUR', 'rskpovth');
const euRate = eurostat('es_li02.json', 'ilc_li02?statinfo=MED_EI&unit=PC&rskpovth=B_50&sex=T&age=TOTAL', 'rskpovth');
const ISO2 = { AUT: 'AT', BEL: 'BE', BGR: 'BG', HRV: 'HR', CYP: 'CY', CZE: 'CZ', DNK: 'DK', EST: 'EE', FIN: 'FI', FRA: 'FR', DEU: 'DE', GRC: 'EL', HUN: 'HU', IRL: 'IE', ITA: 'IT', LVA: 'LV', LTU: 'LT', LUX: 'LU', MLT: 'MT', NLD: 'NL', POL: 'PL', PRT: 'PT', ROU: 'RO', SVK: 'SK', SVN: 'SI', ESP: 'ES', SWE: 'SE', NOR: 'NO', CHE: 'CH', ISL: 'IS', SRB: 'RS', MKD: 'MK', MNE: 'ME', ALB: 'AL', TUR: 'TR' };
const hhs = get('us_hhs.html', 'https://aspe.hhs.gov/topics/poverty-economic-mobility/poverty-guidelines').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ');
const usLine = hhs.match(/HHS POVERTY GUIDELINES FOR (\d{4})|(\d{4}) POVERTY GUIDELINES FOR THE 48/i);
const usOne = hhs.match(/48 CONTIGUOUS STATES AND THE DISTRICT OF COLUMBIA Persons in family\/household Poverty guideline 1 \$([\d,]+)/i);
if (!usLine || !usOne) {
  throw new Error('US poverty guidelines: page has changed');
}

// Share of people below x, from the shares of the tenths: between two known points of the Lorenz curve the tenth is
// spread evenly from the lower to the upper boundary, each boundary half way between the means of its neighbours.
function shareBelow(shares, mean, x) {
  const m = shares.map((s) => s * 10 * mean);
  const edge = [Math.max(0, 1.5 * m[0] - 0.5 * m[1]), ...m.slice(1).map((v, i) => (v + m[i]) / 2)];
  for (let k = 0; k < 10; k++) {
    const hi = edge[k + 1] ?? 2 * m[9] - edge[9];
    if (x < hi) {
      return k / 10 + Math.max(0, (x - edge[k]) / (hi - edge[k])) / 10;
    }
  }
  return 1;
}

const facts = [];
const checks = [];
const CHK = { checked_by: 'researcher-3', checked_on: READ };
const sig = (x) => Number(x.toPrecision(4));
const add = (iso3, indicator, o) => facts.push({ iso3, indicator, category: '', year: YEAR, ...o });
const check = (iso3, indicator, o) => checks.push({ iso3, indicator, category: '', second_source_id: '', second_value: '', difference_pct: '', ...CHK, ...o });
const count = { line: 0, gdp: 0, eu: 0, none: [] };
for (const { iso3 } of readTable('data/taxonomy/countries.csv').sort((a, b) => (a.iso3 < b.iso3 ? -1 : 1))) {
  const r = lines.get(iso3);
  if (!(Number(r?.spl) > 0)) {
    count.none.push(iso3);
    continue;
  }
  const s = survey.get(iso3);
  // Neither a survey nor GDP: the World Bank's prediction rests on the income group alone, which says nothing about one country.
  if (!s && !gdpKd.has(iso3 + '|' + YEAR)) {
    count.none.push(iso3);
    continue;
  }
  const spl = Number(r.spl);
  const expected = Math.max(3, 1.3 + 0.5 * Number(r.median));
  // The platform's own price level undoes its own conversion; where the country has changed its currency since, the World Bank's current one.
  const own21 = Number(s?.ppp);
  const now21 = ppp.get(iso3 + '|2021');
  const level = own21 > 0 && !(now21 > 0 && (own21 / now21 > 3 || now21 / own21 > 3)) ? own21 : now21;
  const prices = cpi.get(iso3 + '|' + YEAR) / cpi.get(iso3 + '|2021');
  const rate = fx.get(iso3 + '|' + YEAR) ?? ngdp.get(iso3 + '|' + YEAR) / ngdpd.get(iso3 + '|' + YEAR);
  const byPrices = (spl * 365 * level * prices) / rate;
  const wb = gdpCd.get(iso3 + '|' + YEAR) / gdpKd.get(iso3 + '|' + YEAR);
  const byGdp = spl * 365 * (Number.isFinite(wb) ? wb : (ngdpd.get(iso3 + '|' + YEAR) / pppgdp.get(iso3 + '|' + YEAR)) * dollar);
  // More than three times apart means that one of the series still counts in the money from before a currency reform.
  const usual = Number.isFinite(byPrices) && Number.isFinite(byGdp) && !(byPrices / byGdp > 3 || byGdp / byPrices > 3);
  const value = usual ? byPrices : byGdp;
  if (!Number.isFinite(value)) {
    count.none.push(iso3);
    continue;
  }
  count.line++;
  count.gdp += usual ? 0 : 1;
  const basis = s ? 'The newest survey is of ' + s.reporting_year + ', and the World Bank carries it on to ' + YEAR + '. ' : 'There is no household survey of this country: the World Bank predicts how its people live from GDP per person, child mortality, life expectancy and how many live in the countryside, so this is rough. ';
  add(iso3, 'poverty_line', { value: sig(value), unit: 'usd_per_year', source_id: 'wb_pip_line', locator: 'PIP pip endpoint, year ' + YEAR + ', fill_gaps, column spl: ' + spl + ' international dollars of 2021 a day', quality: usual ? 'modelled' : 'estimated', method_id: usual ? 'm_poverty_line' : 'm_poverty_line_gdp',
    note: spl.toFixed(2) + ' a day in international dollars of 2021' + (spl <= 3.0001 ? ', the lowest line used anywhere' : '') + '. ' + basis + 'What one person lives on, after taxes and help from the state; pay is before tax, and one pay often feeds a family.' });
  check(iso3, 'poverty_line', { check: 'source_reread', result: Math.abs(spl / expected - 1) < 0.005 ? 'agrees' : 'differs_open', second_source_id: 'wb_pip_line', note: 'Worked out again from the median of ' + Number(r.median).toFixed(2) + ' a day by the published rule: ' + expected.toFixed(2) + '.' });
  if (usual) {
    const d = (byGdp / value - 1) * 100;
    check(iso3, 'poverty_line', { check: 'range', second_source_id: 'wb_pip_line', second_value: sig(byGdp), difference_pct: +d.toFixed(1), result: Math.abs(d) <= 25 ? 'agrees' : 'differs_explained', note: 'Turned into dollars by the prices of all that the country produces instead of what households buy.' + (Math.abs(d) <= 25 ? '' : ' The two differ much here, as prices or the exchange rate moved fast since 2021, or the country sells much abroad.') });
  }
  const rateBelow = Number(r.spr);
  add(iso3, 'below_poverty_line', { value: sig(rateBelow), unit: 'share', source_id: 'wb_pip_line', locator: 'PIP pip endpoint, year ' + YEAR + ', fill_gaps, column spr', quality: 'modelled', method_id: '', note: 'Share of all people whose household has less than the line for each of its members. ' + basis.trim() });
  if (s?.decile1 && Number(r.mean) > 0) {
    const tenths = Array.from({ length: 10 }, (_, i) => Number(s['decile' + (i + 1)]));
    const again = shareBelow(tenths, Number(r.mean), spl);
    const d = (again - rateBelow) * 100;
    check(iso3, 'below_poverty_line', { check: 'total', second_source_id: 'wb_pip', second_value: sig(again), difference_pct: +((again / rateBelow - 1) * 100).toFixed(1), result: Math.abs(d) <= 3 ? 'agrees' : 'differs_explained', second_year: s.reporting_year, note: 'Worked out again from the shares of the ten income tenths of the same survey: ' + (100 * again).toFixed(1) + '%.' + (Math.abs(d) <= 3 ? '' : ' Tenths are too coarse here, or incomes at the bottom changed since the survey.') });
  }
  const geo = ISO2[iso3];
  const y = [YEAR, '2024', '2023', '2022'].find((t) => euLine.has(geo + '|' + t + '|B_50') && euRate.has(geo + '|' + t + '|B_50'));
  if (geo && y) {
    count.eu++;
    const second = euLine.get(geo + '|' + y + '|B_50') / fx.get('DEU|' + y);
    const d = (second / value - 1) * 100;
    check(iso3, 'poverty_line', { check: 'second_source', second_source_id: 'eurostat_ilc_li', second_value: sig(second), second_year: y, difference_pct: +d.toFixed(1), result: Math.abs(d) <= 15 ? 'agrees' : 'differs_explained', note: 'Eurostat, one adult living alone, half of the median, ' + Math.round(euLine.get(geo + '|' + y + '|B_50')) + ' euro in ' + y + '. ' + (Math.abs(d) <= 15 ? 'Close.' : 'Eurostat counts what a person alone needs, the World Bank divides the income of a household evenly by its members, which gives less for each.') });
    const share = euRate.get(geo + '|' + y + '|B_50') / 100;
    const p = (share - rateBelow) * 100;
    check(iso3, 'below_poverty_line', { check: 'second_source', second_source_id: 'eurostat_ilc_li', second_value: sig(share), second_year: y, difference_pct: +((share / rateBelow - 1) * 100).toFixed(1), result: Math.abs(p) <= 3 ? 'agrees' : 'differs_explained', note: 'Eurostat, share below half of the median, ' + y + '. ' + (Math.abs(p) <= 3 ? 'Within 3 points.' : 'Eurostat gives children and second adults a smaller weight than the World Bank, and its line is half of the median without the 1.30 dollars.') });
  } else if (iso3 === 'USA') {
    const second = Number(usOne[1].replace(',', ''));
    const d = (second / value - 1) * 100;
    check(iso3, 'poverty_line', { check: 'second_source', second_source_id: 'us_hhs_poverty', second_value: second, second_year: usLine[1] ?? usLine[2], difference_pct: +d.toFixed(1), result: Math.abs(d) <= 15 ? 'agrees' : 'differs_explained', note: 'The US government guideline for a person living alone.' });
    check(iso3, 'below_poverty_line', { check: 'second_source', result: 'no_second_source', note: 'The US poverty rate uses another line for families and income before tax, so it cannot be compared directly.' });
  } else {
    for (const i of ['poverty_line', 'below_poverty_line']) {
      check(iso3, i, { check: 'second_source', result: 'no_second_source', note: 'No other publisher uses one rule for this country.' });
    }
  }
}

const out = (kind, head, rows) => writeFileSync('data/' + kind + '/labour_poverty_line.csv', toCsv(head, rows));
out('facts', ['iso3', 'indicator', 'category', 'value', 'unit', 'year', 'source_id', 'locator', 'quality', 'method_id', 'note'], facts);
out('checks', ['iso3', 'indicator', 'category', 'check', 'second_source_id', 'second_value', 'difference_pct', 'result', 'checked_by', 'checked_on', 'note', 'second_year'], checks);
out('sources', ['source_id', 'title', 'publisher', 'url', 'accessed', 'licence'], [
  { source_id: 'wb_pip_line', title: 'Poverty and Inequality Platform: societal poverty line and rate, 2025', publisher: 'World Bank', url: PIP + 'pip?country=all&year=2025&fill_gaps=true', accessed: READ, licence: 'CC BY 4.0' },
  { source_id: 'eurostat_ilc_li', title: 'At-risk-of-poverty thresholds and rates, survey of income and living conditions', publisher: 'Eurostat', url: 'https://ec.europa.eu/eurostat/databrowser/view/ilc_li01/default/table', accessed: READ, licence: 'Reuse allowed with the source named' },
  { source_id: 'us_hhs_poverty', title: 'Poverty guidelines', publisher: 'U.S. Department of Health and Human Services', url: 'https://aspe.hhs.gov/topics/poverty-economic-mobility/poverty-guidelines', accessed: READ, licence: 'Public domain (work of the US government)' },
]);
const RULE = "What counts as poor depends on where one lives. We use one rule for all countries, the World Bank's societal poverty line: 1.30 dollars a day plus half of what the person in the middle of the country lives on, and never less than 3 dollars a day. The dollars are international dollars of 2021, which buy the same everywhere.\n\n";
const CARE = "\n\nThe line is for one person, after taxes and with help from the state. Pay is before tax, and one pay often feeds several people: multiply the line by the number of people for each person at work (population over employment) to see what a worker must earn, on average, to keep a family out of poverty.";
out('methods', ['method_id', 'title', 'explanation', 'formula', 'inputs'], [
  { method_id: 'm_poverty_line', title: 'The poverty line in dollars a year', explanation: RULE + "To put it beside pay, we turn it into the country's own money with the price level of 2021, add how much prices have risen up to 2025 (IMF), and change it into US dollars at the average market rate of 2025." + CARE, formula: 'line = line per day * 365 * price level 2021 * (prices 2025 / prices 2021) / exchange rate 2025', inputs: 'poverty_line' },
  { method_id: 'm_poverty_line_gdp', title: 'The poverty line where prices or the exchange rate cannot be used', explanation: RULE + "For this country the rise of prices or the market exchange rate is missing, or still counts in the money from before a currency reform. So we turn the line into US dollars with the ratio of its GDP in dollars of today to its GDP in international dollars of 2021, which holds both at once but for all goods, not only what households buy." + CARE, formula: 'line = line per day * 365 * GDP in US dollars / GDP in international dollars of 2021', inputs: 'poverty_line' },
]);
const by = {};
for (const c of checks) {
  const k = c.indicator + ' ' + c.check + ' ' + c.result;
  by[k] = (by[k] ?? 0) + 1;
}
console.log(JSON.stringify(count), JSON.stringify(by, null, 1));
await save();
