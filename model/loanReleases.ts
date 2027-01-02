/**
 * Releases about home loans that say different things for one country, kept side by side with their dates. Nothing here is averaged over
 * time, and only one release at a time goes into the model. See docs/model/home-loan-numbers.md.
 */
import { count, measured, share, years, type Known } from './kit/number';
import * as from from './sources';

/** Slovenia's average loan over the value of the home, quarter by quarter. The bank says "approximately" each time. */
export interface RatioOfQuarter {
  readonly quarter: string;
  readonly toLiveIn: Known<'share'>;
  readonly secondHomes: Known<'share'>;
}
const slovenian = {
  end2024: from.bankaSlovenijeLoans2025.at('Text of the page', 2024),
  spring2025: from.bankaSlovenijeStability2025.at('Chapter 6, text on figure 6.3', 2025),
  spring2026: from.bankaSlovenijeStability2026.at('Chapter 5, text on table 5.2', 2026),
};
export const SLOVENIAN_RATIOS: readonly RatioOfQuarter[] = [
  {
    quarter: '2024Q4',
    toLiveIn: measured(share(0.67), slovenian.end2024),
    secondHomes: measured(share(0.58), slovenian.end2024),
  },
  {
    quarter: '2025Q2',
    toLiveIn: measured(share(0.65), slovenian.spring2025),
    secondHomes: measured(share(0.57), slovenian.spring2025),
  },
  {
    quarter: '2026Q2',
    toLiveIn: measured(share(0.63), slovenian.spring2026),
    secondHomes: measured(share(0.54), slovenian.spring2026),
  },
];

/** What one release says of a group of buyers in Ireland in 2025. */
export interface IrishGroup {
  readonly loans: Known<'count'>;
  readonly loanToValue: Known<'share'>;
  readonly years: Known<'years'>;
}
export interface IrishRelease {
  readonly id: 'tables' | 'workbook';
  readonly inTheModel: boolean;
  readonly first: IrishGroup;
  readonly again: IrishGroup;
}
const tables = {
  loans: from.centralBankIrelandLoans.at('New Mortgage Lending Overview, number of loans', 2025),
  means: from.centralBankIrelandLoans.at('Mean Loan Characteristics, FTB and SSB', 2025),
};
const workbook = {
  loans: from.centralBankIrelandWorkbook2025.at('New Lending Overview, D11, D16 and D21', 2025),
  first: from.centralBankIrelandWorkbook2025.at('Table 3, D8 and D11', 2025),
  again: from.centralBankIrelandWorkbook2025.at('Table 4, D8 and D11', 2025),
};
/** Both count the same loans. The tables are open data under CC BY 4.0, the workbook has more digits. */
export const IRISH_RELEASES: readonly IrishRelease[] = [
  {
    id: 'tables',
    inTheModel: true,
    first: {
      loans: measured(count(30472), tables.loans),
      loanToValue: measured(share(0.798), tables.means),
      years: measured(years(30), tables.means),
    },
    again: {
      loans: measured(count(13026), tables.loans),
      loanToValue: measured(share(0.6571), tables.means),
      years: measured(years(24), tables.means),
    },
  },
  {
    id: 'workbook',
    inTheModel: false,
    first: {
      loans: measured(count(30472), workbook.loans),
      loanToValue: measured(share(0.7984), workbook.first),
      years: measured(years(29.73), workbook.first),
    },
    again: {
      loans: measured(count(13026), workbook.loans),
      loanToValue: measured(share(0.65717487), workbook.again),
      years: measured(years(24.384536), workbook.again),
    },
  },
];
/** Homes to let, left out of both means. */
export const IRISH_LOANS_TO_LET = measured(count(871), workbook.loans);
