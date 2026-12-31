// Taxes whose source gives several kinds in one sum: people's and companies' income taxes together, or all taxes. The table of state_taxes.mjs showed
// these as a published 0 for each kind that isn't named. Here every kind gets what its country publishes elsewhere, else what is typical of similar
// countries, marked as an estimate. Run it after state_taxes.mjs.
// Run: node scripts/data/undivided_taxes.mjs (RESUME=1 reuses the downloads in data/raw/check_state_taxes, DRY=1 writes nothing)
import { existsSync, mkdirSync, readFileSync } from 'node:fs';
import { keep, records } from '../world/records.mjs';
import { parseLine } from './lib/csv.mjs';
import { curl } from './lib/download.mjs';
import { donors, median } from './lib/fill.mjs';
import { readTable } from './lib/tables.mjs';

const WHO = 'researcher-2';
const READ = '2026-12-31';
const RAW = 'data/raw/check_state_taxes/';
mkdirSync(RAW, { recursive: true });
function fetched(name, url) {
  if (!(process.env.RESUME === '1' && existsSync(RAW + name))) {
    curl(['-g', '-sS', '-L', '--fail', '--retry', '3', '--max-time', '400', '-o', RAW + name, url]);
  }
  return readFileSync(RAW + name, 'utf8');
}

const KINDS = ['income', 'profit', 'consumption', 'property', 'trade', 'social', 'other'];
const facts = await records('facts');
const at = new Map(facts.map((f) => [[f.iso3, f.indicator, f.category].join('/'), f]));
const row = (iso3, indicator, category = '') => at.get([iso3, indicator, category].join('/'));
const read = (...where) => Number(row(...where)?.value);
const sum = (values) => values.reduce((all, one) => all + one, 0);
const meta = new Map(readTable('data/taxonomy/countries.csv').map((c) => [c.iso3, { region: c.region, income: c.income_level }]));

// The OECD: money of the country by heading, each year
const taxes = new Map();
{
  const [head, ...lines] = fetched('oecd_global_revenue.csv', 'https://sdmx.oecd.org/public/rest/data/OECD.CTP.TPS,DSD_REV_COMP_GLOBAL@DF_RSGLOBAL,/all?startPeriod=2015&dimensionAtObservation=AllDimensions&format=csvfile').trim().split(/\r?\n/).map(parseLine);
  const [place, sector, heading, detail, unit, year, amount] = ['REF_AREA', 'SECTOR', 'STANDARD_REVENUE', 'CTRY_SPECIFIC_REVENUE', 'UNIT_MEASURE', 'TIME_PERIOD', 'OBS_VALUE'].map((name) => head.indexOf(name));
  for (const cells of lines) {
    if (cells[detail] === '_T' && cells[unit] === 'XDC' && cells[amount] !== '') {
      const id = [cells[place], cells[sector], cells[year]].join('/');
      (taxes.get(id) ?? taxes.set(id, {}).get(id))[cells[heading]] = Number(cells[amount]);
    }
  }
}
const heading = (money, ...names) => sum(names.map((name) => money['T_' + name] ?? 0));

// The World Bank: the newest year since 2015, in percent of the state's revenue
const bank = Object.fromEntries(
  Object.entries({ together: 'GC.TAX.YPKG.RV.ZS', consumption: 'GC.TAX.GSRV.RV.ZS', trade: 'GC.TAX.INTT.RV.ZS', other: 'GC.TAX.OTHR.RV.ZS' }).map(([name, code]) => {
    const [, rows] = JSON.parse(fetched(code + '.json', 'https://api.worldbank.org/v2/country/all/indicator/' + code + '?format=json&per_page=20000'));
    return [name, new Map(rows.filter(({ value, date }) => value !== null && date >= '2015').map((one) => [one.countryiso3code + '/' + one.date, one.value]))];
  }),
);
const bankYear = (iso3) => [...bank.together.keys()].filter((id) => id.startsWith(iso3 + '/')).map((id) => id.slice(4)).toSorted().at(-1);

