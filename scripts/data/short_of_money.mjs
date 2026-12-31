// Who is short of money: households with less in cash, deposits, shares and bonds than a month of their own income, and which part
// of all loans to households they owe. See docs/research/short_of_money.md.
// Run: node scripts/data/short_of_money.mjs (RESUME=1 reuses data/raw/short_of_money). Writes data/{facts,checks,sources,methods}/economy_short_of_money.csv.
import { execFileSync } from 'node:child_process';
import { mkdirSync } from 'node:fs';
import { existsSync, readFileSync, readTable, save, writeTable } from './lib/tables.mjs';
import { curl } from './lib/download.mjs';
import { donors, median } from './lib/fill.mjs';
import { records } from '../world/records.mjs';

const RAW = 'data/raw/short_of_money';
const OUT = 'economy_short_of_money.csv';
/** The day the files were fetched. It changes when they are fetched again, not when this runs again. */
const today = '2026-12-30';
mkdirSync(RAW, { recursive: true });
const load = (name, url) => {
  if (!(process.env.RESUME === '1' && existsSync(RAW + '/' + name))) {
    curl(['-sSL', '--fail', '-m', '300', '-o', RAW + '/' + name, url]);
  }
  return RAW + '/' + name;
};
const unpack = (zip, name) => {
  execFileSync('unzip', ['-o', '-q', '-j', zip, name, '-d', RAW]);
  return readTable(RAW + '/' + name.split('/').at(-1));
};
const percent = (v) => (v * 100).toFixed(0) + '%';
const places = readTable('data/taxonomy/countries.csv').map((c) => c.iso3);
const meta = new Map(readTable('data/taxonomy/countries.csv').map((c) => [c.iso3, { region: c.region, income: c.income_level }]));

// Shares are moved on the scale of the normal curve, so that they stay between nothing and all
const below = (z) => {
  const t = 1 / (1 + 0.2316419 * Math.abs(z));
  const tail = 0.3989423 * Math.exp((-z * z) / 2) * t * (0.3193815 + t * (-0.3565638 + t * (1.781478 + t * (-1.821256 + t * 1.330274))));
  return z > 0 ? 1 - tail : tail;
};
const scale = (share) => {
  let low = -6;
  let high = 6;
  for (let i = 0; i < 60; i++) {
    const middle = (low + high) / 2;
    if (below(middle) < share) {
      low = middle;
    } else {
      high = middle;
    }
  }
  return (low + high) / 2;
};

// 1. Two surveys, household by household
const sum = (row, keys) => keys.reduce((a, key) => a + Number(row[key] || 0), 0);
const survey = (rows, { weight, income, money, home, all, spending, owned = [] }) => {
  const total = { households: 0, home: 0, other: 0, income: 0, spending: 0, wealth: 0 };
  const short = { households: 0, home: 0, other: 0, income: 0, spending: 0, wealth: 0 };
  for (const row of rows) {
    const w = sum(row, [weight]);
    const h = sum(row, home);
    const o = sum(row, all) - h;
    for (const t of sum(row, money) < sum(row, [income]) / 12 ? [total, short] : [total]) {
      t.households += w;
      t.home += w * h;
      t.other += w * o;
      t.income += w * sum(row, [income]);
      t.spending += w * (spending?.(row) ?? 0);
      t.wealth += w * sum(row, [...money, ...owned]);
    }
  }
  return { rows: rows.length, households: short.households / total.households, home: short.home / total.home, other: short.other / total.other, income: short.income / total.income, spending: spending && short.spending / total.spending, wealth: short.wealth / total.wealth };
};
const FED = 'https://www.federalreserve.gov/econres/files/';
const american = { weight: 'WGT', income: 'INCOME', money: ['LIQ', 'CDS', 'SAVBND', 'STOCKS', 'BOND', 'NMMF'], home: ['MRTHEL', 'RESDBT'], all: ['DEBT'], owned: ['RETQLIQ', 'CASHLI', 'OTHMA', 'HOUSES', 'ORESRE', 'NNRESRE', 'BUS'] };
/** What is spent in a year without homes and without paying back loans, asked for the first time in 2025, and by the month what a home costs. */
const goods = (row) => sum(row, ['TOTSPENDNH']);
const americans = unpack(load('scfp2025excel.zip', FED + 'scfp2025excel.zip'), 'SCFP2025.csv');
const MEXICAN = ['V_AFORE', 'V_SEGVID', 'VAL_VPAL', 'VAL_VSEC', 'VAL_NGCIO', 'VAL_BPROD'];
const direct = new Map([
  ['USA', {
    ...survey(americans, { ...american, spending: (row) => goods(row) + 12 * sum(row, ['RENT', 'MORTPAY']) }),
    year: 2025,
    source_id: 'fed_scf_2025',
    where: 'SCFP2025.csv, weight WGT, LIQ + CDS + SAVBND + STOCKS + BOND + NMMF below INCOME / 12',
  }],
  ['MEX', {
    ...survey(unpack(load('enfih_2019.zip', 'https://www.inegi.org.mx/contenidos/programas/enfih/2019/datosabiertos/conjunto_de_datos_enfih_2019_csv.zip'), 'conjunto_de_datos_tconcentradora_enfih_2019/conjunto_de_datos/conjunto_de_datos_tconcentradora_enfih_2019.csv'), {
      weight: 'FAC_HOG', income: 'ING_TOTAL', money: ['V_CTACHQS', 'V_NOMPEN', 'V_CTAGOB', 'V_PRVINVR', 'V_OTROAF'], home: ['MTO_HIPOT'], all: ['MTO_HIPOT', 'MTO_NOHIPO'], owned: MEXICAN,
    }),
    year: 2019,
    source_id: 'inegi_enfih',
    where: 'ENFIH 2019, tconcentradora, weight FAC_HOG, V_CTACHQS + V_NOMPEN + V_CTAGOB + V_PRVINVR + V_OTROAF below ING_TOTAL / 12',
  }],
]);

