// What a home costs its owner and earns in a year, as shares of what homes are worth with their land.
//   home_land_share: land in the value of households' homes. home_rent_yield: rents paid and imputed. home_tax_share: recurrent tax.
//   home_upkeep_share: repairs that owners and people living in the homes pay for in a year.
// OECD annual national accounts (balance sheets, household spending), OECD revenue statistics, Eurostat use tables, U.S. BEA housing sector.
// RESUME=1 uses the saved downloads. Downloads are parsed, never executed.
import { mkdirSync } from 'node:fs';
import { parseLine, toCsv } from './lib/csv.mjs';
import { donors, median } from './lib/fill.mjs';
import { curl } from './lib/download.mjs';
import { existsSync, readFileSync, readTable, save, writeFileSync } from './lib/tables.mjs';

const RAW = 'data/raw/homes';
const READ = '2026-12-30';
const UA = 'Mozilla/5.0 (X11; Linux x86_64) research-data-reader';
const OECD = 'https://sdmx.oecd.org/public/rest/data/';
const TAIL = '?dimensionAtObservation=AllDimensions&startPeriod=2020&endPeriod=2025';
const URLS = {
  stock: ['t9b_homes.csv', OECD + 'OECD.SDD.NAD,DSD_NASEC10@DF_TABLE9B,/A..S1+S14+S1M....N111N+N211N......' + TAIL],
  spend: ['t5a.csv', OECD + 'OECD.SDD.NAD,DSD_NAMAIN10@DF_TABLE5A_T501,/A..S14.....CP041+CP042+CP043+CP04.XDC.V..' + TAIL],
  spendOld: ['t5.csv', OECD + 'OECD.SDD.NAD,DSD_NAMAIN10@DF_TABLE5_T501,/A..S14.....CP041+CP042+CP043+CP04.XDC.V..' + TAIL],
  tax: ['rev.csv', OECD + 'OECD.CTP.TPS,DSD_REV_COMP_GLOBAL@DF_RSGLOBAL,/..S13.T_4100+T_4110+T_4120._T.XDC+PT_B1GQ.A' + TAIL],
  use: ['use_l68.json', 'https://ec.europa.eu/eurostat/api/dissemination/statistics/1.0/data/naio_10_cp16?format=JSON&lang=EN&unit=MIO_NAC&ind_use=L68A&ind_use=L68B&prd_ava=CPA_F&stk_flow=TOTAL&sinceTimePeriod=2019'],
  ecb: ['dwa.csv', 'https://data-api.ecb.europa.eu/service/data/DWA?startPeriod=2024-Q3&format=csvdata&detail=dataonly'],
  // Not fetched: the robots file of apps.bea.gov bars the path. A person saves it from
  // https://apps.bea.gov/national/Release/TXT/NipaDataA.txt to data/raw/homes/bea/NipaDataA.txt.
  bea: ['bea/NipaDataA.txt', undefined],
};
mkdirSync(RAW + '/bea', { recursive: true });
const get = (id) => {
  const [name, url] = URLS[id];
  const path = RAW + '/' + name;
  if (url === undefined) {
    if (!existsSync(path)) {
      throw new Error('Save ' + path + ' by hand first: see the note at its name.');
    }
  } else if (process.env.RESUME !== '1' || !existsSync(path)) {
    const accept = url.startsWith(OECD) ? ['-H', 'Accept: application/vnd.sdmx.data+csv; charset=utf-8; version=2.0; labels=both'] : [];
    curl(['-s', '-f', '-L', '--compressed', '-m', '300', '-A', UA, ...accept, '-o', path, url]);
  }
  return readFileSync(path, 'utf8');
};
// OECD tables as a map: country|column...|year -> value in units of the currency
const oecd = (id, cols) => {
  const lines = get(id).trim().split('\n');
  const head = parseLine(lines[0]).map((x) => x.split(':')[0]);
  const m = new Map();
  for (const l of lines.slice(1)) {
    const r = parseLine(l);
    const g = (n) => (r[head.indexOf(n)] ?? '').split(':')[0];
    const v = r[head.indexOf('OBS_VALUE')];
    if (v !== '' && v !== undefined) {
      m.set([g('REF_AREA'), ...cols.map(g), g('TIME_PERIOD')].join('|'), Number(v) * 10 ** Number(g('UNIT_MULT') || 0));
    }
  }
  return m;
};
const stock = oecd('stock', ['SECTOR', 'INSTR_ASSET']);
const spend = oecd('spendOld', ['EXPENDITURE']);
for (const [k, v] of oecd('spend', ['EXPENDITURE'])) {
  spend.set(k, v);
}
const tax = oecd('tax', ['STANDARD_REVENUE', 'UNIT_MEASURE']);
const u = JSON.parse(get('use'));
const use = (sel) => u.value[u.id.reduce((i, d, k) => i * u.size[k] + (u.dimension[d].category.index[sel[d]] ?? (u.size[k] === 1 ? 0 : NaN)), 0)];
const bea = new Map(get('bea').split('\n').map((l) => parseLine(l)).filter((r) => ['B1031C', 'B1027C'].includes(r[0])).map((r) => [r[0] + '|' + r[1], Number(r[2].replaceAll(',', '')) * 1e6]));
const ecb = new Map(get('ecb').trim().split('\n').slice(1).map((l) => l.split(',')).filter((r) => r[6] === 'NUN' && r[7] === '_Z' && r[8] === 'EUR').map((r) => [r[2] + '|' + r[11], Number(r[12]) * 1e6]));
const fed = new Map(readFileSync('data/raw/debt_holders/z1/csv/S1M_b.csv', 'utf8').trim().split('\n').map((l) => parseLine(l)).map((r) => [r[0], Number(r[4]) * 1e6]));
const two = new Map(JSON.parse(readFileSync('data/raw/debt_holders/wb_countries.json', 'utf8'))[1].map((c) => [c.id, c.iso2Code]));
two.set('GRC', 'EL').set('GBR', 'UK');
const meta = new Map(readTable('data/taxonomy/countries.csv').map((c) => [c.iso3, { region: c.region, income: c.income_level }]));

