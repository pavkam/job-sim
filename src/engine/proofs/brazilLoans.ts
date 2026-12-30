/**
 * What running loans in Brazil really cost while the central bank's rate fell from 14.05 to 1.90%, October 2016 to December 2020,
 * against the rule for running loans (runningLoans.ts). A test, never a source: no fact and no number of the engine comes from here.
 * What the rule knows of Brazil's loans is from October 2026, so not from these years. That also means that it describes the loans of
 * another time. Single figures quoted from the time series of Banco Central do Brasil, read on 2026-12-30: 4189 (the bank's rate),
 * 25353 (paid on running loans by households), 25352 (by companies) and 27715 (on home loans), a share a year.
 */
import { factOf, type Country } from '../../contract';
import { loansOf } from '../model/loansHere';
import { beginRunningLoans } from '../model/runningLoans';

const REAL = [
  { month: 0, day: 'October 2016', bank: 0.1405, people: 0.2934, companies: 0.1682, homes: 0.0936 },
  { month: 14, day: 'December 2017', bank: 0.07, people: 0.2651, companies: 0.155, homes: 0.0932 },
  {
    month: 26,
    day: 'December 2018',
    bank: 0.064,
    people: 0.2545,
    companies: 0.1437,
    homes: 0.0907,
  },
  {
    month: 38,
    day: 'December 2019',
    bank: 0.0459,
    people: 0.2526,
    companies: 0.1363,
    homes: 0.088,
  },
  {
    month: 50,
    day: 'December 2020',
    bank: 0.019,
    people: 0.2128,
    companies: 0.1097,
    homes: 0.0842,
  },
] as const;

export interface LoansThen {
  readonly day: string;
  readonly who: 'people' | 'companies' | 'home loans';
  /** How far the rate paid on all their running loans stands from October 2016, by the rule and in reality. 0.01 is a point. */
  readonly engine: number;
  readonly real: number;
}

/** Between two dates the bank's rate is taken to move in a straight line, and everybody to expect that it stays where it is. */
export function brazilLoans(brazil: Country): LoansThen[] {
  const kinds = loansOf(brazil, 1).map(({ kind }) => kind);
  const [homeLoans, ofPeople, ofCompanies] = [
    [0],
    kinds.flatMap(({ owedBy }, k) => (owedBy === 'households' ? [k] : [])),
    kinds.flatMap(({ owedBy }, k) => (owedBy === 'companies' ? [k] : [])),
  ];
  const running = beginRunningLoans(kinds, []);
  const owed = kinds.map(({ owed0 }) => owed0);
  const weighsMore = (1 + (factOf(brazil, 'inflation_expected')?.value ?? 0)) ** (-1 / 12);
  const start = REAL[0];
  return REAL.slice(1).flatMap((date, i) => {
    const before = REAL[i]!;
    let byKind: readonly number[] = [];
    for (let month = before.month + 1; month <= date.month; month++) {
      const part = (month - before.month) / (date.month - before.month);
      const bankMoved = before.bank + (date.bank - before.bank) * part - start.bank;
      ({ byKind } = running.step({
        bankMoved,
        expectedMoved: () => bankMoved,
        weighsMore,
        owed,
        held: [],
      }));
    }
    const moved = (which: readonly number[]): number =>
      which.reduce((sum, k) => sum + byKind[k]!, 0) / which.reduce((sum, k) => sum + owed[k]!, 0);
    const { day } = date;
    return [
      { day, who: 'people', engine: moved(ofPeople), real: date.people - start.people },
      { day, who: 'companies', engine: moved(ofCompanies), real: date.companies - start.companies },
      { day, who: 'home loans', engine: moved(homeLoans), real: date.homes - start.homes },
    ] as const;
  });
}
