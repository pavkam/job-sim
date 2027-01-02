// The list of limits on home loans that the European Systemic Risk Board keeps, without its descriptions.
//   node scripts/data/lib/download.mjs 'https://www.esrb.europa.eu/national_policy/shared/pdf/esrb.measures_overview_macroprudential_measures.xlsx' data/raw/mortgage/esrb.xlsx
//   node scripts/data/mortgage_register.mjs data/raw/mortgage/esrb.xlsx && npx prettier --write model/mortgageRules/register.ts
// Its terms: free use, if it appears accurately and the ESRB is named. https://www.esrb.europa.eu/home/disclaimer/html/index.en.html
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { readXlsx } from './lib/office.mjs';

const ISO = { Austria: 'AUT', Belgium: 'BEL', Bulgaria: 'BGR', Croatia: 'HRV', Cyprus: 'CYP', 'Czech Republic': 'CZE', Denmark: 'DNK', Estonia: 'EST', Finland: 'FIN', France: 'FRA', Greece: 'GRC', Hungary: 'HUN', Iceland: 'ISL', Ireland: 'IRL', Latvia: 'LVA', Liechtenstein: 'LIE', Lithuania: 'LTU', Luxembourg: 'LUX', Malta: 'MLT', Netherlands: 'NLD', Norway: 'NOR', Poland: 'POL', Portugal: 'PRT', Romania: 'ROU', Slovakia: 'SVK', Slovenia: 'SVN', Sweden: 'SWE', 'United Kingdom': 'GBR' };
const TEST = { 'Loan-to-value (LTV)': 'value', 'Debt-service-to-income (DSTI)': 'payment', 'Loan maturity': 'term', 'Stress test / sensitivity test': 'stress', 'Loan amortisation': 'repayment', DTI: 'debt', 'Loan-to-income (LTI)': 'income', 'Flexibility quota': 'allowance' };
const STATUS = { 'Is currently applicable': 'active', 'Not active': 'ended' };
const known = (list, name, what) => {
  if (!(name in list)) {
    throw new Error('Unknown ' + what + ': ' + name);
  }
  return list[name];
};
/** Days since the end of 1899, as the workbook counts them. */
const day = (cell) => (cell ? new Date(Date.UTC(1899, 11, 30) + Number(cell) * 86400000).toISOString().slice(0, 10) : '');

const [head, ...rows] = readXlsx(process.argv[2], 'xl/worksheets/sheet7.xml').filter((row) => row[1]);
if (head[0] !== 'Reference of measure' || head[10] !== 'Present status of measure') {
  throw new Error('This is another sheet, or its columns have moved');
}
const lines = rows.map((r) => [r[0], known(ISO, r[1], 'country'), known(TEST, r[4], 'test'), day(r[8]), day(r[9]), known(STATUS, r[10], 'status'), day(r[13])]);
const out = join(import.meta.dirname, '../../model/mortgageRules');
mkdirSync(out, { recursive: true });
writeFileSync(join(out, 'register.ts'), `/**
 * Limits on home loans on the list of the European Systemic Risk Board, edition of 5 June 2026, sheet BoBM from row 6 on, in its order.
 * Written by scripts/data/mortgage_register.mjs. Several lines can stand for one limit, and a line that is active there can be out of date.
 */
type Test = ${Object.values(TEST).map((t) => "'" + t + "'").join(' | ')};
/** Its reference, country, what it limits, from when it holds, when it was decided, whether the list calls it active, and when it ended. */
export type RegisterLine = readonly [string, string, Test, string, string, 'active' | 'ended', string];
export const REGISTER: readonly RegisterLine[] = ${JSON.stringify(lines)};
`);
console.log(lines.length + ' lines, ' + lines.filter((l) => l[5] === 'active').length + ' active');