const facts = [];
const checks = [];
const sig = (x) => Number(x.toPrecision(4));
const put = (iso3, indicator, value, year, source_id, locator, quality, method_id, note, second) => {
  facts.push({ iso3, indicator, category: '', value: sig(value), unit: 'share', year, source_id, locator, quality, method_id, note });
  checks.push({ iso3, indicator, category: '', check: 'second_source', second_source_id: '', second_value: '', difference_pct: '', result: 'no_second_source', checked_by: 'researcher-3', checked_on: READ, note: 'No second source was found.', second_year: '', ...second });
};
const YEARS = ['2025', '2024', '2023', '2022', '2021', '2020'];
const at = (m, ...k) => m.get(k.join('|'));

// Land over dwellings, households
const land = new Map();
for (const iso3 of new Set([...stock.keys()].map((k) => k.split('|')[0]))) {
  const y = YEARS.find((q) => at(stock, iso3, 'S1M', 'N111N', q) && at(stock, iso3, 'S1M', 'N211N', q));
  if (meta.has(iso3) && y) {
    land.set(iso3, { y, ratio: at(stock, iso3, 'S1M', 'N211N', y) / at(stock, iso3, 'S1M', 'N111N', y), worth: at(stock, iso3, 'S1M', 'N111N', y) + at(stock, iso3, 'S1M', 'N211N', y) });
  }
}
const measured = new Map([...land].map(([k, v]) => [k, v.ratio]));
const rows = [];
for (const iso3 of [...new Set([...stock.keys()].map((k) => k.split('|')[0]))].filter((c) => meta.has(c)).sort()) {
  const y = YEARS.find((q) => at(stock, iso3, 'S1', 'N111N', q) && at(spend, iso3, 'CP041', q) !== undefined && at(spend, iso3, 'CP042', q) !== undefined);
  const known = land.get(iso3);
  if (!known && !y) {
    continue;
  }
  const from = known ? undefined : donors(iso3, measured, meta);
  const ratio = known ? known.ratio : median(from.d.map((x) => x.v));
  // A second source for the value of homes with their land
  let other;
  if (known) {
    // Hungary reports to the ECB in its own money, so it can't be compared here.
    const q = iso3 === 'HUN' ? undefined : [...ecb.keys()].find((k) => k === two.get(iso3) + '|' + known.y + '-Q4');
    const v = iso3 === 'USA' ? fed.get(known.y + ':Q4') : q && ecb.get(q);
    if (v > 0) {
      other = { id: iso3 === 'USA' ? 'fed_z1_homes' : 'ecb_dwa_homes', worth: v, factor: v / known.worth };
    }
  }
  const compare = (value) => {
    if (!other) {
      return {};
    }
    const second = value / other.factor;
    const gap = Math.round(1000 * (second / value - 1)) / 10;
    return { second_source_id: other.id, second_value: sig(second), second_year: known.y, difference_pct: gap, result: Math.abs(gap) <= 10 ? 'agrees' : 'differs_explained', note: iso3 === 'USA' ? 'The same with the market value of homes that people live in themselves, from the Federal Reserve, in place of ours.' : 'The same with the value of the homes of households from the European Central Bank in place of ours. It counts land under homes only, and homes only.' };
  };
  const quality = known ? 'measured' : 'estimated';
  const landNote = known ? 'Land is all land of households, so a little farmland and garden is in it.' : 'The country publishes no value of land. We took the middle value of ' + from.d.length + ' countries (' + from.label + ').';
  put(iso3, 'home_land_share', ratio / (1 + ratio), known ? known.y : y, 'oecd_balance_sheets', 'Table 9B, S1M, N211N over N111N + N211N, ' + (known ? known.y : 'median of ' + from.d.map((x) => x.c).join(' ')), quality, known ? 'm_home_worth' : 'm_home_land_median', landNote);
  if (!y) {
    continue;
  }
  const worth = at(stock, iso3, 'S1', 'N111N', y) * (1 + ratio);
  const paid = at(spend, iso3, 'CP041', y);
  const rent = paid + at(spend, iso3, 'CP042', y);
  put(iso3, 'home_rent_yield', rent / worth, y, 'oecd_household_spending', 'Table 5, CP041 + CP042, over table 9B, S1, N111N with land, ' + y, quality, 'm_home_worth', landNote, compare(rent / worth));
  rows.push({ iso3, y, ratio, worth, quality, landNote, compare, own: at(spend, iso3, 'CP043', y) });
}

