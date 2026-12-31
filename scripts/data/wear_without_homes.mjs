// What wears out in a year besides homes, as a part of GDP: machines, buildings, roads, software. See docs/research/wear_without_homes.md.
// Run: node scripts/data/wear_without_homes.mjs. Writes data/{facts,checks,sources,methods}/economy_wear_without_homes.csv.
import { mkdirSync } from 'node:fs';
import { readdirSync, readFileSync, readTable, save, writeTable } from './lib/tables.mjs';
import { curl } from './lib/download.mjs';
import { donors, median } from './lib/fill.mjs';

const RAW = 'data/raw/wear_without_homes';
const OUT = 'economy_wear_without_homes.csv';
const today = new Date().toISOString().slice(0, 10);
mkdirSync(RAW, { recursive: true });
const load = (name, url) => {
  curl(['-sSL', '--fail', '-m', '300', '-o', RAW + '/' + name, url]);
  return RAW + '/' + name;
};
const percent = (v) => (v * 100).toFixed(1) + '%';
const places = readTable('data/taxonomy/countries.csv');
const meta = new Map(places.map((c) => [c.iso3, { region: c.region, income: c.income_level }]));

// 1. Homes: what they are worth, times the part that wears out in a year, as we have them
const homes = new Map();
for (const file of readdirSync('data/facts')) {
  if (file === OUT || !readFileSync('data/facts/' + file, 'utf8').includes(',dwellings_wear,')) {
    continue;
  }
  for (const r of readTable('data/facts/' + file).filter((x) => x.indicator === 'dwellings_wear' || x.indicator === 'dwellings_stock')) {
    const h = homes.get(r.iso3) ?? { measured: true };
    h[r.indicator] = Number(r.value);
    h.measured &&= r.quality === 'measured';
    homes.set(r.iso3, h);
  }
}
const measuredHomes = (iso3) => {
  const h = homes.get(iso3);
  return h?.measured && h.dwellings_stock !== undefined && h.dwellings_wear !== undefined ? h.dwellings_stock * h.dwellings_wear : undefined;
};

// 2. Everything that wears out, over GDP, by year. First the OECD
const oecd = new Map();
const put = (map, iso3, year, key, value) => {
  const years = map.get(iso3) ?? map.set(iso3, new Map()).get(iso3);
  years.set(year, { ...years.get(year), [key]: value });
};
for (const r of readTable(load('oecd_table2.csv', 'https://sdmx.oecd.org/public/rest/data/OECD.SDD.NAD,DSD_NAMAIN10@DF_TABLE2,/all?startPeriod=2021&dimensionAtObservation=AllDimensions&format=csvfile'))) {
  if ((r.TRANSACTION === 'P51C' || r.TRANSACTION === 'B1GQ') && r.PRICE_BASE === 'V' && r.UNIT_MEASURE === 'XDC' && r.SECTOR === 'S1' && r.OBS_VALUE !== '') {
    put(oecd, r.REF_AREA, r.TIME_PERIOD, r.TRANSACTION, Number(r.OBS_VALUE));
  }
}
/** The newest year of the OECD is a first estimate that is still changed, so we stop one year before. */
const LAST = '2024';
const partIn = (map, iso3, year) => {
  const x = map.get(iso3)?.get(year);
  return x?.P51C > 0 && x.B1GQ > 0 ? x.P51C / x.B1GQ : undefined;
};
const newest = (map, iso3) => [...(map.get(iso3)?.keys() ?? [])].sort().reverse().find((y) => y <= LAST && partIn(map, iso3, y) !== undefined);

// The second reading, from Eurostat
const eurostat = new Map();
const GEO = new Map(readTable('data/taxonomy/countries.csv').map((c) => [c.iso3, c]));
const wb = (name, code) => JSON.parse(readFileSync(load(name, 'https://api.worldbank.org/v2/country/all/indicator/' + code + '?format=json&per_page=20000&date=2015:2025'), 'utf8'))[1].filter((r) => r.value !== null && GEO.has(r.countryiso3code));
const byGeo = new Map(JSON.parse(readFileSync(load('countries.json', 'https://api.worldbank.org/v2/country?format=json&per_page=400'), 'utf8'))[1].map((c) => [c.iso2Code, c.id]));
for (const [name, path, key] of [['es_wear.tsv', 'nama_10_a64/A.CP_MNAC.TOTAL.P51C.', 'P51C'], ['es_gdp.tsv', 'nama_10_gdp/A.CP_MNAC.B1GQ.', 'B1GQ']]) {
  const [head, ...lines] = readFileSync(load(name, 'https://ec.europa.eu/eurostat/api/dissemination/sdmx/2.1/data/' + path + '?startPeriod=2021&format=TSV'), 'utf8').trim().split('\n');
  const years = head.split('\t').slice(1).map((y) => y.trim());
  for (const line of lines) {
    const [keys, ...values] = line.split('\t');
    const geo = keys.split(',').at(-1);
    const iso3 = byGeo.get({ EL: 'GR', UK: 'GB' }[geo] ?? geo);
    values.forEach((v, i) => iso3 && Number.isFinite(Number.parseFloat(v)) && put(eurostat, iso3, years[i], key, Number.parseFloat(v)));
  }
}

