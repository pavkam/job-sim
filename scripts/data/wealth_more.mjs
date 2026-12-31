// What households own, by kind, in countries that Eurostat and the Federal Reserve don't cover. Their money, bonds, shares and pensions
// come from the OECD. So do their homes where a country counts them. Where it doesn't, as in Brazil and Turkey, homes are a guess.
// See docs/research/wealth_more.md. Run: node scripts/data/wealth_more.mjs. Writes data/{facts,checks,sources,methods}/wealth_more.csv.
import { mkdirSync } from 'node:fs';
import { readFileSync, readTable, save, writeTable } from './lib/tables.mjs';
import { curl } from './lib/download.mjs';
import { donors, median } from './lib/fill.mjs';

const RAW = 'data/raw/wealth_more';
const OUT = 'wealth_more.csv';
/** The day the files were fetched. It changes when they are fetched again, not when this runs again. */
const today = '2026-12-30';
mkdirSync(RAW, { recursive: true });
const load = (name, url) => {
  curl(['-sSL', '--fail', '-m', '300', '-o', RAW + '/' + name, url]);
  return RAW + '/' + name;
};
const percent = (v) => (v * 100).toFixed(0) + '%';
const meta = new Map(readTable('data/taxonomy/countries.csv').map((c) => [c.iso3, { region: c.region, income: c.income_level }]));
const covered = new Map();
for (const r of readTable('data/facts/wealth.csv').filter((x) => x.indicator === 'wealth_by_asset')) {
  (covered.get(r.iso3) ?? covered.set(r.iso3, {}).get(r.iso3))[r.category] = Number(r.value);
}

// 1. Money, bonds, shares and pensions of households, in millions of national money
const OECD = 'https://sdmx.oecd.org/public/rest/data/OECD.SDD.NAD,';
const TAIL = '?startPeriod=2021&dimensionAtObservation=AllDimensions&format=csvfile';
const sheets = new Map();
for (const [flow, freq] of [['DF_T710R_A', 'A'], ['DF_T720R_A', 'A'], ['DF_T720R_Q', 'Q']]) {
  const found = new Map();
  for (const r of readTable(load(flow + '.csv', OECD + 'DSD_NASEC20@' + flow + ',/' + freq + '....S1M...A..F2+F3+F51+F511+F512+F519+F52+F62+F63+F64+F65+F6M..XDC......' + TAIL))) {
    const whole = ['_T', '_Z'].includes(r.CURRENCY_DENOM) && ['T', '_Z', '_T'].includes(r.MATURITY);
    if (r.OBS_VALUE !== '' && whole && meta.has(r.REF_AREA) && (freq === 'A' || r.TIME_PERIOD.endsWith('-Q4'))) {
      const id = r.REF_AREA + '|' + r.TIME_PERIOD;
      (found.get(id) ?? found.set(id, { flow }).get(id))[r.INSTR_ASSET] = Number(r.OBS_VALUE);
    }
  }
  for (const [id, x] of [...found].sort(([a], [b]) => (a < b ? 1 : -1))) {
    const [iso3, time] = id.split('|');
    const pensions = x.F6M ?? ((x.F63 ?? x.F64 ?? x.F65) === undefined ? undefined : (x.F63 ?? 0) + (x.F64 ?? 0) + (x.F65 ?? 0));
    if (!(sheets.get(iso3)?.year >= time.slice(0, 4)) && [x.F2, x.F3, x.F51, x.F52, x.F62, pensions].every((v) => v !== undefined)) {
      sheets.set(iso3, { ...x, pensions: pensions + x.F62, time, year: time.slice(0, 4) });
    }
  }
}