// 2. What offices publish: three months at the poverty line (OECD) and one month at the poverty line (Eurostat)
const newest = (map, iso3, year, value) => {
  if (!(map.get(iso3)?.year >= year)) {
    map.set(iso3, { year, value });
  }
};
const oecd = new Map();
for (const r of readTable(load('oecd_wealth.csv', 'https://sdmx.oecd.org/public/rest/data/OECD.WISE.INE,DSD_WEALTH@DF_WEALTH,/..SH_LFA_B...?dimensionAtObservation=AllDimensions&format=csvfilewithlabels'))) {
  if (r.MEASURE === 'SH_LFA_B' && r.THRESHOLD === 'PL_25' && r.OBS_VALUE !== '') {
    newest(oecd, r.REF_AREA, Number(r.TIME_PERIOD), Number(r.OBS_VALUE) / 100);
  }
}
const iso3Of = new Map(JSON.parse(readFileSync(load('countries.json', 'https://api.worldbank.org/v2/country?format=json&per_page=400'), 'utf8'))[1].map((c) => [c.iso2Code, c.id]));
const bill = new Map();
const [head, ...lines] = readFileSync(load('es_bill.tsv', 'https://ec.europa.eu/eurostat/api/dissemination/sdmx/2.1/data/ilc_mdes04/A.TOTAL.TOTAL.PC.?startPeriod=2021&format=TSV'), 'utf8').trim().split('\n');
const years = head.split('\t').slice(1).map(Number);
for (const line of lines) {
  const [keys, ...values] = line.split('\t');
  const geo = keys.split(',').at(-1);
  const iso3 = iso3Of.get({ EL: 'GR', UK: 'GB' }[geo] ?? geo);
  values.forEach((v, i) => {
    if (meta.has(iso3) && Number.isFinite(Number.parseFloat(v))) {
      newest(bill, iso3, years[i], Number.parseFloat(v) / 100);
    }
  });
}

