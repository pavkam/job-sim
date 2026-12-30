/** What stands beside the country: the facts that one looks for less often, in the same sections. */
import {
  aYear,
  dollarsAYear,
  estimated,
  index,
  joined,
  measured,
  modelled,
  months,
  ofGdp,
  people,
  per100k,
  ratio,
  share,
  years,
} from '../../kit/number';
import * as method from '../../methods';
import * as note from '../../notes';
import * as from from '../../sources';
import type { Country } from '../../kit/country';

export const population = {
  boysPerGirl: modelled(
    ratio(1.071),
    from.worldBankBirths.at('World Bank API, SP.POP.BRTH.MF, 2024', 2024, note.sexRatioAtBirth),
  ),
  girlsLostInFirstYear: modelled(
    share(0.023),
    from.worldBankBirths.at(
      'World Bank API, SP.DYN.IMRT.FE.IN, 2024',
      2024,
      note.infantMortalityGirls,
    ),
  ).within(
    { low: 0.020754, high: 0.025608, covers: 0.9 },
    from.whoGhoImr.at(
      "MDG_0000000001, SEX_FMLE, 2024: Low and High, over 1,000. UN IGME's bounds, which hold 90% by its report of 2020 (un_igme_2020)",
      2024,
    ),
  ),
  boysLostInFirstYear: modelled(
    share(0.0236),
    from.worldBankBirths.at(
      'World Bank API, SP.DYN.IMRT.MA.IN, 2024',
      2024,
      note.infantMortalityBoys,
    ),
  ).within(
    { low: 0.021309, high: 0.026251, covers: 0.9 },
    from.whoGhoImr.at(
      "MDG_0000000001, SEX_MLE, 2024: Low and High, over 1,000. UN IGME's bounds, which hold 90% by its report of 2020 (un_igme_2020)",
      2024,
    ),
  ),
  deathsOfWorkingAge: estimated(
    per100k(356.6),
    method.workingAgeDeathsFromAdultMortality,
    from.wbWdiAdultMortality.at(
      'World Bank WDI SP.DYN.AMRT.MA and SP.DYN.AMRT.FE (probability of dying between 15 and 60, per 1,000)',
      2024,
      note.workingAgeDeathRate,
    ),
  ),
  suicides: modelled(
    per100k(12.56),
    from.wbWdiSuicide.at('World Bank WDI indicator SH.STA.SUIC.P5', 2021, note.suicideRate4),
  ),
  beliefs: modelled(
    share({ christian: 0.023, muslim: 0.142, hindu: 0.798, other: 0.037 }),
    from.ciaFactbook2026.at(
      'The World Factbook, edition of January 2026, south-asia/in, People and Society: Religions',
      2011,
      'The Factbook lists: Hindu 79.8%, Muslim 14.2%, Christian 2.3%, Sikh 1.7%, other and unspecified 2% (2011 est.). We add up the groups it names into seven.',
    ),
    method.religionFactbookGroups,
  ),
  cameFrom: modelled(
    share({
      BGD: 0.4783,
      PAK: 0.1602,
      NPL: 0.1383,
      LKA: 0.0529,
      MMR: 0.0276,
      CHN: 0.0184,
      BRN: 0.0046,
      ARE: 0.0042,
      AFG: 0.0037,
      USA: 0.0035,
      MYS: 0.0024,
      SAU: 0.0022,
      KWT: 0.0015,
      BTN: 0.0014,
      GBR: 0.0012,
      SGP: 0.0012,
    }),
    from.undesaIms2024.at(
      {
        BGD: 'International Migrant Stock 2024, Table 1, both sexes, mid-2024, destination IND, origin BGD',
        PAK: 'International Migrant Stock 2024, Table 1, both sexes, mid-2024, destination IND, origin PAK',
        NPL: 'International Migrant Stock 2024, Table 1, both sexes, mid-2024, destination IND, origin NPL',
        LKA: 'International Migrant Stock 2024, Table 1, both sexes, mid-2024, destination IND, origin LKA',
        MMR: 'International Migrant Stock 2024, Table 1, both sexes, mid-2024, destination IND, origin MMR',
        CHN: 'International Migrant Stock 2024, Table 1, both sexes, mid-2024, destination IND, origin CHN',
        BRN: 'International Migrant Stock 2024, Table 1, both sexes, mid-2024, destination IND, origin BRN',
        ARE: 'International Migrant Stock 2024, Table 1, both sexes, mid-2024, destination IND, origin ARE',
        AFG: 'International Migrant Stock 2024, Table 1, both sexes, mid-2024, destination IND, origin AFG',
        USA: 'International Migrant Stock 2024, Table 1, both sexes, mid-2024, destination IND, origin USA',
        MYS: 'International Migrant Stock 2024, Table 1, both sexes, mid-2024, destination IND, origin MYS',
        SAU: 'International Migrant Stock 2024, Table 1, both sexes, mid-2024, destination IND, origin SAU',
        KWT: 'International Migrant Stock 2024, Table 1, both sexes, mid-2024, destination IND, origin KWT',
        BTN: 'International Migrant Stock 2024, Table 1, both sexes, mid-2024, destination IND, origin BTN',
        GBR: 'International Migrant Stock 2024, Table 1, both sexes, mid-2024, destination IND, origin GBR',
        SGP: 'International Migrant Stock 2024, Table 1, both sexes, mid-2024, destination IND, origin SGP',
      },
      2024,
      {
        BGD: 'Share of the people born abroad who live here that were born in BGD',
        PAK: 'Share of the people born abroad who live here that were born in PAK',
        NPL: 'Share of the people born abroad who live here that were born in NPL',
        LKA: 'Share of the people born abroad who live here that were born in LKA',
        MMR: 'Share of the people born abroad who live here that were born in MMR',
        CHN: 'Share of the people born abroad who live here that were born in CHN',
        BRN: 'Share of the people born abroad who live here that were born in BRN',
        ARE: 'Share of the people born abroad who live here that were born in ARE',
        AFG: 'Share of the people born abroad who live here that were born in AFG',
        USA: 'Share of the people born abroad who live here that were born in USA',
        MYS: 'Share of the people born abroad who live here that were born in MYS',
        SAU: 'Share of the people born abroad who live here that were born in SAU',
        KWT: 'Share of the people born abroad who live here that were born in KWT',
        BTN: 'Share of the people born abroad who live here that were born in BTN',
        GBR: 'Share of the people born abroad who live here that were born in GBR',
        SGP: 'Share of the people born abroad who live here that were born in SGP',
      },
    ),
  ),
  netMigration: modelled(
    aYear(-0.00042),
    from.wbNetMigration.at(
      'World Bank SM.POP.NETM over SP.POP.TOTL, mean of 2015-2024 (10 years)',
      2024,
      note.netMigrationRate,
    ),
    method.netMigrationRate,
  ),
} satisfies Partial<Country['population']>;