// 2. Homes with their land, and what a country makes in a year, in the same money
const homes = new Map();
for (const r of readTable(load('homes.csv', OECD + 'DSD_NASEC10@DF_TABLE9B,/A..S1M....N111N+N211N......' + TAIL))) {
  if (r.OBS_VALUE !== '' && r.UNIT_MEASURE === 'XDC' && ['V', '_Z'].includes(r.PRICE_BASE)) {
    const id = r.REF_AREA + '|' + r.TIME_PERIOD;
    (homes.get(id) ?? homes.set(id, {}).get(id))[r.INSTR_ASSET] = Number(r.OBS_VALUE) * 10 ** (Number(r.UNIT_MULT || 6) - 6);
  }
}
const made = new Map(JSON.parse(readFileSync(load('gdp.json', 'https://api.worldbank.org/v2/country/all/indicator/NY.GDP.MKTP.CN?format=json&per_page=20000&date=2020:2025'), 'utf8'))[1].filter((r) => r.value !== null).map((r) => [r.countryiso3code + '|' + r.date, r.value / 1e6]));
/** Homes over what the country makes in a year, newest year. */
const worth = new Map();
for (const [id, x] of [...homes].sort(([a], [b]) => (a < b ? 1 : -1))) {
  const iso3 = id.split('|')[0];
  if (!worth.has(iso3) && x.N111N > 0 && x.N211N > 0 && made.has(id) && meta.has(iso3)) {
    worth.set(iso3, (x.N111N + x.N211N) / made.get(id));
  }
}
const off = [...worth.keys()].map((c) => Math.abs(median(donors(c, worth, meta).d.map((x) => x.v)) / worth.get(c) - 1)).sort((a, b) => a - b);
const span = [...worth.values()].sort((a, b) => a - b);
const LOW = span[Math.floor(span.length * 0.1)];
const HIGH = span[Math.floor(span.length * 0.9)];
/** Part of shares that is listed, where a country doesn't say. */
const listed = median([...sheets.values()].filter((x) => x.F511 !== undefined && x.F51 > 0).map((x) => x.F511 / x.F51));

