// Which part of social care is child care, and which part of it the state pays. The United States alone; the world row is lent from them.
// See docs/research/child_care.md. Run: node scripts/data/child_care.mjs. It reads single files of 21 MB at most, line by line.
import { spawn } from 'node:child_process';
import { createReadStream, existsSync, mkdirSync } from 'node:fs';
import { createInterface } from 'node:readline';
import { keep } from '../world/records.mjs';
import { curl } from './lib/download.mjs';
import { readXlsx } from './lib/office.mjs';

const RAW = 'data/raw/child_care';
/** The day the files were fetched. It changes when they are fetched again, not when this runs again. */
const FETCHED = '2026-12-31';
const ME = 'researcher-1';
const CENSUS = 'https://www2.census.gov/programs-surveys';
const FILES = {
  'cbp23us.zip': `${CENSUS}/cbp/datasets/2023/cbp23us.zip`,
  'cbp22us.zip': `${CENSUS}/cbp/datasets/2022/cbp22us.zip`,
  'nes23.zip': `${CENSUS}/nonemployer-statistics/data/2023/NS2300NONEMP.zip`,
  'nes22.zip': `${CENSUS}/nonemployer-statistics/data/2022/NS2200NONEMP.zip`,
  'nes21.zip': `${CENSUS}/nonemployer-statistics/data/2021/NS2100NONEMP.zip`,
  'sas_Table2.xlsx': `${CENSUS}/sas/tables/time-series/sas-latest/Table2.xlsx`,
  'pf31.xlsx': 'https://webfs.oecd.org/Els-com/Family_Database/PF3_1_Public_spending_on_childcare_and_early_education.xlsx',
  // All annual series of the national accounts, 30 MB.
  'NipaDataA.txt': 'https://apps.bea.gov/national/Release/TXT/NipaDataA.txt',
};
mkdirSync(RAW, { recursive: true });
for (const [name, url] of Object.entries(FILES)) {
  if (!existsSync(`${RAW}/${name}`)) {
    curl(['-sS', '-f', '-L', '-m', '600', '-o', `${RAW}/${name}`, url]);
  }
}
const percent = share => `${(share * 100).toFixed(1)}%`;
const found = (value, what) => {
  if (!Number.isFinite(value)) {
    throw new Error(`${what} isn't where it was`);
  }
  return value;
};
const lines = input => createInterface({ input });
const zipped = name => lines(spawn('unzip', ['-p', `${RAW}/${name}`]).stdout);

/** Care homes, all of social assistance, and in it child care, in the American list of industries. */
const HOMES = '623';
const HELP = '624';
const CHILDREN = '6244';

/** Employees in March by industry, all legal forms. */
async function employees(name) {
  const of = {};
  for await (const line of zipped(name)) {
    const [, industry, form, , count] = line.replaceAll('"', '').split(',');
    if (form === '-') {
      of[industry.replace(/\/+$/, '')] = Number(count);
    }
  }
  return [HOMES, HELP, CHILDREN].map(one => found(of[one], `${one} in ${name}`));
}
/** Businesses without employees and their sales in millions of dollars, the whole country and every size and form. */
async function alone(name) {
  const of = {};
  for await (const line of zipped(name)) {
    const cells = line.split('|');
    if (cells[6] === 'United States' && cells[11] === '001' && cells[13] === '001') {
      of[cells[8]] ??= { people: Number(cells[16]), sales: Number(cells[18]) / 1000 };
    }
  }
  return [HOMES, HELP, CHILDREN].map(one => ({ people: found(of[one]?.people, `${one} in ${name}`), sales: found(of[one]?.sales, `${one} in ${name}`) }));
}
/** Sales of businesses with employees, millions of dollars. The newest year stands first. */
const service = readXlsx(`${RAW}/sas_Table2.xlsx`, 'xl/worksheets/sheet2.xml');
const heads = service.find(row => row?.[0] === 'NAICS');
function sales(year) {
  const column = heads.indexOf(`${year} Estimate`);
  return [HOMES, HELP, CHILDREN].map(one =>
    found(Number(String(service.find(row => String(row?.[0]) === one && row[2] === 'Revenue' && row[3] === 'All Establishments')?.[column]).replaceAll(',', '')), `${one} in the services survey`),
  );
}
/** Millions of dollars in the national accounts. */
const accounts = {};
for await (const line of lines(createReadStream(`${RAW}/NipaDataA.txt`))) {
  const [, series, year, value] = /^(A191RC|DCHCRC|DNSCRC),(\d{4}),"?([\d,]+)/.exec(line) ?? [];
  if (series) {
    accounts[`${series} ${year}`] = Number(value.replaceAll(',', ''));
  }
}