// 3. From what is published to a month of one's own income. The US has both for 2022, and it is the only one
const usNow = direct.get('USA');
if (oecd.get('USA').year !== 2022) {
  throw new Error('The OECD has a newer year for the United States: count that survey for the link');
}
const us = survey(unpack(load('scfp2022excel.zip', FED + 'scfp2022excel.zip'), 'SCFP2022.csv'), american);
const link = scale(us.households) - scale(oecd.get('USA').value);
const known = new Map([...oecd].filter(([c]) => meta.has(c)).map(([c, x]) => [c, below(scale(x.value) + link)]));
for (const [c, x] of direct) {
  known.set(c, x.households);
}
const wealth = new Map();
for (const r of JSON.parse(readFileSync(load('wb_gdp_person.json', 'https://api.worldbank.org/v2/country/all/indicator/NY.GDP.PCAP.PP.CD?format=json&per_page=20000&date=2018:2025'), 'utf8'))[1]) {
  if (r.value !== null) {
    newest(wealth, r.countryiso3code, Number(r.date), Math.log(r.value));
  }
}
const fromBill = (iso3, others) => (bill.has(iso3) ? below(scale(bill.get(iso3).value) + median(others.filter((c) => bill.has(c)).map((c) => scale(known.get(c)) - scale(bill.get(c).value)))) : undefined);
const fromIncome = (iso3, others) => {
  const l = others.filter((c) => wealth.has(c)).map((c) => [wealth.get(c).value, scale(known.get(c))]);
  if (!wealth.has(iso3)) {
    return undefined;
  }
  const mean = (i) => l.reduce((a, x) => a + x[i], 0) / l.length;
  const [mx, my] = [mean(0), mean(1)];
  const slope = l.reduce((a, [x, y]) => a + (x - mx) * (y - my), 0) / l.reduce((a, [x]) => a + (x - mx) ** 2, 0);
  return below(my + slope * (wealth.get(iso3).value - mx));
};
/** Each known country left out once: how far the guess is off. */
const tried = (way) => {
  const off = [...known.keys()].map((c) => [c, way(c, [...known.keys()].filter((o) => o !== c))]).filter(([, v]) => v !== undefined).map(([c, v]) => Math.abs(v - known.get(c))).sort((a, b) => a - b);
  return { count: off.length, half: median(off), most: off[Math.floor(off.length * 0.9)] };
};
const billTried = tried(fromBill);
const incomeTried = tried(fromIncome);

// 4. Which part of loans they owe: they owe less than their share of households, by a gap that two surveys show
const gaps = (kind) => [...direct.values()].map((x) => scale(x.households) - scale(x[kind])).sort((a, b) => a - b);
// Mexico's table has no spending. Who is short puts less aside, so their part of spending is between their part of income and of households
const mexico = direct.get('MEX');
mexico.spending = (mexico.income + mexico.households) / 2;
mexico.guessed = 'spending';
const gap = { home: gaps('home'), other: gaps('other'), income: gaps('income'), spending: gaps('spending'), wealth: gaps('wealth') };