export const work = {
  force: modelled(
    people(624_537_432),
    from.iloModel.at(
      'EAP_2EAP_SEX_AGE_NB_A; sex=SEX_T; classif1=AGE_YTHADULT_YGE15',
      2025,
      note.workforce,
    ),
  ),
  outForAYear: estimated(
    share(0.18204),
    method.fillClusterMedian,
    from.workSurveys.at(
      'median of 8 countries (income+region) of UNE_TUNE_SEX_AGE_DUR_NB_A',
      2025,
      note.longTermUnemployedShare,
    ),
  ),
  findWorkInAMonth: estimated(
    share(0.1329),
    method.jobFindingFromLongTerm,
    from.teamLabourGroups.at(
      'long_term_unemployed_share 0.182 (estimated), fitted on 35 countries',
      2025,
      'Chance per month of finding a job, fitted from the share of unemployed out of work a year or more (18%), which is itself estimated for this country. Typical error about 2.4 percentage points.',
    ),
  ),
  takePart: modelled(
    share(0.56281),
    from.iloModel.at(
      'EAP_2WAP_SEX_AGE_RT_A; sex=SEX_T; classif1=AGE_YTHADULT_YGE15',
      2025,
      note.participationRate,
    ),
  ),
  selfEmployed: modelled(
    share(0.743283),
    from.iloModel.at(
      'EMP_2EMP_SEX_STE_NB_A; sex=SEX_T; STE_AGGREGATE_SLF / STE_AGGREGATE_TOTAL',
      2025,
      note.selfEmployedShare,
    ),
  ),
  informalOutsideFarms: measured(
    share(0.79074),
    from.ilostatSdgInformal.at(
      'SDG_0831_SEX_ECO_RT_A; sex=SEX_T; classif1=ECO_SECTOR_NAG; survey BA:14121',
      2025,
      note.informalShareNonfarm,
    ),
  ),
  readyForAi: modelled(
    index(0.493),
    from.imfAipi.at('IMF AI_HUB_AI_INFRASTRUCTURE, indicator AIPI, 2023', 2023),
  ),
  payOfGroups: estimated(
    ratio({
      farming: 0.771636,
      factory: 0.993031,
      trades: 0.816999,
      services: 0.874816,
      care: 1.797446,
      office: 1.423638,
      knowledge: 1.953457,
      executive: 2.96283,
    }),
    method.payByGroup,
    from.ilostatEarnings.at(
      'EAR_EMTA_SEX_OCU_CUR_NB_A; ISCO-08 major groups; CUR_TYPE_LCU; survey BA:14121, 2025',
      2025,
      note.payByGroup2,
    ),
  ),
  payMedian: measured(
    ratio(0.6751),
    from.iloPaySpread.at(
      'EAR_EMTM_SEX_NB_A / EAR_EMTA_SEX_NB_A; SEX_T; survey BA:14121',
      2025,
      note.payMedian,
    ),
    method.payMedian,
  ),
  bestPaidTenthFrom: estimated(
    ratio(2.103),
    method.payTopTenth,
    from.iloPaySpread.at(
      'EAR_EMTM_SEX_NB_A / EAR_EMTA_SEX_NB_A; SEX_T; survey BA:14121',
      2025,
      note.payTopTenthFrom,
    ),
  ),
  paySpreadWithin: estimated(
    ratio(0.6838),
    method.paySpreadWithin,
    from.iloPaySpread.at(
      'EAR_EMTG_SEX_NB_A; SEX_T; survey BA:14121',
      2025,
      'Gini index of pay to be met: 0.432 (published). Differences between occupations alone give 0.218.',
    ),
  ),
  payOfTenths: modelled(
    share({
      d1: 0.00582,
      d2: 0.01211,
      d3: 0.01815,
      d4: 0.02517,
      d5: 0.03396,
      d6: 0.04606,
      d7: 0.06636,
      d8: 0.1079,
      d9: 0.1853,
      d10: 0.4992,
    }),
    from.iloLabourIncomeTenths.at(
      {
        d1: 'LAP_2LID_QTL_RT_A; DCL_DECILE_01; status M',
        d2: 'LAP_2LID_QTL_RT_A; DCL_DECILE_02; status M',
        d3: 'LAP_2LID_QTL_RT_A; DCL_DECILE_03; status M',
        d4: 'LAP_2LID_QTL_RT_A; DCL_DECILE_04; status M',
        d5: 'LAP_2LID_QTL_RT_A; DCL_DECILE_05; status M',
        d6: 'LAP_2LID_QTL_RT_A; DCL_DECILE_06; status M',
        d7: 'LAP_2LID_QTL_RT_A; DCL_DECILE_07; status M',
        d8: 'LAP_2LID_QTL_RT_A; DCL_DECILE_08; status M',
        d9: 'LAP_2LID_QTL_RT_A; DCL_DECILE_09; status M',
        d10: 'LAP_2LID_QTL_RT_A; DCL_DECILE_10; status M',
      },
      2025,
      note.payShareByBand,
    ),
  ),
  bornAbroad: estimated(
    share(0.0025),
    method.migrantsFill,
    from.ourFill.at(
      'UN migrant stock 0.3% of the population (SM.POP.TOTL.ZS 2024) x 0.82, the median ratio of workers to population in 23 countries (Lower-middle income); groups in the pattern of 8 countries: Asia and the Pacific, Lower-middle income',
      2025,
      note.foreignBornWorkerShare,
    ),
  ),
  withoutCitizenship: estimated(
    share(0.0014),
    method.migrantsFill,
    from.ourFill.at(
      'UN migrant stock 0.3% of the population (SM.POP.TOTL.ZS 2024) x 0.47, the median ratio of workers to population in 25 countries (Lower-middle income); groups in the pattern of 6 countries: Asia and the Pacific, Lower-middle income',
      2025,
      note.noncitizenWorkerShare,
    ),
  ),
  bornAbroadByGroup: estimated(
    share({
      farming: 0.0016,
      factory: 0.0028,
      trades: 0.0027,
      services: 0.0028,
      care: 0.0042,
      office: 0.0027,
      knowledge: 0.0038,
      executive: 0.0051,
    }),
    method.migrantsFill,
    from.ourFill.at(
      'UN migrant stock 0.3% of the population (SM.POP.TOTL.ZS 2024) x 0.82, the median ratio of workers to population in 23 countries (Lower-middle income); groups in the pattern of 8 countries: Asia and the Pacific, Lower-middle income',
      2025,
      note.foreignBornShareByGroup,
    ),
  ),
  withoutCitizenshipByGroup: estimated(
    share({
      farming: 0.0013,
      factory: 0.0014,
      trades: 0.0015,
      services: 0.0014,
      care: 0.0017,
      office: 0.0013,
      knowledge: 0.0017,
      executive: 0.0019,
    }),
    method.migrantsFill,
    from.ourFill.at(
      'UN migrant stock 0.3% of the population (SM.POP.TOTL.ZS 2024) x 0.47, the median ratio of workers to population in 25 countries (Lower-middle income); groups in the pattern of 6 countries: Asia and the Pacific, Lower-middle income',
      2025,
      note.noncitizenShareByGroup,
    ),
  ),
  ageWithoutCitizenship: estimated(
    years(41.26),
    method.noncitizenAge,
    from.ilostatAge.at(
      'ILOSTAT EMP_TEMP_SEX_AGE_NB_A, 2025, AGE_5YRBANDS, all workers',
      2025,
      note.noncitizenMeanAge2,
    ),
  ),
} satisfies Partial<Country['work']>;

