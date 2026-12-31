// Loans that people already have in the United States, and home loans in the United Kingdom: how much moves with the bank's rate and
// how fast the rest gets a new one. See docs/research/running_loans.md.
// Run: node scripts/data/running_loans_usa.mjs. Writes data/{facts,checks,sources,methods}/economy_running_loans_usa.csv.
import { spawn } from 'node:child_process';
import { mkdirSync } from 'node:fs';
import { createInterface } from 'node:readline';
import { parseLine } from './lib/csv.mjs';
import { curl } from './lib/download.mjs';
import { readFileSync, save, writeTable } from './lib/tables.mjs';

const RAW = 'data/raw/running_loans';
const OUT = 'economy_running_loans_usa.csv';
const today = new Date().toISOString().slice(0, 10);
mkdirSync(RAW, { recursive: true });
const load = (name, url) => {
  curl(['-sSL', '--fail', '-m', '600', '-o', RAW + '/' + name, url]);
  return RAW + '/' + name;
};
const percent = (v) => (v * 100).toFixed(1) + '%';

// 1. Home loans: all first loans on homes, from the National Mortgage Database. VALUE2 is weighted by money
const NMDB = 'https://www.fhfa.gov/document/d/nmdb/nmdb-';
const national = async (zip) => {
  const quarters = new Map();
  let names;
  for await (const line of createInterface({ input: spawn('unzip', ['-p', zip]).stdout })) {
    if (!names) {
      names = parseLine(line.replace(/^\uFEFF/, ''));
      continue;
    }
    if (!line.includes('National') || !line.includes('All Mortgages')) {
      continue;
    }
    const cells = parseLine(line);
    const cell = (name) => cells[names.indexOf(name)];
    if (cell('GEOLEVEL') === 'National' && cell('MARKET') === 'All Mortgages') {
      const quarter = quarters.get(cell('PERIOD')) ?? quarters.set(cell('PERIOD'), {}).get(cell('PERIOD'));
      quarter[cell('SERIESID')] = Number(cell('VALUE2'));
    }
  }
  return quarters;
};
const FILE = 'mortgage-statistics-national-census-areas-quarterly.zip';
const owed = await national(load('nmdb_owed.zip', NMDB + 'outstanding-' + FILE));
const signed = await national(load('nmdb_new.zip', NMDB + 'new-' + FILE));
const lastOwed = [...owed.keys()].sort().at(-1);
const now = owed.get(lastOwed);
/** Loans whose rate can move, by age. They can start with some years at a fixed rate, so only the old ones count. */
const old = now.PCT_TERM_ARM_5PL / 100;
const young = now.PCT_TERM_ARM_1_4 / 100;
const year = [...signed.keys()].sort().slice(-4);
const newFixed = year.reduce((a, q) => a + (signed.get(q).TOT_LOANAMT / 1000) * (1 - signed.get(q).PCT_ARM / 100), 0);
const middle = year.map((q) => owed.get(q)).reduce((a, q) => a + (q.TOT_UPB * (1 - (q.PCT_TERM_ARM_1_4 + q.PCT_TERM_ARM_5PL) / 100)) / 4, 0);
const fixedOwed = (q) => owed.get(q).TOT_UPB * (1 - (owed.get(q).PCT_TERM_ARM_1_4 + owed.get(q).PCT_TERM_ARM_5PL) / 100);
/** The quarter before the four, so that the growth is over the same year as the new loans. */
const before = [...owed.keys()].sort().filter((q) => q < year[0]).at(-1);
const grew = fixedOwed(year.at(-1)) / fixedOwed(before) - 1;
/** Loans on top of the old ones, as a part of what is owed now. */
const more = grew / (1 + grew);
const allNew = newFixed / middle;
const anew = allNew - more;

// 2. Cards and all other loans that aren't for homes, billions of dollars, from the consumer credit release of the Federal Reserve
const page = readFileSync(load('fed_g19.htm', 'https://www.federalreserve.gov/releases/g19/current/default.htm'), 'utf8').replace(/<[^>]+>/g, ' ').replace(/&nbsp;/g, ' ').replace(/\s+/g, ' ');
const levels = /Revolving ((?:\d,\d{3}\.\d ?r? ){10,13})Nonrevolving \d? ?((?:\d,\d{3}\.\d ?r? ){10,13})/.exec(page);
if (!levels) {
  throw new Error('The table of the Federal Reserve has changed');
}
const last = (text) => Number(text.trim().split(/\s+/).filter((x) => x !== 'r').at(-1).replace(',', ''));
const cards = last(levels[1]);
const others = last(levels[2]);
/** "93 percent of credit card mail offerings in 2025 were for variable-rate cards" (Report to the Congress, December 2026, p. 8). */
const CARDS_MOVE = 0.93;
const homes = now.TOT_UPB;
const all = homes + cards + others;
const part = (homesMove) => (homes * homesMove + cards * CARDS_MOVE) / all;