const facts = [];
const checks = [];
const add = (iso3, indicator, value, year, source_id, locator, quality, method_id, note, check) => {
  facts.push({ iso3, indicator, category: '', value: Number(value.toPrecision(3)), unit: 'share', year, source_id, locator, quality, method_id, note });
  checks.push({ iso3, indicator, category: '', check: 'range', result: 'no_second_source', checked_by: 'researcher-1', checked_on: today, ...check });
};
const SHORT = 'households_short_of_money';
const guess = 'A guess. ';
const all = [...known.keys()];
const shares = new Map();
for (const iso3 of places) {
  const [o, b] = [oecd.get(iso3), bill.get(iso3)];
  let range;
  if (b) {
    add(iso3, 'cannot_pay_a_month_of_basics', b.value, b.year, 'eurostat_silc_bill', 'Eurostat ilc_mdes04, A.TOTAL.TOTAL.PC, ' + iso3 + ', ' + b.year, 'measured', '', 'People whose household could not pay an unexpected bill from its own money. The bill is about a month at the poverty line of the country', { note: 'No second source asks the same' });
  }
  if (direct.has(iso3)) {
    const x = direct.get(iso3);
    shares.set(iso3, { value: x.households, year: x.year, source_id: x.source_id });
    add(iso3, SHORT, x.households, x.year, x.source_id, x.where, 'measured', 'm_short_of_money', 'Counted by us over the ' + x.rows.toLocaleString('en-US') + ' rows of the survey. Pension savings are left out', iso3 === 'USA' ? {
      check: 'second_source', second_source_id: 'kvw_2014', second_value: '0.40', second_year: 2010, difference_pct: ((x.households / 0.4 - 1) * 100).toFixed(1), result: Math.abs(x.households / 0.4 - 1) <= 0.1 ? 'agrees' : 'differs_open',
      note: '31% live from pay to pay when pay comes every two weeks, 9 points more when it comes every month, mean of the surveys from 1989 to 2010',
    } : { note: 'No second source read. The survey has no line for cash kept at home, so the true share is lower' });
    continue;
  }
  let value;
  if (o) {
    value = known.get(iso3);
    range = [b ? Math.min(b.value, value) : value * 0.75, Math.max(o.value, value, b?.value ?? 0)];
    add(iso3, SHORT, value, o.year, 'oecd_wealth', 'OECD DF_WEALTH, SH_LFA_B, PL_25, ' + iso3 + ', ' + o.year + ': ' + percent(o.value) + ', moved by the gap in the United States', 'estimated', 'm_short_of_money_link', guess + 'Between ' + percent(range[0]) + ' and ' + percent(range[1]), {
      note: b ? (b.value <= value ? 'Above the ' + percent(b.value) + ' that cannot pay a month of basics (Eurostat), as it has to be' : 'Below the ' + percent(b.value) + ' that say they cannot pay a month of basics (Eurostat), which cannot both be true') : 'No second source',
      result: b ? (b.value <= value ? 'agrees' : 'differs_open') : 'no_second_source',
    });
    shares.set(iso3, { value, year: o.year, source_id: 'oecd_wealth' });
    continue;
  }
  const [way, t, source_id, locator, year] = b
    ? [fromBill, billTried, 'eurostat_silc_bill', 'Eurostat ilc_mdes04, ' + iso3 + ', ' + b.year + ': ' + percent(b.value) + ', moved by the usual gap to the countries that have both', b.year]
    : [fromIncome, incomeTried, 'wb_gdp_person_ppp', 'World Bank NY.GDP.PCAP.PP.CD, ' + iso3 + ', on the line through ' + known.size + ' countries', wealth.get(iso3)?.year];
  value = way(iso3, all);
  if (value !== undefined) {
    range = [Math.max(b?.value ?? 0, value - t.most), Math.min(0.98, value + t.most)];
    add(iso3, SHORT, value, year, source_id, locator, 'estimated', 'm_short_of_money_link', guess + 'Between ' + percent(range[0]) + ' and ' + percent(range[1]), { note: 'Tried on ' + t.count + ' countries as if we did not know them: half are off by less than ' + (t.half * 100).toFixed(0) + ' points, nine in ten by less than ' + (t.most * 100).toFixed(0) });
    shares.set(iso3, { value, year, source_id });
  }
}
const filled = new Map([...shares].map(([c, x]) => [c, x.value]));
/** The others are only on the map. What similar countries are like isn't known of them, and neither is what follows from it. */
const simulated = new Set((await records('facts')).filter((r) => r.indicator === 'employment').map((r) => r.iso3));
for (const iso3 of places.filter((c) => !shares.has(c) && simulated.has(c))) {
  const { d, label } = donors(iso3, filled, meta);
  const value = median(d.map((x) => x.v));
  add(iso3, SHORT, value, 2024, 'wb_gdp_person_ppp', 'Median of ' + d.length + ' countries: ' + label, 'estimated', 'm_fill_median', 'Nobody publishes income per person or savings for this place', { note: 'No source has it' });
  shares.set(iso3, { value, year: 2024, source_id: 'wb_gdp_person_ppp' });
}
for (const iso3 of places.filter((c) => shares.has(c))) {
  const s = shares.get(iso3);
  for (const [kind, indicator, words] of [['home', 'short_of_money_owe_home_loans', 'home loans'], ['other', 'short_of_money_owe_other_loans', 'other loans'], ['income', 'short_of_money_part_of_income', 'income'], ['spending', 'short_of_money_part_of_spending', 'spending'], ['wealth', 'short_of_money_part_of_wealth', 'what households own']]) {
    if (direct.has(iso3)) {
      const x = direct.get(iso3);
      if (x.guessed === kind) {
        add(iso3, indicator, x[kind], x.year, x.source_id, 'The middle of households_short_of_money and short_of_money_part_of_income of ' + iso3, 'estimated', 'm_short_of_money_loans', guess + 'Between ' + percent(x.income) + ' and ' + percent(x.households), { note: 'The table of the survey has no spending' });
        continue;
      }
      if (kind === 'spending') {
        const homeless = survey(americans, { ...american, spending: goods }).spending;
        add(iso3, indicator, x[kind], x.year, x.source_id, x.where + '; TOTSPENDNH + 12 x (RENT + MORTPAY)', 'measured', 'm_short_of_money', 'Counted by us, with rent and what is paid on home loans. Without homes it is ' + percent(homeless), { note: 'No second source read' });
        continue;
      }
      if (kind === 'wealth') {
        add(iso3, indicator, x[kind], x.year, x.source_id, x.where + '; owned: these and ' + (iso3 === 'USA' ? american.owned : MEXICAN).join(' + '), 'measured', 'm_short_of_money', 'Counted by us, before debts, without cars and furniture. They are ' + percent(x.households) + ' of households', { note: 'No second source read' });
        continue;
      }
      add(iso3, indicator, x[kind], x.year, x.source_id, x.where, 'measured', 'm_short_of_money', 'Counted by us. They are ' + percent(x.households) + ' of households', { note: 'No second source read' });
      continue;
    }
    const [least, most] = gap[kind];
    const at = (g) => below(scale(s.value) - g);
    add(iso3, indicator, at((least + most) / 2), s.year, s.source_id, 'households_short_of_money of ' + iso3 + ' (' + percent(s.value) + '), less the gap for ' + words + ' in the United States and Mexico', 'estimated', 'm_short_of_money_loans', guess + 'Between ' + percent(at(most)) + ' and ' + percent(at(least)) + ' if the share of households is right', { note: 'Only two surveys to learn from' });
  }
}

