/** What the company pays on top of each further unit of pay. A last step at 0 is a ceiling. */
import { estimated, noneKnown, share } from '../../kit/number';
import { guesses } from '../../kit/series';
import { row } from '../../kit/table';
import * as method from '../../methods';
import * as note from '../../notes';
import * as from from '../../sources';
import type { ByCountry } from '../../kit/estimate';

const columns = ['s1', 's2', 's3', 's4', 's5', 's6'] as const;
const list = guesses(
  'share',
  from.oecdTaxSteps,
  'DSD_TAX_SSC@DF_SSC_EMPLOYER and DF_PIT_AV, {code}, {year}, over the average wage 108674',
  { error: noneKnown, note: note.companyContributionRate2, method: method.taxStepsPaid },
);

export const companyPays = {
  AUS: list.of({ s1: 0.0608 }, 2025),
  AUT: list.of({ s1: 0.2761, s2: 0.1298 }, 2025, {
    at: 'DSD_TAX_SSC@DF_SSC_EMPLOYER and DF_PIT_AV, AUT, 2025, over the average wage 63054',
  }),
  BEL: list.of({ s1: 0.2623, s2: 0.2922, s3: 0.2722 }, 2025, {
    at: 'DSD_TAX_SSC@DF_SSC_EMPLOYER and DF_PIT_AV, BEL, 2025, over the average wage 62348',
  }),
  CAN: list.of({ s1: 0.1108, s2: 0.0659, s3: 0.0293, s4: 0.0195 }, 2025, {
    at: 'DSD_TAX_SSC@DF_SSC_EMPLOYER and DF_PIT_AV, CAN, 2025, over the average wage 92401',
  }),
  CHL: list.of({ s1: 0.0037, s2: 0.0038, s3: 0.0037, s4: 0.0038 }, 2025, {
    at: 'DSD_TAX_SSC@DF_SSC_EMPLOYER and DF_PIT_AV, CHL, 2025, over the average wage 14201852',
  }),
  CRI: list.of({ s1: 0.2462 }, 2025, {
    at: 'DSD_TAX_SSC@DF_SSC_EMPLOYER and DF_PIT_AV, CRI, 2025, over the average wage 10340494',
  }),
  DNK: list.of({ s1: 0.01, s2: 0 }, 2025, {
    at: 'DSD_TAX_SSC@DF_SSC_EMPLOYER and DF_PIT_AV, DNK, 2025, over the average wage 537071',
  }),
  EST: list.of({ s1: 0.338 }, 2025, {
    at: 'DSD_TAX_SSC@DF_SSC_EMPLOYER and DF_PIT_AV, EST, 2025, over the average wage 25603',
  }),
  FRA: list.of(row(columns)([0.297, 0.4984, 0.6138, 0.5141, 0.3671, 0.3242]), 2025, {
    at: 'DSD_TAX_SSC@DF_SSC_EMPLOYER and DF_PIT_AV, FRA, 2025, over the average wage 45964',
  }),
  IRL: list.of({ s1: 0.1118, s2: 0.1117, s3: 0.1118, s4: 0.1117 }, 2025, {
    at: 'DSD_TAX_SSC@DF_SSC_EMPLOYER and DF_PIT_AV, IRL, 2025, over the average wage 60258',
  }),
  KOR: list.of({ s1: 0.1106, s2: 0.1101, s3: 0.0656, s4: 0.0206, s5: 0 }, 2025, {
    at: 'DSD_TAX_SSC@DF_SSC_EMPLOYER and DF_PIT_AV, KOR, 2025, over the average wage 56749797',
  }),
  LTU: list.of({ s1: 0.0179 }, 2025, {
    at: 'DSD_TAX_SSC@DF_SSC_EMPLOYER and DF_PIT_AV, LTU, 2025, over the average wage 28474',
  }),
  MEX: list.of({ s1: 0.124, s2: 0.076, s3: 0 }, 2025, {
    at: 'DSD_TAX_SSC@DF_SSC_EMPLOYER and DF_PIT_AV, MEX, 2025, over the average wage 219608',
  }),
  NLD: list.of({ s1: 0.1271, s2: 0.1239, s3: 0.058, s4: 0 }, 2025, {
    at: 'DSD_TAX_SSC@DF_SSC_EMPLOYER and DF_PIT_AV, NLD, 2025, over the average wage 69028',
  }),
  POL: list.of({ s1: 0.163, s2: 0.0369 }, 2025, {
    at: 'DSD_TAX_SSC@DF_SSC_EMPLOYER and DF_PIT_AV, POL, 2025, over the average wage 105738',
  }),
  SVK: list.of({ s1: 0.322, s2: 0.118 }, 2025, {
    at: 'DSD_TAX_SSC@DF_SSC_EMPLOYER and DF_PIT_AV, SVK, 2025, over the average wage 19590',
  }),
  ZAF: estimated(
    share({ s1: 0.02, s2: 0.01 }),
    method.contributionSteps,
    from.taxGuideZaf.at(
      'Budget tax guide, unemployment insurance and skills development. Gazette 44641, notice 475(b), page 3. R17712 a month over R351336 a year',
      2025,
      'We assume an employer liable for the 1% skills levy. Small payrolls up to R500000 a year are exempt. Employer unemployment insurance is 1% up to R17712 a month.',
    ),
  ),
} satisfies ByCountry;
