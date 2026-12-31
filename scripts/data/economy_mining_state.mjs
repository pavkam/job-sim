// What part of all that mines and wells make goes to the state: taxes, fees, its share of the oil and the dividends of its companies.
// Taken as revenue over the value added of mining in the same year, so a report from a year with dear oil doesn't mislead.
// (1) Norway, Chile, Russia, Canada, Australia and the USA: their ministries and offices, or who adds up their figures. (2) Oil states of the Middle East and Central Asia: the IMF's regional outlook,
// the balance of the state with and without oil. (3) Others: the reports of the Extractive Industries Transparency Initiative.
// (4) The rest: the middle of the countries that are known.
// Run after economy_sectors_un.mjs. RESUME=1 uses the saved downloads. Downloads are parsed, never executed.
import { execFileSync } from 'node:child_process';
import { mkdirSync } from 'node:fs';
import { readAma } from './lib/ama.mjs';
import { toCsv } from './lib/csv.mjs';
import { median } from './lib/fill.mjs';
import { readXlsx } from './lib/office.mjs';
import { pdfText, quoteFrom } from './lib/pdf.mjs';
import { readRents, wdi } from './lib/rents.mjs';
import { readAccounts } from './lib/undata.mjs';
import { curl } from './lib/download.mjs';
import { existsSync, readFileSync, readTable, save, writeFileSync } from './lib/tables.mjs';

const RAW = 'data/raw/resource_revenue';
const READ = '2026-12-30';
const CHK = { checked_by: 'researcher-3', checked_on: READ };
const UA = 'Mozilla/5.0 (X11; Linux x86_64) research-data-reader';
mkdirSync(RAW, { recursive: true });
const get = (name, url) => {
  const path = RAW + '/' + name;
  if (process.env.RESUME !== '1' || !existsSync(path)) {
    curl(['-g', '-s', '-f', '-L', '--compressed', '-m', '300', '--retry', '3', '-A', UA, '-o', path, url]);
  }
  return path;
};
const r3 = (x) => Number(x.toFixed(3));
const pct = (x) => (100 * x).toFixed(1) + '%';

// Mining as a share of GDP in each year: from the country's own accounts, else the UN's branch of mining and power, split as today
const countries = readTable('data/taxonomy/countries.csv');
const ama = readAma();
const { accounts } = readAccounts(countries.map((r) => [r.name, r.iso3]));
const now = new Map();
for (const f of ['economy_sectors', 'economy_sectors_tiva', 'economy_sectors_un']) {
  for (const r of readTable('data/facts/' + f + '.csv')) {
    if (r.indicator === 'sector_value_added' && ['mining', 'utilities'].includes(r.category)) {
      now.set(r.iso3 + r.category, Number(r.value));
    }
  }
}
const miningIn = (iso3, year) => {
  const own = accounts.get(iso3)?.find((e) => e.year === year && e.is.B > 0 && e.is['B.1*g'] > 0);
  if (own) {
    return own.is.B / own.is['B.1*g'];
  }
  const un = ama.get(iso3)?.years.get(year);
  const [mining, power] = [now.get(iso3 + 'mining'), now.get(iso3 + 'utilities')];
  return un?.gdp > 0 && mining > 0 ? (((un.va_mining_mfg_utilities - un.va_manufacturing) / un.gdp) * mining) / (mining + (power ?? 0)) : undefined;
};
/** GDP in the country's own money: its accounts, else the World Bank. */
const bank = wdi('NY.GDP.MKTP.CN');
const gdpOf = (iso3, year) => accounts.get(iso3)?.find((e) => e.year === year)?.is['B.1*g'] ?? 100 * (bank.get(iso3)?.get(year) ?? NaN);