export const jobLoss = {
  benefitMonths: estimated(
    months(7.5),
    method.fillMedian,
    from.ourFill.at('Median of 4 countries: Lower-middle income', 2025, note.benefitMonths),
  ),
  assistance: estimated(
    share(0.07),
    method.assistancePoorestPeers,
    from.oecdTaxbenNrr.at(
      'median of RUS 0.110, CHL 0.000, TUR 0.000, BGR 0.190, ROU 0.070',
      2022,
      note.assistanceReplacement2,
    ),
  ),
  assistanceReaches: estimated(
    share(0.2521),
    method.assistanceCoverage,
    from.iloSdg131.at(
      'ILO SDG_0131_SEX_SOC_RT SOC_CONTIG_VULN 38.2% (2022) x take-up 0.66 (DREES 2022, p. 24)',
      2022,
      note.assistanceCoverage3,
    ),
  ),
  haveARight: estimated(
    share(0),
    method.benefitRightAfterJobLoss,
    from.iloSiq.at(
      'ILOSTAT SDG_0131_SEX_SOC_RT_A, classif1=SOC_CONTIG_UNE: 0',
      2022,
      note.benefitRightAfterJobLoss,
    ),
  ),
  severanceAfterYears: measured(
    years(1),
    from.indIrCode2020.at(
      'Industrial Relations Code 2020, s. 70: continuous service of not less than one year under an employer',
      2025,
    ),
  ),
} satisfies Partial<Country['jobLoss']>;

export const leavingWork = {
  pensionAge: modelled(
    years(58),
    from.oecdPagDps.at(
      'OECD Pensions at a Glance, DSD_PAG@DF_DPS, MEASURE=CRPLF22, mean of SEX=M and SEX=F',
      2024,
      'The current age at which someone who began work at 22 gets a full pension: men 58, women 58',
    ),
  ),
  pension: modelled(
    share(0.392),
    from.oecdPagPrr.at(
      'OECD Pensions at a Glance, DSD_PAG@DF_PRR, MEASURE=GPRR100, SEX=M, OPTIONALITY=M',
      2024,
      note.pensionReplacement2,
    ),
  ),
  pensionReaches: measured(
    share(0.459),
    from.iloSiq.at(
      'ILOSTAT SDG_0131_SEX_SOC_RT_A, classif1=SOC_CONTIG_PENSION, sex=SEX_T, undefined',
      2022,
      note.pensionCoverage2,
    ),
  ),
  disabilityReaches: measured(
    share(0.183),
    from.iloSiq.at(
      'ILOSTAT SDG_0131_SEX_SOC_RT_A, classif1=SOC_CONTIG_DISAB, sex=SEX_T, undefined',
      2022,
      note.disabilityCoverage2,
    ),
  ),
  retireEarly: estimated(
    share(0.0378),
    method.earlyExitAgeMix,
    from.cpsDws2026.at(
      'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:14121, 2025',
      2025,
      note.earlyExitRetireShare8,
    ),
  ),
  retireEarlyYears: estimated(
    years(0.64),
    method.earlyExitYears,
    from.cpsDws2026.at(
      'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:14121, 2025; pension age 58.0',
      2025,
      'Mean years from leaving until the usual pension age of 58.0 (OECD); those 65 or older at the layoff count with none',
    ),
  ),
  leaveIll: estimated(
    share(0.0192),
    method.earlyExitAgeMix,
    from.cpsDws2026.at(
      'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 6) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:14121, 2025',
      2025,
      note.earlyExitDisabledShare8,
    ),
  ),
  leaveIllYears: estimated(
    years(13.22),
    method.earlyExitYears,
    from.cpsDws2026.at(
      'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 6) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:14121, 2025; pension age 58.0',
      2025,
      'Mean years from leaving until the usual pension age of 58.0 (OECD); those 65 or older at the layoff count with none',
    ),
  ),
} satisfies Partial<Country['leavingWork']>;

