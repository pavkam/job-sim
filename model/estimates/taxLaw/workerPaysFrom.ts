/** From which pay on this step of the contributions of the worker holds, against the average pay of a full-time employee. */
import { estimated, noneKnown, ratio } from '../../kit/number';
import { guesses } from '../../kit/series';
import * as method from '../../methods';
import * as note from '../../notes';
import * as from from '../../sources';
import type { ByCountry } from '../../kit/estimate';

const list = guesses(
  'ratio',
  from.oecdTaxSteps,
  'DSD_TAX_SSC@DF_SSC_EMPLOYEE and DF_PIT_AV, {code}, {year}, over the average wage 63054',
  { error: noneKnown, note: note.workerContributionFrom2, method: method.taxStepsPaid },
);

export const workerPaysFrom = {
  AUT: list.of({ s1: 0, s2: 1.33 }, 2025),
  BEL: list.of({ s1: 0, s2: 0.67, s3: 1, s4: 1.33 }, 2025, {
    at: 'DSD_TAX_SSC@DF_SSC_EMPLOYEE and DF_PIT_AV, BEL, 2025, over the average wage 62348',
  }),
  CAN: list.of({ s1: 0, s2: 0.67, s3: 1 }, 2025, {
    at: 'DSD_TAX_SSC@DF_SSC_EMPLOYEE and DF_PIT_AV, CAN, 2025, over the average wage 92401',
  }),
  FIN: list.of({ s1: 0, s2: 0.67 }, 2025, {
    at: 'DSD_TAX_SSC@DF_SSC_EMPLOYEE and DF_PIT_AV, FIN, 2025, over the average wage 55462',
  }),
  IRL: list.of({ s1: 0 }, 2025, {
    at: 'DSD_TAX_SSC@DF_SSC_EMPLOYEE and DF_PIT_AV, IRL, 2025, over the average wage 60258',
  }),
  ISL: list.of({ s1: 0, s2: 0.67 }, 2025, {
    at: 'DSD_TAX_SSC@DF_SSC_EMPLOYEE and DF_PIT_AV, ISL, 2025, over the average wage 12433527',
  }),
  LTU: list.of({ s1: 0, s2: 4.4439 }, 2025, {
    at: 'DSD_TAX_SSC@DF_SSC_EMPLOYEE and DF_PIT_AV, LTU, 2025, over the average wage 28474',
  }),
  NLD: list.of({ s1: 0, s2: 0.67, s3: 1, s4: 1.33 }, 2025, {
    at: 'DSD_TAX_SSC@DF_SSC_EMPLOYEE and DF_PIT_AV, NLD, 2025, over the average wage 69028',
  }),
  NOR: list.of({ s1: 0 }, 2025, {
    at: 'DSD_TAX_SSC@DF_SSC_EMPLOYEE and DF_PIT_AV, NOR, 2025, over the average wage 801695',
  }),
  SVK: list.of({ s1: 0, s2: 9.6353 }, 2025, {
    at: 'DSD_TAX_SSC@DF_SSC_EMPLOYEE and DF_PIT_AV, SVK, 2025, over the average wage 19590',
  }),
  SVN: list.of({ s1: 0, s2: 0.67 }, 2025, {
    at: 'DSD_TAX_SSC@DF_SSC_EMPLOYEE and DF_PIT_AV, SVN, 2025, over the average wage 30135',
  }),
  ZAF: estimated(
    ratio({ s1: 0, s2: 0.604959 }),
    method.contributionSteps,
    from.taxGuideZaf.at(
      'Budget tax guide, unemployment insurance and skills development. Gazette 44641, notice 475(b), page 3. R17712 a month over R351336 a year',
      2025,
      'Unemployment insurance takes 1% up to R17712 each month. Pay is spread evenly over the year.',
    ),
  ),
} satisfies ByCountry;