// Tax on homes. Where only the tax of all owners is known, homes bear the middle share of the countries that publish both.
const taxOf = (iso3, y) => {
  const home = at(tax, iso3, 'T_4110', 'XDC', y);
  const all = at(tax, iso3, 'T_4100', 'XDC', y);
  return { home: home > 0 ? home : undefined, all: all > 0 ? all : undefined };
};
const taxYear = (r) => YEARS.filter((q) => q <= r.y).find((q) => at(stock, r.iso3, 'S1', 'N111N', q) && (taxOf(r.iso3, q).home ?? taxOf(r.iso3, q).all));
const split = new Map();
for (const r of rows) {
  const y = taxYear(r);
  const t = y && taxOf(r.iso3, y);
  if (t?.home && t.all) {
    split.set(r.iso3, t.home / t.all);
  }
}
const half = median([...split.values()]);
for (const r of rows) {
  const y = taxYear(r);
  if (!y) {
    continue;
  }
  const worth = at(stock, r.iso3, 'S1', 'N111N', y) * (1 + r.ratio);
  const t = taxOf(r.iso3, y);
  if (r.iso3 === 'USA') {
    put('USA', 'home_tax_share', at(bea, 'B1031C', y) / worth, y, 'bea_housing_sector', 'Table 7.4.5, line 15, taxes on production and imports of the housing sector, ' + y, 'measured', 'm_home_worth', 'All taxes on housing, nearly all of them property tax. ' + r.landNote, r.compare(at(bea, 'B1031C', y) / worth));
  } else if (t.home) {
    put(r.iso3, 'home_tax_share', t.home / worth, y, 'oecd_revenue_homes', 'Revenue Statistics, 4110 recurrent taxes on immovable property, households, ' + y, r.quality, 'm_home_worth', 'Over all homes, also those that companies and towns let. ' + r.landNote, r.compare(t.home / worth));
  } else {
    put(r.iso3, 'home_tax_share', (t.all * half) / worth, y, 'oecd_revenue_homes', 'Revenue Statistics, 4100 recurrent taxes on immovable property, ' + y, 'estimated', 'm_home_tax_split', 'The country reports only the tax of all owners, firms too. We gave homes ' + Math.round(100 * half) + '% of it, the middle share of ' + split.size + ' countries that report both. ' + r.landNote);
  }
}