export const households = {
  inequality: measured(
    share(0.23),
    from.incomeSurveys.at(
      'PIP pip endpoint, survey HCES 2023.58, welfare_type=consumption; gini',
      2023,
      note.gini2,
    ),
  ),
  wealth: estimated(
    share({
      d1: 0.0045883,
      d2: 0.0070761,
      d3: 0.010913,
      d4: 0.017704,
      d5: 0.028881,
      d6: 0.046403,
      d7: 0.071596,
      d8: 0.12123,
      d9: 0.1959,
      d10: 0.49571,
    }),
    method.fillMedian,
    from.ourFill.at(
      'Median share of this tenth over 27 measured countries: all countries',
      2025,
      note.wealthShareByBand,
    ),
  ),
  spend: measured(
    share({
      d1: 0.0487,
      d2: 0.062,
      d3: 0.0703,
      d4: 0.0778,
      d5: 0.0853,
      d6: 0.0936,
      d7: 0.1036,
      d8: 0.1166,
      d9: 0.1369,
      d10: 0.2052,
    }),
    from.incomeSurveys.at(
      {
        d1: 'PIP pip endpoint, survey HCES 2023.58, welfare_type=consumption; decile1 of consumption',
        d2: 'PIP pip endpoint, survey HCES 2023.58, welfare_type=consumption; decile2 of consumption',
        d3: 'PIP pip endpoint, survey HCES 2023.58, welfare_type=consumption; decile3 of consumption',
        d4: 'PIP pip endpoint, survey HCES 2023.58, welfare_type=consumption; decile4 of consumption',
        d5: 'PIP pip endpoint, survey HCES 2023.58, welfare_type=consumption; decile5 of consumption',
        d6: 'PIP pip endpoint, survey HCES 2023.58, welfare_type=consumption; decile6 of consumption',
        d7: 'PIP pip endpoint, survey HCES 2023.58, welfare_type=consumption; decile7 of consumption',
        d8: 'PIP pip endpoint, survey HCES 2023.58, welfare_type=consumption; decile8 of consumption',
        d9: 'PIP pip endpoint, survey HCES 2023.58, welfare_type=consumption; decile9 of consumption',
        d10: 'PIP pip endpoint, survey HCES 2023.58, welfare_type=consumption; decile10 of consumption',
      },
      2023,
      note.consumptionShareByBand3,
    ),
  ),
  save: estimated(
    share({
      d1: -0.462,
      d2: -0.462,
      d3: -0.0883,
      d4: -0.0883,
      d5: -0.0105,
      d6: -0.0105,
      d7: 0.1074,
      d8: 0.1074,
      d9: 0.312,
      d10: 0.312,
    }),
    method.fillMedian,
    from.ourFill.at('Median of 13 countries: all countries', 2025, note.savingRateByBand),
  ),
  payTaxes: estimated(
    share({
      d1: 0.021124,
      d2: 0.026893,
      d3: 0.032905,
      d4: 0.036415,
      d5: 0.061731,
      d6: 0.067738,
      d7: 0.10142,
      d8: 0.11415,
      d9: 0.21515,
      d10: 0.32248,
    }),
    method.taxProgressivity,
    from.ourFill.at(
      'Income share of this tenth times the median of (income tax share / income share) over 16 measured countries, all countries',
      2025,
      note.taxShareByBand2,
    ),
  ),
  mortgagesUnpaid: estimated(
    share(0.0135),
    method.mortgageNplFromBankNpl,
    from.worldBank.at(
      'World Bank WDI FB.AST.NPER.ZS (2.1%) times 0.65',
      2025,
      note.mortgageDefaultRate6,
    ),
  ),
  eatOutCheaply: estimated(
    share({
      d1: 0.5,
      d2: 0.5,
      d3: 0.499,
      d4: 0.499,
      d5: 0.469,
      d6: 0.469,
      d7: 0.444,
      d8: 0.444,
      d9: 0.401,
      d10: 0.401,
    }),
    method.eatingOutCheapFill,
    from.blsCeSeries.at(
      {
        d3: 'Mean of the United States (0.555, BLS CE) and the United Kingdom (0.442, ONS Family Spending, source ons_family_spending) for fifth 2',
        d4: 'Mean of the United States (0.555, BLS CE) and the United Kingdom (0.442, ONS Family Spending, source ons_family_spending) for fifth 2',
        d5: 'Mean of the United States (0.56, BLS CE) and the United Kingdom (0.378, ONS Family Spending, source ons_family_spending) for fifth 3',
        d6: 'Mean of the United States (0.56, BLS CE) and the United Kingdom (0.378, ONS Family Spending, source ons_family_spending) for fifth 3',
        d7: 'Mean of the United States (0.522, BLS CE) and the United Kingdom (0.367, ONS Family Spending, source ons_family_spending) for fifth 4',
        d8: 'Mean of the United States (0.522, BLS CE) and the United Kingdom (0.367, ONS Family Spending, source ons_family_spending) for fifth 4',
        d9: 'Mean of the United States (0.476, BLS CE) and the United Kingdom (0.325, ONS Family Spending, source ons_family_spending) for fifth 5',
        d10: 'Mean of the United States (0.476, BLS CE) and the United Kingdom (0.325, ONS Family Spending, source ons_family_spending) for fifth 5',
        rest: 'Mean of the United States (0.574, BLS CE) and the United Kingdom (0.425, ONS Family Spending, source ons_family_spending) for fifth 1',
      },
      2023,
      note.eatingOutCheapShareByBand,
    ),
  ),
  rent: estimated(
    share(0.0197),
    method.actualRentTotal,
    from.ourFill.at(
      'Rent by fifth of income, all fifths together 2.4% of spending, times 0.82',
      2024,
    ),
  ),
  rentByIncome: estimated(
    share({ q1: 0.0469, q2: 0.0282, q3: 0.0272, q4: 0.0217, q5: 0.0149 }),
    method.actualRentFilled,
    from.ourFill.at(
      {
        q1: 'Filled: 14.1% tenants in this fifth, times 33.3% of spending',
        q2: 'Filled: 12.4% tenants in this fifth, times 22.7% of spending',
        q3: 'Filled: 13.4% tenants in this fifth, times 20.4% of spending',
        q4: 'Filled: 13.1% tenants in this fifth, times 16.5% of spending',
        q5: 'Filled: 12.5% tenants in this fifth, times 12.0% of spending',
      },
      2018,
    ),
  ),
  homes: estimated(
    share({
      q1: { rent_market: 0.1411 },
      q2: { rent_market: 0.1242 },
      q3: { rent_market: 0.1338 },
      q4: { rent_market: 0.1313 },
      q5: { rent_market: 0.1245 },
    }),
    method.tenantsFilled,
    from.ourFill.at(
      {
        'q1.rent_market':
          'Filled: 13.1% of all households, from a survey of 2018, times 1.08 in this fifth',
        'q3.rent_market':
          'Filled: 13.1% of all households, from a survey of 2018, times 1.02 in this fifth',
        'q4.rent_market':
          'Filled: 13.1% of all households, from a survey of 2018, times 1.00 in this fifth',
        rest: 'Filled: 13.1% of all households, from a survey of 2018, times 0.95 in this fifth',
      },
      2018,
    ),
  ),
  tenantsMove: estimated(
    share(0.1211),
    method.tenantsMovedFilled,
    from.ourFill.at('Filled: the middle of 32 countries', 2024),
  ),
  runningRents: estimated(
    share({ prices: 1 }),
    method.rentRuleFilled,
    from.ourFill.at('Filled: the most usual rule among 30 countries', 2024),
  ),
  povertyLine: modelled(
    dollarsAYear(434.6),
    from.wbPipLine.at(
      'PIP pip endpoint, year 2025, fill_gaps, column spl: 4.443 international dollars of 2021 a day',
      2025,
      '4.44 a day in international dollars of 2021. The newest survey is of 2023, and the World Bank carries it on to 2025. What one person lives on, after taxes and help from the state; pay is before tax, and one pay often feeds a family.',
    ),
    method.povertyLine,
  ),
  belowPovertyLine: modelled(
    share(0.1608),
    from.wbPipLine.at(
      'PIP pip endpoint, year 2025, fill_gaps, column spr',
      2025,
      note.belowPovertyLine8,
    ),
  ),
} satisfies Partial<Country['households']>;

