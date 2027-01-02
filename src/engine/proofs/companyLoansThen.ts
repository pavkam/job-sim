/**
 * What a loss of customers alone does to company loans. The observed charge-offs are held out
 * of the run. No parameter, opening loss or choice of rule comes from this comparison.
 */
import { factOf, type RunLost } from '../../contract';
import { countryIn, followDemand, History, withKindsOf } from '../compare';
import type { Library } from '../data/library';
import type { PackedKind } from '../files';

// Federal Reserve, all commercial banks, seasonally adjusted, Business loans (CI).
// Net of recoveries, annualised percent of average outstanding loans. Read 2027-01-01.
// https://www.federalreserve.gov/releases/chargeoff/chgallsa.htm
// scripts/data/bench_company_loans.mjs reads the four quarters and checks the dates.
const COMMERCIAL = [
  [0.37, 0.42, 0.46, 0.65],
  [0.71, 0.84, 1.03, 1.27],
  [1.94, 2.43, 2.57, 2.27],
  [2.1, 1.85, 1.71, 1.29],
  [1.17, 0.87, 0.74, 0.68],
  [0.57, 0.55, 0.48, 0.35],
] as const;
const BEFORE = 2007;
const THROUGH = 2012;

/** A simple mean of four annualised rates, in percent. */
export function chargedOff(year: number): number {
  const quarters = COMMERCIAL[year - BEFORE];
  if (!quarters) {
    throw new Error('No US company loan charge-offs for ' + year);
  }
  return quarters.reduce<number>((sum, rate) => sum + rate, 0) / quarters.length;
}

/** Dollars lost beyond the usual are monthly flows, including negative months.
 * The first cell is the opening position. `after` excludes the last month of the previous period.
 */
function total(values: Float64Array, after: number, through: number): number {
  if (through >= values.length || after < 0 || through <= after) {
    throw new Error('Incomplete period for company loans');
  }
  return values.subarray(after + 1, through + 1).reduce((sum, amount) => sum + amount, 0);
}

/** Losses in the bank book exclude landlords. The wider comparison includes every lender
 * and landlords once. Claims at places that disappear altogether are a separate upper end.
 */
export function companyLosses(lost: RunLost, after: number, through: number) {
  const { banks, others, onBuildings } = lost;
  if (!banks || !others || !onBuildings) {
    throw new Error('No company loss breakdown. Missing ' + lost.missing.join(', '));
  }
  const bank = total(banks, after, through);
  const all = bank + total(others, after, through) + total(onBuildings, after, through);
  return { bank, all };
}

export async function companyLoansThen(
  library: Library,
  kinds: readonly PackedKind[],
  iso3: 'USA' | 'ESP',
) {
  const [now, episodes, sources, effects] = await Promise.all([
    library.country(iso3),
    library.episodes(),
    library.sources(),
    library.effects(),
  ]);
  const history = new History(iso3, episodes, sources);
  const then = countryIn(now, BEFORE, history).country;
  const country = withKindsOf(then, BEFORE, kinds);
  const crisis = { iso3, from: BEFORE, to: THROUGH };
  const run = followDemand(country, crisis, history, effects, {
    newRules: { ownWork: 'nobody lays them off', closing: 'whole places' },
  });
  const lost = run.places?.lost;
  const debt = factOf(country, 'company_debt');
  const held = factOf(country, 'company_monetary_loan_share');
  const share =
    held && held.year === debt?.year
      ? { year: debt.year, value: debt.value * held.value }
      : undefined;
  const gdp = history.get('gdp', BEFORE);
  if (!lost || !share || !(share.value > 0) || !(gdp > 0)) {
    throw new Error('No opening company loan book or losses for ' + iso3);
  }
  // We have recent loan shares. Holding the opening book fixed keeps a shrinking
  // denominator from being counted as a loss. The Fed's denominator moves.
  const loans = share.value * gdp;
  const years = Array.from({ length: THROUGH - BEFORE }, (_, i) => {
    const year = BEFORE + i + 1;
    const { bank, all } = companyLosses(lost, 12 * i, 12 * (i + 1));
    return {
      year,
      bank,
      all,
      bankPoints: (100 * bank) / loans,
      ...(iso3 === 'USA' && { above2007: chargedOff(year) - chargedOff(BEFORE) }),
    };
  });
  // Banco de España, Economic Bulletin, November 2013, Table 1, pp. 21–24.
  // Non-financial companies, from the end of 2010 Q2 through 2012 Q4. A broad
  // reduction of the debt ratio, including transfers to Sareb. No bank loss rate.
  const acrossLenders = iso3 === 'ESP' ? (100 * companyLosses(lost, 30, 60).all) / gdp : undefined;
  return { years, loans, share, gdp, acrossLenders };
}
