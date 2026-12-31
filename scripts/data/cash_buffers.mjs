// How long the cash of small companies lasts, by kind of business: the share with less than a month's worth, the share with three months or more, and the middle.
// Run: node scripts/data/cash_buffers.mjs (RESUME=1 reuses the downloads in data/raw/cash_buffers)
import { mkdirSync } from 'node:fs';
import { quote } from './lib/csv.mjs';
import { existsSync, readFileSync, readTable, save, writeFileSync } from './lib/tables.mjs';
import { curl } from './lib/download.mjs';
import { readXlsx } from './lib/office.mjs';

const READ = '2026-12-30';
const WHO = 'researcher-2';
const RAW = 'data/raw/cash_buffers/';
const TOPIC = 'economy_cash_buffers';
mkdirSync(RAW, { recursive: true });
const get = (url, file) => {
  if (!(process.env.RESUME === '1' && existsSync(RAW + file))) {
    curl(['-sS', '-L', '--fail', '--max-time', '300', '-A', 'Mozilla/5.0 (data research)', '-o', RAW + file, url]);
  }
  return RAW + file;
};
const round = (x, n = 3) => Number(x.toPrecision(n));
const sum = (list) => list.reduce((a, b) => a + b, 0);

// ---- Small Business Pulse Survey, by branch and week. One of the file names has a misprint, which is theirs
const PULSE = 'https://portal.census.gov/pulse/data/downloads/';
const LAST = { 64: '14Feb22_20Feb22', 65: '21Feb22_27Feb22', 66: '28Feb22_06Mar22', 67: '07Mar22_13Mar22', 68: '14Mar22_20Mar22', 69: '21Mar22_27Mar22', 70: '28Mar22_03Apr22', 71: '04Apr22_010Apr22', 72: '11Apr22_17Apr22' };
const EARLIER = { 10: '09Aug20_15Aug20', 14: '06Sep20_12Sep20', 18: '04Oct20_12Oct20' };
const answersOf = (week, dates) => {
  const branches = {};
  for (const [branch, , question, , answer, percent] of readXlsx(get(PULSE + week + '/naics3_' + dates + '.xlsx', 'naics3_' + week + '.xlsx')).slice(1)) {
    if (/cash on hand/i.test(question) && /%/.test(percent)) {
      (branches[branch] ??= {})[/^3 or more/.test(answer) ? 'long' : /^1-2 months/.test(answer) ? 'middle' : /know/.test(answer) ? 'unknown' : answer] = Number(percent.replace('%', '')) / 100;
    }
  }
  return branches;
};
/** By branch, of those who know: less than a month, and three months or more. Small cells are kept secret, so "less than a month" is what the others leave. */
const sharesOf = (weeks) => {
  const all = Object.entries(weeks).map(([week, dates]) => answersOf(week, dates));
  const found = {};
  for (const branch of new Set(all.flatMap((one) => Object.keys(one)))) {
    const full = all.map((one) => one[branch]).filter((a) => a && a.long !== undefined && a.middle !== undefined && a.unknown !== undefined);
    if (full.length >= Math.min(3, all.length)) {
      const known = sum(full.map((a) => 1 - a.unknown));
      found[branch] = { short: sum(full.map((a) => 1 - a.unknown - a.middle - a.long)) / known, long: sum(full.map((a) => a.long)) / known, weeks: full.length };
    }
  }
  return found;
};
const now = sharesOf(LAST);
const before = sharesOf(EARLIER);

