/** Whose numbers the countries give here, where they stand, and what holds for all of them. */
import { noneKnown } from '../kit/number';
import { measures } from '../kit/series';
import * as method from '../methods';
import * as note from '../notes';
import * as from from '../sources';

export const workerPaysFrom = measures(
  'ratio',
  from.oecdTaxSteps,
  'DSD_TAX_SSC@DF_SSC_EMPLOYEE has no rate, DF_PIT_AV has 0, {code}, {year}, over the average wage 108674',
  { error: noneKnown, note: note.workerContributionFrom, method: method.contributionSteps },
);
export const workerPays = measures(
  'share',
  from.oecdTaxSteps,
  'DSD_TAX_SSC@DF_SSC_EMPLOYEE has no rate, DF_PIT_AV has 0, {code}, {year}, over the average wage 108674',
  { error: noneKnown, note: note.workerContributionRate, method: method.contributionSteps },
);
export const companyPaysFrom = measures(
  'ratio',
  from.oecdTaxSteps,
  'DSD_TAX_SSC@DF_SSC_EMPLOYER, {code}, {year}, over the average wage 100715',
  { error: noneKnown, note: note.companyContributionFrom, method: method.contributionSteps },
);
export const companyPays = measures(
  'share',
  from.oecdTaxSteps,
  'DSD_TAX_SSC@DF_SSC_EMPLOYER, {code}, {year}, over the average wage 100715',
  { error: noneKnown, note: note.companyContributionRate, method: method.contributionSteps },
);
