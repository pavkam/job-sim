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
    ratio(1.046),
    from.worldBankBirths.at('World Bank API, SP.POP.BRTH.MF, 2024', 2024, note.sexRatioAtBirth),
  ),
  girlsLostInFirstYear: modelled(
    share(0.0094),
    from.worldBankBirths.at(
      'World Bank API, SP.DYN.IMRT.FE.IN, 2024',
      2024,
      note.infantMortalityGirls,
    ),
  ).within(
    { low: 0.008193, high: 0.010798, covers: 0.9 },
    from.whoGhoImr.at(
      "MDG_0000000001, SEX_FMLE, 2024: Low and High, over 1,000. UN IGME's bounds, which hold 90% by its report of 2020 (un_igme_2020)",
      2024,
    ),
  ),
  boysLostInFirstYear: modelled(
    share(0.0124),
    from.worldBankBirths.at(
      'World Bank API, SP.DYN.IMRT.MA.IN, 2024',
      2024,
      note.infantMortalityBoys,
    ),
  ).within(
    { low: 0.010833, high: 0.014117, covers: 0.9 },
    from.whoGhoImr.at(
      "MDG_0000000001, SEX_MLE, 2024: Low and High, over 1,000. UN IGME's bounds, which hold 90% by its report of 2020 (un_igme_2020)",
      2024,
    ),
  ),
  deathsOfWorkingAge: estimated(
    per100k(244.6),
    method.workingAgeDeathsFromAdultMortality,
    from.wbWdiAdultMortality.at(
      'World Bank WDI SP.DYN.AMRT.MA and SP.DYN.AMRT.FE (probability of dying between 15 and 60, per 1,000)',
      2024,
      note.workingAgeDeathRate,
    ),
  ),
  suicides: modelled(
    per100k(7.56),
    from.wbWdiSuicide.at('World Bank WDI indicator SH.STA.SUIC.P5', 2021, note.suicideRate4),
  ),
  beliefs: modelled(
    share({ christian: 0.886, unaffiliated: 0.082, other: 0.023 }),
    from.ciaFactbook2026.at(
      'The World Factbook, edition of January 2026, south-america/ec, People and Society: Religions',
      2023,
      "The Factbook lists: Roman Catholic 68.2%, Protestant 19% (Evangelical 18.3%, Adventist 0.6%, other Protestant 0.2%), Jehovah's Witness 1.4%, other 2.3%, none 8.2% don't know/no response 1% (2023 est.). We add up the groups it names into seven.",
    ),
    method.religionFactbookGroups,
  ),
  cameFrom: modelled(
    share({
      VEN: 0.6525,
      COL: 0.2139,
      ESP: 0.0285,
      PER: 0.0191,
      USA: 0.0182,
      CUB: 0.016,
      ITA: 0.0064,
      CHL: 0.0055,
      ARG: 0.0044,
      CHN: 0.0033,
      MEX: 0.0024,
      BRA: 0.0017,
      DEU: 0.0015,
      BOL: 0.0015,
      CAN: 0.0015,
      RUS: 0.0011,
      FRA: 0.0011,
    }),
    from.undesaIms2024.at(
      {
        VEN: 'International Migrant Stock 2024, Table 1, both sexes, mid-2024, destination ECU, origin VEN',
        COL: 'International Migrant Stock 2024, Table 1, both sexes, mid-2024, destination ECU, origin COL',
        ESP: 'International Migrant Stock 2024, Table 1, both sexes, mid-2024, destination ECU, origin ESP',
        PER: 'International Migrant Stock 2024, Table 1, both sexes, mid-2024, destination ECU, origin PER',
        USA: 'International Migrant Stock 2024, Table 1, both sexes, mid-2024, destination ECU, origin USA',
        CUB: 'International Migrant Stock 2024, Table 1, both sexes, mid-2024, destination ECU, origin CUB',
        ITA: 'International Migrant Stock 2024, Table 1, both sexes, mid-2024, destination ECU, origin ITA',
        CHL: 'International Migrant Stock 2024, Table 1, both sexes, mid-2024, destination ECU, origin CHL',
        ARG: 'International Migrant Stock 2024, Table 1, both sexes, mid-2024, destination ECU, origin ARG',
        CHN: 'International Migrant Stock 2024, Table 1, both sexes, mid-2024, destination ECU, origin CHN',
        MEX: 'International Migrant Stock 2024, Table 1, both sexes, mid-2024, destination ECU, origin MEX',
        BRA: 'International Migrant Stock 2024, Table 1, both sexes, mid-2024, destination ECU, origin BRA',
        DEU: 'International Migrant Stock 2024, Table 1, both sexes, mid-2024, destination ECU, origin DEU',
        BOL: 'International Migrant Stock 2024, Table 1, both sexes, mid-2024, destination ECU, origin BOL',
        CAN: 'International Migrant Stock 2024, Table 1, both sexes, mid-2024, destination ECU, origin CAN',
        RUS: 'International Migrant Stock 2024, Table 1, both sexes, mid-2024, destination ECU, origin RUS',
        FRA: 'International Migrant Stock 2024, Table 1, both sexes, mid-2024, destination ECU, origin FRA',
      },
      2024,
      {
        VEN: 'Share of the people born abroad who live here that were born in VEN',
        COL: 'Share of the people born abroad who live here that were born in COL',
        ESP: 'Share of the people born abroad who live here that were born in ESP',
        PER: 'Share of the people born abroad who live here that were born in PER',
        USA: 'Share of the people born abroad who live here that were born in USA',
        CUB: 'Share of the people born abroad who live here that were born in CUB',
        ITA: 'Share of the people born abroad who live here that were born in ITA',
        CHL: 'Share of the people born abroad who live here that were born in CHL',
        ARG: 'Share of the people born abroad who live here that were born in ARG',
        CHN: 'Share of the people born abroad who live here that were born in CHN',
        MEX: 'Share of the people born abroad who live here that were born in MEX',
        BRA: 'Share of the people born abroad who live here that were born in BRA',
        DEU: 'Share of the people born abroad who live here that were born in DEU',
        BOL: 'Share of the people born abroad who live here that were born in BOL',
        CAN: 'Share of the people born abroad who live here that were born in CAN',
        RUS: 'Share of the people born abroad who live here that were born in RUS',
        FRA: 'Share of the people born abroad who live here that were born in FRA',
      },
    ),
  ),
  netMigration: modelled(
    aYear(0.00087),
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
    people(9_207_015),
    from.iloModel.at(
      'EAP_2EAP_SEX_AGE_NB_A; sex=SEX_T; classif1=AGE_YTHADULT_YGE15',
      2025,
      note.workforce,
    ),
  ),
  outForAYear: measured(
    share(0.133712),
    from.workSurveys.at(
      'UNE_TUNE_SEX_AGE_DUR_NB_A; sex=SEX_T; DUR_AGGREGATE_MGE12 / the sum of all durations given; survey BA:19',
      2025,
      note.longTermUnemployedShare3,
    ),
    method.longTermShare,
  ),
  findWorkInAMonth: estimated(
    share(0.1863),
    method.jobFindingFromLongTerm,
    from.teamLabourGroups.at(
      'long_term_unemployed_share 0.134 (measured), fitted on 35 countries',
      2025,
      'Chance per month of finding a job, fitted from the share of unemployed out of work a year or more (13%). Typical error about 2.4 percentage points.',
    ),
  ),
  takePart: modelled(
    share(0.66148),
    from.iloModel.at(
      'EAP_2WAP_SEX_AGE_RT_A; sex=SEX_T; classif1=AGE_YTHADULT_YGE15',
      2025,
      note.participationRate,
    ),
  ),
  selfEmployed: modelled(
    share(0.500454),
    from.iloModel.at(
      'EMP_2EMP_SEX_STE_NB_A; sex=SEX_T; STE_AGGREGATE_SLF / STE_AGGREGATE_TOTAL',
      2025,
      note.selfEmployedShare,
    ),
  ),
  informalOutsideFarms: measured(
    share(0.56734),
    from.ilostatSdgInformal.at(
      'SDG_0831_SEX_ECO_RT_A; sex=SEX_T; classif1=ECO_SECTOR_NAG; survey BA:19',
      2025,
      note.informalShareNonfarm,
    ),
  ),
  readyForAi: modelled(
    index(0.442),
    from.imfAipi.at('IMF AI_HUB_AI_INFRASTRUCTURE, indicator AIPI, 2023', 2023),
  ),
  payOfGroups: estimated(
    ratio({
      farming: 0.659187,
      factory: 1.000401,
      trades: 0.97749,
      services: 0.952957,
      care: 1.591799,
      office: 1.312723,
      knowledge: 1.741247,
      executive: 2.893189,
    }),
    method.payByGroup,
    from.ilostatEarnings.at(
      'EAR_EMTA_SEX_OCU_CUR_NB_A; ISCO-08 major groups; CUR_TYPE_LCU; survey BA:19, 2025',
      2025,
      note.payByGroup2,
    ),
  ),
  payMedian: measured(
    ratio(0.8729),
    from.iloPaySpread.at(
      'EAR_EMTM_SEX_NB_A / EAR_EMTA_SEX_NB_A; SEX_T; survey BA:19',
      2025,
      note.payMedian,
    ),
    method.payMedian,
  ),
  bestPaidTenthFrom: estimated(
    ratio(1.703),
    method.payTopTenth,
    from.iloPaySpread.at(
      'EAR_EMTM_SEX_NB_A / EAR_EMTA_SEX_NB_A; SEX_T; survey BA:19',
      2025,
      note.payTopTenthFrom,
    ),
  ),
  paySpreadWithin: estimated(
    ratio(0.5101),
    method.paySpreadWithin,
    from.iloPaySpread.at(
      'EAR_EMTG_SEX_NB_A; SEX_T; survey BA:19',
      2025,
      'Gini index of pay to be met: 0.349 (published). Differences between occupations alone give 0.208.',
    ),
  ),
  payOfTenths: modelled(
    share({
      d1: 0.00337,
      d2: 0.0121,
      d3: 0.02503,
      d4: 0.04051,
      d5: 0.05823,
      d6: 0.08032,
      d7: 0.1133,
      d8: 0.1427,
      d9: 0.1785,
      d10: 0.346,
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
  bornAbroad: measured(
    share(0.02),
    from.ilostatForeignBorn.at(
      'ILOSTAT EMP_TEMP_SEX_OCU_CBR_NB_A, 2025, survey BA:19, OCU_ISCO08_TOTAL, CBR_BIR_FOREIGN / CBR_BIR_TOTAL',
      2025,
      note.foreignBornWorkerShare2,
    ),
  ),
  withoutCitizenship: estimated(
    share(0.02),
    method.migrantsFill,
    from.ourFill.at(
      'UN migrant stock 4.1% of the population (SM.POP.TOTL.ZS 2024) x 0.56, the median ratio of workers to population in 28 countries (Upper-middle income); groups in the pattern of 29 countries: Upper-middle income; at most the share born abroad',
      2025,
      note.noncitizenWorkerShare,
    ),
  ),
  bornAbroadByGroup: estimated(
    share({
      farming: 0.011,
      factory: 0.0245,
      trades: 0.0209,
      services: 0.028,
      care: 0.0249,
      office: 0.0155,
      knowledge: 0.0213,
      executive: 0.0477,
    }),
    method.migrantsByGroup,
    from.ilostatForeignBorn.at(
      'ILOSTAT EMP_TEMP_SEX_OCU_CBR_NB_A, 2025, survey BA:19, ISCO-08 major groups weighted by EMP_TEMP_SEX_OC2_NB_A 2025',
      2025,
      note.foreignBornShareByGroup2,
    ),
  ),
  withoutCitizenshipByGroup: estimated(
    share({
      farming: 0.0151,
      factory: 0.0223,
      trades: 0.0225,
      services: 0.0252,
      care: 0.0206,
      office: 0.0152,
      knowledge: 0.0177,
      executive: 0.0207,
    }),
    method.migrantsFill,
    from.ourFill.at(
      'UN migrant stock 4.1% of the population (SM.POP.TOTL.ZS 2024) x 0.56, the median ratio of workers to population in 28 countries (Upper-middle income); groups in the pattern of 29 countries: Upper-middle income; at most the share born abroad',
      2025,
      note.noncitizenShareByGroup,
    ),
  ),
  ageWithoutCitizenship: estimated(
    years(41.82),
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
    months(8.5),
    method.fillMedian,
    from.ourFill.at('Median of 20 countries: Upper-middle income', 2025, note.benefitMonths),
  ),
  assistance: estimated(
    share(0.07),
    method.assistancePoorestPeers,
    from.oecdTaxbenNrr.at(
      'median of RUS 0.110, CHL 0.000, TUR 0.000, BGR 0.190, ROU 0.070',
      2021,
      note.assistanceReplacement2,
    ),
  ),
  assistanceReaches: estimated(
    share(0.194),
    method.assistanceCoverage,
    from.iloSdg131.at(
      'ILO SDG_0131_SEX_SOC_RT SOC_CONTIG_VULN 29.4% (2021) x take-up 0.66 (DREES 2022, p. 24)',
      2021,
      note.assistanceCoverage3,
    ),
  ),
  haveARight: estimated(
    share(0.0504),
    method.benefitRightAfterJobLoss,
    from.ilostatUne.at(
      'Benefit share of all unemployed 0.027999999999999997 / (worked before 0.682 (2025, UNE_TUNE_SEX_CAT_NB_A) x out of work under 9 months 0.814 (2025, UNE_TUNE_SEX_AGE_DUR_NB_A))',
      2025,
      note.benefitRightAfterJobLoss3,
    ),
  ),
} satisfies Partial<Country['jobLoss']>;

export const leavingWork = {
  pensionAge: estimated(
    years(59.75),
    method.pensionAgeFill,
    from.oecdPagDps.at('median of 8 OECD countries, income level UMC', 2024, note.pensionAge),
  ),
  pension: estimated(
    share(0.722),
    method.fillMedian,
    from.ourFill.at(
      'Median of 4 countries: Americas, Upper-middle income',
      2025,
      note.pensionReplacement,
    ),
  ),
  pensionReaches: measured(
    share(0.661),
    from.iloSiq.at(
      'ILOSTAT SDG_0131_SEX_SOC_RT_A, classif1=SOC_CONTIG_PENSION, sex=SEX_T, undefined',
      2021,
      note.pensionCoverage2,
    ),
  ),
  disabilityReaches: measured(
    share(0.417),
    from.iloSiq.at(
      'ILOSTAT SDG_0131_SEX_SOC_RT_A, classif1=SOC_CONTIG_DISAB, sex=SEX_T, undefined',
      2021,
      note.disabilityCoverage2,
    ),
  ),
  retireEarly: estimated(
    share(0.0537),
    method.earlyExitAgeMix,
    from.cpsDws2026.at(
      'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:19, 2025',
      2025,
      note.earlyExitRetireShare12,
    ),
  ),
  retireEarlyYears: estimated(
    years(0.64),
    method.earlyExitYears,
    from.cpsDws2026.at(
      'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:19, 2025; pension age 59.8',
      2025,
      note.earlyExitRetireYears2,
    ),
  ),
  leaveIll: estimated(
    share(0.019),
    method.earlyExitAgeMix,
    from.cpsDws2026.at(
      'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 6) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:19, 2025',
      2025,
      note.earlyExitDisabledShare12,
    ),
  ),
  leaveIllYears: estimated(
    years(14.53),
    method.earlyExitYears,
    from.cpsDws2026.at(
      'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 6) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:19, 2025; pension age 59.8',
      2025,
      note.earlyExitDisabledYears2,
    ),
  ),
} satisfies Partial<Country['leavingWork']>;

export const households = {
  inequality: measured(
    share(0.4592),
    from.incomeSurveys.at(
      'PIP pip endpoint, survey ENEMDU 2025, welfare_type=income; gini',
      2025,
      note.gini3,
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
      'Median share of this tenth over 27 measured countries: Lower-middle income or Upper-middle income or High income',
      2025,
      note.wealthShareByBand,
    ),
  ),
  spend: estimated(
    share({
      d1: 0.0221553,
      d2: 0.0360024,
      d3: 0.0470297,
      d4: 0.0577549,
      d5: 0.0695878,
      d6: 0.0833342,
      d7: 0.0965669,
      d8: 0.121149,
      d9: 0.163949,
      d10: 0.30247,
    }),
    method.fillMedian,
    from.ourFill.at(
      'Median of 6 countries: Americas, Upper-middle income',
      2025,
      note.consumptionShareByBand,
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
    from.ourFill.at(
      'Median of 13 countries: Lower-middle income or Upper-middle income or High income',
      2025,
      note.savingRateByBand,
    ),
  ),
  payTaxes: estimated(
    share({
      d1: 0.0062253,
      d2: 0.011382,
      d3: 0.015661,
      d4: 0.019556,
      d5: 0.037244,
      d6: 0.046893,
      d7: 0.078482,
      d8: 0.097768,
      d9: 0.21874,
      d10: 0.46804,
    }),
    method.taxProgressivity,
    from.ourFill.at(
      'Income share of this tenth times the median of (income tax share / income share) over 16 measured countries, Lower-middle income or Upper-middle income or High income',
      2025,
      note.taxShareByBand2,
    ),
  ),
  mortgagesUnpaid: estimated(
    share(0.0291),
    method.mortgageNplFromBankNpl,
    from.worldBank.at(
      'World Bank WDI FB.AST.NPER.ZS (4.5%) times 0.65',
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
    share(0.0281),
    method.actualRentTotal,
    from.ourFill.at(
      'Rent by fifth of income, all fifths together 3.4% of spending, times 0.82',
      2024,
    ),
  ),
  rentByIncome: estimated(
    share({ q1: 0.075, q2: 0.0451, q3: 0.0435, q4: 0.0347, q5: 0.0238 }),
    method.actualRentFilled,
    from.ourFill.at(
      {
        q1: 'Filled: 22.5% tenants in this fifth, times 33.3% of spending',
        q2: 'Filled: 19.8% tenants in this fifth, times 22.7% of spending',
        q3: 'Filled: 21.4% tenants in this fifth, times 20.4% of spending',
        q4: 'Filled: 21.0% tenants in this fifth, times 16.5% of spending',
        q5: 'Filled: 19.9% tenants in this fifth, times 12.0% of spending',
      },
      2022,
    ),
  ),
  homes: estimated(
    share({
      q1: { rent_market: 0.2254 },
      q2: { rent_market: 0.1985 },
      q3: { rent_market: 0.2138 },
      q4: { rent_market: 0.2098 },
      q5: { rent_market: 0.199 },
    }),
    method.tenantsFilled,
    from.ourFill.at(
      {
        'q1.rent_market':
          'Filled: 20.9% of all households, from the census of 2022, times 1.08 in this fifth',
        'q3.rent_market':
          'Filled: 20.9% of all households, from the census of 2022, times 1.02 in this fifth',
        'q4.rent_market':
          'Filled: 20.9% of all households, from the census of 2022, times 1.00 in this fifth',
        rest: 'Filled: 20.9% of all households, from the census of 2022, times 0.95 in this fifth',
      },
      2022,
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
    dollarsAYear(1466),
    from.wbPipLine.at(
      'PIP pip endpoint, year 2025, fill_gaps, column spl: 7.651 international dollars of 2021 a day',
      2025,
      '7.65 a day in international dollars of 2021. The newest survey is of 2025, and the World Bank carries it on to 2025. What one person lives on, after taxes and help from the state; pay is before tax, and one pay often feeds a family.',
    ),
    method.povertyLine,
  ),
  belowPovertyLine: modelled(
    share(0.2633),
    from.wbPipLine.at(
      'PIP pip endpoint, year 2025, fill_gaps, column spr',
      2025,
      'Share of all people whose household has less than the line for each of its members. The newest survey is of 2025, and the World Bank carries it on to 2025.',
    ),
  ),
} satisfies Partial<Country['households']>;

export const state = {
  onWelfare: estimated(
    ofGdp(0.0353395),
    method.fillMedian,
    from.ourFill.at(
      'Median of 4 countries: Americas, Upper-middle income',
      2025,
      note.welfareSpending,
    ),
  ),
  onUnemployment: estimated(
    ofGdp(0.00114277),
    method.unemploymentSpending,
    from.ourFill.at(
      'Median of 10 countries that pay unemployment benefits: Upper-middle income',
      2025,
      note.unemploymentSpending2,
    ),
  ),
  onHealth: measured(ofGdp(0.046845336), from.worldBank.at('SH.XPD.GHED.GD.ZS', 2023)),
  onPolice: estimated(
    ofGdp(0.0091455),
    method.fillMedian,
    from.ourFill.at(
      'Median of 4 countries: Americas, Upper-middle income',
      2025,
      note.policeSpending,
    ),
  ),
  onPrisons: estimated(
    ofGdp(0.00154651),
    method.fillMedian,
    from.ourFill.at(
      'Median of 4 countries: Americas, Upper-middle income',
      2025,
      note.prisonSpending,
    ),
  ),
  yearsUntilRepaid: modelled(
    years(7.5),
    from.imfFm2026apr.at(
      'IMF Fiscal Monitor April 2026, Methodological and Statistical Appendix, Table A24, Average Term to Maturity, 2026 (years), Ecuador',
      2026,
      note.debtMaturity3,
    ),
  ),
  trusted: estimated(
    share(0.335),
    method.gapMedianPeers,
    from.oecdTrustSurvey.at(
      'median of 4 countries with the same region: CHL COL CRI MEX',
      2023,
      note.trustInGovernment8,
    ),
  ),
  assetsAbroad: measured(
    ofGdp(0),
    from.imfIip.at(
      'IMF IIP, assets, ECU, 2025: O_FL1_S13 + P_F3_S13_MV + P_F5_S13_MV',
      2025,
      note.stateForeignAssetsShareGdp2,
    ),
    method.stateAbroad,
  ),
  owesTo: estimated(
    share({ abroad: 0.721, central_bank: 0.05388, banks: 0.1137, funds: 0.06253, others: 0.0489 }),
    method.debtHoldersFill,
    from.ourFill.at(
      'Abroad: World Bank external debt statistics DT.DOD.DECT.CD.GG.AR.US over WEO debt, end of 2025. At home: median over ARG BRA COL MEX',
      2025,
      {
        abroad:
          'What the state owes abroad at the end of 2025, from external debt statistics, over all its debt.',
        rest: 'Not published. The middle value of 4 countries (Americas, Upper-middle income), scaled so that all holders add up to 1.',
      },
    ),
  ),
  invests: measured(
    ofGdp(0.03952),
    from.wbInvestmentByOwner.at(
      'World Bank NE.GDI.FTOT.ZS less NE.GDI.FPRV.ZS, ECU, 2024',
      2024,
      note.stateInvestmentShareGdp,
    ),
    method.stateInvestment,
  ),
} satisfies Partial<Country['state']>;

export const economy = {
  gdpAtHomePrices: measured(
    dollarsAYear(306_477_458_300),
    from.worldBank.at('NY.GDP.MKTP.PP.CD', 2025),
  ),
  growth: measured(share(0.03725948573), from.worldBank.at('NY.GDP.MKTP.KD.ZG', 2025)),
  usualGrowth: modelled(
    share(0.03),
    from.imfWeoTrend.at(
      'WEO, NGDP_RPCH, 2029, 2030, 2031',
      2031,
      'Middle of the last three years of the forecast: 2.8, 3.0, 3.0%',
    ),
    method.trendGrowth,
  ),
  usualRiseOfPrices: modelled(
    share(0.01523),
    from.imfWeoTrend.at(
      'WEO, NGDP_D, 2029, 2030, 2031',
      2031,
      'Middle of the last three years of the forecast: 1.5, 1.5, 1.5%',
    ),
    method.trendGrowth,
  ),
  inflation: measured(share(0.00710469325), from.worldBank.at('FP.CPI.TOTL.ZG', 2025)),
  inflationExpected: modelled(
    share(0.0168552),
    from.imfOutlook.at(
      'WEO PCPIPCH (inflation, average consumer prices), IMF staff projections 2026-2031, edition published 2026-10-13',
      2031,
      'Yearly projections: 2026 2.0%, 2027 2.1%, 2028 1.5%, 2029 1.5%, 2030 1.5%, 2031 1.5%',
    ),
    method.inflationExpected,
  ),
  inflationByYear: joined(
    modelled(
      share({ '2026': 0.020152 }),
      from.imfOutlook.at(
        'WEO PCPIPCH (inflation, average consumer prices), 2026',
        2026,
        note.inflationExpectedByYear,
      ),
    ),
    modelled(
      share({ '2027': 0.021 }),
      from.imfOutlook.at(
        'WEO PCPIPCH (inflation, average consumer prices), 2027',
        2027,
        note.inflationExpectedByYear,
      ),
    ),
    modelled(
      share({ '2028': 0.015 }),
      from.imfOutlook.at(
        'WEO PCPIPCH (inflation, average consumer prices), 2028',
        2028,
        note.inflationExpectedByYear,
      ),
    ),
    modelled(
      share({ '2029': 0.015 }),
      from.imfOutlook.at(
        'WEO PCPIPCH (inflation, average consumer prices), 2029',
        2029,
        note.inflationExpectedByYear,
      ),
    ),
    modelled(
      share({ '2030': 0.015 }),
      from.imfOutlook.at(
        'WEO PCPIPCH (inflation, average consumer prices), 2030',
        2030,
        note.inflationExpectedByYear,
      ),
    ),
    modelled(
      share({ '2031': 0.015 }),
      from.imfOutlook.at(
        'WEO PCPIPCH (inflation, average consumer prices), 2031',
        2031,
        note.inflationExpectedByYear,
      ),
    ),
  ),
  capitalPerGdp: modelled(
    ratio(5.6425),
    from.pwt110.at('Penn World Table 11.0, rnna / rgdpna, 2023', 2023, note.capitalOutputRatio),
    method.capitalOutputRatio,
  ),
  wearOfCapital: modelled(
    share(0.0387),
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
    ofGdp(0.067),
    from.wbWdiRents.at('WDI NY.GDP.TOTL.RT.ZS, 2021', 2021, note.resourceRentsShareGdp),
  ),
} satisfies Partial<Country['economy']>;

export const companies = {
  debt: estimated(
    ofGdp(0.4339),
    method.companyDebtFill,
    from.wbPrivateCredit.at(
      'World Bank FS.AST.PRVT.GD.ZS 2025 (58.9% of GDP) times 0.74, the median ratio of company debt (IMF GDD) to it in 22 countries of upper-middle income',
      2025,
      note.companyDebt,
    ),
  ),
  bankLoans: estimated(
    ofGdp(0.1161),
    method.banksFill,
    from.ecbBsiCompanies.at(
      'median of the 5 measured countries of upper-middle income in this file',
      2025,
      note.bankLoansCompanies2,
    ),
  ),
  loanRate: estimated(
    share(0.0899),
    method.banksFill,
    from.wbLendingRate.at(
      'median of the 47 measured countries of upper-middle income in this file',
      2025,
      note.lendingRateCompanies,
    ),
  ),
  cash: estimated(
    ofGdp(0.1334),
    method.banksFill,
    from.eurostatFinAccounts.at(
      'median of the 5 measured countries of upper-middle income in this file',
      2025,
      note.companyCash2,
    ),
  ),
  profitsOwnedAbroad: measured(
    share(0.0054),
    from.imfPayments.at(
      'IMF BOP, debit: D_F5_D4S (direct investment income on equity, with reinvested earnings) + P_F5_D4S (portfolio equity income), 2021, 2022, 2023, 0.0023 of GDP (World Bank NY.GDP.MKTP.CD); over GDP times one minus the labour share (0.4259 of GDP)',
      2023,
      note.profitOwnedAbroad,
    ),
    method.profitOwnedAbroad,
  ),
  profitsFromAbroad: measured(
    ofGdp(0),
    from.imfPayments.at(
      'IMF BOP, credit (CD_T): D_F5_D4S (direct investment income on equity, with reinvested earnings) + P_F5_D4S (portfolio equity income), 2021, 2022, 2023, over World Bank NY.GDP.MKTP.CD of the same years',
      2023,
    ),
    method.profitReceivedAbroad,
  ),
  machinesFromAbroad: estimated(
    share(0.5222),
    method.machineImportFill,
    from.eurostatFigaroIi.at(
      'median of 12 FIGARO countries, middle income',
      2023,
      note.machineImportShare4,
    ),
  ),
  pricePerProfit: estimated(
    ratio(11.215),
    method.fillMedian,
    from.damodaranCountryAverages.at(
      'Median of 6 countries: Americas, Upper-middle income',
      2026,
      note.equityPricePerProfit,
    ),
  ),
  lostToCrime: estimated(
    ofGdp(0.00113),
    method.gapMedianPeers,
    from.sensormaticShrink2017.at(
      'median of 3 countries with the same income level: BRA CHN MEX',
      2017,
      note.businessCrimeCost8,
    ),
  ),
  theftInsured: estimated(
    ofGdp(0.000029),
    method.gapMedianPeers,
    from.gdvTheft2024.at(
      'median of 6 countries with the same income level: MNE MKD ALB SRB TUR XKX',
      2024,
      note.insuredTheftLosses9,
    ),
  ),
  capital: estimated(
    ratio(1.8178),
    method.capitalFill,
    from.eurostatNfaIndustry.at(
      'Median of 35 measured countries in Europe and the OECD (1.8178); not scaled by the Penn World Table (5.6425): across the measured countries its capital per GDP does not follow what is measured here',
      2023,
      note.businessCapitalToGdp,
    ),
  ),
} satisfies Partial<Country['companies']>;

export const banks = {
  capital: measured(
    share(0.1085),
    from.wbBankCapital.at(
      'World Bank FB.BNK.CAPA.ZS, 2020 (from the IMF Financial Soundness Indicators)',
      2020,
      note.bankCapitalToAssets,
    ),
  ),
  capitalForRisk: measured(
    share(0.1667),
    from.wbGfddCapital.at(
      'World Bank GFDD.SI.05, 2019 (from the IMF Financial Soundness Indicators)',
      2019,
      note.bankCapitalToRiskAssets,
    ),
  ),
  badLoans: measured(share(0.04451968646), from.worldBank.at('FB.AST.NPER.ZS', 2025)),
  officeLoans: estimated(
    ofGdp(0.0913),
    method.officeLoansFromBankCredit,
    from.worldBank.at(
      'World Bank WDI FD.AST.PRVT.GD.ZS (57.6% of GDP) times 0.158',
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
  inWhatHouseholdsBuy: estimated(
    share(0.232),
    method.fillMedian,
    from.ourFill.at(
      'Median of 11 countries: Upper-middle income',
      2024,
      note.consumptionImportShare,
    ),
  ),
  fuel: measured(
    ofGdp(0.0055),
    from.worldBankTrade.at(
      'WDI TX.VAL.FUEL.ZS.UN, TM.VAL.FUEL.ZS.UN, TX.VAL.MRCH.CD.WT, TM.VAL.MRCH.CD.WT, NY.GDP.MKTP.CD, 2025',
      2025,
      'Exports of fuel 5.9% of GDP, imports 5.4%. Positive: the country loses when the price falls.',
    ),
    method.netCommodityExports,
  ),
  metals: measured(
    ofGdp(0.0225),
    from.worldBankTrade.at(
      'WDI TX.VAL.MMTL.ZS.UN, TM.VAL.MMTL.ZS.UN, TX.VAL.MRCH.CD.WT, TM.VAL.MRCH.CD.WT, NY.GDP.MKTP.CD, 2025',
      2025,
      'Exports of ores and metals 2.5% of GDP, imports 0.3%. Positive: the country loses when the price falls.',
    ),
    method.netCommodityExports,
  ),
  food: measured(
    ofGdp(0.1371),
    from.worldBankTrade.at(
      'WDI TX.VAL.FOOD.ZS.UN, TM.VAL.FOOD.ZS.UN, TX.VAL.MRCH.CD.WT, TM.VAL.MRCH.CD.WT, NY.GDP.MKTP.CD, 2025',
      2025,
      'Exports of food 16.7% of GDP, imports 3.0%. Positive: the country loses when the price falls.',
    ),
    method.netCommodityExports,
  ),
  visitorsSpend: measured(
    ofGdp(0.0148229),
    from.imfBopTravel.at(
      'IMF BOP (BPM6) SD Travel, CD_T credit (spending of foreign visitors in the country), USD, 2025, divided by WDI NY.GDP.MKTP.CD 2025',
      2025,
    ),
    method.travelShareGdp,
  ),
  travellersSpend: measured(
    ofGdp(0.0109339),
    from.imfBopTravel.at(
      'IMF BOP (BPM6) SD Travel, DB_T debit (spending of residents travelling abroad), USD, 2025, divided by WDI NY.GDP.MKTP.CD 2025',
      2025,
    ),
    method.travelShareGdp,
  ),
  sentHome: measured(
    ofGdp(0.0593352),
    from.worldBank.at('WDI BX.TRF.PWKR.DT.GD.ZS 2025, divided by 100', 2025),
  ),
  sentAway: measured(
    ofGdp(0.00343034),
    from.worldBank.at('WDI BM.TRF.PWKR.CD.DT 2025 divided by WDI NY.GDP.MKTP.CD 2025', 2025),
    method.remittancesOutShare,
  ),
  exportsBilledIn: measured(
    share({ USD: 1, EUR: 0.000001893, other: 1.666e-7 }),
    from.invoicing2025.at(
      'second sheet, columns ExportUSD_20 to ExportHome_20, ECU, 2023',
      2023,
      'Trade in goods. Its own money is the US dollar.',
    ),
    method.billedOther,
  ),
  importsBilledIn: measured(
    share({ USD: 0.9495, EUR: 0.04219, other: 0.008283 }),
    from.invoicing2025.at(
      'second sheet, columns ImportUSD_20 to ImportHome_20, ECU, 2023',
      2023,
      'Trade in goods. Its own money is the US dollar.',
    ),
    method.billedOther,
  ),
  soldAtWorldPrice: measured(
    share({ fuel: 0.2273, metals: 0.0672, food: 0.481 }),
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
    share({ fuel: 0.2046, metals: 0.0102, food: 0.1083 }),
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
      all: 0.6242,
      direct: 0,
      shares: 0.023,
      bonds: 0.05838,
      loans: 0.4676,
      reserves: 0.07518,
      derivatives: 0,
    }),
    from.imfIipKinds.at(
      {
        all: 'IMF IIP, ECU, A_P, IIP, US dollars, 2025',
        direct: 'IMF IIP, ECU, A_P, D, US dollars, 2025',
        shares: 'IMF IIP, ECU, A_P, P_F5_MV, US dollars, 2025',
        bonds: 'IMF IIP, ECU, A_P, P_F3_MV, US dollars, 2025',
        loans: 'IMF IIP, ECU, A_P, O, US dollars, 2025',
        reserves: 'IMF IIP, ECU, A_P, R, US dollars, 2025',
        derivatives: 'IMF IIP, ECU, A_P, F_F7_T, US dollars, 2025',
      },
      2025,
    ),
    method.foreignPosition,
  ),
  owes: measured(
    ofGdp({
      all: 0.7467,
      direct: 0.1888,
      shares: 0.0008863,
      bonds: 0.1119,
      loans: 0.445,
      derivatives: 0,
    }),
    from.imfIipKinds.at(
      {
        all: 'IMF IIP, ECU, L_P, IIP, US dollars, 2025',
        direct: 'IMF IIP, ECU, L_P, D, US dollars, 2025',
        shares: 'IMF IIP, ECU, L_P, P_F5_MV, US dollars, 2025',
        bonds: 'IMF IIP, ECU, L_P, P_F3_MV, US dollars, 2025',
        loans: 'IMF IIP, ECU, L_P, O, US dollars, 2025',
        derivatives: 'IMF IIP, ECU, L_P, F_F7_T, US dollars, 2025',
      },
      2025,
    ),
    method.foreignPosition,
  ),
  earns: measured(
    ofGdp({ all: 0.001976, direct: 0, shares: 0, bonds: 0, loans: 0.0003739, reserves: 0.001602 }),
    from.imfBopIncome.at(
      {
        all: 'IMF BOP, ECU, CD_T, _T_F_D4P, US dollars, 2025',
        direct: 'IMF BOP, ECU, CD_T, D_F_D4P, US dollars, 2025',
        shares: 'IMF BOP, ECU, CD_T, P_F5_D4S, US dollars, 2025',
        bonds: 'IMF BOP, ECU, CD_T, P_F3_D41, US dollars, 2025',
        loans: 'IMF BOP, ECU, CD_T, O_F_D4P, US dollars, 2025',
        reserves: 'IMF BOP, ECU, CD_T, R_F_D4P, US dollars, 2025',
      },
      2025,
    ),
    method.foreignIncome,
  ),
  pays: measured(
    ofGdp({ all: 0.03055, direct: 0.006049, shares: 0, bonds: 0.005685, loans: 0.01882 }),
    from.imfBopIncome.at(
      {
        all: 'IMF BOP, ECU, DB_T, _T_F_D4P, US dollars, 2025',
        direct: 'IMF BOP, ECU, DB_T, D_F_D4P, US dollars, 2025',
        shares: 'IMF BOP, ECU, DB_T, P_F5_D4S, US dollars, 2025',
        bonds: 'IMF BOP, ECU, DB_T, P_F3_D41, US dollars, 2025',
        loans: 'IMF BOP, ECU, DB_T, O_F_D4P, US dollars, 2025',
      },
      2025,
    ),
    method.foreignIncome,
  ),
  rateOfOtherBanks: estimated(
    share(0.04416),
    method.policyRateAbroad,
    from.ourFill.at(
      'Mean of policy_rate of 78 other moneys, weighted by (exports + imports) x gdp of the countries on each',
      2026,
      note.policyRateAbroad,
    ),
  ),
  stateDebtIn: measured(
    share({ USD: 0.9816, EUR: 0.003732, other: 0.01466 }),
    from.wbIdsCurrency.at(
      {
        USD: 'International Debt Statistics, DT.CUR.USDL.ZS, ECU, 2025',
        EUR: 'International Debt Statistics, DT.CUR.EURO.ZS, ECU, 2025',
        other: 'International Debt Statistics, 1 less DT.CUR.USDL.ZS and DT.CUR.EURO.ZS, ECU, 2025',
      },
      2025,
      {
        USD: 'Long-term debt abroad of the state and public companies, and what the state guarantees. This is its own money.',
        rest: 'Long-term debt abroad of the state and public companies, and what the state guarantees.',
      },
    ),
    method.debtCurrency,
  ),
  ownsIn: estimated(
    share({ USD: 0.6387, EUR: 0.1796, other: 0.1817 }),
    method.currencySharesFilled,
    from.imfIipSplit.at(
      'IMF IIP, ECU, A_P, by kind, 2025; currencies of each kind from the sources in the note',
      2025,
      {
        USD: "Shares 4%: the middle of similar countries; bonds 9%: the middle of similar countries; loans and deposits 75%: the middle of similar countries; reserves 12%: the world's mix, with 38% gold as other. This is its own money",
        rest: "Shares 4%: the middle of similar countries; bonds 9%: the middle of similar countries; loans and deposits 75%: the middle of similar countries; reserves 12%: the world's mix, with 38% gold as other",
      },
    ),
  ),
  owesIn: estimated(
    share({ USD: 0.9852, EUR: 0.003012, other: 0.01183 }),
    method.currencySharesFilled,
    from.imfIipSplit.at(
      'IMF IIP, ECU, L_P, by kind, 2025; currencies of each kind from the sources in the note',
      2025,
      {
        USD: "Shares and stakes 19%: its own money, in which they are priced; bonds and loans 81%: the money of the state's debt abroad, 2025. This is its own money",
        rest: "Shares and stakes 19%: its own money, in which they are priced; bonds and loans 81%: the money of the state's debt abroad, 2025",
      },
    ),
  ),
} satisfies Partial<Country['abroad']>;

export const crime = {
  murders: measured(
    per100k(45.723),
    from.wbWdiHomicide.at('World Bank WDI indicator VC.IHR.PSRC.P5', 2023, note.homicideRate3),
  ),
  thefts: estimated(
    per100k(248.75),
    method.gapMedianPeers,
    from.eurostatCrimOffCat.at(
      'median of 6 countries with the same income level: MNE MKD ALB SRB TUR XKX',
      2024,
      note.theftRate8,
    ),
  ),
} satisfies Partial<Country['crime']>;