export const state = {
  onWelfare: estimated(
    ofGdp(0.07991),
    method.fillMedian,
    from.ourFill.at(
      'Median of 4 countries: Asia and the Pacific, Lower-middle income',
      2025,
      note.welfareSpending,
    ),
  ),
  onUnemployment: estimated(
    ofGdp(0),
    method.unemploymentSpending,
    from.ourFill.at('benefit_coverage is 0', 2025, note.unemploymentSpending),
  ),
  onHealth: measured(ofGdp(0.0130319667), from.worldBank.at('SH.XPD.GHED.GD.ZS', 2023)),
  onPolice: estimated(
    ofGdp(0.00901422),
    method.fillMedian,
    from.ourFill.at('Median of 4 countries: Lower-middle income', 2025, note.policeSpending),
  ),
  onPrisons: estimated(
    ofGdp(0.00116923),
    method.fillMedian,
    from.ourFill.at('Median of 4 countries: Lower-middle income', 2025, note.prisonSpending),
  ),
  yearsUntilRepaid: modelled(
    years(12.3),
    from.imfFm2026apr.at(
      'IMF Fiscal Monitor April 2026, Methodological and Statistical Appendix, Table A24, Average Term to Maturity, 2026 (years), India',
      2026,
      note.debtMaturity3,
    ),
  ),
  rateOnNewDebt: measured(
    share(0.0652637),
    from.oecdFinmark.at(
      'OECD DSD_STES@DF_FINMARK IRLT, 2025, percent a year divided by 100',
      2025,
      note.governmentBondYield10y,
    ),
  ),
  trusted: estimated(
    share(0.366),
    method.gapMedianPeers,
    from.oecdTrustSurvey.at(
      'median of 32 countries with the same data (any country): AUS BEL CAN CHL COL CRI CZE DNK EST FIN FRA DEU GRC ISL IRL ITA KOR LVA LUX MEX NLD NZL NOR PRT SVK SVN ESP SWE CHE GBR AUT JPN',
      2023,
      'No published figure for this country. Estimated from similar countries (South Asia, lower middle income).',
    ),
  ),
  owesTo: estimated(
    share({ abroad: 0.05123, central_bank: 0.1033, banks: 0.3565, funds: 0.4186, others: 0.07026 }),
    method.debtHoldersHome,
    from.rbiHolders.at(
      'Bulletin of November 2026, table 45, ownership pattern of central and state government securities, June 2026: (A), (B) and (C) together. Abroad: World Bank external debt statistics DT.DOD.DECT.CD.GG.AR.US over WEO debt, end of 2025',
      2026,
      {
        abroad:
          'What the state owes abroad at the end of 2025, from external debt statistics, over all its debt.',
        funds: 'Insurers (about a quarter of the bonds), provident, pension and mutual funds.',
        others:
          'Companies, public bodies, trusts, small savers and foreign central banks, which the table does not tell apart.',
        rest: 'Bonds and treasury bills of the centre and the states.',
      },
    ),
  ),
  invests: measured(
    ofGdp(0.04158),
    from.wbInvestmentByOwner.at(
      'World Bank NE.GDI.FTOT.ZS less NE.GDI.FPRV.ZS, IND, 2023',
      2023,
      note.stateInvestmentShareGdp,
    ),
    method.stateInvestment,
  ),
} satisfies Partial<Country['state']>;

export const economy = {
  gdpAtHomePrices: measured(
    dollarsAYear(17_310_574_710_000),
    from.worldBank.at('NY.GDP.MKTP.PP.CD', 2025),
  ),
  growth: measured(share(0.07818824372), from.worldBank.at('NY.GDP.MKTP.KD.ZG', 2025)),
  usualGrowth: modelled(
    share(0.06821),
    from.imfWeoTrend.at(
      'WEO, NGDP_RPCH, 2029, 2030, 2031',
      2031,
      'Middle of the last three years of the forecast: 6.9, 6.8, 6.8%',
    ),
    method.trendGrowth,
  ),
  usualRiseOfPrices: modelled(
    share(0.03999),
    from.imfWeoTrend.at(
      'WEO, NGDP_D, 2029, 2030, 2031',
      2031,
      'Middle of the last three years of the forecast: 4.0, 4.0, 4.0%',
    ),
    method.trendGrowth,
  ),
  inflation: measured(share(0.02398849542), from.worldBank.at('FP.CPI.TOTL.ZG', 2025)),
  inflationExpected: modelled(
    share(0.0421604),
    from.imfOutlook.at(
      'WEO PCPIPCH (inflation, average consumer prices), IMF staff projections 2026-2031, edition published 2026-10-13',
      2031,
      'Yearly projections: 2026 5.0%, 2027 4.4%, 2028 3.9%, 2029 4.0%, 2030 4.0%, 2031 4.0%',
    ),
    method.inflationExpected,
  ),
  inflationByYear: joined(
    modelled(
      share({ '2026': 0.049688 }),
      from.imfOutlook.at(
        'WEO PCPIPCH (inflation, average consumer prices), 2026',
        2026,
        note.inflationExpectedByYear,
      ),
    ),
    modelled(
      share({ '2027': 0.044133 }),
      from.imfOutlook.at(
        'WEO PCPIPCH (inflation, average consumer prices), 2027',
        2027,
        note.inflationExpectedByYear,
      ),
    ),
    modelled(
      share({ '2028': 0.039181 }),
      from.imfOutlook.at(
        'WEO PCPIPCH (inflation, average consumer prices), 2028',
        2028,
        note.inflationExpectedByYear,
      ),
    ),
    modelled(
      share({ '2029': 0.04 }),
      from.imfOutlook.at(
        'WEO PCPIPCH (inflation, average consumer prices), 2029',
        2029,
        note.inflationExpectedByYear,
      ),
    ),
    modelled(
      share({ '2030': 0.04 }),
      from.imfOutlook.at(
        'WEO PCPIPCH (inflation, average consumer prices), 2030',
        2030,
        note.inflationExpectedByYear,
      ),
    ),
    modelled(
      share({ '2031': 0.04 }),
      from.imfOutlook.at(
        'WEO PCPIPCH (inflation, average consumer prices), 2031',
        2031,
        note.inflationExpectedByYear,
      ),
    ),
  ),
  capitalPerGdp: modelled(
    ratio(3.8305),
    from.pwt110.at('Penn World Table 11.0, rnna / rgdpna, 2023', 2023, note.capitalOutputRatio),
    method.capitalOutputRatio,
  ),
  wearOfCapital: modelled(
    share(0.0566),
    from.pwt110.at('Penn World Table 11.0, delta, 2023', 2023, note.depreciationRate),
  ),
  homes: estimated(
    ofGdp(1.2237),
    method.banksFill,
    from.eurostatNfaDwellings.at(
      'median of the 28 measured countries in this file',
      2025,
      note.dwellingsStock,
    ),
  ),
  wearOfHomes: estimated(
    share(0.0256),
    method.banksFill,
    from.eurostatNfaDwellings.at(
      'median of the 28 measured countries in this file',
      2025,
      note.dwellingsWear,
    ),
  ),
  resourceRents: modelled(
    ofGdp(0.0316),
    from.wbWdiRents.at('WDI NY.GDP.TOTL.RT.ZS, 2021', 2021, note.resourceRentsShareGdp),
  ),
} satisfies Partial<Country['economy']>;