// 3. The World Bank: the same over national income (GNI), turned into a part of GDP
const bank = new Map();
for (const [name, code, key] of [['wb_wear.json', 'NY.ADJ.DKAP.GN.ZS', 'wear'], ['wb_gni.json', 'NY.GNP.MKTP.CN', 'gni'], ['wb_gdp.json', 'NY.GDP.MKTP.CN', 'gdp']]) {
  for (const r of wb(name, code)) {
    put(bank, r.countryiso3code, r.date, key, r.value);
  }
}
for (const years of bank.values()) {
  for (const x of years.values()) {
    if (x.wear !== undefined && x.gni > 0 && x.gdp > 0) {
      x.P51C = (x.wear / 100) * x.gni;
      x.B1GQ = x.gdp;
    }
  }
}
/** Buildings and machines wear out slowly. A total that more than doubles or halves in a year has changed what it counts, so we don't use it. */
const broken = [...bank].filter(([, years]) => {
  const list = [...years].sort(([a], [b]) => a.localeCompare(b)).map(([, x]) => x.wear).filter((v) => v > 0);
  return list.some((v, i) => i > 0 && (v / list[i - 1] > 2 || v / list[i - 1] < 0.5));
}).map(([iso3]) => iso3);
broken.forEach((iso3) => bank.delete(iso3));
/** How far the World Bank is off where the OECD has the same country and year. */
const off = [...oecd.keys()].flatMap((iso3) => {
  const year = [...(bank.get(iso3)?.keys() ?? [])].sort().reverse().find((y) => partIn(bank, iso3, y) !== undefined && partIn(oecd, iso3, y) !== undefined);
  return year ? [[iso3, partIn(bank, iso3, year) - partIn(oecd, iso3, year)]] : [];
});
const misses = off.map(([, v]) => Math.abs(v)).sort((a, b) => a - b);
const half = median(misses);
const most = misses[Math.floor(misses.length * 0.9)];

