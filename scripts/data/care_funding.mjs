// What the state and its insurances pay of health and of care in the United States. See docs/research/care_providers.md.
// The seven services by payer go to lib/care/funding.json, which the tests read. Run: node scripts/data/care_funding.mjs, RESUME=1 reads the last download
import { execFileSync } from 'node:child_process';
import { existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { keep } from '../world/records.mjs';
import { curl } from './lib/download.mjs';
import { parseLine } from './lib/csv.mjs';
import { byState, LARGE, OTHERS, SERVICES, STATE } from './lib/care/funding.ts';

const ME = 'job-shock-dev';
const READ = '2027-01-02';
const FILE = 'data/raw/care/nhe.zip';
const URL = 'https://www.cms.gov/files/zip/national-health-expenditures-type-service-source-funds-cy-1960-2025.zip';
const PAYS = 'state_pays_with_insurance';
const YEAR = 2025;
mkdirSync('data/raw/care', { recursive: true });
if (!(process.env.RESUME && existsSync(FILE))) {
  curl(['-sS', '-f', '-L', '-m', '300', '-o', FILE, URL]);
}
const table = execFileSync('unzip', ['-p', FILE, 'NHE2025.csv'], { encoding: 'latin1', maxBuffer: 2 ** 24 }).split(/\r?\n/).filter(Boolean).map(line => parseLine(line).map(cell => cell.trim()));
const amounts = {};
for (const year of [YEAR - 1, YEAR]) {
  const at = table[1].indexOf(String(year));
  if (at < 1) {
    throw new Error('The table has no year ' + year);
  }
  const amount = row => Number(row[at].replaceAll(',', ''));
  amounts[year] = Object.fromEntries(Object.values(SERVICES).flat().map(title => {
    const from = table.findIndex(([name]) => name === title);
    if (from < 0) {
      throw new Error('The table has no ' + title);
    }
    const rest = table.slice(from + 1);
    const block = rest.slice(0, rest.findIndex(([name]) => /^Total /.test(name)));
    const payers = Object.fromEntries([...STATE, ...OTHERS].map(name => {
      const rows = block.filter(([one]) => one === name);
      if (rows.length !== 1) {
        throw new Error(title + ' has ' + rows.length + ' lines ' + name);
      }
      return [name, amount(rows[0])];
    }));
    return [title, { all: amount(table[from]), payers }];
  }));
}
writeFileSync('scripts/data/lib/care/funding.json', JSON.stringify({ source: 'CMS, National Health Expenditures by type of service and source of funds, millions of dollars, public domain', url: URL, read: READ, amounts }, null, 2) + '\n');
const percent = share => (100 * share).toFixed(2) + '%';
const facts = Object.entries(SERVICES).map(([category, titles]) => {
  const [now, before] = [YEAR, YEAR - 1].map(year => byState(titles.map(title => amounts[year][title])));
  const large = byState(titles.map(title => amounts[YEAR][title]), LARGE);
  console.log(category, now, before, large);
  return {
    iso3: 'USA', indicator: PAYS, category, value: now.share.toPrecision(3), unit: 'share', year: YEAR, source_id: 'cms_health_accounts',
    locator: 'Table by type of service and source of funds: ' + titles.map(title => title.replace(/^Total | Expenditures$/g, '')).join('; '),
    quality: 'measured', method_id: 'm_' + PAYS,
    note: (category === 'health' ? 'Medicines and devices that people buy in shops are left out. ' : 'People of every age, not only the old: care homes, homes for people with disabilities, schools, and care at home paid by Medicaid. Child care and social work are not in these accounts, and families pay most of child care themselves. Without the smaller programmes of the state it is ' + percent(large.share) + '. ') + 'The year before it was ' + percent(before.share),
  };
});
await keep({
  by: ME,
  mine: row => row.iso3 === 'USA' && row.indicator === PAYS,
  facts,
  checks: facts.map(({ category }) => ({
    iso3: 'USA', indicator: PAYS, category, check: 'total', second_source_id: '', second_value: '', difference_pct: '', result: 'agrees', checked_by: ME, checked_on: READ,
    note: 'What the state pays, added up, is all spending less what the five other payers give, within two million dollars for each service, in both years',
  })),
  sources: [{ source_id: 'cms_health_accounts', title: 'National health expenditures by type of service and source of funds, 1960 to 2025', publisher: 'U.S. Centers for Medicare & Medicaid Services', url: 'https://www.cms.gov/data-research/statistics-trends-and-reports/national-health-expenditure-data/historical', accessed: READ, licence: 'Public domain (the agency calls its site "a public domain web site")' }],
  methods: [{
    method_id: 'm_' + PAYS, title: 'What the state pays of health and care, its insurance included',
    explanation: 'Tables of who buys what count care as bought by households, even when a public insurance pays the bill. Here we count who pays.\n\nWe add up what Medicare, Medicaid, the insurance for children, the army, the office for veterans and smaller programmes of the state pay, and divide it by all that is spent. What people pay themselves, private insurance, employers and gifts are not the state.\n\nWhat to keep in mind\nThis is who pays in the end. It does not say that the state orders this care or runs the places that give it.',
    formula: 'share = what all public programmes pay / all that is spent', inputs: '',
  }],
});