export const companies = {
  debt: measured(
    ofGdp(0.4978),
    from.imfGddCompanies.at(
      'IMF Global Debt Database, F3T4_S11_POGDP_PT (non-financial corporations, loans and debt securities, % of GDP)',
      2024,
    ),
  ),
  bankLoans: estimated(
    ofGdp(0.2737),
    method.banksFill,
    from.ecbBsiCompanies.at(
      'median of the 43 measured countries in this file',
      2025,
      note.bankLoansCompanies2,
    ),
  ),
  loanRate: measured(
    share(0.0857),
    from.wbLendingRate.at(
      'World Bank WDI FR.INR.LEND, lending interest rate (%), 2022',
      2022,
      note.lendingRateCompanies3,
    ),
  ),
  cash: estimated(
    ofGdp(0.2333),
    method.banksFill,
    from.eurostatFinAccounts.at(
      'median of the 43 measured countries in this file',
      2025,
      note.companyCash2,
    ),
  ),
  profitsOwnedAbroad: measured(
    share(0.0364),
    from.imfPayments.at(
      'IMF BOP, debit: D_F5_D4S (direct investment income on equity, with reinvested earnings) + P_F5_D4S (portfolio equity income), 2021, 2022, 2023, 0.0139 of GDP (World Bank NY.GDP.MKTP.CD); over GDP times one minus the labour share (0.3818 of GDP)',
      2023,
      note.profitOwnedAbroad,
    ),
    method.profitOwnedAbroad,
  ),
  profitsFromAbroad: measured(
    ofGdp(0.0025),
    from.imfPayments.at(
      'IMF BOP, credit (CD_T): D_F5_D4S (direct investment income on equity, with reinvested earnings), 2021, 2022, 2023, over World Bank NY.GDP.MKTP.CD of the same years',
      2023,
      note.profitReceivedAbroad,
    ),
    method.profitReceivedAbroad,
  ),
  machinesFromAbroad: measured(
    share(0.4464),
    from.eurostatFigaroIi.at(
      'naio_10_fcp_ii4; c_dest=IN; ind_ava=J62_63+C26+C28; all ind_use; 2023',
      2023,
      'Imported over all use of software and computer services, computers and electronics, and machinery (J62_63 0.34, C26 0.62, C28 0.39)',
    ),
    method.machineImportShare,
  ),
  marketValue: measured(
    ofGdp(1.35),
    from.nseMarketPulse.at(
      'NSE, press release of 1 January 2026 (Market Pulse), Table 1.2: market cap to GDP ratio 135% on 31 December 2025 (three-month average market cap, nominal GDP of the last four quarters); Rs 474 lakh crore',
      2025,
      'Companies listed on the National Stock Exchange, where nearly all large Indian companies are listed. The World Bank figure adds the BSE, which lists mostly the same companies, and so counts them twice',
    ),
  ),
  pricePerProfit: measured(
    ratio(24.81),
    from.damodaranCountryAverages.at(
      'Damodaran, Country Averages (data as of January 2026), column median(Trailing PE), row India',
      2026,
      'Median of the trailing price-to-earnings ratios of 4520 listed companies; a median of companies, not the price of the whole market over its profits',
    ),
  ),
  lostToCrime: estimated(
    ofGdp(0.0002),
    method.businessCrimeFromShrink,
    from.sensormaticShrink2017.at(
      'Sensormatic Global Shrink Index 2017-2018, Figure 2.3 (2.13% of sales, USD 0.52 bn) / World Bank NY.GDP.MKTP.CD 2017',
      2017,
      note.businessCrimeCost15,
    ),
  ),
  theftInsured: estimated(
    ofGdp(0.000072),
    method.gapMedianPeers,
    from.gdvTheft2024.at(
      'median of 33 countries with the same data (any country): DEU BEL BGR CZE DNK IRL GRC ESP FRA HRV CYP LVA LTU LUX MLT NLD AUT POL PRT ROU SVN SVK FIN SWE ISL LIE CHE MNE MKD ALB SRB TUR XKX',
      2024,
      'No published figure for this country. Estimated from similar countries (South Asia, lower middle income).',
    ),
  ),
  capital: estimated(
    ratio(1.8178),
    method.capitalFill,
    from.eurostatNfaIndustry.at(
      'Median of 35 measured countries in Europe and the OECD (1.8178); not scaled by the Penn World Table (3.8305): across the measured countries its capital per GDP does not follow what is measured here',
      2023,
      note.businessCapitalToGdp,
    ),
  ),
} satisfies Partial<Country['companies']>;

export const banks = {
  capital: measured(
    share(0.0852),
    from.wbBankCapital.at(
      'World Bank FB.BNK.CAPA.ZS, 2025 (from the IMF Financial Soundness Indicators)',
      2025,
      note.bankCapitalToAssets,
    ),
  ),
  capitalForRisk: measured(
    share(0.1559),
    from.wbGfddCapital.at(
      'World Bank GFDD.SI.05, 2020 (from the IMF Financial Soundness Indicators)',
      2020,
      note.bankCapitalToRiskAssets,
    ),
  ),
  badLoans: measured(share(0.02062835695), from.worldBank.at('FB.AST.NPER.ZS', 2025)),
  officeLoans: estimated(
    ofGdp(0.0698),
    method.officeLoansFromBankCredit,
    from.worldBank.at(
      'World Bank WDI FD.AST.PRVT.GD.ZS (44.0% of GDP) times 0.158',
      2025,
      note.officeLoans5,
    ),
  ),
  officesEmpty: estimated(
    share(0.093),
    method.officeVacancyRegional,
    from.savillsEuropeOfficeQ32025.at(
      'Savills, European Office Occupational Spotlight Q3 2025, p. 2: average European office vacancy 9.3%',
      2025,
      note.officeVacancy2,
    ),
  ),
} satisfies Partial<Country['banks']>;