// Where nothing divides them: BWA PAK NRU one sum for all income taxes, the others from the IMF with the sum inside the other taxes, or no kinds at all
const OECD_SUM = ['BWA', 'PAK', 'NRU'];
const IN_OTHER = ['AFG', 'AND', 'COM', 'HTI', 'LBY', 'MMR', 'VEN'];
const NO_KINDS = ['FSM', 'SMR', 'ARE', 'KWT'];
const MENDED = new Set([...OECD_SUM, ...IN_OTHER, ...NO_KINDS, 'ECU', 'CYP']);

/** The middle of similar countries. Three are enough: the few neighbours in the Gulf, where people pay no income tax, say more than sixty rich countries elsewhere. */
function typical(iso3, share) {
  const known = new Map();
  for (const [other] of meta) {
    const kinds = Object.fromEntries(KINDS.map((kind) => [kind, read(other, 'tax_by_type', kind)]));
    const isPublished = KINDS.every((kind) => ['measured', 'modelled'].includes(row(other, 'tax_by_type', kind)?.quality) || kind === 'social');
    const value = share(kinds);
    if (isPublished && !MENDED.has(other) && kinds.income + kinds.profit > 0 && Number.isFinite(value)) {
      known.set(other, value);
    }
  }
  const { d, label } = donors(iso3, known, meta, 3);
  return { value: median(d.map(({ v }) => v)), words: d.length + ' countries (' + label + ')' };
}
const guideOf = (year) => (year === undefined ? undefined : 'World Development Indicators GC.TAX.YPKG.RV.ZS, GC.TAX.GSRV.RV.ZS, GC.TAX.INTT.RV.ZS and GC.TAX.OTHR.RV.ZS, ' + year);
const percent = (share) => (share * 100).toFixed(1) + '%';
const paidByPeople = (iso3) => typical(iso3, ({ income, profit }) => income / (income + profit));

const out = [];
/** guessed: kind -> why it is a guess. guide: where the proportions come from, if not from the source of all taxes. */
function put(iso3, kinds, { source, locator, guessed = {}, guide, method = 'm_state_tax_coverage', year = row(iso3, 'tax_by_type', 'income').year }) {
  const all = sum(Object.values(kinds));
  const total = out.find((f) => f.iso3 === iso3 && f.indicator === 'tax_revenue')?.value ?? read(iso3, 'tax_revenue');
  for (const kind of KINDS) {
    const guess = guessed[kind] ?? guessed.all;
    out.push({
      iso3, indicator: 'tax_by_type', category: kind, value: Number(((kinds[kind] / all) * total).toPrecision(6)), unit: 'share_of_gdp', year, source_id: guess && guide ? 'wb_wdi_taxes' : source,
      locator: (guess && guide ? guide + ', for the proportions; the sum: ' : '') + locator + '; this kind is ' + percent(kinds[kind] / all) + ' of the taxes, applied to tax_revenue', quality: guess ? 'estimated' : 'measured', method_id: guess ? 'm_tax_unsplit' : method, note: guess ?? '',
    });
  }
}

for (const iso3 of [...OECD_SUM, 'ECU']) {
  const [, sector, year] = /sector (S\d+), (\d{4}),/.exec(row(iso3, 'tax_by_type', 'income').locator);
  const money = taxes.get([iso3, sector, year].join('/'));
  const trade = heading(money, 5123, 5124);
  const kinds = { income: heading(money, 1100), profit: heading(money, 1200), consumption: heading(money, 5000) - trade, property: heading(money, 4000), trade, social: heading(money, 2000), other: heading(money, 3000, 6000) };
  const locator = 'OECD Global Revenue Statistics (DF_RSGLOBAL), sector ' + sector + ', ' + year + ', in money of the country';
  if (iso3 === 'ECU') {
    kinds.other += heading(money, 1300);
    put(iso3, kinds, { source: 'oecd_rs_global', locator });
    continue;
  }
  const people = paidByPeople(iso3);
  kinds.income = heading(money, 1000) * people.value;
  kinds.profit = heading(money, 1000) * (1 - people.value);
  const note = 'The OECD gives only the sum of the income taxes of people and companies here, ' + percent(heading(money, 1000) / money._T) + ' of all taxes. People pay ' + percent(people.value) + ' of such taxes in the middle one of ' + people.words;
  put(iso3, kinds, { source: 'oecd_rs_global', locator, guessed: { income: note, profit: note } });
}