async function jobs(year) {
  const [paid, own] = [await employees(`cbp${year}us.zip`), await alone(`nes${year}.zip`)];
  const all = paid.map((count, k) => count + own[k].people);
  return { paid, own, share: all[2] / (all[0] + all[1]), alone: own[2].people / all[2], aloneInCare: (own[0].people + own[1].people) / (all[0] + all[1]) };
}
const now = await jobs(23);
const before = await jobs(22);
async function sold(year) {
  const [large, small] = [sales(2000 + year), await alone(`nes${year}.zip`)];
  const all = large.map((amount, k) => amount + small[k].sales);
  return { children: all[2], share: all[2] / (all[0] + all[1]) };
}
const sold22 = await sold(22);
const sold21 = await sold(21);

/** What the state spends on child care, preschool left out, as a part of GDP. */
const oecd = readXlsx(`${RAW}/pf31.xlsx`, 'xl/worksheets/sheet1.xml').find(row => row?.includes('United States'));
const [early, forCare, preschool] = oecd.slice(oecd.indexOf('United States') + 1).map(Number);
if (Math.abs(early - forCare - preschool) > 0.001) {
  throw new Error('child care and preschool no longer add up in the table of the OECD');
}
const state = (forCare / 100) * found(accounts['A191RC 2021'], 'GDP');
const paysPart = state / sold21.children;
const bought = found(accounts['DCHCRC 2021'], 'child care') + found(accounts['DNSCRC 2021'], 'nursery schools');
/** Head Start, for poor families, as its budget for 2022 says. The OECD counts it as preschool, the list of industries as child care. */
const HEAD_START = 7_294.441266 + 3_352.71856;

