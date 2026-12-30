/** Of the home loans that people already have at a rate that stays, the part that gets a new rate within a year. */
import { estimated, share } from '../../kit/number';
import * as method from '../../methods';
import * as from from '../../sources';
import type { ByCountry } from '../../kit/estimate';

export const homeLoansSetAnew = {
  USA: estimated(
    share(0.122),
    method.runningLoansUsa,
    from.fhfaNmdbRunning.at(
      'nmdb-new, National, All Mortgages, TOT_LOANAMT less PCT_ARM, VALUE2, 2025Q2 to 2026Q1, over TOT_UPB less both PCT_TERM_ARM of nmdb-outstanding',
      2026,
      'New loans with a rate that stays, 1656 billion dollars in four quarters, over the 11457 billion owed at such rates, 14.5%, less 2.2% that only made what is owed larger',
    ),
  ),
} satisfies ByCountry;
