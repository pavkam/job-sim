// Says beside the other taxes of a country how much of them is income tax that nobody assigns to people or companies. No amount changes.
// The published headings go to lib/tax/headings.json, which the tests read. Run it after state_taxes.mjs and undivided_taxes.mjs:
// node scripts/data/unassigned_income_tax.mjs, with RESUME=1 to read the last download again.
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { keep, records } from '../world/records.mjs';
import { curl } from './lib/download.mjs';
import { kindOf, worked } from './lib/tax/unassigned.ts';

const RAW = 'data/raw/taxes/';
const ME = 'job-shock-dev';
const URL = 'https://sdmx.oecd.org/public/rest/data/OECD.CTP.TPS,DSD_REV_COMP_GLOBAL@DF_RSGLOBAL,/all?startPeriod=2022&dimensionAtObservation=AllDimensions&format=csvfile';
mkdirSync(RAW, { recursive: true });
if (!(process.env.RESUME && existsSync(RAW + 'oecd.csv'))) {
  curl(['-g', '-fsSL', '--max-time', '500', '-o', RAW + 'oecd.csv', URL]);
}
const NAMES = { _T: 'all', T_1000: 'income', T_1100: 'people', T_1200: 'companies', T_1300: 'unassigned', T_3000: 'payrolls', T_6000: 'rest' };
const [head, ...lines] = readFileSync(RAW + 'oecd.csv', 'utf8').trim().split(/\r?\n/).map(line => line.split(','));
const [place, measure, sector, heading, detail, unit, when, value, power, currency] = [
  'REF_AREA', 'MEASURE', 'SECTOR', 'STANDARD_REVENUE', 'CTRY_SPECIFIC_REVENUE', 'UNIT_MEASURE', 'TIME_PERIOD', 'OBS_VALUE', 'UNIT_MULT', 'CURRENCY',
].map(name => head.indexOf(name));
const published = new Map();
for (const cells of lines) {
  // Percentages have gaps that the amounts in money don't have, as in Ecuador.
  if (cells[measure] === 'TAX_REV' && cells[detail] === '_T' && cells[unit] === 'XDC' && cells[value] !== '' && NAMES[cells[heading]]) {
    if (cells[power] !== '9') {
      throw new Error('Not in thousand millions: ' + cells.join());
    }
    const id = [cells[place], cells[sector], cells[when]].join('/');
    const row = published.get(id) ?? { iso3: cells[place], sector: cells[sector], year: Number(cells[when]), money: cells[currency] };
    published.set(id, { ...row, [NAMES[cells[heading]]]: Number(cells[value]) });
  }
}

const others = (await records('facts')).filter(({ indicator, category, source_id }) => indicator === 'tax_by_type' && category === 'other' && source_id === 'oecd_rs_global');
const headings = [];
const facts = [];
const clean = note => note.replace(/ ?Income tax without a known payer:.*$/, '');
const amount = (one, money) => (one >= 1 ? one.toFixed(2) + ' billion ' : one >= 0.001 ? (one * 1000).toFixed(1) + ' million ' : (one * 1e6).toFixed(1) + ' thousand ') + money;
for (const fact of others) {
  const found = /sector (S\d+), (\d{4}),/.exec(fact.locator);
  // Cuba's record comes from another table and names no year.
  const row = found && published.get([fact.iso3, found[1], found[2]].join('/'));
  if (!row) {
    console.log('No matching state and year: ' + fact.iso3);
    continue;
  }
  headings.push(row);
  const state = row.sector === 'S13' ? 'the whole state' : 'the central government';
  const numbers = worked(row);
  const words = numbers
    ? 'Income tax without a known payer: ' + amount(row.unassigned, row.money) + ' in ' + row.year + ' for ' + state + ', published by the OECD under heading 1300. That is ' + (100 * numbers.ofAll).toFixed(2) + '% of all taxes, by our calculation. ' +
      (numbers.other < numbers.ofAll ? 'Repayments and corrections (heading 6000) are below zero, so the amount here is smaller than that. ' : '') + 'Nobody says whether people or companies paid it, so it stays here'
    : kindOf(row) === 'adjustment'
      ? 'Income tax without a known payer: the OECD has a small correction below zero under heading 1300 for ' + row.year + ', no tax'
      : kindOf(row) === 'no row'
        ? 'Income tax without a known payer: the OECD has no row for it (heading 1300) for ' + row.year + ', which is not a zero'
        : '';
  const before = clean(fact.note);
  facts.push({ ...fact, note: [before, words].filter(Boolean).join(before && !before.endsWith('.') ? '. ' : ' ') });
}
headings.sort((a, b) => a.iso3.localeCompare(b.iso3));
const count = {};
for (const row of headings) {
  count[kindOf(row)] = (count[kindOf(row)] ?? 0) + 1;
}
console.log(count);
writeFileSync(
  'scripts/data/lib/tax/headings.json',
  '{\n  "source": "OECD Global Revenue Statistics, DF_RSGLOBAL, TAX_REV, XDC, thousand millions, CC BY 4.0",\n  "url": ' + JSON.stringify(URL) + ',\n  "read": "2027-01-02",\n  "rows": [\n' +
    headings.map(row => '    ' + JSON.stringify(row)).join(',\n') + '\n  ]\n}\n',
);
const ids = new Set(facts.map(({ iso3 }) => iso3));
if (process.env.DRY !== '1') {
  await keep({ by: ME, mine: row => row.indicator === 'tax_by_type' && row.category === 'other' && ids.has(row.iso3), facts });
}