const rows = [
  {
    indicator: 'child_care_part_of_care_jobs',
    value: now.share,
    year: 2023,
    source_id: 'census_cbp',
    locator: `cbp23us, 6244 over 623 and 624, employees in March: ${now.paid[2]} of ${now.paid[0] + now.paid[1]}. With NS2300NONEMP (census_nonemployer), businesses without employees: ${now.own[2].people} of ${now.own[0].people + now.own[1].people}`,
    note: `Of employees alone it is ${percent(now.paid[2] / (now.paid[0] + now.paid[1]))}. A business without employees counts as one person, though for some it is a job on the side`,
    check: { check: 'range', result: 'no_second_source', note: `The year before it was ${percent(before.share)} by the same count. The labour statistics office has another count, but its site refuses programs` },
  },
  {
    indicator: 'child_care_part_alone',
    value: now.alone,
    year: 2023,
    source_id: 'census_nonemployer',
    locator: `NS2300NONEMP, 6244, businesses without employees: ${now.own[2].people}, over these and the ${now.paid[2]} employees of 6244 in cbp23us (census_cbp)`,
    note: `In all of social care it is ${percent(now.aloneInCare)}. Each such business counts as one person, though for some it is a job on the side`,
    check: { check: 'range', result: 'no_second_source', note: `The year before it was ${percent(before.alone)} by the same count` },
  },
  {
    indicator: 'child_care_part_of_care_sales',
    value: sold22.share,
    year: 2022,
    source_id: 'census_sas_2022',
    locator: 'Table 2, 6244 over 623 and 624, Revenue, All Establishments, 2022. With NS2200NONEMP (census_nonemployer) for businesses without employees',
    note: `Child care pays less than care of the old, so it is a smaller part of sales than of people. A year before it was ${percent(sold21.share)}`,
    check: {
      check: 'second_source',
      second_source_id: 'bea_nipa_annual',
      second_value: ((accounts['DCHCRC 2022'] + accounts['DNSCRC 2022']) / 1000).toFixed(1),
      compared_value: (sold22.children / 1000).toFixed(1),
      difference_pct: ((sold22.children / (accounts['DCHCRC 2022'] + accounts['DNSCRC 2022']) - 1) * 100).toFixed(1),
      result: 'agrees',
      note: 'All child care sold in 2022, billions of dollars, against child care (DCHCRC) and day care and nursery schools (DNSCRC) in what households use by the national accounts',
    },
  },
  {
    indicator: 'child_care_paid_by_state',
    value: paysPart,
    year: 2021,
    source_id: 'oecd_family_pf31',
    locator: `Chart PF3.1.A, United States, Childcare: ${forCare.toFixed(4)}% of GDP. GDP from bea_nipa_annual (A191RC). Child care sold from census_sas_2022 (6244, 2021) and NS2100NONEMP (census_nonemployer)`,
    note: `${(state / 1000).toFixed(1)} of ${(sold21.children / 1000).toFixed(1)} billion dollars. The rest comes from parents and others. Help that comes as lower taxes isn't in it, and money of single states may be missing. With Head Start, which the OECD counts as preschool, it would be about ${percent((state + HEAD_START) / sold21.children)}. 2021 was a year of the pandemic`,
    check: {
      check: 'second_source',
      second_source_id: 'bea_nipa_annual',
      second_value: (bought / 1000).toFixed(1),
      compared_value: (sold21.children / 1000).toFixed(1),
      difference_pct: ((sold21.children / bought - 1) * 100).toFixed(1),
      result: 'agrees',
      note: 'Only what the part was taken from: all child care sold in 2021, billions of dollars, against the national accounts. For what the state pays we found no second figure of the same year',
    },
  },
];
/** What the state pays differs too much to be lent: a first look has it at about four fifths in the European Union. */
const ONLY_HERE = 'child_care_paid_by_state';
const facts = [];
const checks = [];
for (const { check, value, note, ...row } of rows) {
  const own = { category: '', unit: 'share', value: value.toPrecision(3) };
  const look = { indicator: row.indicator, category: '', checked_by: ME, checked_on: FETCHED };
  facts.push({ iso3: 'USA', ...own, ...row, quality: 'estimated', method_id: 'm_child_care', note });
  checks.push({ iso3: 'USA', ...look, ...check });
  if (row.indicator !== ONLY_HERE) {
    facts.push({ iso3: 'WLD', ...own, ...row, quality: 'estimated', method_id: 'm_child_care_lent', note: 'Lent from the United States, because no other country is worked out yet' });
    checks.push({ iso3: 'WLD', ...look, check: 'range', result: 'no_second_source', note: 'The figure of one country. Others can be far from it' });
  }
}
const indicators = rows.map(({ indicator }) => indicator);
await keep({
  by: ME,
  mine: ({ indicator }) => indicators.includes(indicator),
  facts,
  checks,
  sources: [
    { source_id: 'census_sas_2022', title: 'Service Annual Survey 2022, Table 2: revenue by industry', publisher: 'U.S. Census Bureau', url: FILES['sas_Table2.xlsx'], accessed: FETCHED, licence: 'Public domain (US government)' },
    { source_id: 'oecd_family_pf31', title: 'Family Database, PF3.1: public spending on childcare and early education', publisher: 'OECD', url: FILES['pf31.xlsx'], accessed: FETCHED, licence: 'CC BY 4.0' },
  ],
  methods: [
    {
      method_id: 'm_child_care',
      title: 'How much of social care is child care, and how much of it the state pays',
      explanation:
        'Our kind of business "social care" holds care homes, help for old and disabled people, and child care together. They live by different rules: who needs a place for a child depends on whether the parents work.\n\nPeople\nWe take the employees that businesses report for child care, and those of all social care. To both we add the businesses without employees, each as one person. Many people look after children at home and work for themselves. Their part of all who look after children is a figure of its own: who works alone can’t be let go, but earns less.\n\nSales\nThe same with what these businesses take in.\n\nWho pays\nThe OECD publishes what the state spends on child care, apart from preschool, as a part of GDP. We turn it into dollars and divide by all child care that is sold in the same year.\n\nPreschool classes in schools belong to education and are left out.',
      formula: 'part of people = child care (employees + alone) / social care (employees + alone); part alone = child care alone / child care (employees + alone); paid by state = spending on child care of GDP x GDP / child care sold',
      inputs: indicators.join('|'),
    },
    {
      method_id: 'm_child_care_lent',
      title: 'Child care in countries where we have no figure of our own',
      explanation:
        'So far we worked these figures out for the United States alone. Every other country borrows them until it has its own.\n\nThis can be far off, as poor and rich countries look after children in different ways.\n\nWhat the state pays is not borrowed. A first look at figures of Eurostat says that it pays about four fifths of child care in the European Union, though preschool may be in that. In the United States it is about a quarter.',
      formula: 'value = value of the United States',
      inputs: indicators.filter(one => one !== ONLY_HERE).join('|'),
    },
  ],
  formulas: [
    { method_id: 'm_child_care', formula_tex: String.raw`c = \dfrac{e_c + a_c}{e_s + a_s}, \quad p = \dfrac{g \, Y}{S}`, where: 'c: part of social care that is child care | e: employees, or sales of businesses that have some | a: the same for businesses without employees | p: part that the state pays | g: public spending on child care, of GDP | Y: GDP | S: child care sold', numbers_tex: '', values: '' },
    { method_id: 'm_child_care_lent', formula_tex: String.raw`x = x_{\text{USA}}`, where: 'x: the figure of any other country | x_USA: the figure of the United States', numbers_tex: '', values: '' },
  ],
});
for (const { iso3, indicator, value, note } of facts) {
  console.log(iso3, indicator, value, note);
}