// (1) Ministries
const plain = (path) => readFileSync(path, 'utf8').replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>/g, ' ').replace(/<[^>]+>/g, ' ').replace(/&rsquo;|&#8217;/g, '\u2019').replace(/\s+/g, ' ');
const own = new Map();
{
  const page = plain(get('nor_page.html', 'https://www.norskpetroleum.no/en/economy/governments-revenues/'));
  quoteFrom(page, 'Norway', 'The estimate for 2026 is NOK 113 billion higher compared to the net cash flow in 2025');
  quoteFrom(page, 'Norway', 'Net government cashflow 776,8 568,4');
  const macro = readXlsx(get('nor_macro.xlsx', 'https://www.norskpetroleum.no/wp-content/uploads/29_Makrookonomiske-indikatorer-1971-2027_graf_07102026.xlsx'));
  if (!macro.some((r) => r.includes('Share of GDP'))) {
    throw new Error('Norway: the table of shares has changed');
  }
  const makes = Number(macro.find((r) => r[1] === '2025' || r[1] === 2025)[3]) / 100;
  const paid = 776.8 - 113;
  own.set('NOR', { v: (paid * 1e9) / gdpOf('NOR', 2025) / makes, year: 2025, source_id: 'norway_petroleum_revenue', locator: 'The government\u2019s revenues: NOK 776.8 billion in 2026, 113 more than in 2025, so ' + paid.toFixed(0) + ' in 2025, over GDP of NOK ' + (gdpOf('NOR', 2025) / 1e9).toFixed(0) + ' billion; petroleum ' + pct(makes) + ' of GDP (macroeconomic indicators, share of GDP, 2025)', note: 'Taxes, the state\u2019s own share of the fields and dividends of Equinor. The state puts this into its fund.' });
}
{
  const text = pdfText(get('chl_360447.pdf', 'https://www.dipres.gob.cl/598/articles-360447_Informe_PDF.pdf'));
  quoteFrom(text, 'Chile', 'Tributación minería privada (GMP10) 3.008.197 3.447.179 438.982 41,5 1,1');
  quoteFrom(text, 'Chile', 'Cobre bruto (Codelco) 1.859.105 1.345.085 -514.021 9,6 0,4');
  quoteFrom(text, 'Chile', 'un total de $67.283.221 millones (21,9% del PIB)');
  const share = ((3447179 + 1345085) / 67283221) * 0.219;
  own.set('CHL', { v: share / miningIn('CHL', 2024), year: 2024, source_id: 'dipres_ifp_2024q4', locator: 'Results of 2024: taxes of the ten large private mines 3,447,179 and copper of Codelco 1,345,085 million pesos, of 67,283,221 million or 21.9% of GDP; mining ' + pct(miningIn('CHL', 2024)) + ' of GDP', note: 'Taxes of smaller mines and the fees for lithium are not in it.' });
}
{
  const page = plain(get('rus_tass.html', 'https://tass.com/economy/2073257'));
  quoteFrom(page, 'Russia', 'Oil and gas revenues totaled 8,477 bln rubles, which is smaller than indicators in the like period of the last year (by 23.8% annually)');
  const year = [2025, 2024].find((y) => gdpOf('RUS', y) > 0 && miningIn('RUS', y) > 0);
  const revenue = year === 2025 ? 8477e9 : 8477e9 / (1 - 0.238);
  own.set('RUS', { v: revenue / gdpOf('RUS', year) / miningIn('RUS', year), year, source_id: 'tass_minfin_2025', locator: 'Oil and gas revenues of the federal budget, 8,477 billion rubles in 2025, 23.8% less than in 2024: ' + (revenue / 1e9).toFixed(0) + ' in ' + year + ', over GDP; mining ' + pct(miningIn('RUS', year)) + ' of GDP', note: 'The ministry\u2019s figure as a news agency quotes it. What the regions get and what coal and ores pay is not in it.' });
}
{
  const text = pdfText(get('can_factbook.pdf', 'https://energy-information.canada.ca/sites/default/files/2025-11/energy-fact-book-2025-2026-section-1.pdf'));
  quoteFrom(text, 'Canada', 'averaged $24 billion over the last five years, including $20 billion from upstream oil and gas extraction and its support activities');
  const years = [2019, 2020, 2021, 2022, 2023];
  const makes = years.reduce((a, y) => a + gdpOf('CAN', y) * miningIn('CAN', y), 0) / 5;
  own.set('CAN', { v: 20e9 / makes, year: 2023, source_id: 'canada_energy_facts', locator: 'Government energy revenue, 2019 to 2023: 20 billion dollars a year from oil and gas extraction, over what mining, oil and gas made, ' + (makes / 1e9).toFixed(0) + ' billion a year', note: 'What ores and coal pay is not in it, so it is a little too low.' });
}
{
  const text = pdfText(get('aus_ey.pdf', 'https://minerals.org.au/wp-content/uploads/2026/07/260716-EY-MCA-Royalty-and-Company-Tax-Payments-Report.pdf'));
  quoteFrom(text, 'Australia', 'royalties are calculated as $20.2 billion in FY25, down from $26.9 billion in FY24');
  quoteFrom(text, 'Australia', 'Net company tax payments are estimated at $28.7 billion in FY25, falling from $36.9 billion in FY24');
  const year = 2024;
  own.set('AUS', { v: 63.8e9 / gdpOf('AUS', year) / miningIn('AUS', year), year, source_id: 'australia_mining_taxes', locator: 'Royalties 26.9 and company tax 36.9 billion dollars in the year to June 2024, over GDP; mining ' + pct(miningIn('AUS', year)) + ' of GDP', note: 'Worked out for the association of mining companies from figures of the tax office. Oil and gas are not in it.' });
}
{
  const page = plain(get('usa_onrr2024.html', 'https://www.doi.gov/pressreleases/interior-announces-1461-billion-fiscal-year-2025-energy-revenue'));
  quoteFrom(page, 'USA', 'the disbursement of $14.61 billion in revenues generated in fiscal year 2025 from energy production on federal and tribal onshore lands, and federal offshore areas');
  const states = readXlsx(get('usa_stc2024.xlsx', 'https://www2.census.gov/programs-surveys/stc/tables/2024/FY2024-STC-Detailed-Table-Transposed.xlsx'));
  const severance = Number(states.find((r) => r[1] === 'T53')[2]) * 1000;
  const year = 2024;
  const paid = 14.61e9 + severance;
  own.set('USA', { v: paid / gdpOf('USA', year) / miningIn('USA', year), year, source_id: 'usa_mining_revenue', locator: 'Federal lands and waters 14.61 billion dollars (fiscal year 2025) and severance taxes of the states ' + (severance / 1e9).toFixed(1) + ' billion (table 1, T53, ' + year + '), over GDP; mining ' + pct(miningIn('USA', year)) + ' of GDP', note: 'Company taxes of mining are not in it, so it is too low.' });
}

// (2) IMF
const OUTLOOK = get('mcdreo.csv', 'https://api.imf.org/external/sdmx/2.1/data/IMF.MCD,MCDREO/all?format=csvfile');
const imf = new Map();
{
  const lines = readFileSync(OUTLOOK, 'utf8').split('\n');
  const at = Object.fromEntries(lines[0].split(',').map((n, i) => [n, i]));
  for (const l of lines.slice(1)) {
    const c = l.split(',', 8);
    if (c[at.FREQUENCY] === 'A' && (c[at.INDICATOR] === 'GGXOFB_GDP' || c[at.INDICATOR] === 'GGXOFBXO_GDPXO')) {
      imf.set([c[at.COUNTRY], c[at.INDICATOR], c[at.TIME_PERIOD]].join('|'), Number(c[at.OBS_VALUE]) / 100);
    }
  }
}
const imfIn = (iso3, year) => {
  const all = imf.get([iso3, 'GGXOFB_GDP', year].join('|'));
  const without = imf.get([iso3, 'GGXOFBXO_GDPXO', year].join('|'));
  const mining = miningIn(iso3, year);
  return all === undefined || without === undefined || !(mining > 0) ? undefined : { year, revenue: all - without * (1 - mining), mining };
};
// (3) EITI: one row for each report, read page by page
const API = 'https://eiti.org/api/v2.0/summary_data';
const REPORTS = RAW + '/eiti_reports.json';
if (process.env.RESUME !== '1' || !existsSync(REPORTS)) {
  const list = [];
  for (let url = API; url; ) {
    const page = JSON.parse(curl(['-g', '-s', '-f', '-L', '--compressed', '-m', '120', '--retry', '3', '-A', UA, url], { maxBuffer: 1 << 28 }));
    list.push(...page.data.map((d) => ({ id: d.id, iso3: d['country.iso3'], end: d.year_end, usd: d.revenue_government_sum })));
    url = page.next?.href;
    execFileSync('sleep', ['0.3']);
  }
  writeFileSync(REPORTS, JSON.stringify(list));
}
const reports = new Map();
for (const r of JSON.parse(readFileSync(REPORTS, 'utf8'))) {
  const year = Number(r.end.slice(0, 4));
  const gdp = ama.get(r.iso3)?.years.get(year)?.gdp;
  const mining = miningIn(r.iso3, year);
  if (year >= 2014 && gdp > 0 && r.usd > 0 && mining > 0.005) {
    (reports.get(r.iso3) ?? reports.set(r.iso3, []).get(r.iso3)).push({ year, revenue: r.usd / gdp, mining });
  }
}
const takeOf = (x) => x.revenue / x.mining;
/** The middle of the newest five years; years in which the state got over half as much again as mining made are left out if others exist. */
const middle = (list) => {
  const sound = list.filter((x) => takeOf(x) <= 1.5);
  const used = (sound.length ? sound : list).sort((a, b) => b.year - a.year).slice(0, 5);
  return used.length ? { v: median(used.map(takeOf)), used, dropped: list.length - sound.length } : undefined;
};
const say = (used) => used.map((x) => x.year + ' ' + pct(x.revenue) + '/' + pct(x.mining)).join(', ');

const LEAST = 0.01;
const places = [...now.keys()].filter((k) => k.endsWith('mining') && !k.startsWith('WLD')).map((k) => k.slice(0, 3)).sort();
const known = new Map();
for (const c of places) {
  const outlook = middle([2021, 2022, 2023, 2024, 2025].map((y) => imfIn(c, y)).filter(Boolean));
  const eiti = middle(reports.get(c) ?? []);
  if (own.has(c)) {
    known.set(c, { ...own.get(c), method: 'm_mining_state_share' });
  } else if (outlook) {
    known.set(c, { v: outlook.v, year: outlook.used[0].year, source_id: 'imf_mcdreo', locator: 'Balance of the state (GGXOFB_GDP) less its balance without oil (GGXOFBXO_GDPXO, over GDP without mining), over mining, % of GDP: ' + say(outlook.used), method: 'm_mining_state_share_imf', note: '' });
  } else if (eiti) {
    known.set(c, { v: eiti.v, year: eiti.used[0].year, source_id: 'eiti_summary', locator: 'Summary data, government revenues from oil, gas and mining over GDP / mining over GDP: ' + say(eiti.used), method: 'm_mining_state_share', note: eiti.dropped && eiti.v <= 1.5 ? 'Left out: ' + eiti.dropped + ' report(s) in which the state got far more than mining made.' : '' });
  }
  if (known.has(c) && outlook && eiti && !own.has(c)) {
    const pair = [2021, 2022, 2023].map((y) => [imfIn(c, y), reports.get(c).find((x) => x.year === y)]).find(([a, b]) => a && b);
    known.get(c).second = pair && { v: Math.min(1, takeOf(pair[1])), mine: Math.min(1, takeOf(pair[0])), year: pair[0].year };
  }
}
const donors = [...known].filter(([c]) => now.get(c + 'mining') >= LEAST).map(([c, k]) => ({ c, v: Math.min(1, k.v) }));
// States that live from oil keep far more than others, as they often own the wells.
const rentOf = readRents();
const MUCH = 0.05; // any limit between 3% and 10% of GDP gives nearly the same
const isFuel = (c) => {
  const rent = rentOf(c);
  return (rent?.fuel ?? 0) >= MUCH;
};
const typicalFor = (c, but) => median(donors.filter((x) => x.c !== but && isFuel(x.c) === isFuel(c)).map((x) => x.v));
const TYPICAL = { fuel: median(donors.filter((x) => isFuel(x.c)).map((x) => x.v)), ores: median(donors.filter((x) => !isFuel(x.c)).map((x) => x.v)) };
const off = median(donors.map((x) => Math.abs(typicalFor(x.c, x.c) - x.v)));
const offOne = median(donors.map((x) => Math.abs(median(donors.filter((y) => y.c !== x.c).map((y) => y.v)) - x.v)));

const facts = [];
const checks = [];
const none = { second_source_id: '', second_value: '', difference_pct: '', second_year: '', compared_value: '' };
for (const c of places) {
  const base = { iso3: c, indicator: 'mining_state_share', category: '' };
  const k = known.get(c);
  if (!k) {
    facts.push({ ...base, value: r3(typicalFor(c)), unit: 'share', year: '2024', source_id: 'ours_fill', locator: 'The middle of ' + donors.filter((x) => isFuel(x.c) === isFuel(c)).length + ' countries in which oil, gas and coal earn ' + (isFuel(c) ? 'at least' : 'less than') + ' 5% of GDP', quality: 'estimated', method_id: 'm_mining_state_share_fill', note: '' });
    checks.push({ ...base, check: 'range', ...none, result: 'agrees', ...CHK, note: 'Between 0 and 100%. An estimate has no second source.' });
    continue;
  }
  const over = k.v > 1;
  facts.push({ ...base, value: r3(Math.min(1, k.v)), unit: 'share', year: String(k.year), source_id: k.source_id, locator: k.locator, quality: 'estimated', method_id: k.method, note: [k.note, over ? 'The state gets ' + k.v.toFixed(1) + ' times what mining makes by the accounts. It can\u2019t get more than all, so it stands at 100%.' : ''].filter(Boolean).join(' ') });
  checks.push({ ...base, check: 'range', ...none, result: k.v > 1.15 ? 'differs_open' : 'agrees', ...CHK, note: k.v > 1.15 ? 'More than mining makes. Either mining is too small in the accounts, or income from savings abroad is in the figure.' : 'Between 0 and 100%.' });
  if (k.second) {
    const near = Math.abs(k.second.v - k.second.mine) <= 0.1;
    checks.push({ ...base, check: 'second_source', second_source_id: 'eiti_summary', second_value: r3(k.second.v), difference_pct: r3((k.second.mine / k.second.v - 1) * 100), second_year: String(k.second.year), compared_value: r3(k.second.mine), result: near ? 'agrees' : 'differs_open', ...CHK, note: 'Both for ' + k.second.year + (near ? ', within 10 points.' : '.') });
  } else {
    checks.push({ ...base, check: 'second_source', ...none, result: 'no_second_source', ...CHK, note: 'No second publisher was found for this country.' });
  }
}
const FH = ['iso3', 'indicator', 'category', 'value', 'unit', 'year', 'source_id', 'locator', 'quality', 'method_id', 'note'];
const CH = ['iso3', 'indicator', 'category', 'check', 'second_source_id', 'second_value', 'difference_pct', 'result', 'checked_by', 'checked_on', 'note', 'second_year', 'compared_value'];
writeFileSync('data/facts/economy_mining_state.csv', toCsv(FH, facts));
writeFileSync('data/checks/economy_mining_state.csv', toCsv(CH, checks));
writeFileSync('data/sources/economy_mining_state.csv', toCsv(['source_id', 'title', 'publisher', 'url', 'accessed', 'licence'], [
  { source_id: 'eiti_summary', title: 'Summary data of country reports: government revenues from oil, gas and mining', publisher: 'Extractive Industries Transparency Initiative', url: 'https://eiti.org/open-data', accessed: READ, licence: 'free to republish with the source named, by its content use policy' },
  { source_id: 'imf_mcdreo', title: 'Regional Economic Outlook, Middle East and Central Asia', publisher: 'International Monetary Fund', url: 'https://data.imf.org/', accessed: READ, licence: 'IMF data terms: free to use with attribution' },
  { source_id: 'norway_petroleum_revenue', title: 'The government\u2019s revenues from petroleum, and macroeconomic indicators for the petroleum sector', publisher: 'Norwegian Ministry of Energy and Norwegian Offshore Directorate', url: 'https://www.norskpetroleum.no/en/economy/governments-revenues/', accessed: READ, licence: 'quoted for figures' },
  { source_id: 'dipres_ifp_2024q4', title: 'Report on public finances, fourth quarter of 2024 (in Spanish)', publisher: 'Budget Office of Chile', url: 'https://www.dipres.gob.cl/598/articles-360447_Informe_PDF.pdf', accessed: READ, licence: 'quoted for figures' },
  { source_id: 'canada_energy_facts', title: 'Energy Fact Book 2025-2026, section 1', publisher: 'Natural Resources Canada', url: 'https://energy-information.canada.ca/sites/default/files/2025-11/energy-fact-book-2025-2026-section-1.pdf', accessed: READ, licence: 'quoted for figures' },
  { source_id: 'australia_mining_taxes', title: 'Royalty and company tax payments of the minerals sector, July 2026', publisher: 'EY for the Minerals Council of Australia', url: 'https://minerals.org.au/wp-content/uploads/2026/07/260716-EY-MCA-Royalty-and-Company-Tax-Payments-Report.pdf', accessed: READ, licence: 'quoted for figures' },
  { source_id: 'usa_mining_revenue', title: 'Revenue from energy production on federal lands and waters, and severance taxes of the states', publisher: 'U.S. Department of the Interior and U.S. Census Bureau', url: 'https://www.doi.gov/pressreleases/interior-announces-1461-billion-fiscal-year-2025-energy-revenue', accessed: READ, licence: 'Public domain' },
  { source_id: 'tass_minfin_2025', title: 'Oil and gas revenues of the Russian budget in 2025, as the Ministry of Finance gave them', publisher: 'TASS', url: 'https://tass.com/economy/2073257', accessed: READ, licence: 'quoted for figures' },
]));
writeFileSync('data/methods/economy_mining_state.csv', toCsv(['method_id', 'title', 'explanation', 'formula', 'inputs'], [
  { method_id: 'm_mining_state_share', title: 'What the state gets of what mines and wells make', explanation: 'We take what the state got from oil, gas and mining in a year: taxes, fees, its own share of the oil and dividends of its companies. We divide that by all that mining made in the same year, which is wages and profits together. Where there are several years we take the middle of the newest five, as taxes are often paid a year late.\n\nWhat it can\u2019t say\nWhen the price falls, the state may lose more than this share, since taxes on profits fall faster than sales.', formula: 'share = income of the state from mining / value added of mining, in the same year', inputs: 'sector_value_added' },
  { method_id: 'm_mining_state_share_imf', title: 'What the state gets of what oil and gas make', explanation: 'The IMF gives two balances of the state for countries that live from oil: one with the oil money and one without it. What lies between them is the oil money. The balance without oil is given as a share of the economy without oil, so we first turn it into a share of the whole. Then we divide by what mining made in the same year, and take the middle of the newest five years.', formula: 'share = (balance of the state - balance without oil \u00d7 (1 - mining)) / mining, all as shares of GDP', inputs: 'sector_value_added' },
  { method_id: 'm_mining_state_share_fill', title: 'What the state gets of what mines and wells make, where nobody says it', explanation: 'A guess: the middle of the countries that we know, where mining is at least 1% of GDP. Where oil, gas and coal earn at least 5% of GDP, the state gets ' + Math.round(100 * TYPICAL.fuel) + '% of what is made (' + donors.filter((x) => isFuel(x.c)).length + ' countries), elsewhere ' + Math.round(100 * TYPICAL.ores) + '% (' + donors.filter((x) => !isFuel(x.c)).length + ' countries). States that live from oil often own the wells.\n\nHow far off it can be\nIn the countries that we know, the middle error of this guess is ' + Math.round(100 * off) + ' points.', formula: 'share = median of the known countries of the same kind', inputs: 'mining_state_share' },
]));
console.log(places.length + ' places, ' + known.size + ' known; fuel ' + pct(TYPICAL.fuel) + ', ores ' + pct(TYPICAL.ores) + '; off ' + pct(off) + ', with one middle for all ' + pct(offOne));
console.log('fuel:', donors.filter((x) => isFuel(x.c)).map((x) => x.c).join(' '), '| filled fuel:', places.filter((c) => !known.has(c) && isFuel(c)).join(' '));
console.log([...known].filter(([c]) => now.get(c + 'mining') >= LEAST).map(([c, k]) => c + ' ' + pct(k.v) + ' ' + k.source_id.split('_')[0] + (k.second ? ' (' + pct(k.second.mine) + ' / eiti ' + pct(k.second.v) + ')' : '')).join('; '));
await save();