// Upkeep: what people pay for repairs themselves, and what owners buy from builders
const bought = (iso3) => {
  for (const q of [...YEARS, '2019']) {
    const parts = ['L68A', 'L68B'].map((ind_use) => use({ ind_use, prd_ava: 'CPA_F', geo: two.get(iso3), time: q }));
    const base = at(stock, iso3, 'S1', 'N111N', q);
    if (base && parts.every((v) => v !== undefined)) {
      return { y: q, share: ((parts[0] + parts[1]) * 1e6) / base };
    }
  }
  return undefined;
};
const owners = new Map(rows.map((r) => [r.iso3, bought(r.iso3)]).filter(([, v]) => v));
const ownerShares = new Map([...owners].map(([k, v]) => [k, v.share / (1 + rows.find((r) => r.iso3 === k).ratio)]));
for (const r of rows) {
  if (r.own === undefined) {
    continue;
  }
  const mine = r.own / r.worth;
  const theirs = owners.get(r.iso3);
  if (theirs) {
    put(r.iso3, 'home_upkeep_share', mine + ownerShares.get(r.iso3), r.y, 'oecd_household_spending', 'Table 5, CP043, ' + r.y + '; Eurostat naio_10_cp16, CPA_F bought by L68A and L68B, ' + theirs.y, r.quality, 'm_home_upkeep', 'People living in the homes ' + (100 * mine).toFixed(2) + '%, owners ' + (100 * ownerShares.get(r.iso3)).toFixed(2) + '%. ' + r.landNote);
  } else {
    const d = donors(r.iso3, ownerShares, meta);
    put(r.iso3, 'home_upkeep_share', mine + median(d.d.map((x) => x.v)), r.y, 'oecd_household_spending', 'Table 5, CP043, ' + r.y + '; owners: median of ' + d.d.map((x) => x.c).join(' '), 'estimated', 'm_home_upkeep_median', 'People living in the homes ' + (100 * mine).toFixed(2) + '%, published. What owners buy is not, so we took the middle value of ' + d.d.length + ' countries (' + d.label + '). ' + r.landNote);
  }
}
{
  const r = rows.find((x) => x.iso3 === 'USA');
  const v = at(bea, 'B1027C', r.y) / r.worth;
  put('USA', 'home_upkeep_share', v, r.y, 'bea_housing_sector', 'Table 7.4.5, line 6, intermediate goods and services consumed by the housing sector, ' + r.y, 'measured', 'm_home_worth', 'Wider than repairs: insurance and fees that owners pay are in it. ' + r.landNote, r.compare(v));
}
for (const f of facts) {
  const wide = { home_rent_yield: [0.01, 0.08], home_tax_share: [0, 0.02], home_upkeep_share: [0.0005, 0.015], home_land_share: [0.05, 0.8] }[f.indicator];
  if (f.value < wide[0] || f.value > wide[1]) {
    const c = checks.find((x) => x.iso3 === f.iso3 && x.indicator === f.indicator);
    Object.assign(c, { check: 'range', result: 'differs_open', note: 'Outside what other countries show (' + 100 * wide[0] + '% to ' + 100 * wide[1] + '%). Taken as published, the reason was not found.' });
  }
}