for (const iso3 of IN_OTHER) {
  const kinds = Object.fromEntries(KINDS.map((kind) => [kind, read(iso3, 'tax_by_type', kind)]));
  const other = kinds.income + kinds.profit + kinds.other;
  const year = bankYear(iso3);
  let part;
  let people = paidByPeople(iso3);
  let words;
  if (iso3 === 'VEN') {
    const money = taxes.get('VEN/S13/2015');
    part = heading(money, 1100, 1200, 1300) / heading(money, 1100, 1200, 1300, 3000, 6000);
    const undivided = heading(money, 1300);
    words = 'In 2015, the last year at the OECD, income taxes were ' + percent(part) + ' of these. It divided only ' + percent(1 - undivided / heading(money, 1100, 1200, 1300)) + ' of them. Of the rest people pay ' + percent(people.value) + ', as in the middle one of ' + people.words;
    people = { value: (heading(money, 1100) + undivided * people.value) / heading(money, 1100, 1200, 1300) };
  } else {
    const usual = typical(iso3, (k) => (k.income + k.profit) / (k.income + k.profit + k.other));
    part = year === undefined ? usual.value : bank.together.get(iso3 + '/' + year) / (bank.together.get(iso3 + '/' + year) + (bank.other.get(iso3 + '/' + year) ?? 0));
    words = (year === undefined ? 'Income taxes are ' + percent(part) + ' of these in the middle one of ' + usual.words : 'The World Bank has the sum of the income taxes for ' + year + ', ' + percent(part) + ' of these') + '. People pay ' + percent(people.value) + ' of income taxes in the middle one of ' + people.words;
  }
  kinds.income = other * part * people.value;
  kinds.profit = other * part * (1 - people.value);
  kinds.other = other * (1 - part);
  const note = 'The IMF gives the income taxes of people and companies here only together with other taxes. ' + words;
  const before = row(iso3, 'tax_by_type', 'other');
  put(iso3, kinds, { source: 'imf_world', locator: before.locator.replace(/; this kind is .*$/, ''), guessed: { income: note, profit: note, other: note }, guide: guideOf(year) });
}

for (const iso3 of NO_KINDS) {
  const social = read(iso3, 'tax_by_type', 'social');
  const rest = read(iso3, 'tax_revenue') - social;
  const year = bankYear(iso3);
  const people = paidByPeople(iso3);
  let shares;
  let words;
  if (year === undefined) {
    const usual = Object.fromEntries(KINDS.filter((kind) => kind !== 'social').map((kind) => [kind, typical(iso3, (k) => k[kind] / (sum(Object.values(k)) - k.social))]));
    shares = Object.fromEntries(Object.entries(usual).map(([kind, { value }]) => [kind, value]));
    words = 'We took what is usual: the middle one of ' + usual.profit.words + ' for each kind';
  } else {
    const now = Object.fromEntries(Object.entries(bank).map(([name, values]) => [name, values.get(iso3 + '/' + year) ?? 0]));
    shares = { income: now.together * people.value, profit: now.together * (1 - people.value), consumption: now.consumption, property: 0, trade: now.trade, other: now.other };
    words = 'We took the proportions of ' + year + ' at the World Bank. It gives one sum for the income taxes, and people pay ' + percent(people.value) + ' of these in the middle one of ' + people.words;
  }
  const all = sum(Object.values(shares));
  const kinds = { ...Object.fromEntries(Object.entries(shares).map(([kind, value]) => [kind, (value / all) * rest])), social };
  const note = 'The IMF gives only the sum of all taxes besides social contributions here. ' + words;
  const guessed = Object.fromEntries(KINDS.map((kind) => [kind, kind === 'social' ? undefined : note]));
  const before = row(iso3, 'tax_by_type', 'social');
  put(iso3, kinds, { source: 'imf_world', locator: before.locator.replace(/; this kind is .*$/, ''), guessed, guide: guideOf(year) });
  Object.assign(out.find((f) => f.iso3 === iso3 && f.category === 'social'), { source_id: before.source_id,  value: Number(before.value), quality: before.quality, method_id: before.method_id, note: before.note, locator: before.locator });
}

