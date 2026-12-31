// Taxes by kind and in all, a second look by somebody who had not entered them, for the countries whose taxes come from the OECD. Its table was read
// again, and each kind's part of all taxes and the total worked out from the words of the method. The IMF's income of the state in the same part and year
// is taken as the record gives it, since the IMF's site can't be read by programs now. So this doesn't check that number.
// Run: node scripts/data/check_state_taxes.mjs (RESUME=1 reuses the download in data/raw/check_state_taxes, DRY=1 writes nothing)
import { existsSync, mkdirSync, readFileSync } from 'node:fs';
import { keep, records } from '../world/records.mjs';
import { parseLine } from './lib/csv.mjs';
import { curl } from './lib/download.mjs';

const WHO = 'researcher-2';
const READ = '2026-12-31';
const RAW = 'data/raw/check_state_taxes/';
const FILE = RAW + 'oecd_global_revenue.csv';
mkdirSync(RAW, { recursive: true });
if (!(process.env.RESUME === '1' && existsSync(FILE))) {
  const url = 'https://sdmx.oecd.org/public/rest/data/OECD.CTP.TPS,DSD_REV_COMP_GLOBAL@DF_RSGLOBAL,/all?startPeriod=2015&dimensionAtObservation=AllDimensions&format=csvfile';
  curl(['-g', '-sS', '-L', '--fail', '--retry', '3', '--max-time', '400', '-o', FILE, url]);
}
const [head, ...lines] = readFileSync(FILE, 'utf8').trim().split(/\r?\n/).map(parseLine);
const [place, sector, heading, detail, unit, year, amount] = ['REF_AREA', 'SECTOR', 'STANDARD_REVENUE', 'CTRY_SPECIFIC_REVENUE', 'UNIT_MEASURE', 'TIME_PERIOD', 'OBS_VALUE'].map((name) => head.indexOf(name));
/** country/part of the state/year -> heading of the OECD -> money of the country, and all taxes in percent of GDP */
const taxes = new Map();
const percent = new Map();
for (const cells of lines) {
  const id = [cells[place], cells[sector], cells[year]].join('/');
  if (cells[detail] !== '_T' || cells[amount] === '') {
    continue;
  }
  if (cells[unit] === 'XDC') {
    (taxes.get(id) ?? taxes.set(id, {}).get(id))[cells[heading]] = Number(cells[amount]);
  } else if (cells[unit] === 'PT_B1GQ' && cells[heading] === '_T') {
    percent.set(id, Number(cells[amount]));
  }
}
/** Headings of the OECD: 1100 people's income, 1200 company profits, 1300 either, 2000 social, 3000 payroll, 4000 property, 5000 goods, 5123 and 5124 at the border, 6000 other. */
function kindsOf(money) {
  const of = (...names) => names.reduce((all, name) => all + (money['T_' + name] ?? 0), 0);
  const border = of(5123, 5124);
  const unsplit = money.T_1100 === undefined && money.T_1200 === undefined && money.T_1300 === undefined ? of(1000) : 0;
  return { income: of(1100), profit: of(1200), social: of(2000), property: of(4000), trade: border, consumption: of(5000) - border, other: of(1300, 3000, 6000) + unsplit };
}

/** What we found where the number is another one. */
const TWICE = 'Its income taxes are counted twice: the OECD gives them only undivided, and both the heading and its only part were added to the other taxes';
const WHY = { BWA: TWICE, PAK: TWICE, ECU: 'The OECD divides its income taxes between people and companies only in money, not in percent of GDP, and only the percentages were read' };

const facts = await records('facts');
const at = new Map(facts.filter(({ category }) => category === '').map((f) => [f.iso3 + '/' + f.indicator, f]));
const read = (iso3, indicator) => Number(at.get(iso3 + '/' + indicator)?.value);
const checks = [];
const tally = {};
for (const fact of facts.filter((f) => f.method_id === 'm_state_tax_coverage' && f.source_id === 'oecd_rs_global')) {
  const [, part, when] = /sector (S\d+), (\d{4}),/.exec(fact.locator);
  const id = [fact.iso3, part, when].join('/');
  const count = (tally[fact.indicator] ??= { all: 0, without: [], apart: [] });
  count.all += 1;
  const money = taxes.get(id) ?? {};
  if (Number(fact.value) === 0 && ['income', 'profit'].includes(fact.category) && money.T_1000 > 0 && !(money.T_1100 > 0 || money.T_1200 > 0)) {
    // Income taxes are there, but nobody says whose. A zero that means this is not confirmed
    count.unsplit = [...(count.unsplit ?? []), fact.iso3 + ' ' + fact.category];
    continue;
  }
  let again;
  if (fact.indicator === 'tax_revenue') {
    const income = Number(/G1 \d{4} \(([\d.]+)% of GDP\)/.exec(fact.locator)?.[1]);
    again = (percent.get(id) / income) * (read(fact.iso3, 'government_spending') + read(fact.iso3, 'government_balance'));
  } else if (taxes.has(id)) {
    const parts = kindsOf(taxes.get(id));
    again = (parts[fact.category] / Object.values(parts).reduce((all, one) => all + one, 0)) * read(fact.iso3, 'tax_revenue');
  }
  if (again === undefined || !Number.isFinite(again)) {
    count.without.push(fact.iso3);
    continue;
  }
  const value = Number(fact.value);
  // Room for the rounding of the percentages in the record: a thousandth of a percent of GDP, or 0.5%
  const agrees = Math.abs(again - value) <= Math.max(0.00001, 0.005 * Math.abs(value));
  if (!agrees) {
    count.apart.push([fact.iso3, fact.category, value, 'again', Number(again.toPrecision(5)), when].join(' '));
  }
  const how = fact.indicator === 'tax_revenue' ? "All taxes read again at the OECD, over the IMF's income of the state as the record gives it, which was not read again, times the state income we use" : "This kind's part of all taxes read again at the OECD, times all taxes as the record gives them";
  checks.push({
    iso3: fact.iso3, indicator: fact.indicator, category: fact.category, check: 'source_reread', second_source_id: 'oecd_rs_global', second_value: String(Number(again.toPrecision(5))), second_year: '', compared_value: '',
    difference_pct: value === 0 ? '' : ((100 * (again - value)) / value).toFixed(1), result: agrees ? 'agrees' : 'differs_open', checked_by: WHO, checked_on: READ, note: agrees ? how : (WHY[fact.iso3] ?? how),
  });
}
for (const [name, { all, without, apart, unsplit = [] }] of Object.entries(tally)) {
  console.log((unsplit.length > 0 ? 'A zero that only means undivided: ' + unsplit.join(', ') + '\n' : '') + name + ': ' + (all - without.length - apart.length - unsplit.length) + ' of ' + all + ' the same' + (without.length > 0 ? '; not found: ' + without.join(' ') : '') + (apart.length > 0 ? '\n  ' + apart.join('\n  ') : ''));
}
if (process.env.DRY !== '1') {
  await keep({ by: WHO, mine: () => false, checks });
}