/** Where a guess is asked for. Others without a count of homes at the OECD are left out, since their own statistics may have one. */
const GUESSED = new Set(['BRA', 'TUR']);
const facts = [];
const checks = [];
const mixes = new Map();
const levels = new Map();
const NAMES = { F511: 'equity_listed', F512: 'business_unlisted', N1: 'housing', F2: 'deposits', F3: 'bonds', F6: 'pensions' };
const partsOf = (x, home) => {
  const onList = x.F511 ?? x.F51 * listed;
  return { F511: onList + x.F52, F512: x.F51 - onList, N1: home, F2: x.F2, F3: x.F3, F6: x.pensions };
};
const allOf = (x, home) => Object.values(partsOf(x, home)).reduce((a, b) => a + b, 0);
const mixOf = (x, home) => {
  const parts = partsOf(x, home);
  const all = allOf(x, home);
  return Object.fromEntries(Object.entries(parts).map(([k, v]) => [NAMES[k], v / all]));
};
for (const [iso3, x] of [...sheets].sort(([a], [b]) => (a < b ? -1 : 1))) {
  const own = homes.get(iso3 + '|' + x.year);
  const counted = own?.N111N > 0 && own.N211N > 0;
  const gdp = made.get(iso3 + '|' + x.year);
  if (!counted && !gdp) {
    continue;
  }
  const from = counted ? null : donors(iso3, worth, meta);
  const ratio = counted ? undefined : median(from.d.map((d) => d.v));
  const mix = mixOf(x, counted ? own.N111N + own.N211N : ratio * gdp);
  mixes.set(iso3, mix);
  const level = allOf(x, counted ? own.N111N + own.N211N : ratio * gdp) / gdp;
  levels.set(iso3, level);
  if (covered.has(iso3) || !(counted || GUESSED.has(iso3))) {
    continue;
  }
  const [few, many] = counted ? [] : [mixOf(x, LOW * gdp), mixOf(x, HIGH * gdp)];
  facts.push({
    iso3, indicator: 'household_wealth', category: '', value: Number(level.toPrecision(3)), unit: 'share_of_gdp', year: x.year, source_id: 'oecd_household_sheets',
    locator: 'DSD_NASEC20@' + x.flow + ', ' + iso3 + ', S1M, assets, ' + x.time + ', with homes as in wealth_by_asset, over World Bank NY.GDP.MKTP.CN, ' + x.year,
    quality: counted ? 'measured' : 'estimated', method_id: counted ? 'm_household_wealth' : 'm_wealth_more_guess',
    note: counted ? 'Before debts' : 'A guess, because the OECD has no figure for what homes there are worth. Between ' + [LOW, HIGH].map((v) => (allOf(x, v * gdp) / gdp).toFixed(1)).join(' and '),
  });
  checks.push({ iso3, indicator: 'household_wealth', category: '', check: 'range', result: 'no_second_source', checked_by: 'researcher-1', checked_on: today, note: 'No second publisher read' });
  for (const [category, value] of Object.entries(mix)) {
    const shares = ['equity_listed', 'business_unlisted'].includes(category);
    const split = shares && x.F511 === undefined;
    const notes = [
      counted ? '' : 'A guess, because the OECD has no figure for what homes there are worth. Between ' + [few[category], many[category]].sort((a, b) => a - b).map(percent).join(' and '),
      split ? 'Which shares are listed isn’t published. We take ' + percent(listed) + ', the middle of the countries that say' : '',
      category === 'equity_listed' ? 'Investment funds are counted here although some hold bonds' : '',
      category === 'housing' && counted ? 'With all land of households, also a little that is not under homes' : '',
    ].filter(Boolean);
    facts.push({
      iso3, indicator: 'wealth_by_asset', category, value: Number(value.toPrecision(4)), unit: 'share', year: x.year, source_id: 'oecd_household_sheets',
      locator: 'DSD_NASEC20@' + x.flow + ', ' + iso3 + ', S1M, assets, ' + x.time + '; homes: ' + (counted ? 'DSD_NASEC10@DF_TABLE9B, N111N and N211N, ' + x.year : ratio.toFixed(2) + ' years of GDP, median of ' + from.d.length + ' countries: ' + from.label),
      quality: counted && !split ? 'measured' : 'estimated', method_id: counted && !split ? 'm_wealth_more' : 'm_wealth_more_guess', note: notes.join('. '),
    });
    checks.push({ iso3, indicator: 'wealth_by_asset', category, check: 'range', result: 'no_second_source', checked_by: 'researcher-1', checked_on: today, note: 'The six parts add up to one. No second publisher read' });
  }
}