export const abroad = {
  inWhatHouseholdsBuy: measured(
    share(0.154),
    from.figaro.at(
      'FIGARO naio_10_fcp_ii4, 2024, c_dest IN, column P3_S14 (households), with the imports of every industry for the content of home-made products',
      2024,
      'Of what households buy, 7.1% is imported as it is or bought abroad and 8.3% is the imported part of things made at home. At basic prices, without taxes on products.',
    ),
    method.consumptionImportFigaro,
  ),
  fuel: measured(
    ofGdp(-0.0392),
    from.worldBankTrade.at(
      'WDI TX.VAL.FUEL.ZS.UN, TM.VAL.FUEL.ZS.UN, TX.VAL.MRCH.CD.WT, TM.VAL.MRCH.CD.WT, NY.GDP.MKTP.CD, 2025',
      2025,
      'Exports of fuel 1.5% of GDP, imports 5.4%. Positive: the country loses when the price falls.',
    ),
    method.netCommodityExports,
  ),
  metals: measured(
    ofGdp(-0.0105),
    from.worldBankTrade.at(
      'WDI TX.VAL.MMTL.ZS.UN, TM.VAL.MMTL.ZS.UN, TX.VAL.MRCH.CD.WT, TM.VAL.MRCH.CD.WT, NY.GDP.MKTP.CD, 2025',
      2025,
      'Exports of ores and metals 0.4% of GDP, imports 1.5%. Positive: the country loses when the price falls.',
    ),
    method.netCommodityExports,
  ),
  food: measured(
    ofGdp(0.0039),
    from.worldBankTrade.at(
      'WDI TX.VAL.FOOD.ZS.UN, TM.VAL.FOOD.ZS.UN, TX.VAL.MRCH.CD.WT, TM.VAL.MRCH.CD.WT, NY.GDP.MKTP.CD, 2025',
      2025,
      'Exports of food 1.4% of GDP, imports 1.0%. Positive: the country loses when the price falls.',
    ),
    method.netCommodityExports,
  ),
  visitorsSpend: measured(
    ofGdp(0.00810643),
    from.imfBopTravel.at(
      'IMF BOP (BPM6) SD Travel, CD_T credit (spending of foreign visitors in the country), USD, 2025, divided by WDI NY.GDP.MKTP.CD 2025',
      2025,
    ),
    method.travelShareGdp,
  ),
  travellersSpend: measured(
    ofGdp(0.00908888),
    from.imfBopTravel.at(
      'IMF BOP (BPM6) SD Travel, DB_T debit (spending of residents travelling abroad), USD, 2025, divided by WDI NY.GDP.MKTP.CD 2025',
      2025,
    ),
    method.travelShareGdp,
  ),
  sentHome: measured(
    ofGdp(0.0385554),
    from.worldBank.at('WDI BX.TRF.PWKR.DT.GD.ZS 2025, divided by 100', 2025),
  ),
  sentAway: measured(
    ofGdp(0.00309101),
    from.worldBank.at('WDI BM.TRF.PWKR.CD.DT 2025 divided by WDI NY.GDP.MKTP.CD 2025', 2025),
    method.remittancesOutShare,
  ),
  exportsBilledIn: measured(
    share({ USD: 0.8677, EUR: 0.0771, other: 0.0552 }),
    from.invoicing2025.at(
      'second sheet, columns ExportUSD_20 to ExportHome_20, IND, 2014',
      2014,
      'Trade in goods. The newest figure there is, and old. The share of its own money is not reported and sits inside other.',
    ),
    method.billedOther,
  ),
  importsBilledIn: measured(
    share({ USD: 0.8937, EUR: 0.0716, other: 0.0347 }),
    from.invoicing2025.at(
      'second sheet, columns ImportUSD_20 to ImportHome_20, IND, 2014',
      2014,
      'Trade in goods. The newest figure there is, and old. The share of its own money is not reported and sits inside other.',
    ),
    method.billedOther,
  ),
  soldAtWorldPrice: measured(
    share({ fuel: 0.0919, metals: 0.0203, food: 0.0609 }),
    from.wbWorldPriceGoods.at(
      {
        fuel: 'World Bank TX.VAL.FUEL.ZS.UN x TX.VAL.MRCH.CD.WT / BX.GSR.GNFS.CD, mean of 2023, 2024, 2025',
        metals:
          'World Bank TX.VAL.MMTL.ZS.UN x TX.VAL.MRCH.CD.WT / BX.GSR.GNFS.CD, mean of 2023, 2024, 2025',
        food: 'World Bank TX.VAL.FOOD.ZS.UN x TX.VAL.MRCH.CD.WT / BX.GSR.GNFS.CD, mean of 2023, 2024, 2025',
      },
      2025,
    ),
    method.worldPriceShare,
  ),
  boughtAtWorldPrice: measured(
    share({ fuel: 0.2417, metals: 0.0536, food: 0.0384 }),
    from.wbWorldPriceGoods.at(
      {
        fuel: 'World Bank TM.VAL.FUEL.ZS.UN x TM.VAL.MRCH.CD.WT / BM.GSR.GNFS.CD, mean of 2023, 2024, 2025',
        metals:
          'World Bank TM.VAL.MMTL.ZS.UN x TM.VAL.MRCH.CD.WT / BM.GSR.GNFS.CD, mean of 2023, 2024, 2025',
        food: 'World Bank TM.VAL.FOOD.ZS.UN x TM.VAL.MRCH.CD.WT / BM.GSR.GNFS.CD, mean of 2023, 2024, 2025',
      },
      2025,
    ),
    method.worldPriceShare,
  ),
  owns: measured(
    ofGdp({
      all: 0.3057,
      direct: 0.07648,
      shares: 0.002588,
      bonds: 0.001639,
      loans: 0.04915,
      reserves: 0.1759,
    }),
    from.imfIipKinds.at(
      {
        all: 'IMF IIP, IND, A_P, IIP, US dollars, 2025',
        direct: 'IMF IIP, IND, A_P, D, US dollars, 2025',
        shares: 'IMF IIP, IND, A_P, P_F5_MV, US dollars, 2025',
        bonds: 'IMF IIP, IND, A_P, P_F3_MV, US dollars, 2025',
        loans: 'IMF IIP, IND, A_P, O, US dollars, 2025',
        reserves: 'IMF IIP, IND, A_P, R, US dollars, 2025',
      },
      2025,
    ),
    method.foreignPosition,
  ),
  owes: measured(
    ofGdp({ all: 0.374, direct: 0.1434, shares: 0.03329, bonds: 0.03218, loans: 0.1651 }),
    from.imfIipKinds.at(
      {
        all: 'IMF IIP, IND, L_P, IIP, US dollars, 2025',
        direct: 'IMF IIP, IND, L_P, D, US dollars, 2025',
        shares: 'IMF IIP, IND, L_P, P_F5_MV, US dollars, 2025',
        bonds: 'IMF IIP, IND, L_P, P_F3_MV, US dollars, 2025',
        loans: 'IMF IIP, IND, L_P, O, US dollars, 2025',
      },
      2025,
    ),
    method.foreignPosition,
  ),
  earns: measured(
    ofGdp({ all: 0.00919, direct: 0.003017, bonds: 0.0001039, loans: 0.00103, reserves: 0.005039 }),
    from.imfBopIncome.at(
      {
        all: 'IMF BOP, IND, CD_T, _T_F_D4P, US dollars, 2025',
        direct: 'IMF BOP, IND, CD_T, D_F_D4P, US dollars, 2025',
        bonds: 'IMF BOP, IND, CD_T, P_F3_D41, US dollars, 2025',
        loans: 'IMF BOP, IND, CD_T, O_F_D4P, US dollars, 2025',
        reserves: 'IMF BOP, IND, CD_T, R_F_D4P, US dollars, 2025',
      },
      2025,
    ),
    method.foreignIncome,
  ),
  pays: measured(
    ofGdp({ all: 0.02473, direct: 0.01519, shares: 0.001596, bonds: 0.0009699, loans: 0.006974 }),
    from.imfBopIncome.at(
      {
        all: 'IMF BOP, IND, DB_T, _T_F_D4P, US dollars, 2025',
        direct: 'IMF BOP, IND, DB_T, D_F_D4P, US dollars, 2025',
        shares: 'IMF BOP, IND, DB_T, P_F5_D4S, US dollars, 2025',
        bonds: 'IMF BOP, IND, DB_T, P_F3_D41, US dollars, 2025',
        loans: 'IMF BOP, IND, DB_T, O_F_D4P, US dollars, 2025',
      },
      2025,
    ),
    method.foreignIncome,
  ),
  rateOfOtherBanks: estimated(
    share(0.0428),
    method.policyRateAbroad,
    from.ourFill.at(
      'Mean of policy_rate of 78 other moneys, weighted by (exports + imports) x gdp of the countries on each',
      2026,
    ),
  ),
  sellsMachines: measured(
    share(0.05094),
    from.eurostatFigaroIi.at(
      'naio_10_fcp_ii4; c_orig=IN; all c_dest but its own; ind_ava=J62_63+C26+C28; all ind_use; 2023',
      2023,
      note.machineExportShare2,
    ),
    method.machineExportShare,
  ),
  stateDebtIn: measured(
    share({ USD: 0.7958, EUR: 0.0465, other: 0.1577 }),
    from.wbIdsCurrency.at(
      {
        USD: 'International Debt Statistics, DT.CUR.USDL.ZS, IND, 2025',
        EUR: 'International Debt Statistics, DT.CUR.EURO.ZS, IND, 2025',
        other: 'International Debt Statistics, 1 less DT.CUR.USDL.ZS and DT.CUR.EURO.ZS, IND, 2025',
      },
      2025,
      {
        other:
          'Long-term debt abroad of the state and public companies, and what the state guarantees. 15% is in yen. Debt in its own money, if any, is in here: the source has no line for it.',
        rest: 'Long-term debt abroad of the state and public companies, and what the state guarantees.',
      },
    ),
    method.debtCurrency,
  ),
  ownsIn: estimated(
    share({ own: 0.02285, USD: 0.4681, EUR: 0.1341, other: 0.3749 }),
    method.currencySharesFilled,
    from.imfIipSplit.at(
      'IMF IIP, IND, A_P, by kind, 2025; currencies of each kind from the sources in the note',
      2025,
      {
        own: "Whole companies 16%: the money of the countries they are in, 2025; shares 1%: the IMF by currency, 2025; bonds 1%: the IMF by currency, 2025; loans and deposits 25%: the table of 2012; reserves 58%: the world's mix, with 18% gold as other. This is its own money",
        rest: "Whole companies 16%: the money of the countries they are in, 2025; shares 1%: the IMF by currency, 2025; bonds 1%: the IMF by currency, 2025; loans and deposits 25%: the table of 2012; reserves 58%: the world's mix, with 18% gold as other",
      },
    ),
  ),
  owesIn: estimated(
    share({ own: 0.612, USD: 0.3088, EUR: 0.01804, other: 0.06119 }),
    method.currencySharesFilled,
    from.imfIipSplit.at(
      'IMF IIP, IND, L_P, by kind, 2025; currencies of each kind from the sources in the note',
      2025,
      {
        own: "Shares and stakes 45%: its own money, in which they are priced; bonds and loans 55%: own money from the World Bank, 2026Q2, the rest as in the money of the state's debt abroad, 2025. This is its own money",
        rest: "Shares and stakes 45%: its own money, in which they are priced; bonds and loans 55%: own money from the World Bank, 2026Q2, the rest as in the money of the state's debt abroad, 2025",
      },
    ),
  ),
} satisfies Partial<Country['abroad']>;

export const crime = {
  murders: measured(
    per100k(2.815),
    from.wbWdiHomicide.at('World Bank WDI indicator VC.IHR.PSRC.P5', 2022, note.homicideRate3),
  ),
  thefts: estimated(
    per100k(873.7),
    method.gapMedianPeers,
    from.eurostatCrimOffCat.at(
      'median of 33 countries with the same data (any country): BEL BGR CZE DNK DEU IRL GRC ESP FRA HRV CYP LVA LTU LUX MLT NLD AUT POL PRT ROU SVN SVK FIN SWE ISL LIE CHE MNE MKD ALB SRB TUR XKX',
      2024,
      'No published figure for this country. Estimated from similar countries (South Asia, lower middle income).',
    ),
  ),
} satisfies Partial<Country['crime']>;
