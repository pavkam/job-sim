/** From which pay on this step of the contributions of the company holds, against the average pay of a full-time employee. */
import { estimated, noneKnown, ratio } from '../../kit/number';
import { guesses } from '../../kit/series';
import { row } from '../../kit/table';
import * as method from '../../methods';
import * as note from '../../notes';
import * as from from '../../sources';
import type { ByCountry } from '../../kit/estimate';

const columns = ['s1', 's2', 's3', 's4', 's5', 's6'] as const;
const list = guesses(
  'ratio',
  from.oecdTaxSteps,
  'DSD_TAX_SSC@DF_SSC_EMPLOYER and DF_PIT_AV, {code}, {year}, over the average wage 108674',
  { error: noneKnown, note: note.companyContributionFrom2, method: method.taxStepsPaid },
);

export const companyPaysFrom = {
  AUS: list.of({ s1: 0 }, 2025),
  AUT: list.of({ s1: 0, s2: 1.33 }, 2025, {
    at: 'DSD_TAX_SSC@DF_SSC_EMPLOYER and DF_PIT_AV, AUT, 2025, over the average wage 63054',
  }),
  BEL: list.of({ s1: 0, s2: 0.67, s3: 1 }, 2025, {
    at: 'DSD_TAX_SSC@DF_SSC_EMPLOYER and DF_PIT_AV, BEL, 2025, over the average wage 62348',
  }),
  CAN: list.of({ s1: 0, s2: 0.67, s3: 1, s4: 1.33 }, 2025, {
    at: 'DSD_TAX_SSC@DF_SSC_EMPLOYER and DF_PIT_AV, CAN, 2025, over the average wage 92401',
  }),
  CHL: list.of({ s1: 0, s2: 0.67, s3: 1, s4: 1.33 }, 2025, {
    at: 'DSD_TAX_SSC@DF_SSC_EMPLOYER and DF_PIT_AV, CHL, 2025, over the average wage 14201852',
  }),
  CRI: list.of({ s1: 0 }, 2025, {
    at: 'DSD_TAX_SSC@DF_SSC_EMPLOYER and DF_PIT_AV, CRI, 2025, over the average wage 10340494',
  }),
  DNK: list.of({ s1: 0, s2: 0.67 }, 2025, {
    at: 'DSD_TAX_SSC@DF_SSC_EMPLOYER and DF_PIT_AV, DNK, 2025, over the average wage 537071',
  }),
  EST: list.of({ s1: 0 }, 2025, {
    at: 'DSD_TAX_SSC@DF_SSC_EMPLOYER and DF_PIT_AV, EST, 2025, over the average wage 25603',
  }),
  FRA: list.of(row(columns)([0, 0.67, 1, 1.33, 3.0741, 4.0988]), 2025, {
    at: 'DSD_TAX_SSC@DF_SSC_EMPLOYER and DF_PIT_AV, FRA, 2025, over the average wage 45964',
  }),
  IRL: list.of({ s1: 0, s2: 0.67, s3: 1, s4: 1.33 }, 2025, {
    at: 'DSD_TAX_SSC@DF_SSC_EMPLOYER and DF_PIT_AV, IRL, 2025, over the average wage 60258',
  }),
  KOR: list.of({ s1: 0, s2: 1, s3: 1.33, s4: 3.1024, s5: 55.9398 }, 2025, {
    at: 'DSD_TAX_SSC@DF_SSC_EMPLOYER and DF_PIT_AV, KOR, 2025, over the average wage 56749797',
  }),
  LTU: list.of({ s1: 0 }, 2025, {
    at: 'DSD_TAX_SSC@DF_SSC_EMPLOYER and DF_PIT_AV, LTU, 2025, over the average wage 28474',
  }),
  MEX: list.of({ s1: 0, s2: 0.67, s3: 4.7011 }, 2025, {
    at: 'DSD_TAX_SSC@DF_SSC_EMPLOYER and DF_PIT_AV, MEX, 2025, over the average wage 219608',
  }),
  NLD: list.of({ s1: 0, s2: 0.67, s3: 1, s4: 1.33 }, 2025, {
    at: 'DSD_TAX_SSC@DF_SSC_EMPLOYER and DF_PIT_AV, NLD, 2025, over the average wage 69028',
  }),
  POL: list.of({ s1: 0, s2: 2.4607 }, 2025, {
    at: 'DSD_TAX_SSC@DF_SSC_EMPLOYER and DF_PIT_AV, POL, 2025, over the average wage 105738',
  }),
  SVK: list.of({ s1: 0, s2: 9.6353 }, 2025, {
    at: 'DSD_TAX_SSC@DF_SSC_EMPLOYER and DF_PIT_AV, SVK, 2025, over the average wage 19590',
  }),
  ZAF: estimated(
    ratio({ s1: 0, s2: 0.604959 }),
    method.contributionSteps,
    from.taxGuideZaf.at(
      'Budget tax guide, unemployment insurance and skills development. Gazette 44641, notice 475(b), page 3. R17712 a month over R351336 a year',
      2025,
      'We assume an employer liable for the 1% skills levy. Small payrolls up to R500000 a year are exempt. Employer unemployment insurance is 1% up to R17712 a month.',
    ),
  ),
} satisfies ByCountry;
