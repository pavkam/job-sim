/** Share of the unemployed who receive unemployment benefits. */
import { asEstimated, middle } from '../../kit/estimate';
import { estimated, share } from '../../kit/number';
import * as method from '../../methods';
import * as note from '../../notes';
import * as from from '../../sources';
import type { ByCountry } from '../../kit/estimate';

const americasHighIncome = asEstimated(
  middle('benefit_coverage', 'share', [''], (value, where) =>
    estimated(value, method.fillMedian, from.ourFill.at(where, 2025, note.benefitCoverage)),
  ),
);

export const benefitReaches = {
  CRI: americasHighIncome,
  FIN: estimated(
    share(0.6915),
    method.decemberInsurance,
    from.finUnemploymentYearbook2024.at(
      'Kela yearbook 2024, 122,512 earnings-related and 33,760 basic allowances at year-end. Statistics Finland, Labour Force Survey, December 2024, aged 15–74, 226,000 unemployed, survey margin ±22,000.',
      2024,
      'Insurance only. ILO figure 1.0000 (2019) also counts means-tested support; insurance ratio 0.6915. Excludes 176,133 on labour market subsidy. Year-end recipients and the December survey cover different populations.',
    ),
  ).between(
    { low: 0.6301, high: 0.766 },
    'Statistics Finland, Labour Force Survey, December 2024, aged 15–74, 226,000 unemployed, survey margin ±22,000. Only the sampling uncertainty in the denominator is included.',
  ),
  GUM: americasHighIncome,
  ISL: asEstimated(
    middle('benefit_coverage', 'share', [''], (value, where) =>
      estimated(
        value,
        method.fillMedian,
        from.ourFill.at(
          where,
          2025,
          'Insurance schedules reviewed in January 2027. Median of the listed countries at their recorded dates, with 2025 as reference year.',
        ),
      ),
    ),
  ),
  MAR: americasHighIncome,
  PYF: americasHighIncome,
  TKM: americasHighIncome,
  TWN: americasHighIncome,
} satisfies ByCountry;