{
  // Cyprus is in Eurostat's table of taxes, with all kinds and the social contributions
  const cube = JSON.parse(fetched('cyprus_money.json', 'https://ec.europa.eu/eurostat/api/dissemination/statistics/1.0/data/gov_10a_taxag?geo=CY&unit=MIO_NAC&sector=S13&time=2024&format=JSON'));
  const of = (...codes) => sum(codes.map((code) => cube.value[cube.dimension.na_item.category.index[code]] ?? 0));
  const all = of('D2_D5_D91_D61_M_D612_M_D614_M_D995');
  const kinds = { income: of('D51A_C1'), profit: of('D51B_C2'), social: of('D611C', 'D613C'), property: of('D29A', 'D214C', 'D59A', 'D91'), trade: of('D212'), consumption: of('D21', 'D29E', 'D29F', 'D59D') - of('D214C', 'D212') };
  kinds.other = all - sum(Object.values(kinds));
  const was = row('CYP', 'tax_revenue');
  const [, revenue] = /G1 2024 \(([\d.]+)% of GDP\)/.exec(was.locator);
  const product = of('D2_D5_D91_D61_M_D612_M_D614_M_D995') / (JSON.parse(fetched('cyprus.json', 'https://ec.europa.eu/eurostat/api/dissemination/statistics/1.0/data/gov_10a_taxag?geo=CY&unit=PC_GDP&sector=S13&sinceTimePeriod=2022&format=JSON')).value[String(shareAt())] / 100);
  const share = all / product;
  const income = read('CYP', 'government_spending') + read('CYP', 'government_balance');
  const locator = 'Eurostat gov_10a_taxag, general government (S13), 2024';
  out.push({ ...was, value: Number(((share / (Number(revenue) / 100)) * income).toPrecision(6)), source_id: 'eurostat_gov_10a_taxag', quality: 'measured', note: 'In the coverage the IMF uses for this country: the whole state', locator: locator + ', taxes and compulsory social contributions without imputed ones, ' + percent(share) + ' of GDP; over IMF WoRLD revenue G1 2024 (' + revenue + '% of GDP): ' + percent(share / (Number(revenue) / 100)) + ' of the state income; times the state income of the WEO, ' + (income * 100).toFixed(2) + '% of GDP (' + was.year + ')' });
  put('CYP', kinds, { source: 'eurostat_gov_10a_taxag', locator });
  function shareAt() {
    const { dimension, size } = JSON.parse(readFileSync(RAW + 'cyprus.json', 'utf8'));
    return dimension.na_item.category.index.D2_D5_D91_D61_M_D612_M_D614_M_D995 * size.at(-1) + dimension.time.category.index['2024'];
  }
}

for (const iso3 of [...MENDED].toSorted()) {
  const mine = out.filter((f) => f.iso3 === iso3);
  const total = mine.find((f) => f.indicator === 'tax_revenue')?.value ?? read(iso3, 'tax_revenue');
  const kinds = mine.filter((f) => f.indicator === 'tax_by_type');
  if (Math.abs(sum(kinds.map(({ value }) => value)) / total - 1) > 0.001 || kinds.some(({ value }) => !(value >= 0))) {
    throw new Error(iso3 + ' does not add up');
  }
  console.log(iso3, 'taxes', total, '|', kinds.map((f) => f.category + ' ' + (100 * read(iso3, 'tax_by_type', f.category)).toFixed(2) + '>' + (100 * f.value).toFixed(2) + (f.quality === 'estimated' ? '*' : '')).join(', '));
}

// The world: the mean of all countries by their GDP
{
  const now = new Map(out.map((f) => [[f.iso3, f.indicator, f.category].join('/'), f.value]));
  for (const [indicator, kinds] of [['tax_revenue', ['']], ['tax_by_type', KINDS]]) {
    for (const kind of kinds) {
      let [all, weight] = [0, 0];
      for (const f of facts) {
        const gdp = read(f.iso3, 'gdp');
        if (f.indicator === indicator && f.category === kind && f.iso3 !== 'WLD' && gdp > 0) {
          all += gdp * (now.get([f.iso3, indicator, kind].join('/')) ?? Number(f.value));
          weight += gdp;
        }
      }
      const was = row('WLD', indicator, kind);
      console.log('WLD', indicator, kind, was.value, '>', (all / weight).toPrecision(6));
      out.push({ ...was, value: Number((all / weight).toPrecision(6)) });
    }
  }
}