const facts = [];
const checks = [];
const add = (iso3, value, year, source_id, locator, quality, method_id, note, check) => {
  facts.push({ iso3, indicator: 'wear_without_homes', category: '', value: Number(value.toPrecision(3)), unit: 'share_of_gdp', year, source_id, locator, quality, method_id, note });
  checks.push({ iso3, indicator: 'wear_without_homes', category: '', check: 'range', result: 'no_second_source', checked_by: 'researcher-1', checked_on: today, ...check });
};
// Where homes aren't measured, they get the usual share of all that wears out. Tried on the measured countries, each left out once
const wearOf = (iso3) => (newest(oecd, iso3) ? partIn(oecd, iso3, newest(oecd, iso3)) : partIn(bank, iso3, newest(bank, iso3)));
const known = places.map((c) => ({ iso3: c.iso3, homes: measuredHomes(c.iso3), all: wearOf(c.iso3) })).filter((x) => x.homes !== undefined && x.all !== undefined);
const shareOf = (list) => median(list.map((x) => x.homes / x.all));
const share = shareOf(known);
const wrong = known.map((x) => Math.abs(x.all * shareOf(known.filter((y) => y !== x)) - x.homes)).sort((a, b) => a - b);
const wrongHalf = median(wrong);
const wrongMost = wrong[Math.floor(wrong.length * 0.9)];
const own = new Map();
for (const { iso3 } of places) {
  const measured = measuredHomes(iso3);
  const [map, source_id, where] = newest(oecd, iso3) ? [oecd, 'oecd_wear', 'OECD DSD_NAMAIN10@DF_TABLE2, ' + iso3 + ', S1, P51C over B1GQ, XDC, V, '] : [bank, 'wb_wear', 'World Bank WDI NY.ADJ.DKAP.GN.ZS x NY.GNP.MKTP.CN / NY.GDP.MKTP.CN, ' + iso3 + ', '];
  const year = newest(map, iso3);
  if (!year) {
    continue;
  }
  const all = partIn(map, iso3, year);
  const atHome = measured ?? all * share;
  const value = all - atHome;
  own.set(iso3, value);
  const second = map === oecd ? partIn(eurostat, iso3, year) : undefined;
  const gap = second && (all / second - 1) * 100;
  add(iso3, value, year, source_id, where + year + ', less homes' + (measured === undefined ? ', the usual share of the total' : ': dwellings_stock x dwellings_wear'), map === oecd && measured !== undefined ? 'measured' : 'estimated', 'm_wear_without_homes', 'Everything that wears out is ' + percent(all) + ' of GDP, homes ' + percent(atHome) + (measured === undefined ? ', a guess: ' + percent(share) + ' of the total, as in the middle of ' + known.length + ' countries that measure it' : ''), second !== undefined ? {
    check: 'second_source',
    second_source_id: 'eurostat_wear',
    second_value: (second - atHome).toPrecision(3),
    difference_pct: ((value / (second - atHome) - 1) * 100).toFixed(1),
    result: Math.abs(gap) <= 5 ? 'agrees' : 'differs_open',
    note: 'The total from Eurostat, with the same homes taken off. Both get their numbers from the statistics office of the country',
  } : { note: map === oecd ? 'No second publisher read yet' : 'Where the OECD has the same country and year (' + misses.length + ' times), the World Bank is mostly within ' + (half * 100).toFixed(1) + ' points of GDP and nine times in ten within ' + (most * 100).toFixed(1) });
}
for (const { iso3 } of places) {
  if (!own.has(iso3)) {
    const { d, label } = donors(iso3, own, meta);
    add(iso3, median(d.map((x) => x.v)), '2021', 'wb_wear', 'Median of ' + d.length + ' countries: ' + label, 'estimated', 'm_fill_median', broken.includes(iso3) ? 'The total of the World Bank for this place jumps within a year, so it is not used' : 'Nobody publishes it for this place', { note: broken.includes(iso3) ? 'The only source changed what it counts' : 'No source has it' });
  }
}
writeTable('data/facts/' + OUT, ['iso3', 'indicator', 'category', 'value', 'unit', 'year', 'source_id', 'locator', 'quality', 'method_id', 'note'], facts);
writeTable('data/checks/' + OUT, ['iso3', 'indicator', 'category', 'check', 'second_source_id', 'second_value', 'difference_pct', 'result', 'checked_by', 'checked_on', 'note'], checks);
writeTable('data/sources/' + OUT, ['source_id', 'title', 'publisher', 'url', 'accessed', 'licence'], [
  { source_id: 'oecd_wear', title: 'Annual national disposable income, saving and net lending: consumption of fixed capital', publisher: 'OECD', url: 'https://data-explorer.oecd.org/', accessed: today, licence: 'OECD terms: free reuse with the source named' },
  { source_id: 'wb_wear', title: 'Adjusted savings: consumption of fixed capital', publisher: 'World Bank', url: 'https://data.worldbank.org/indicator/NY.ADJ.DKAP.GN.ZS', accessed: today, licence: 'CC BY 4.0, as the licence field of this indicator says' },
  { source_id: 'eurostat_wear', title: 'National accounts by industry: consumption of fixed capital', publisher: 'Eurostat', url: 'https://ec.europa.eu/eurostat/databrowser/view/nama_10_a64', accessed: today, licence: 'Eurostat reuse policy: free with the source named' },
]);
writeTable('data/methods/' + OUT, ['method_id', 'title', 'explanation', 'formula', 'inputs'], [
  { method_id: 'm_wear_without_homes', title: 'What wears out in a year besides homes', explanation: `Statistics offices work out how much of all machines, buildings, roads, software and homes wears out or gets out of date in a year. We take this as a part of GDP and take off what wears out of homes: what homes are worth, times the part of them that wears out in a year. Where homes aren't measured, we take off ${percent(share)} of the total, the middle of ${known.length} countries that measure both. Tried on each of these as if we didn't know it, half are wrong by less than ${(wrongHalf * 100).toFixed(1)} points of GDP and nine in ten by less than ${(wrongMost * 100).toFixed(1)}.\n\nThe wear of public buildings and roads is in it. GDP counts it as work of the state, so it is part of what is made in a year but nobody earns it.\n\nThe World Bank gives the number as a part of national income. We turn that into a part of GDP with its own two totals.`, formula: 'wear without homes = everything that wears out / GDP - homes / GDP x part of homes that wears out', inputs: 'wear_without_homes|dwellings_stock|dwellings_wear' },
]);
const engine = new Map();
for (const f of ['business_capital_to_gdp', 'depreciation_rate']) {
  for (const file of readdirSync('data/facts').filter((x) => readFileSync('data/facts/' + x, 'utf8').includes(',' + f + ','))) {
    for (const r of readTable('data/facts/' + file).filter((x) => x.indicator === f)) {
      engine.set(r.iso3, (engine.get(r.iso3) ?? 1) * Number(r.value));
    }
  }
}
console.log(facts.length, 'places; own', own.size, '; World Bank against OECD: half', percent(half), 'most', percent(most), off.sort((a, b) => a[1] - b[1]).map(([c, v]) => c + ' ' + percent(v)).join(' '));
console.log(['USA', 'DEU', 'FRA', 'GBR', 'JPN', 'CHN', 'IND', 'BRA', 'TUR', 'ZAF', 'NGA', 'HRV', 'HUN', 'GRC', 'IRL'].map((c) => c + ' ' + percent(own.get(c) ?? Number.NaN) + ' (stock x rate ' + percent(engine.get(c)) + ')').join('\n'));
console.log('least and most', [...own].sort((a, b) => a[1] - b[1]).filter((_, i, l) => i < 8 || i > l.length - 9).map(([c, v]) => c + ' ' + percent(v)).join(' '));
console.log('jumps, not used:', broken.join(' '));
await save();
