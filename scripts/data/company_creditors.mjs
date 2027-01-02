/**
 * Who companies owe their loans and bonds to, from one set of accounts: Eurostat's quarterly balance sheets at the end of 2024 and 2025.
 * Writes model/companyCreditors.json, in millions of euros as published. See docs/model/company-creditors.md.
 * Save these first with scripts/data/lib/download.mjs in data/raw/creditors/: liab.json, claims.json, direct.json and annual.json. Their
 * addresses are in docs/research/creditors_abroad.md.
 * Run: node scripts/data/company_creditors.mjs
 */
import { readFileSync, writeFileSync } from 'node:fs';
import { reader } from './lib/spendingDraws.mjs';

const ISO2 = { BE: 'BEL', BG: 'BGR', CZ: 'CZE', DK: 'DNK', DE: 'DEU', EE: 'EST', IE: 'IRL', EL: 'GRC', ES: 'ESP', FR: 'FRA', HR: 'HRV', IT: 'ITA', CY: 'CYP', LV: 'LVA', LT: 'LTU', LU: 'LUX', HU: 'HUN', MT: 'MLT', NL: 'NLD', AT: 'AUT', PL: 'POL', PT: 'PRT', RO: 'ROU', SI: 'SVN', SK: 'SVK', FI: 'FIN', SE: 'SWE' };
const table = name => JSON.parse(readFileSync('data/raw/creditors/' + name + '.json', 'utf8'));
/** Codes with a single entry need not be named: there is nothing to choose. */
function lookUp(name) {
  const own = table(name);
  const read = reader(own);
  const only = Object.fromEntries(
    own.id.filter((_, i) => own.size[i] === 1).map(d => [d, Object.keys(own.dimension[d].category.index)[0]]),
  );
  return codes => read({ ...only, ...codes });
}
const [owed, claims, direct, annual] = ['liab', 'claims', 'direct', 'annual'].map(lookUp);
const rows = [];
for (const [geo, iso3] of Object.entries(ISO2)) {
  for (const year of ['2024', '2025']) {
    const at = { geo, time: year + '-Q4' };
    const of = na_item => ({
      owed: owed({ ...at, na_item }),
      residents: claims({ ...at, na_item, sector: 'S1' }),
      monetary: claims({ ...at, na_item, sector: 'S121_S122_S123' }),
      annual: annual({ geo, time: year, na_item }),
    });
    const row = { iso3, year: Number(year), loans: of('F4'), bonds: { ...of('F3'), abroad: direct({ ...at, na_item: 'F3', sector2: 'S2' }) } };
    if (![...Object.values(row.loans), ...Object.values(row.bonds)].every(Number.isFinite)) {
      throw new Error(iso3 + ' ' + year + ': a cell is missing ' + JSON.stringify(row));
    }
    rows.push(row);
  }
}
writeFileSync(
  'model/companyCreditors.json',
  JSON.stringify(
    {
      from: [
        { source: 'eurostat_company_creditors', tables: ['nasq_10_f_bs', 'nasq_10_f_cp', 'nasa_10_f_bs'], read: '2027-01-02' },
      ],
      unit: 'million euros',
      sector: 'S11, not consolidated',
      rows,
    },
    undefined,
    2,
  ) + '\n',
);
console.log(rows.length + ' country-years');