const table = (kind, header, rows) => writeTable('data/' + kind + '/' + OUT, header, rows);
table('facts', ['iso3', 'indicator', 'category', 'value', 'unit', 'year', 'source_id', 'locator', 'quality', 'method_id', 'note'], facts);
table('checks', ['iso3', 'indicator', 'category', 'check', 'second_source_id', 'second_value', 'second_year', 'difference_pct', 'result', 'checked_by', 'checked_on', 'note'], checks);
table('sources', ['source_id', 'title', 'publisher', 'url', 'accessed', 'licence'], [
  { source_id: 'fed_scf_2025', title: 'Survey of Consumer Finances 2025, summary extract of the public data', publisher: 'Board of Governors of the Federal Reserve System', url: 'https://www.federalreserve.gov/econres/scfindex.htm', accessed: today, licence: 'Public domain (US government work)' },
  { source_id: 'inegi_enfih', title: 'Encuesta Nacional sobre las Finanzas de los Hogares 2019 (household finances), open data', publisher: 'INEGI', url: 'https://www.inegi.org.mx/programas/enfih/2019/', accessed: today, licence: 'Términos de Libre Uso de la Información del INEGI: free reuse, also for money, with the source named' },
  { source_id: 'eurostat_silc_bill', title: 'Inability to face unexpected financial expenses', publisher: 'Eurostat', url: 'https://ec.europa.eu/eurostat/databrowser/view/ilc_mdes04', accessed: today, licence: 'Eurostat reuse policy: free with the source named' },
  { source_id: 'wb_gdp_person_ppp', title: 'GDP per person in prices that compare what money buys', publisher: 'World Bank', url: 'https://data.worldbank.org/indicator/NY.GDP.PCAP.PP.CD', accessed: today, licence: 'CC BY 4.0' },
  { source_id: 'kvw_2014', title: 'The Wealthy Hand-to-Mouth. G. Kaplan, G. L. Violante and J. Weidner, Brookings Papers on Economic Activity, Spring 2014', publisher: 'Brookings Institution', url: 'https://www.brookings.edu/wp-content/uploads/2016/07/2014a_Kaplan.pdf', accessed: today, licence: 'quoted for a finding; the authors keep all rights' },
]);
/** What people say they would spend out of 100 that come once and unexpectedly: for those short of money, or for the others. */
const windfall = (short) => {
  const group = americans.filter((r) => sum(r, american.money) < Number(r.INCOME) / 12 === short);
  return percent(group.reduce((a, r) => a + Number(r.WGT) * Number(r.MPSPEND), 0) / group.reduce((a, r) => a + Number(r.WGT), 0) / 100);
};
const g = (list) => list.map((v) => v.toFixed(2)).join(' and ');
table('methods', ['method_id', 'title', 'explanation', 'formula', 'inputs'], [
  { method_id: 'm_short_of_money', title: 'Who is short of money, counted in a survey', explanation: `A household is short of money when all it has in cash, in the bank, in shares and in bonds is less than one month of its own income before tax. Savings for a pension don't count, because one can't get at them at once. We count these households in the raw answers of a survey, each with its weight, and add up what they owe.

For the United States we add up income and spending in the same way.

What they own is all of the money above, savings for a pension, homes, land and businesses. Debts are not taken off, and cars and furniture are left out.

One answer in that survey is a warning, and a test for our engine. Asked what they would do with money that comes once and unexpectedly, those short of money would spend ${windfall(true)} of it, the others ${windfall(false)}. Theory says that who is short spends nearly all. No number of ours is made from this.

The poverty line would be another measure. Fewer people have less than a month at the poverty line. In the United States in 2022 they owed only about 12 to 14% of home loans. That is the least it can be, because who lacks a month at the poverty line nearly always lacks a month of their own income too.`, formula: 'share = weight of households with money < income / 12, over the weight of all; the same with what they owe, get, spend and own', inputs: 'households_short_of_money|short_of_money_owe_home_loans|short_of_money_owe_other_loans|short_of_money_part_of_income|short_of_money_part_of_spending|short_of_money_part_of_wealth' },
  { method_id: 'm_short_of_money_link', title: 'Who is short of money, from what is published', explanation: `The OECD counts people with less than three months at the poverty line in cash, deposits, shares and bonds. In the United States in 2022 ${percent(oecd.get('USA').value)} were below that and ${percent(us.households)} below a month of their own income. We take the same distance for the other countries of the OECD. One country to learn this from is thin, so the range is wide: from those who can't pay a month of basics up to the number of the OECD itself.

Where only Eurostat has asked, who can't pay a month of basics from their own money, we add the usual distance between the two. Tried on ${billTried.count} countries as if we didn't know them, half are off by less than ${(billTried.half * 100).toFixed(0)} points and nine in ten by less than ${(billTried.most * 100).toFixed(0)}.

Elsewhere we go by income per person: the poorer a country, the more people are short of money. Tried on ${incomeTried.count} countries, half are off by less than ${(incomeTried.half * 100).toFixed(0)} points and nine in ten by less than ${(incomeTried.most * 100).toFixed(0)}. Nearly all of these are rich countries, so for poor ones it is a rough guess.`, formula: 'scale(share) = scale(published share) + usual distance, on the scale of the normal curve', inputs: 'households_short_of_money|cannot_pay_a_month_of_basics' },
  { method_id: 'm_short_of_money_loans', title: 'Which part of loans, income, spending and wealth is theirs', explanation: `People who are short of money owe a bit less than their share of households. In the United States they are ${percent(usNow.households)} of households and owe ${percent(usNow.home)} of home loans and ${percent(usNow.other)} of other loans. In Mexico they are ${percent(direct.get('MEX').households)} and owe ${percent(direct.get('MEX').home)} and ${percent(direct.get('MEX').other)}. For other countries we take the middle of the two distances, and the two themselves as the range. We found no other country that publishes it.

They also earn and spend less than their share: ${percent(usNow.income)} of income and ${percent(usNow.spending)} of spending in the United States, and ${percent(mexico.income)} of income in Mexico, where nearly everyone is short of money. The survey of Mexico has no spending. Who is short of money puts less aside, so we take the middle between their part of income and of households. The other countries are again between the two.

They own the least of all: ${percent(usNow.wealth)} of what American households have, before debts, and ${percent(mexico.wealth)} in Mexico. The two are far apart, so for other countries the range is wide.`, formula: 'scale(their part) = scale(share of households) - distance, on the scale of the normal curve', inputs: 'households_short_of_money|short_of_money_owe_home_loans|short_of_money_owe_other_loans|short_of_money_part_of_income|short_of_money_part_of_spending|short_of_money_part_of_wealth' },
]);
const show = (c) => c + ' ' + ['households_short_of_money', 'short_of_money_owe_home_loans', 'short_of_money_owe_other_loans', 'short_of_money_part_of_income', 'short_of_money_part_of_spending', 'short_of_money_part_of_wealth', 'cannot_pay_a_month_of_basics'].map((i) => { const f = facts.find((x) => x.iso3 === c && x.indicator === i); return f ? percent(f.value) + (i === SHORT ? ' (' + f.note.replace('A guess. ', '') + ')' : '') : '-'; }).join(' / ');
console.log('link', link.toFixed(3), 'gaps home', g(gap.home), 'other', g(gap.other), 'income', g(gap.income), 'spending', g(gap.spending), 'wealth', g(gap.wealth), 'tried', billTried, incomeTried);
console.log(['USA', 'MEX', 'DEU', 'FRA', 'GBR', 'ITA', 'ESP', 'NLD', 'HRV', 'JPN', 'CAN', 'AUS', 'BRA', 'TUR', 'IND', 'CHN', 'ZAF', 'NGA', 'ROU', 'SWE', 'CHE', 'WLD'].map(show).join('\n'));
await save();