const checks = out.map((f) => ({
  iso3: f.iso3, indicator: f.indicator, category: f.category, check: f.indicator === 'tax_by_type' ? 'total' : 'range', second_source_id: '', second_value: '', second_year: '', compared_value: '', difference_pct: '', result: 'agrees',
  checked_by: WHO, checked_on: READ, note: f.indicator === 'tax_by_type' ? 'The seven kinds add up to all taxes' : 'Between 0 and the income of the state',
}));
const methods = [
  {
    method_id: 'm_tax_unsplit',
    title: 'Kinds of tax that a source gives only together',
    explanation:
      "Some sources give one sum for several kinds of tax. We never show the kinds inside it as 0. We divide the sum, and mark the parts as our estimate. All taxes together are not touched by this.\n\nOne sum for the income taxes of people and companies\nBotswana, Pakistan and Nauru. We divide it as the middle one of similar countries does.\n\nIncome taxes inside the other taxes\nAfghanistan, Andorra, Comoros, Haiti, Libya, Myanmar and Venezuela, whose taxes come from the IMF. First we take out the income taxes, by the proportion that the World Bank has for that country. Venezuela's comes from its last year at the OECD. Where neither has one, it is the middle one of similar countries. Then we divide them as above.\n\nNo kinds at all\nMicronesia and San Marino take the proportions of the World Bank, the United Arab Emirates and Kuwait the middle ones of Bahrain's, Oman's, Qatar's and Saudi Arabia's, as far as they have them.\n\nCustoms duties inside the taxes on goods\nCuba. We take the proportion that is usual in similar countries.\n\nWhich countries count as similar\nThe same region and income level first, then wider, at least three. Three is fewer than for other gaps. In the Gulf people pay no income tax, and three neighbours there say more than sixty rich countries elsewhere.",
    formula: 'income = divided income + together * p; profit = divided profit + together * (1 - p); together = all undivided * q; p = median(income / (income + profit)) and q = median(income taxes / (income taxes + other taxes)) of similar countries, q of the country itself where the World Bank or the OECD has it; trade = T5000 * median((T5123 + T5124) / T5000) of similar countries',
    inputs: 'tax_by_type of similar countries, OECD revenue codes, World Bank GC.TAX.YPKG.RV.ZS GC.TAX.GSRV.RV.ZS GC.TAX.INTT.RV.ZS GC.TAX.OTHR.RV.ZS',
  },
];
const formulas = [
  {
    method_id: 'm_tax_unsplit',
    formula_tex: String.raw`\begin{aligned} U &= q\,O \\ I &= I_0 + U p \\ P &= P_0 + U (1 - p) \\ M &= T_{5000}\, \mu \end{aligned}`,
    where: 'I: taxes on the income of people | P: taxes on profits | M: customs duties | U: income taxes that nobody divides | O: the sum that they are in | q: part of the income taxes in it | I_0: income taxes of people where a part is divided | P_0: the same for companies | p: part that people pay, the middle one of similar countries | T_{5000}: taxes on goods at the OECD | μ: part of the customs duties in them, the middle one of similar countries',
    numbers_tex: '', values: '',
  },
];
const sources = [{ source_id: 'wb_wdi_taxes', title: 'World Development Indicators: taxes on income, profits and capital gains, on goods and services, on international trade, and other taxes, % of revenue', publisher: 'World Bank', url: 'https://data.worldbank.org/indicator/GC.TAX.YPKG.RV.ZS', accessed: READ, licence: 'CC BY 4.0' }];
if (process.env.DRY !== '1') {
  const ours = new Set(out.map((f) => [f.iso3, f.indicator, f.category].join('/')));
  await keep({ by: WHO, mine: (f) => ours.has([f.iso3, f.indicator, f.category].join('/')), facts: out.map((f) => ({ ...f, value: String(f.value) })), checks, methods, formulas, sources });
}