const facts = [];
const checks = [];
const add = (iso3, indicator, value, source_id, locator, quality, method_id, note, check) => {
  facts.push({ iso3, indicator, category: '', value: value.toPrecision(3), unit: 'share', year: '2026', source_id, locator, quality, method_id, note });
  checks.push({ iso3, indicator, category: '', check: 'range', result: 'no_second_source', checked_by: 'researcher-1', checked_on: today, ...check });
};
const T = 'nmdb-outstanding, National, All Mortgages, VALUE2, ' + lastOwed + ': ';
add('USA', 'home_loans_owed_moving_rate', old, 'fhfa_nmdb_running', T + 'PCT_TERM_ARM_5PL', 'measured', 'm_running_loans_usa', 'Loans with a rate that can move, made more than four years ago. Another ' + percent(young) + ' was made later and may still have the fixed rate of its first years. Second loans on a home are left out', { note: 'At most ' + percent(old + young) + ', if all of them moved. No other publisher has it' });
add('USA', 'home_loans_set_anew', anew, 'fhfa_nmdb_running', 'nmdb-new, National, All Mortgages, TOT_LOANAMT less PCT_ARM, VALUE2, ' + year[0] + ' to ' + year.at(-1) + ', over TOT_UPB less both PCT_TERM_ARM of nmdb-outstanding', 'estimated', 'm_running_loans_usa', 'New loans with a rate that stays, ' + Math.round(newFixed) + ' billion dollars in four quarters, over the ' + Math.round(middle) + ' billion owed at such rates, ' + percent(allNew) + ', less ' + percent(more) + ' that only made what is owed larger', { note: 'People took new loans in place of old ones when rates fell, so in a year of rising rates it is lower' });
add('USA', 'household_loans_moving_rate', part(old), 'fed_g19', 'G.19, revolving and nonrevolving credit, seasonally adjusted, latest month; home loans from the National Mortgage Database, ' + lastOwed, 'estimated', 'm_running_loans_usa', percent((cards * CARDS_MOVE) / all) + ' is owed on cards, whose rate mostly moves. Loans for cars and studies count as fixed', { note: 'At most ' + percent(part(old + young)) + ' if all home loans with a rate that can move did so. Balances paid in full each month cost no interest and are in it' });
add('GBR', 'home_loans_owed_moving_rate', 1 - 0.888, 'fca_mlar', 'MLAR statistics, detailed tables, table 1.22 C: 88.8% of what was owed in 2026 Q3 had a fixed rate', 'measured', '', 'All home loans of regulated lenders without a fixed rate. A fixed rate there is agreed for some years, such as two or five, and then changes', { note: 'No second source read' });

writeTable('data/facts/' + OUT, ['iso3', 'indicator', 'category', 'value', 'unit', 'year', 'source_id', 'locator', 'quality', 'method_id', 'note'], facts);
writeTable('data/checks/' + OUT, ['iso3', 'indicator', 'category', 'check', 'second_source_id', 'second_value', 'difference_pct', 'result', 'checked_by', 'checked_on', 'note'], checks);
writeTable('data/sources/' + OUT, ['source_id', 'title', 'publisher', 'url', 'accessed', 'licence'], [
  { source_id: 'fhfa_nmdb_running', title: 'National Mortgage Database, home loans that are owed and new home loans, by quarter', publisher: 'U.S. Federal Housing Finance Agency', url: 'https://www.fhfa.gov/data/nmdb', accessed: today, licence: 'Public domain (work of the US government)' },
  { source_id: 'fed_g19', title: 'Consumer credit, monthly release', publisher: 'Board of Governors of the Federal Reserve System', url: 'https://www.federalreserve.gov/releases/g19/current/default.htm', accessed: today, licence: 'Public domain (US government work)' },
  { source_id: 'fed_card_report_2026', title: 'Report to the Congress on the profitability of credit card operations of depository institutions, December 2026', publisher: 'Board of Governors of the Federal Reserve System', url: 'https://www.federalreserve.gov/publications/files/ccprofit2026.pdf', accessed: today, licence: 'Public domain (US government work)' },
  { source_id: 'fca_mlar', title: 'Mortgage lenders and administrators statistics, detailed tables', publisher: 'Financial Conduct Authority and Bank of England', url: 'https://www.fca.org.uk/publication/data/mlar-statistics-detailed-long-run.xlsx', accessed: today, licence: 'quoted for a single figure; no statement of an open licence was found' },
]);
writeTable('data/methods/' + OUT, ['method_id', 'title', 'explanation', 'formula', 'inputs'], [
  { method_id: 'm_running_loans_usa', title: 'Which loans follow the bank’s rate in the United States', explanation: `Home loans: the database of the housing agency has one in twenty of all home loans. Few have a rate that can move, and such a loan can start with some years at a fixed rate. So we count the ones made more than four years ago.

Cards: the Federal Reserve writes that 93 percent of card offers by mail in 2025 had a rate that moves. We take that for all that is owed on cards. Loans for cars and studies count as fixed.

What gets a new rate in a year: the home loans signed in four quarters at a rate that stays, over all that is owed at such rates. Some of them only make what is owed larger. We take off by how much such loans grew in that year, so that what is left are old loans that got a new rate.`, formula: 'part that moves = (home loans x part that moves + cards x 0.93) / all; set anew = new fixed loans of a year / fixed loans owed - growth / (1 + growth)', inputs: 'home_loans_owed_moving_rate|home_loans_set_anew|household_loans_moving_rate' },
]);
console.log({ lastOwed, homes, cards, others, old, young, newFixed, middle, anew, year }, facts.map((f) => f.iso3 + ' ' + f.indicator + ' ' + f.value).join('\n'));
await save();
