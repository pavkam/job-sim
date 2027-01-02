/** Whose numbers the countries give here, where they stand, and what holds for all of them. */
import { noneKnown, words } from '../kit/number';
import { measures, models } from '../kit/series';
import * as method from '../methods';
import * as note from '../notes';
import * as from from '../sources';

export const force = models(
  'people',
  from.iloModel,
  'EAP_2EAP_SEX_AGE_NB_A; sex=SEX_T; classif1=AGE_YTHADULT_YGE15',
  { error: noneKnown, note: note.workforce },
);
export const employed = models(
  'people',
  from.iloModel,
  'EMP_2EMP_SEX_AGE_NB_A; sex=SEX_T; classif1=AGE_YTHADULT_YGE15',
  { error: noneKnown, note: note.employment },
);
export const unemployed = models(
  'share',
  from.iloModel,
  'EAP_2EAP_SEX_AGE_NB_A and EMP_2EMP_SEX_AGE_NB_A; sex=SEX_T; AGE_YTHADULT_YGE15',
  { error: noneKnown, note: note.unemploymentRate, method: method.unemploymentFromModelled },
);
export const outForAYear = measures(
  'share',
  from.workSurveys,
  'UNE_TUNE_SEX_AGE_DUR_NB_A; sex=SEX_T; DUR_AGGREGATE_MGE12 / the sum of all durations given; survey BA:15715',
  { error: noneKnown, note: note.longTermUnemployedShare3, method: method.longTermShare },
);
export const takePart = models(
  'share',
  from.iloModel,
  'EAP_2WAP_SEX_AGE_RT_A; sex=SEX_T; classif1=AGE_YTHADULT_YGE15',
  { error: noneKnown, note: note.participationRate },
);
export const informal = measures(
  'share',
  from.workSurveys,
  'EMP_NIFL_SEX_RT_A; sex=SEX_T; survey BA:15715',
  { error: noneKnown, note: note.informalShare },
);
export const selfEmployed = models(
  'share',
  from.iloModel,
  'EMP_2EMP_SEX_STE_NB_A; sex=SEX_T; STE_AGGREGATE_SLF / STE_AGGREGATE_TOTAL',
  { error: noneKnown, note: note.selfEmployedShare },
);
export const forTheState = {
  workSurveys: measures(
    'share',
    from.workSurveys,
    'EMP_TEMP_SEX_AGE_INS_NB_A; sex=SEX_T; survey BA:15715',
    { error: noneKnown, note: note.publicSectorShare4 },
  ),
  oecdPeopleBySector: measures(
    'share',
    from.oecdPeopleBySector,
    'DF_TABLE3_EMP_SECTOR, {code}, EMP, persons, S13 over all at work, {year}',
    { error: noneKnown, note: note.publicSectorShare3 },
  ),
};
export const payOfTenths = models(
  'share',
  from.iloLabourIncomeTenths,
  words(
    'LAP_2LID_QTL_RT_A; ',
    {
      d1: 'DCL_DECILE_01;',
      d2: 'DCL_DECILE_02;',
      d3: 'DCL_DECILE_03;',
      d4: 'DCL_DECILE_04;',
      d5: 'DCL_DECILE_05;',
      d6: 'DCL_DECILE_06;',
      d7: 'DCL_DECILE_07;',
      d8: 'DCL_DECILE_08;',
      d9: 'DCL_DECILE_09;',
      d10: 'DCL_DECILE_10;',
    },
    ' status M',
  ),
  { error: noneKnown, note: note.payShareByBand },
);
export const payMedian = measures(
  'ratio',
  from.iloPaySpread,
  'EAR_EMTM_SEX_NB_A / EAR_EMTA_SEX_NB_A; SEX_T; survey BA:15715',
  { error: noneKnown, note: note.payMedian, method: method.payMedian },
);
export const workplaces = {
  iloWorkplaceSize: measures(
    'share',
    from.iloWorkplaceSize,
    'EMP_TEMP_SEX_ECO_EST_NB, BA:15715, making, building, mines and power, and market services, {year}',
    { error: noneKnown, note: note.peopleByWorkplaceSize2, method: method.workplaceSize },
  ),
  eurostatCompanySize: measures(
    'share',
    from.eurostatCompanySize,
    'sbs_sc_ovw, EMP_NR, B-S_X_O_S94, AL, {year}',
    { error: noneKnown, note: note.peopleByWorkplaceSize, method: method.workplaceSize },
  ),
  oecdCompanySize: measures(
    'share',
    from.oecdCompanySize,
    'SDBS by size class, EMPN, BTNXK, {year}',
    {
      error: noneKnown,
      note: 'Everyone who works in a company, by the size of the whole company. Without farms, banks and the state',
      method: method.workplaceSize,
    },
  ),
};
export const informalOutsideFarms = measures(
  'share',
  from.ilostatSdgInformal,
  'SDG_0831_SEX_ECO_RT_A; sex=SEX_T; classif1=ECO_SECTOR_NAG; survey BA:15715',
  { error: noneKnown, note: note.informalShareNonfarm },
);
export const bornAbroad = measures(
  'share',
  from.ilostatForeignBorn,
  'ILOSTAT EMP_TEMP_SEX_OCU_CBR_NB_A, {year}, survey BA:13951, OCU_ISCO08_TOTAL, CBR_BIR_FOREIGN / CBR_BIR_TOTAL',
  { error: noneKnown, note: note.foreignBornWorkerShare2 },
);
export const withoutCitizenship = measures(
  'share',
  from.ilostatNoncitizen,
  'ILOSTAT EMP_TEMP_SEX_OCU_CCT_NB_A, {year}, survey BB:16199, OCU_ISCO08_TOTAL, CCT_CIT_NONCIT / CCT_CIT_TOTAL',
  { error: noneKnown, note: note.noncitizenWorkerShare2 },
);
export const readyForAi = models(
  'index',
  from.imfAipi,
  'IMF AI_HUB_AI_INFRASTRUCTURE, indicator AIPI, {year}',
  { error: noneKnown },
);
export const averagePay = measures(
  'dollars a year',
  from.ilostatEarnings,
  'EAR_EMTA_SEX_ECO_CUR_NB_A; ECO_SECTOR_TOTAL; CUR_TYPE_USD; survey FA:13364 (monthly average of employees times 12)',
  { error: noneKnown, note: note.averagePay },
);
export const agreementsCover = {
  ilostatAgreements: measures(
    'share',
    from.ilostatAgreements,
    'ILR_CBCT_NOC_RT_A (FX:7131), {year}',
    { error: noneKnown, note: note.agreementCoverage },
  ),
  oecdAgreements: measures('share', from.oecdAgreements, 'DSD_TUD_CBC@DF_CBC, {code}, {year}', {
    error: noneKnown,
    note: note.agreementCoverage,
  }),
};
export const lowestPay = {
  iloMinimumWageGuide: measures(
    'ratio',
    from.iloMinimumWageGuide,
    'Minimum Wage Policy Guide, 1.2, 3 December {year}',
    {
      error: noneKnown,
      note: 'The ILO guide reported no national minimum on 3 December {year}. This historical observation says nothing about later laws or particular occupations.',
    },
  ),
  oecdMinimumWage: measures(
    'ratio',
    from.oecdMinimumWage,
    'DSD_EARNINGS@MIN2AVE, {code}, median, {year}',
    { error: noneKnown, note: note.minimumWageToMiddlePay4 },
  ),
  eurostatMinimumWageNotes: measures(
    'ratio',
    from.eurostatMinimumWageNotes,
    'Reference metadata of minimum wages: countries without a national minimum wage',
    { error: noneKnown, note: note.minimumWageToMiddlePay5 },
  ),
};
export const findWorkInAMonth = measures(
  'share',
  from.eurostatLfsiLongQ,
  'Eurostat lfsi_long_q, wstatus=UNE_EMP, unit=PC_UNE, s_adj=SA, sex=T, mean of last 4 quarters (quarterly 30.3%)',
  { error: noneKnown, note: note.jobFindingRate3, method: method.jobFindingQuarterToMonth },
);
export const placeStaysEmpty = measures(
  'months',
  from.eurostatOpenPlaces,
  'jvs_q_r21, JOBVAC, NACE A-T, NSA, over lfsi_sta_q, THS, Y15-74, NSA, divided by 3; mean of 47 quarters, 2015 to {year}',
  {
    error: noneKnown,
    note: '1.19 months in 2015, the shortest year, and 3.42 in 2022, the longest. Open places in all kinds of business but farms.',
    method: method.placesOverStarts,
  },
);
export const fullTimeHours = measures(
  'ratio',
  from.eurostatUsualHours,
  'lfsa_ewhuis, AT, {year}, employees, all occupations: full-time 40.6 over all 34.8 hours',
  { error: noneKnown, method: method.fullTimeHours },
);
export const worry = measures(
  'share',
  from.eurostatEiBscoM,
  'BS-UE-NY, seasonally adjusted balance, mean of 2025-12 to {year}-11',
  { error: noneKnown, method: method.worryMean12m },
);
export const yearsInTheJob = measures(
  'years',
  from.oecdJobTenure,
  'DSD_TENURE@DF_TENURE_AVE, {code}, TENURE_EMP_DEP, all ages, both sexes, {year}',
  { error: noneKnown, note: note.jobTenureYears3 },
);