// ---- How many companies each branch has, to put branches together
const firms = {};
for (const r of readTable(get('https://www2.census.gov/programs-surveys/bds/tables/time-series/2023/bds2023_vcn4.csv', 'bds2023_vcn4.csv'))) {
  if (r.year === '2022' && Number(r.firms) > 0) {
    firms[r.vcnaics4.slice(0, 3)] = (firms[r.vcnaics4.slice(0, 3)] ?? 0) + Number(r.firms);
  }
}
const KINDS = {
  mining: [211, 212, 213],
  mfg_food: [311, 312],
  mfg_light: [313, 314, 315, 316, 321, 322, 323, 337, 339],
  mfg_process: [324, 325, 326, 327],
  mfg_metal: [331, 332, 333],
  mfg_elec_veh: [334, 335, 336],
  utilities: [221, 562],
  construction: [236, 237, 238],
  wholesale: [423, 424, 425],
  retail: [441, 442, 443, 444, 445, 446, 447, 448, 451, 452, 453, 454],
  transport: [481, 483, 484, 485, 486, 487],
  logistics: [488, 492, 493],
  hotels: [721],
  food_service: [722],
  info_comms: [511, 512, 515, 517, 518, 519],
  banking: [522, 523],
  insurance: [524],
  real_estate: [531],
  legal_account: [541],
  prof_other: [541],
  admin_support: [532, 533, 561],
  education: [611],
  health: [621, 622],
  social_care: [623, 624],
  arts_sport: [711, 712, 713],
  // Without clubs and associations (813), which the survey leaves out.
  personal_household: [811, 812],
};
const LEAST_COVERED = 0.8;
const together = (shares, branches) => {
  const there = branches.filter((b) => shares[b] && firms[b]);
  const weight = sum(there.map((b) => firms[b]));
  if (weight < LEAST_COVERED * sum(branches.map((b) => firms[b] ?? 0)) || weight === 0) {
    return undefined;
  }
  const mean = (what) => sum(there.map((b) => shares[b][what] * firms[b])) / weight;
  return { short: mean('short'), long: mean('long'), there };
};
// The steps of the answers in months: four weeks, and half way between "1-2 months" and "3 or more".
const MONTH = 28 / (365.25 / 12);
const LONG = 2.5;
/** The middle company: on a line between the two steps, with months on a scale of ratios. */
const middleOf = ({ short, long }) => MONTH * (LONG / MONTH) ** ((0.5 - short) / (1 - long - short));

const facts = [];
const checks = [];
const shown = [];
const judge = (gap) => (Math.abs(gap) <= 25 ? 'agrees' : 'differs_open');
const NOTE = 'Companies at one place with under 500 employees, all costs of doing business, loans and state aid included';
// What a bank saw on the accounts of its small customers in 2015: days of outflows that the balance covers, the middle one.
const BANK = { food_service: [16, 'restaurants'], real_estate: [47, 'real estate'] };
for (const [kind, branches] of Object.entries(KINDS)) {
  const found = together(now, branches);
  if (!found) {
    shown.push(kind + ' left out');
    continue;
  }
  const old = together(before, branches);
  const shared = kind === 'legal_account' || kind === 'prof_other';
  const values = { cash_under_month: found.short, cash_over_quarter: found.long, cash_months: middleOf(found) };
  const olds = old && { cash_under_month: old.short, cash_over_quarter: old.long, cash_months: middleOf(old) };
  shown.push([kind.padEnd(18), ...Object.values(values).map((x) => x.toFixed(2)), '| 2020', ...Object.values(olds ?? {}).map((x) => x.toFixed(2)), '|', found.there.join(' ')].join(' '));
  for (const [id, value] of Object.entries(values)) {
    const guess = id === 'cash_months' || shared;
    facts.push(['USA', id, kind, round(value), id === 'cash_months' ? 'months' : 'share', 2022, 'census_sbps', 'naics3, 14 February to 17 April 2022, cash on hand, NAICS ' + found.there.join(' '), guess ? 'estimated' : 'measured', id === 'cash_months' ? 'm_cash_months' : 'm_cash_shares', NOTE + (shared ? '. The survey has one number for all professional services, which we use for each kind in it' : '')]);
    if (id === 'cash_months' && BANK[kind]) {
      const [days, who] = BANK[kind];
      const other = days / (365.25 / 12);
      const gap = (100 * (value - other)) / other;
      checks.push(['USA', id, kind, 'second_source', 'jpmc_buffer_days', round(other), round(gap), Math.abs(gap) <= 25 ? 'agrees' : 'differs_open', WHO, READ, days + ' days for ' + who + ', from the accounts of small customers of one bank, many without employees. Before the pandemic and its state aid', 2015, '']);
    } else if (olds) {
      const gap = (100 * (value - olds[id])) / olds[id];
      checks.push(['USA', id, kind, 'range', 'census_sbps', round(olds[id]), round(gap), judge(gap), WHO, READ, 'The same survey in three weeks of August to October 2020. Not an independent source', 2020, '']);
    } else {
      checks.push(['USA', id, kind, 'second_source', '', '', '', 'no_second_source', WHO, READ, 'Too many cells of 2020 are kept secret to compare with', '', '']);
    }
  }
}