const out = (kind, head, list) => writeFileSync('data/' + kind + '/economy_home_costs.csv', toCsv(head, list));
out('facts', ['iso3', 'indicator', 'category', 'value', 'unit', 'year', 'source_id', 'locator', 'quality', 'method_id', 'note'], facts);
out('checks', ['iso3', 'indicator', 'category', 'check', 'second_source_id', 'second_value', 'difference_pct', 'result', 'checked_by', 'checked_on', 'note', 'second_year'], checks);
const S = (source_id, title, publisher, url, licence) => ({ source_id, title, publisher, url, accessed: READ, licence });
out('sources', ['source_id', 'title', 'publisher', 'url', 'accessed', 'licence'], [
  S('oecd_balance_sheets', 'Annual national accounts, balance sheets for non-financial assets', 'OECD', 'https://data-explorer.oecd.org/vis?df[id]=DSD_NASEC10%40DF_TABLE9B&df[ag]=OECD.SDD.NAD', 'CC BY 4.0'),
  S('oecd_household_spending', 'Annual national accounts, final consumption of households by purpose', 'OECD', 'https://data-explorer.oecd.org/vis?df[id]=DSD_NAMAIN10%40DF_TABLE5A_T501&df[ag]=OECD.SDD.NAD', 'CC BY 4.0'),
  S('oecd_revenue_homes', 'Global Revenue Statistics, recurrent taxes on immovable property', 'OECD', 'https://data-explorer.oecd.org/vis?df[id]=DSD_REV_COMP_GLOBAL%40DF_RSGLOBAL&df[ag]=OECD.CTP.TPS', 'CC BY 4.0'),
  S('eurostat_use_homes', "Use table at purchasers' prices, building work bought by owners of homes", 'Eurostat', 'https://ec.europa.eu/eurostat/databrowser/view/naio_10_cp16/default/table', 'CC BY 4.0'),
  S('ecb_dwa_homes', 'Distributional wealth accounts, housing wealth of households', 'European Central Bank', 'https://data.ecb.europa.eu/data/datasets/dwa/data-information', 'free to use with the source named'),
  S('fed_z1_homes', 'Financial Accounts of the United States, balance sheet of households, real estate', 'Board of Governors of the Federal Reserve System', 'https://www.federalreserve.gov/releases/z1/', 'Public domain (work of the US government)'),
  S('bea_housing_sector', 'National Income and Product Accounts, housing sector output and value added', 'U.S. Bureau of Economic Analysis', 'https://apps.bea.gov/iTable/?reqid=19&step=2&isuri=1&categories=survey', 'Public domain (work of the US government)'),
]);
const WORTH = 'What homes are worth is taken from the national accounts: the homes themselves after wear, for the whole country, and the land under them. Few countries publish the land under homes alone, so we used all land of households beside the homes of households, and gave the same proportion to homes that companies and towns own.';
out('methods', ['method_id', 'title', 'explanation', 'formula', 'inputs'], [
  { method_id: 'm_home_worth', title: 'Rent, tax and upkeep beside what homes are worth', explanation: WORTH + ' Rents are those that tenants pay and those that owners would pay for their own home, as statistics offices reckon them. So this is what a home earns in a year, before costs, not what a buyer pays today for a home that is let.', formula: 'share = amount in a year / (homes * (1 + land of households / homes of households))', inputs: 'home_land_share|home_rent_yield|home_tax_share' },
  { method_id: 'm_home_land_median', title: 'Land under homes where nobody publishes it', explanation: 'The country publishes what its homes are worth, but not the land. We took the middle value of similar countries that publish both. Land prices differ much from one country to the next, so this is rough.', formula: 'land over homes = median(land over homes of similar countries)', inputs: 'home_land_share' },
  { method_id: 'm_home_tax_split', title: 'Tax on homes where only the tax of all owners is known', explanation: WORTH + ' The country reports the yearly tax on land and buildings for all owners together, firms too. We gave homes the middle share of the countries that report both.', formula: 'tax share = tax of all owners * median(tax of households / tax of all owners) / worth of homes with land', inputs: 'home_land_share|home_tax_share' },
  { method_id: 'm_home_upkeep', title: 'What the upkeep of homes costs', explanation: WORTH + ' Upkeep is what people pay for repairs of the home they live in, and what owners who let or live in homes buy from builders. Offices and shops that are let are in the second part too, so it is a little high. Big works that make a home last longer are not here: statistics count them as new building.', formula: 'upkeep share = (repairs paid by households + building work bought by owners) / worth of homes with land', inputs: 'home_land_share|home_upkeep_share' },
  { method_id: 'm_home_upkeep_median', title: 'What the upkeep of homes costs, partly guessed', explanation: 'What people pay for repairs of the home they live in is published. What owners buy from builders is not for this country, so we took the middle value of similar countries that publish it, as a share of what homes are worth.', formula: 'upkeep share = repairs paid by households / worth of homes with land + median(owners share of similar countries)', inputs: 'home_land_share|home_upkeep_share' },
]);
for (const i of ['home_land_share', 'home_rent_yield', 'home_tax_share', 'home_upkeep_share']) {
  console.log(i, facts.filter((f) => f.indicator === i).map((f) => f.iso3 + ' ' + (100 * f.value).toFixed(2) + (f.quality === 'estimated' ? '*' : '')).join(' '));
}
console.log('split', half, [...split].map(([k, v]) => k + ' ' + v.toFixed(2)).join(' '));
console.log('open', checks.filter((c) => c.result === 'differs_open').map((c) => c.iso3 + ' ' + c.indicator).join(', '), '| explained', checks.filter((c) => c.result === 'differs_explained').map((c) => c.iso3 + ' ' + c.indicator + ' ' + c.difference_pct).join(', '));
await save();