const table = (kind, header, rows) => writeTable('data/' + kind + '/' + OUT, header, rows);
table('facts', ['iso3', 'indicator', 'category', 'value', 'unit', 'year', 'source_id', 'locator', 'quality', 'method_id', 'note'], facts);
table('checks', ['iso3', 'indicator', 'category', 'check', 'second_source_id', 'second_value', 'difference_pct', 'result', 'checked_by', 'checked_on', 'note'], checks);
table('sources', ['source_id', 'title', 'publisher', 'url', 'accessed', 'licence'], [
  { source_id: 'oecd_household_sheets', title: 'Balance sheets of households: what they hold in money, bonds, shares and pensions, and in homes and land', publisher: 'OECD', url: 'https://data-explorer.oecd.org/', accessed: today, licence: 'OECD terms: free to use with attribution' },
  { source_id: 'wb_gdp_national', title: 'GDP in the money of each country', publisher: 'World Bank', url: 'https://data.worldbank.org/indicator/NY.GDP.MKTP.CN', accessed: today, licence: 'CC BY 4.0' },
]);
table('methods', ['method_id', 'title', 'explanation', 'formula', 'inputs'], [
  { method_id: 'm_wealth_more', title: 'What households own by kind, outside the European Union', explanation: 'We add up six kinds of things that all households of a country own, and give each as a part of the six together. Listed shares with investment funds; other companies; homes with their land; bank deposits and cash; bonds; life insurance and pensions. Debts are not taken off. Everything is from the balance sheets that countries report to the OECD, of the same year.', formula: 'part = what is owned of this kind / all six kinds', inputs: 'wealth_by_asset' },
  { method_id: 'm_wealth_more_guess', title: 'What households own by kind, where the worth of homes is a guess', explanation: `Money, bonds, shares and pensions are published. For what homes and their land are worth the OECD has no figure. We take it from similar countries, as years of what a country makes. Tried on ${worth.size} countries as if we didn't know them, half are off by less than ${percent(median(off))} and nine in ten by less than ${percent(off[Math.floor(off.length * 0.9)])}.

The range in each note is for homes worth ${LOW.toFixed(1)} and ${HIGH.toFixed(1)} years of what a country makes. Eight in ten countries lie between the two. All other parts move with it, because they are parts of the same whole. What households own in all, in years of GDP, rests on the same guess.

Where a country gives only all shares together, we take ${percent(listed)} of them as listed, the middle of the countries that say.`, formula: 'homes = GDP x median(homes / GDP of similar countries); part = what is owned of this kind / all six kinds', inputs: 'wealth_by_asset' },
]);
const known = new Map(readTable('data/facts/wealth.csv').filter((r) => r.indicator === 'household_wealth').map((r) => [r.iso3, Number(r.value)]));
console.log('level here / there', [...levels].filter(([c]) => known.has(c) && homes.get(c + '|' + sheets.get(c).year)?.N211N > 0).map(([c, v]) => c + ' ' + v.toFixed(2) + '/' + known.get(c).toFixed(2)).join(' '), 'new', ...facts.filter((f) => f.indicator === 'household_wealth').map((f) => f.iso3 + ' ' + f.year + ' ' + f.value + ' ' + f.note + ';'));
const here = levels.get('USA');
const fed = known.get('USA');
writeTable('data/checks/household_wealth_usa.csv', ['iso3', 'indicator', 'category', 'check', 'second_source_id', 'second_value', 'second_year', 'difference_pct', 'result', 'checked_by', 'checked_on', 'note'], [
  { iso3: 'USA', indicator: 'household_wealth', category: '', check: 'second_source', second_source_id: 'oecd_household_sheets', second_value: here.toFixed(2), second_year: sheets.get('USA').year, difference_pct: ((here / fed - 1) * 100).toFixed(1), result: Math.abs(here / fed - 1) <= 0.05 ? 'agrees' : 'differs_open', checked_by: 'researcher-1', checked_on: today, note: 'The same six kinds from the balance sheets at the OECD, which count churches, clubs and charities with households. That alone may not explain the difference' },
]);
const gaps = [...covered].filter(([c]) => mixes.has(c) && homes.get(c + '|' + sheets.get(c).year)?.N211N > 0).map(([c, m]) => [c, Math.max(...Object.keys(m).map((k) => Math.abs(m[k] - mixes.get(c)[k])))]).sort((a, b) => b[1] - a[1]);
console.log({ sheets: sheets.size, homes: worth.size, listed, LOW, HIGH, half: median(off), most: off[Math.floor(off.length * 0.9)], againstEurostat: gaps.length, worst: gaps.slice(0, 5), mid: median(gaps.map(([, g]) => g)) });
for (const c of new Set(facts.map((f) => f.iso3))) {
  const l = facts.filter((f) => f.iso3 === c && f.category);
  console.log(c, l[0].year, l[0].quality, l[2].locator.split('; homes: ')[1].slice(0, 40), l.map((f) => f.category + ' ' + percent(f.value)).join(' '));
}
console.log(facts.filter((f) => ['BRA', 'TUR'].includes(f.iso3) && f.category).map((f) => f.iso3 + ' ' + f.category + ' ' + f.note).join('\n'));
if (process.env.SHOW) {
  for (const c of process.env.SHOW.split(',')) {
    console.log(c, JSON.stringify(sheets.get(c)), JSON.stringify(homes.get(c + '|' + sheets.get(c)?.year)), JSON.stringify(covered.get(c)), JSON.stringify(mixes.get(c)));
  }
}
await save();