const METHODS = [
  ['m_cash_shares', 'How long the cash of small companies lasts', "The US Census Bureau asked small companies how long the cash they have, loans and aid included, would cover their business. They could pick a step, from none to three months or more. The number is the share of those who knew, the mean of nine weeks in early 2022.\n\nSmall numbers are kept secret. So the share with less than a month is what remains when the longer steps are taken away. Where a kind has several branches, each counts by its number of companies.\n\nThis was after two years of pandemic, when many had state aid in the bank. In a normal year companies probably hold less.", 'companies that named the step / companies that knew', ''],
  ['m_cash_months', 'The middle company and its cash', "Half of the companies have more cash than this and half less.\n\nWe know which share has less than four weeks' worth and which has three months or more. We read the middle off a line between the two, with time on a scale of ratios, since going from one month to two matters as much as from two to four. The answers leave a gap between two months and three, and we set that step at two and a half.", 'line between the share under four weeks and the share over two and a half months, at one half', 'cash_under_month;cash_over_quarter'],
];
const FORMULAS = [
  ['m_cash_shares', 'c = \\dfrac{\\sum_t A_t}{\\sum_t (1 - U_t)}', 'c: share with cash for this long [cash_under_month] | A_t: share that named this step in week t | U_t: share that did not know', '', ''],
  ['m_cash_months', 'M = a \\left(\\dfrac{b}{a}\\right)^{\\frac{1/2 - s}{1 - l - s}}', 'M: months of the middle company [cash_months] | a: four weeks, in months | b: 2.5 months | s: share under a month [cash_under_month] | l: share with three months or more [cash_over_quarter]', '', ''],
];
const csv = (rows) => rows.map((r) => r.map((x) => quote(String(x))).join(',')).join('\n') + '\n';
const order = (rows) => rows.sort((a, b) => (a[1] + a[2] < b[1] + b[2] ? -1 : 1));
writeFileSync('data/facts/' + TOPIC + '.csv', csv([['iso3', 'indicator', 'category', 'value', 'unit', 'year', 'source_id', 'locator', 'quality', 'method_id', 'note'], ...order(facts)]));
writeFileSync('data/checks/' + TOPIC + '.csv', csv([['iso3', 'indicator', 'category', 'check', 'second_source_id', 'second_value', 'difference_pct', 'result', 'checked_by', 'checked_on', 'note', 'second_year', 'compared_value'], ...order(checks)]));
writeFileSync('data/methods/' + TOPIC + '.csv', csv([['method_id', 'title', 'explanation', 'formula', 'inputs'], ...METHODS]));
writeFileSync(
  'data/sources/' + TOPIC + '.csv',
  csv([
    ['source_id', 'title', 'publisher', 'url', 'accessed', 'licence'],
    ['census_sbps', 'Small Business Pulse Survey, by sub-sector, weeks of 2020 and 2022', 'U.S. Census Bureau', 'https://portal.census.gov/pulse/data/', READ, 'Public domain (US government)'],
    ['jpmc_buffer_days', 'Cash is King: Flows, Balances, and Buffer Days, 2016, PDF p. 17', 'JPMorgan Chase Institute', 'https://impact.jpmorganchase.com/content/dam/jpmc/jpmorgan-chase-and-co/documents/jpmc-institute-small-business-report.pdf', READ, 'All rights reserved. Single findings quoted, no table taken'],
  ]),
);
const have = readFileSync('data/formulas/methods.csv', 'utf8');
writeFileSync('data/formulas/methods.csv', have + (FORMULAS.some((m) => have.includes('\n' + m[0] + ',')) ? '' : csv(FORMULAS)));
console.log(facts.length, 'numbers', JSON.stringify(checks.reduce((all, c) => ({ ...all, [c[7]]: (all[c[7]] ?? 0) + 1 }), {})));
console.log(shown.join('\n'));
await save();
