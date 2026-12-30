/** Whose numbers the countries give here, where they stand, and what holds for all of them. */
import { noneKnown, words } from '../kit/number';
import { measures, models } from '../kit/series';
import * as method from '../methods';
import * as note from '../notes';
import * as from from '../sources';

export const benefitSteps = models(
  'share',
  from.oecdNrr,
  words(
    'OECD DF_NRR, single person without children, previous earnings 100% of the average wage, no earnings while unemployed, without social assistance, month ',
    { m1: '1', m7: '7' },
  ),
  { error: noneKnown, method: method.benefitStepsOecd },
);
export const benefitReaches = measures(
  'share',
  from.iloSiq,
  'ILOSTAT SDG_0131_SEX_SOC_RT_A, classif1=SOC_CONTIG_UNE, sex=SEX_T',
  { error: noneKnown, note: note.benefitCoverage2 },
);
export const benefit = models(
  'share',
  from.oecdNrr,
  'OECD DF_NRR, single person without children, previous earnings 100% of the average wage, no earnings while unemployed, unemployment duration month 2 (else 1), net of tax, with social assistance',
  { error: noneKnown, note: note.benefitReplacement },
);
export const benefitMonths = models(
  'months',
  from.oecdNrr,
  'OECD DF_NRR, single person without children, previous earnings 100% of the average wage, no earnings while unemployed, unemployment duration months 1 to 60; last month with a rate of at least 90% of the month-2 rate',
  { error: noneKnown, note: note.benefitMonths2, method: method.benefitMonths },
);
export const notice = measures(
  'months',
  from.wbEmployingWorkers,
  words(
    'Panel 2003-{year}, EW2020, {country}, Notice period for redundancy dismissal, ',
    { y1: '1 year', y5: '5 years', y10: '10 years' },
    ' of tenure: 4.33 weeks',
  ),
  {
    error: noneKnown,
    note: words(
      'Notice before a layoff after ',
      { y1: 'one year', y5: 'five years', y10: 'ten years' },
      ' in the job, as the law had it in {year}',
    ),
    method: method.weeksToMonths,
  },
);
export const severance = measures(
  'months',
  from.wbEmployingWorkers,
  words(
    'Panel 2003-{year}, EW2020, {country}, Severance pay for redundancy dismissal, ',
    { y1: '1 year', y5: '5 years', y10: '10 years' },
    ' of tenure: 0 weeks',
  ),
  {
    error: noneKnown,
    note: words(
      'Severance pay in a layoff after ',
      { y1: 'one year', y5: 'five years', y10: 'ten years' },
      ' in the job, as the law had it in {year}',
    ),
    method: method.weeksToMonths,
  },
);
export const shortTimeCompanyPays = measures(
  'share',
  from.missoc,
  '"This is based on the unemployment benefit"',
  { error: noneKnown },
);
export const shortTimeContributions = {
  ecShortTime: measures(
    'share',
    from.ecShortTime,
    '"No SSC are due, but insurance is maintained."',
    { error: noneKnown },
  ),
  missoc: measures(
    'share',
    from.missoc,
    '"receives from the employer half the amount of the average salary of the two last months"',
    { error: noneKnown, note: note.shortTimeCompanyContributions },
  ),
};
export const temporary = {
  oecdTemporary: measures(
    'share',
    from.oecdTemporary,
    'DSD_TEMP@DF_TEMP_I, {code}, EMP_TEMP, all ages, {year}',
    { error: noneKnown, note: note.temporaryShare },
  ),
  ilostatContracts: measures(
    'share',
    from.ilostatContracts,
    'EES_TEES_SEX_IND_JBC_NB_A, survey BA:13951, {year}: 1667.992 with an end date, 2120.164 without, thousand',
    { error: noneKnown, note: note.temporaryShare },
  ),
  eurostatTemporary: measures(
    'share',
    from.eurostatTemporary,
    'lfsa_etgais / lfsa_eegais, {year}, 15 to 74 years: 328.5 of 3951.3 thousand',
    { error: noneKnown, note: note.temporaryShare },
  ),
  ilostatTemporary: measures(
    'share',
    from.ilostatTemporary,
    'EES_XTMP_SEX_RT_A, survey BA:13362, {year}',
    { error: noneKnown, note: note.temporaryShare },
  ),
};
export const assistance = models(
  'share',
  from.oecdTaxbenNrr,
  'OECD TaxBEN DF_NRR, NHIDU, single person, earlier pay 100% of the average wage, month 60, with social assistance and rent supplements, {year}',
  { error: noneKnown, note: note.assistanceReplacement },
);
export const temporaryLasts = measures(
  'months',
  from.eurostatContractLength,
  'lfsa_etgadc, AT, {year}, 15 to 64 years, both sexes; 100% of them said how long',
  { error: noneKnown, note: note.temporaryMonths, method: method.contractLength },
);
export const shortTimeMonths = measures('months', from.missoc, '"Benefits do not exist"', {
  error: noneKnown,
});
export const shortTimePay = measures(
  'share',
  from.missoc,
  '"80% of the relevant loss of salary taken into consideration"',
  { error: noneKnown },
);
