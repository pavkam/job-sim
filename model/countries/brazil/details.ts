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
    ratio(1.045),
    from.worldBankBirths.at('World Bank API, SP.POP.BRTH.MF, 2024', 2024, note.sexRatioAtBirth),
  ),
  girlsLostInFirstYear: modelled(
    share(0.0108),
    from.worldBankBirths.at(
      'World Bank API, SP.DYN.IMRT.FE.IN, 2024',
      2024,
      note.infantMortalityGirls,
    ),
  ).within(
    { low: 0.009196, high: 0.012834, covers: 0.9 },
    from.whoGhoImr.at(
      "MDG_0000000001, SEX_FMLE, 2024: Low and High, over 1,000. UN IGME's bounds, which hold 90% by its report of 2020 (un_igme_2020)",
      2024,
    ),
  ),
  boysLostInFirstYear: modelled(
    share(0.0136),
    from.worldBankBirths.at(
      'World Bank API, SP.DYN.IMRT.MA.IN, 2024',
      2024,
      note.infantMortalityBoys,
    ),
  ).within(
    { low: 0.011565, high: 0.015986, covers: 0.9 },
    from.whoGhoImr.at(
      "MDG_0000000001, SEX_MLE, 2024: Low and High, over 1,000. UN IGME's bounds, which hold 90% by its report of 2020 (un_igme_2020)",
      2024,
    ),
  ),
  deathsOfWorkingAge: estimated(
    per100k(300.8),
    method.workingAgeDeathsFromAdultMortality,
    from.wbWdiAdultMortality.at(
      'World Bank WDI SP.DYN.AMRT.MA and SP.DYN.AMRT.FE (probability of dying between 15 and 60, per 1,000)',
      2024,
      note.workingAgeDeathRate,
    ),
  ),
  suicides: modelled(
    per100k(7.59),
    from.wbWdiSuicide.at('World Bank WDI indicator SH.STA.SUIC.P5', 2021, note.suicideRate4),
  ),
  beliefs: modelled(
    share({ christian: 0.837, unaffiliated: 0.093, other: 0.0856 }),
    from.ciaFactbook2026.at(
      'The World Factbook, edition of January 2026, south-america/br, People and Society: Religions',
      2022,
      'The Factbook lists: Roman Catholic 56.8%, Evangelical 26.9%, none 9.3%, other 4%, Spirtism (Espirita) 1.8%, unspecified 1.4%, Umbanda and Candomble 1.1%, Indigenous religions .06%, undeclared 0.2% (2022). We add up the groups it names into seven.',
    ),
    method.religionFactbookGroups,
  ),
  cameFrom: modelled(
    share({
      VEN: 0.4067,
      PRT: 0.1043,
      HTI: 0.0628,
      PRY: 0.0384,
      JPN: 0.0375,
      BOL: 0.033,
      ITA: 0.0283,
      ESP: 0.0236,
      ARG: 0.0223,
      USA: 0.0197,
      URY: 0.0194,
      CHN: 0.0174,
      CUB: 0.0165,
      PER: 0.0154,
      DEU: 0.0129,
      CHL: 0.0123,
      AGO: 0.0108,
      LBN: 0.0106,
      FRA: 0.008,
      COL: 0.0073,
      KOR: 0.0067,
      SYR: 0.0059,
      AFG: 0.005,
      GBR: 0.0044,
      EGY: 0.0027,
      NLD: 0.0027,
      MEX: 0.0023,
      CHE: 0.0022,
      AUT: 0.0018,
      GUY: 0.0018,
      IND: 0.0017,
      NGA: 0.0017,
      ISR: 0.0017,
      ECU: 0.0016,
      BEL: 0.0015,
      CAN: 0.0015,
      UKR: 0.0014,
      ZAF: 0.0014,
      MOZ: 0.0012,
      MAR: 0.0012,
      GRC: 0.0011,
      HUN: 0.0011,
      COD: 0.0011,
      GNB: 0.0011,
      CPV: 0.001,
    }),
    from.undesaIms2024.at(
      {
        VEN: 'International Migrant Stock 2024, Table 1, both sexes, mid-2024, destination BRA, origin VEN',
        PRT: 'International Migrant Stock 2024, Table 1, both sexes, mid-2024, destination BRA, origin PRT',
        HTI: 'International Migrant Stock 2024, Table 1, both sexes, mid-2024, destination BRA, origin HTI',
        PRY: 'International Migrant Stock 2024, Table 1, both sexes, mid-2024, destination BRA, origin PRY',
        JPN: 'International Migrant Stock 2024, Table 1, both sexes, mid-2024, destination BRA, origin JPN',
        BOL: 'International Migrant Stock 2024, Table 1, both sexes, mid-2024, destination BRA, origin BOL',
        ITA: 'International Migrant Stock 2024, Table 1, both sexes, mid-2024, destination BRA, origin ITA',
        ESP: 'International Migrant Stock 2024, Table 1, both sexes, mid-2024, destination BRA, origin ESP',
        ARG: 'International Migrant Stock 2024, Table 1, both sexes, mid-2024, destination BRA, origin ARG',
        USA: 'International Migrant Stock 2024, Table 1, both sexes, mid-2024, destination BRA, origin USA',
        URY: 'International Migrant Stock 2024, Table 1, both sexes, mid-2024, destination BRA, origin URY',
        CHN: 'International Migrant Stock 2024, Table 1, both sexes, mid-2024, destination BRA, origin CHN',
        CUB: 'International Migrant Stock 2024, Table 1, both sexes, mid-2024, destination BRA, origin CUB',
        PER: 'International Migrant Stock 2024, Table 1, both sexes, mid-2024, destination BRA, origin PER',
        DEU: 'International Migrant Stock 2024, Table 1, both sexes, mid-2024, destination BRA, origin DEU',
        CHL: 'International Migrant Stock 2024, Table 1, both sexes, mid-2024, destination BRA, origin CHL',
        AGO: 'International Migrant Stock 2024, Table 1, both sexes, mid-2024, destination BRA, origin AGO',
        LBN: 'International Migrant Stock 2024, Table 1, both sexes, mid-2024, destination BRA, origin LBN',
        FRA: 'International Migrant Stock 2024, Table 1, both sexes, mid-2024, destination BRA, origin FRA',
        COL: 'International Migrant Stock 2024, Table 1, both sexes, mid-2024, destination BRA, origin COL',
        KOR: 'International Migrant Stock 2024, Table 1, both sexes, mid-2024, destination BRA, origin KOR',
        SYR: 'International Migrant Stock 2024, Table 1, both sexes, mid-2024, destination BRA, origin SYR',
        AFG: 'International Migrant Stock 2024, Table 1, both sexes, mid-2024, destination BRA, origin AFG',
        GBR: 'International Migrant Stock 2024, Table 1, both sexes, mid-2024, destination BRA, origin GBR',
        EGY: 'International Migrant Stock 2024, Table 1, both sexes, mid-2024, destination BRA, origin EGY',
        NLD: 'International Migrant Stock 2024, Table 1, both sexes, mid-2024, destination BRA, origin NLD',
        MEX: 'International Migrant Stock 2024, Table 1, both sexes, mid-2024, destination BRA, origin MEX',
        CHE: 'International Migrant Stock 2024, Table 1, both sexes, mid-2024, destination BRA, origin CHE',
        AUT: 'International Migrant Stock 2024, Table 1, both sexes, mid-2024, destination BRA, origin AUT',
        GUY: 'International Migrant Stock 2024, Table 1, both sexes, mid-2024, destination BRA, origin GUY',
        IND: 'International Migrant Stock 2024, Table 1, both sexes, mid-2024, destination BRA, origin IND',
        NGA: 'International Migrant Stock 2024, Table 1, both sexes, mid-2024, destination BRA, origin NGA',
        ISR: 'International Migrant Stock 2024, Table 1, both sexes, mid-2024, destination BRA, origin ISR',
        ECU: 'International Migrant Stock 2024, Table 1, both sexes, mid-2024, destination BRA, origin ECU',
        BEL: 'International Migrant Stock 2024, Table 1, both sexes, mid-2024, destination BRA, origin BEL',
        CAN: 'International Migrant Stock 2024, Table 1, both sexes, mid-2024, destination BRA, origin CAN',
        UKR: 'International Migrant Stock 2024, Table 1, both sexes, mid-2024, destination BRA, origin UKR',
        ZAF: 'International Migrant Stock 2024, Table 1, both sexes, mid-2024, destination BRA, origin ZAF',
        MOZ: 'International Migrant Stock 2024, Table 1, both sexes, mid-2024, destination BRA, origin MOZ',
        MAR: 'International Migrant Stock 2024, Table 1, both sexes, mid-2024, destination BRA, origin MAR',
        GRC: 'International Migrant Stock 2024, Table 1, both sexes, mid-2024, destination BRA, origin GRC',
        HUN: 'International Migrant Stock 2024, Table 1, both sexes, mid-2024, destination BRA, origin HUN',
        COD: 'International Migrant Stock 2024, Table 1, both sexes, mid-2024, destination BRA, origin COD',
        GNB: 'International Migrant Stock 2024, Table 1, both sexes, mid-2024, destination BRA, origin GNB',
        CPV: 'International Migrant Stock 2024, Table 1, both sexes, mid-2024, destination BRA, origin CPV',
      },
      2024,
      {
        VEN: 'Share of the people born abroad who live here that were born in VEN',
        PRT: 'Share of the people born abroad who live here that were born in PRT',
        HTI: 'Share of the people born abroad who live here that were born in HTI',
        PRY: 'Share of the people born abroad who live here that were born in PRY',
        JPN: 'Share of the people born abroad who live here that were born in JPN',
        BOL: 'Share of the people born abroad who live here that were born in BOL',
        ITA: 'Share of the people born abroad who live here that were born in ITA',
        ESP: 'Share of the people born abroad who live here that were born in ESP',
        ARG: 'Share of the people born abroad who live here that were born in ARG',
        USA: 'Share of the people born abroad who live here that were born in USA',
        URY: 'Share of the people born abroad who live here that were born in URY',
        CHN: 'Share of the people born abroad who live here that were born in CHN',
        CUB: 'Share of the people born abroad who live here that were born in CUB',
        PER: 'Share of the people born abroad who live here that were born in PER',
        DEU: 'Share of the people born abroad who live here that were born in DEU',
        CHL: 'Share of the people born abroad who live here that were born in CHL',
        AGO: 'Share of the people born abroad who live here that were born in AGO',
        LBN: 'Share of the people born abroad who live here that were born in LBN',
        FRA: 'Share of the people born abroad who live here that were born in FRA',
        COL: 'Share of the people born abroad who live here that were born in COL',
        KOR: 'Share of the people born abroad who live here that were born in KOR',
        SYR: 'Share of the people born abroad who live here that were born in SYR',
        AFG: 'Share of the people born abroad who live here that were born in AFG',
        GBR: 'Share of the people born abroad who live here that were born in GBR',
        EGY: 'Share of the people born abroad who live here that were born in EGY',
        NLD: 'Share of the people born abroad who live here that were born in NLD',
        MEX: 'Share of the people born abroad who live here that were born in MEX',
        CHE: 'Share of the people born abroad who live here that were born in CHE',
        AUT: 'Share of the people born abroad who live here that were born in AUT',
        GUY: 'Share of the people born abroad who live here that were born in GUY',
        IND: 'Share of the people born abroad who live here that were born in IND',
        NGA: 'Share of the people born abroad who live here that were born in NGA',
        ISR: 'Share of the people born abroad who live here that were born in ISR',
        ECU: 'Share of the people born abroad who live here that were born in ECU',
        BEL: 'Share of the people born abroad who live here that were born in BEL',
        CAN: 'Share of the people born abroad who live here that were born in CAN',
        UKR: 'Share of the people born abroad who live here that were born in UKR',
        ZAF: 'Share of the people born abroad who live here that were born in ZAF',
        MOZ: 'Share of the people born abroad who live here that were born in MOZ',
        MAR: 'Share of the people born abroad who live here that were born in MAR',
        GRC: 'Share of the people born abroad who live here that were born in GRC',
        HUN: 'Share of the people born abroad who live here that were born in HUN',
        COD: 'Share of the people born abroad who live here that were born in COD',
        GNB: 'Share of the people born abroad who live here that were born in GNB',
        CPV: 'Share of the people born abroad who live here that were born in CPV',
      },
    ),
  ),
  netMigration: modelled(
    aYear(-0.00086),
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
    people(108_696_378),
    from.iloModel.at(
      'EAP_2EAP_SEX_AGE_NB_A; sex=SEX_T; classif1=AGE_YTHADULT_YGE15',
      2025,
      note.workforce,
    ),
  ),
  outForAYear: measured(
    share(0.302406),
    from.workSurveys.at(
      'UNE_TUNE_SEX_AGE_DUR_NB_A; sex=SEX_T; DUR_AGGREGATE_MGE12 / the sum of all durations given; survey BX:6355',
      2025,
      note.longTermUnemployedShare3,
    ),
    method.longTermShare,
  ),
  findWorkInAMonth: estimated(
    share(0.0763),
    method.jobFindingFromLongTerm,
    from.teamLabourGroups.at(
      'long_term_unemployed_share 0.302 (measured), fitted on 35 countries',
      2025,
      'Chance per month of finding a job, fitted from the share of unemployed out of work a year or more (30%). Typical error about 2.4 percentage points.',
    ),
  ),
  takePart: modelled(
    share(0.63359),
    from.iloModel.at(
      'EAP_2WAP_SEX_AGE_RT_A; sex=SEX_T; classif1=AGE_YTHADULT_YGE15',
      2025,
      note.participationRate,
    ),
  ),
  selfEmployed: modelled(
    share(0.305516),
    from.iloModel.at(
      'EMP_2EMP_SEX_STE_NB_A; sex=SEX_T; STE_AGGREGATE_SLF / STE_AGGREGATE_TOTAL',
      2025,
      note.selfEmployedShare,
    ),
  ),
  informalOutsideFarms: measured(
    share(0.32491),
    from.ilostatSdgInformal.at(
      'SDG_0831_SEX_ECO_RT_A; sex=SEX_T; classif1=ECO_SECTOR_NAG; survey BX:6355',
      2025,
      note.informalShareNonfarm,
    ),
  ),
  readyForAi: modelled(
    index(0.501),
    from.imfAipi.at('IMF AI_HUB_AI_INFRASTRUCTURE, indicator AIPI, 2023', 2023),
  ),
  payOfGroups: estimated(
    ratio({
      farming: 0.602756,
      factory: 0.817478,
      trades: 0.734582,
      services: 0.635908,
      care: 1.468116,
      office: 0.840265,
      knowledge: 1.656945,
      executive: 2.433233,
    }),
    method.payByGroup,
    from.ilostatEarnings.at(
      'EAR_EMTA_SEX_OCU_CUR_NB_A; ISCO-08 major groups; CUR_TYPE_LCU; survey BX:6355, 2025',
      2025,
      note.payByGroup2,
    ),
  ),
  payMedian: measured(
    ratio(0.6484),
    from.iloPaySpread.at(
      'EAR_EMTM_SEX_NB_A / EAR_EMTA_SEX_NB_A; SEX_T; survey BX:6355',
      2025,
      note.payMedian,
    ),
    method.payMedian,
  ),
  bestPaidTenthFrom: estimated(
    ratio(2.138),
    method.payTopTenth,
    from.iloPaySpread.at(
      'EAR_EMTM_SEX_NB_A / EAR_EMTA_SEX_NB_A; SEX_T; survey BX:6355',
      2025,
      note.payTopTenthFrom,
    ),
  ),
  paySpreadWithin: estimated(
    ratio(0.659),
    method.paySpreadWithin,
    from.iloPaySpread.at(
      'EAR_EMTG_SEX_NB_A; SEX_T; survey BX:6355',
      2025,
      'Gini index of pay to be met: 0.442 (published). Differences between occupations alone give 0.271.',
    ),
  ),
  payOfTenths: modelled(
    share({
      d1: 0.01292,
      d2: 0.02907,
      d3: 0.04514,
      d4: 0.05107,
      d5: 0.05892,
      d6: 0.07087,
      d7: 0.08763,
      d8: 0.1103,
      d9: 0.1578,
      d10: 0.3763,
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
    share(0.0039),
    from.ilostatForeignBorn.at(
      'ILOSTAT EMP_TEMP_SEX_OCU_CBR_NB_A, 2015, survey BX:356, by skill level (OCU_SKILL_*), OCU_SKILL_TOTAL, CBR_BIR_FOREIGN / CBR_BIR_TOTAL',
      2015,
      note.foreignBornWorkerShare2,
    ),
  ),
  withoutCitizenship: estimated(
    share(0.0039),
    method.migrantsFill,
    from.ourFill.at(
      'UN migrant stock 0.7% of the population (SM.POP.TOTL.ZS 2024) x 0.56, the median ratio of workers to population in 28 countries (Upper-middle income); groups in the pattern of 29 countries: Upper-middle income',
      2025,
      note.noncitizenWorkerShare,
    ),
  ),
  bornAbroadByGroup: estimated(
    share({
      farming: 0.0029,
      factory: 0.0032,
      trades: 0.0029,
      services: 0.0029,
      care: 0.0059,
      office: 0.0032,
      knowledge: 0.0072,
      executive: 0.0072,
    }),
    method.migrantsByGroup,
    from.ilostatForeignBorn.at(
      'ILOSTAT EMP_TEMP_SEX_OCU_CBR_NB_A, 2015, survey BX:356, by skill level (OCU_SKILL_*), ISCO-08 major groups weighted by EMP_TEMP_SEX_OC2_NB_A 2025',
      2015,
      note.foreignBornShareByGroup2,
    ),
  ),
  withoutCitizenshipByGroup: estimated(
    share({
      farming: 0.0028,
      factory: 0.0041,
      trades: 0.0042,
      services: 0.0046,
      care: 0.0038,
      office: 0.0028,
      knowledge: 0.0032,
      executive: 0.0038,
    }),
    method.migrantsFill,
    from.ourFill.at(
      'UN migrant stock 0.7% of the population (SM.POP.TOTL.ZS 2024) x 0.56, the median ratio of workers to population in 28 countries (Upper-middle income); groups in the pattern of 29 countries: Upper-middle income',
      2025,
      note.noncitizenShareByGroup,
    ),
  ),
  ageWithoutCitizenship: estimated(
    years(40.35),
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
    months(5),
    method.benefitLaws,
    from.benefitLawBra.at(
      '"O que exceder a R$ 2.222,17 multiplica-se por 0,5 e soma-se com R$ 1.777,74"; benefit_law_bra_law: "5 (cinco) parcelas, se o trabalhador comprovar"',
      2026,
      'Bands of 2026 set against average pay of 2025. Five months from 24 months of work on, so the same at five years',
    ),
  ),
  assistance: estimated(
    share(0.07),
    method.assistancePoorestPeers,
    from.oecdTaxbenNrr.at(
      'median of RUS 0.110, CHL 0.000, TUR 0.000, BGR 0.190, ROU 0.070',
      2020,
      note.assistanceReplacement2,
    ),
  ),
  assistanceReaches: estimated(
    share(0.3109),
    method.assistanceCoverage,
    from.iloSdg131.at(
      'ILO SDG_0131_SEX_SOC_RT SOC_CONTIG_VULN 47.1% (2020) x take-up 0.66 (DREES 2022, p. 24)',
      2020,
      note.assistanceCoverage3,
    ),
  ),
} satisfies Partial<Country['jobLoss']>;

export const leavingWork = {
  pensionAge: modelled(
    years(63.5),
    from.oecdPagDps.at(
      'OECD Pensions at a Glance, DSD_PAG@DF_DPS, MEASURE=CRPLF22, mean of SEX=M and SEX=F',
      2024,
      'The current age at which someone who began work at 22 gets a full pension: men 65, women 62',
    ),
  ),
  pension: modelled(
    share(0.884),
    from.oecdPagPrr.at(
      'OECD Pensions at a Glance, DSD_PAG@DF_PRR, MEASURE=GPRR100, SEX=M, OPTIONALITY=M',
      2024,
      note.pensionReplacement2,
    ),
  ),
  pensionReaches: measured(
    share(0.886),
    from.iloSiq.at(
      'ILOSTAT SDG_0131_SEX_SOC_RT_A, classif1=SOC_CONTIG_PENSION, sex=SEX_T, undefined',
      2022,
      note.pensionCoverage2,
    ),
  ),
  disabilityReaches: measured(
    share(1),
    from.iloSiq.at(
      'ILOSTAT SDG_0131_SEX_SOC_RT_A, classif1=SOC_CONTIG_DISAB, sex=SEX_T, undefined',
      2021,
      note.disabilityCoverage2,
    ),
  ),
  retireEarly: estimated(
    share(0.0322),
    method.earlyExitAgeMix,
    from.cpsDws2026.at(
      'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BX:6355, 2025',
      2025,
      note.earlyExitRetireShare6,
    ),
  ),
  retireEarlyYears: estimated(
    years(2.21),
    method.earlyExitYears,
    from.cpsDws2026.at(
      'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BX:6355, 2025; pension age 63.5',
      2025,
      'Mean years from leaving until the usual pension age of 63.5 (OECD); those 65 or older at the layoff count with none',
    ),
  ),
  leaveIll: estimated(
    share(0.019),
    method.earlyExitAgeMix,
    from.cpsDws2026.at(
      'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 6) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BX:6355, 2025',
      2025,
      note.earlyExitDisabledShare6,
    ),
  ),
  leaveIllYears: estimated(
    years(18.83),
    method.earlyExitYears,
    from.cpsDws2026.at(
      'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 6) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BX:6355, 2025; pension age 63.5',
      2025,
      'Mean years from leaving until the usual pension age of 63.5 (OECD); those 65 or older at the layoff count with none',
    ),
  ),
} satisfies Partial<Country['leavingWork']>;

export const households = {
  inequality: measured(
    share(0.5026),
    from.incomeSurveys.at(
      'PIP pip endpoint, survey PNADC-E1 2024, welfare_type=income; gini',
      2024,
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
      d1: 0.0048316,
      d2: 0.0091621,
      d3: 0.013749,
      d4: 0.017533,
      d5: 0.034036,
      d6: 0.042277,
      d7: 0.06979,
      d8: 0.090386,
      d9: 0.20825,
      d10: 0.50999,
    }),
    method.taxProgressivity,
    from.ourFill.at(
      'Income share of this tenth times the median of (income tax share / income share) over 16 measured countries, Lower-middle income or Upper-middle income or High income',
      2025,
      note.taxShareByBand2,
    ),
  ),
  ownTheirHome: measured(
    share(0.676),
    from.braSbtIbgeHomes2024.at(
      'IBGE, PNAD Contínua 2024, homes by tenure, as reported by SBT News: owned and paid for, plus owned and still being paid',
      2024,
      'Owned and paid 0.616, owned and still being paid 0.06; 23% rented. In 2016, 66.8% were owned and paid for.',
    ),
    method.homeOwnedSum,
  ),
  mortgagesUnpaid: estimated(
    share(0.0254),
    method.mortgageNplFromBankNpl,
    from.worldBank.at(
      'World Bank WDI FB.AST.NPER.ZS (3.9%) times 0.65',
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
    share(0.0201),
    method.actualRentTotal,
    from.ourFill.at(
      'Rent by fifth of income, all fifths together 2.5% of spending, times 0.82',
      2024,
    ),
  ),
  rentByIncome: estimated(
    share({ q1: 0.046, q2: 0.0391, q3: 0.0279, q4: 0.0249, q5: 0.0175 }),
    method.actualRentShare,
    from.ibgePof.at(
      {
        q1: 'IBGE POF 2017-2018, tables 6715 and 6977: seven classes of family income weighted to fifth 1 of families by their number: rent paid in money (2.1.2.1.1), over consumption spending (2.1)',
        q2: 'IBGE POF 2017-2018, tables 6715 and 6977: seven classes of family income weighted to fifth 2 of families by their number: rent paid in money (2.1.2.1.1), over consumption spending (2.1)',
        q3: 'IBGE POF 2017-2018, tables 6715 and 6977: seven classes of family income weighted to fifth 3 of families by their number: rent paid in money (2.1.2.1.1), over consumption spending (2.1)',
        q4: 'IBGE POF 2017-2018, tables 6715 and 6977: seven classes of family income weighted to fifth 4 of families by their number: rent paid in money (2.1.2.1.1), over consumption spending (2.1)',
        q5: 'IBGE POF 2017-2018, tables 6715 and 6977: seven classes of family income weighted to fifth 5 of families by their number: rent paid in money (2.1.2.1.1), over consumption spending (2.1)',
      },
      2018,
      'The survey shows classes of income, not fifths. Families within a class are taken as alike.',
    ),
  ),
  homes: estimated(
    share({
      q1: { rent_market: 0.2563 },
      q2: { rent_market: 0.2257 },
      q3: { rent_market: 0.2431 },
      q4: { rent_market: 0.2386 },
      q5: { rent_market: 0.2263 },
    }),
    method.tenantsFilled,
    from.ourFill.at(
      {
        'q1.rent_market':
          'Filled: 23.8% of all households, from a survey of 2025, times 1.08 in this fifth',
        'q3.rent_market':
          'Filled: 23.8% of all households, from a survey of 2025, times 1.02 in this fifth',
        'q4.rent_market':
          'Filled: 23.8% of all households, from a survey of 2025, times 1.00 in this fifth',
        rest: 'Filled: 23.8% of all households, from a survey of 2025, times 0.95 in this fifth',
      },
      2025,
    ),
  ),
  tenantsMove: estimated(
    share(0.1211),
    method.tenantsMovedFilled,
    from.ourFill.at('Filled: the middle of 32 countries', 2024),
  ),
  runningRents: estimated(
    share({ prices: 1 }),
    method.rentRunningRule,
    from.oecdPh61.at(
      'PH6.1, table PH6.1.1, Brazil, remark',
      2023,
      'The OECD: "Rent increases are tied to the IGP-M index".',
    ),
  ),
  povertyLine: modelled(
    dollarsAYear(1990),
    from.wbPipLine.at(
      'PIP pip endpoint, year 2025, fill_gaps, column spl: 9.925 international dollars of 2021 a day',
      2025,
      '9.93 a day in international dollars of 2021. The newest survey is of 2024, and the World Bank carries it on to 2025. What one person lives on, after taxes and help from the state; pay is before tax, and one pay often feeds a family.',
    ),
    method.povertyLine,
  ),
  belowPovertyLine: modelled(
    share(0.2609),
    from.wbPipLine.at(
      'PIP pip endpoint, year 2025, fill_gaps, column spr',
      2025,
      note.belowPovertyLine9,
    ),
  ),
} satisfies Partial<Country['households']>;

export const state = {
  onWelfare: measured(
    ofGdp(0.164833),
    from.imfStateBooks.at(
      'IMF GFS_COFOG, GF10_T (Social protection (health is under its own heading)), sector S13 general government, % of GDP',
      2024,
    ),
  ),
  onUnemployment: measured(
    ofGdp(0.00694705),
    from.imfStateBooks.at(
      'IMF GFS_COFOG, GF1050_T (Unemployment benefits), sector S13 general government, % of GDP',
      2024,
    ),
  ),
  onHealth: measured(ofGdp(0.0429392195), from.worldBank.at('SH.XPD.GHED.GD.ZS', 2023)),
  onPolice: measured(
    ofGdp(0.0107098),
    from.imfStateBooks.at(
      'IMF GFS_COFOG, GF0310_T (Police services), sector S13 general government, % of GDP',
      2024,
    ),
  ),
  onPrisons: measured(
    ofGdp(0.00233655),
    from.imfStateBooks.at(
      'IMF GFS_COFOG, GF0340_T (Prisons), sector S13 general government, % of GDP',
      2024,
    ),
  ),
  yearsUntilRepaid: modelled(
    years(5.4),
    from.imfFm2026apr.at(
      'IMF Fiscal Monitor April 2026, Methodological and Statistical Appendix, Table A24, Average Term to Maturity, 2026 (years), Brazil',
      2026,
      note.debtMaturity3,
    ),
  ),
  rateOnNewDebt: measured(
    share(0.086625),
    from.oecdFinmark.at(
      'OECD DSD_STES@DF_FINMARK IRLT, 2025, percent a year divided by 100',
      2025,
      note.governmentBondYield10y,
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
    ofGdp(0.0004255),
    from.imfIip.at(
      'IMF IIP, assets, BRA, 2025: O_FL1_S13 + P_F3_S13_MV + P_F5_S13_MV',
      2025,
      'End of 2025. loans and deposits 1.0, bonds 0.0, shares 0.0 billion dollars. A fund that the country counts outside the state is not in it, nor are the reserves of the central bank.',
    ),
    method.stateAbroad,
  ),
  owesTo: measured(
    share({ abroad: 0.1243, central_bank: 0.237, banks: 0.5956, funds: 0.04311, others: 0 }),
    from.imfMfs.at(
      'IMF MFS_CBS, MFS_ODC, MFS_OFC, BRA, 2025, claims on central (S1311MIXED) and on state and local government (S13M1), over WEO GGXWDG_NGDP x NGDP. Abroad: public_debt_held_abroad 2026',
      2025,
      {
        abroad: 'The record public_debt_held_abroad, 2026.',
        funds: '',
        others:
          'The other holders together report 101% of the debt, so nothing is left here and the holders at home were scaled down.',
        rest: 'Scaled down, as all holders together report 101% of the debt.',
      },
    ),
    method.debtHoldersBooks,
  ),
  invests: measured(
    ofGdp(0.01836),
    from.oecdGovernmentAccounts.at(
      'OECD DSD_NASEC10@DF_TABLE12_EXP, BRA, S13, P51G, current prices, 2020, over GDP in national currency (World Bank NY.GDP.MKTP.CN)',
      2020,
      note.stateInvestmentShareGdp2,
    ),
    method.stateInvestment,
  ),
  owesIn: measured(
    share({ own: 0.95481, other: 0.04519 }),
    from.wbPublicDebtCurrency.at(
      'Quarterly Public Sector Debt, DP.DOD.DECN.CR.GG.CD and DP.DOD.DECF.CR.GG.CD, 2026Q2',
      2026,
      { own: '', other: 'All foreign money together: the source does not split it.' },
    ),
    method.stateDebtCurrency,
  ),
} satisfies Partial<Country['state']>;

export const economy = {
  gdpAtHomePrices: measured(
    dollarsAYear(4_986_894_751_000),
    from.worldBank.at('NY.GDP.MKTP.PP.CD', 2025),
  ),
  growth: measured(share(0.0228574649), from.worldBank.at('NY.GDP.MKTP.KD.ZG', 2025)),
  usualGrowth: modelled(
    share(0.02503),
    from.imfWeoTrend.at('WEO, NGDP_RPCH, 2029, 2030, 2031', 2031, note.trendGrowthReal2),
    method.trendGrowth,
  ),
  usualRiseOfPrices: modelled(
    share(0.03585),
    from.imfWeoTrend.at(
      'WEO, NGDP_D, 2029, 2030, 2031',
      2031,
      'Middle of the last three years of the forecast: 3.6, 3.6, 3.6%',
    ),
    method.trendGrowth,
  ),
  inflation: measured(share(0.05016752796), from.worldBank.at('FP.CPI.TOTL.ZG', 2025)),
  inflationExpected: modelled(
    share(0.0342762),
    from.imfOutlook.at(
      'WEO PCPIPCH (inflation, average consumer prices), IMF staff projections 2026-2031, edition published 2026-10-13',
      2031,
      'Yearly projections: 2026 4.4%, 2027 4.1%, 2028 3.1%, 2029 3.0%, 2030 3.0%, 2031 3.0%',
    ),
    method.inflationExpected,
  ),
  inflationByYear: joined(
    modelled(
      share({ '2026': 0.043588 }),
      from.imfOutlook.at(
        'WEO PCPIPCH (inflation, average consumer prices), 2026',
        2026,
        note.inflationExpectedByYear,
      ),
    ),
    modelled(
      share({ '2027': 0.041286 }),
      from.imfOutlook.at(
        'WEO PCPIPCH (inflation, average consumer prices), 2027',
        2027,
        note.inflationExpectedByYear,
      ),
    ),
    modelled(
      share({ '2028': 0.030834 }),
      from.imfOutlook.at(
        'WEO PCPIPCH (inflation, average consumer prices), 2028',
        2028,
        note.inflationExpectedByYear,
      ),
    ),
    modelled(
      share({ '2029': 0.030035 }),
      from.imfOutlook.at(
        'WEO PCPIPCH (inflation, average consumer prices), 2029',
        2029,
        note.inflationExpectedByYear,
      ),
    ),
    modelled(
      share({ '2030': 0.030013 }),
      from.imfOutlook.at(
        'WEO PCPIPCH (inflation, average consumer prices), 2030',
        2030,
        note.inflationExpectedByYear,
      ),
    ),
    modelled(
      share({ '2031': 0.029998 }),
      from.imfOutlook.at(
        'WEO PCPIPCH (inflation, average consumer prices), 2031',
        2031,
        note.inflationExpectedByYear,
      ),
    ),
  ),
  capitalPerGdp: modelled(
    ratio(4.373),
    from.pwt110.at('Penn World Table 11.0, rnna / rgdpna, 2023', 2023, note.capitalOutputRatio),
    method.capitalOutputRatio,
  ),
  wearOfCapital: modelled(
    share(0.0488),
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
    ofGdp(0.0794),
    from.wbWdiRents.at('WDI NY.GDP.TOTL.RT.ZS, 2021', 2021, note.resourceRentsShareGdp),
  ),
} satisfies Partial<Country['economy']>;

export const companies = {
  debt: measured(
    ofGdp(0.5711),
    from.imfGddCompanies.at(
      'IMF Global Debt Database, F3T4_S11_POGDP_PT (non-financial corporations, loans and debt securities, % of GDP)',
      2024,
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
  loanRate: measured(
    share(0.4533),
    from.wbLendingRate.at(
      'World Bank WDI FR.INR.LEND, lending interest rate (%), 2025',
      2025,
      note.lendingRateCompanies2,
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
    share(0.0865),
    from.imfPayments.at(
      'IMF BOP, debit: D_F5_D4S (direct investment income on equity, with reinvested earnings) + P_F5_D4S (portfolio equity income), 2021, 2022, 2023, 0.035 of GDP (World Bank NY.GDP.MKTP.CD); over GDP times one minus the labour share (0.405 of GDP)',
      2023,
      note.profitOwnedAbroad,
    ),
    method.profitOwnedAbroad,
  ),
  profitsFromAbroad: measured(
    ofGdp(0.0134),
    from.imfPayments.at(
      'IMF BOP, credit (CD_T): D_F5_D4S (direct investment income on equity, with reinvested earnings) + P_F5_D4S (portfolio equity income), 2021, 2022, 2023, over World Bank NY.GDP.MKTP.CD of the same years',
      2023,
    ),
    method.profitReceivedAbroad,
  ),
  machinesFromAbroad: measured(
    share(0.2907),
    from.eurostatFigaroIi.at(
      'naio_10_fcp_ii4; c_dest=BR; ind_ava=J62_63+C26+C28; all ind_use; 2023',
      2023,
      'Imported over all use of software and computer services, computers and electronics, and machinery (J62_63 0.18, C26 0.41, C28 0.31)',
    ),
    method.machineImportShare,
  ),
  marketValue: measured(
    ofGdp(0.382222),
    from.worldBank.at(
      'WDI CM.MKT.LCAP.GD.ZS (World Federation of Exchanges), 2025, divided by 100',
      2025,
    ),
  ),
  pricePerProfit: measured(
    ratio(10.13),
    from.damodaranCountryAverages.at(
      'Damodaran, Country Averages (data as of January 2026), column median(Trailing PE), row Brazil',
      2026,
      'Median of the trailing price-to-earnings ratios of 245 listed companies; a median of companies, not the price of the whole market over its profits',
    ),
  ),
  lostToCrime: estimated(
    ofGdp(0.00113),
    method.businessCrimeFromShrink,
    from.sensormaticShrink2017.at(
      'Sensormatic Global Shrink Index 2017-2018, Figure 2.3 (1.99% of sales, USD 2.34 bn) / World Bank NY.GDP.MKTP.CD 2017',
      2017,
      note.businessCrimeCost15,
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
      'Median of 35 measured countries in Europe and the OECD (1.8178); not scaled by the Penn World Table (4.373): across the measured countries its capital per GDP does not follow what is measured here',
      2023,
      note.businessCapitalToGdp,
    ),
  ),
} satisfies Partial<Country['companies']>;

export const banks = {
  capital: measured(
    share(0.0835),
    from.wbBankCapital.at(
      'World Bank FB.BNK.CAPA.ZS, 2025 (from the IMF Financial Soundness Indicators)',
      2025,
      note.bankCapitalToAssets,
    ),
  ),
  capitalForRisk: measured(
    share(0.1684),
    from.wbGfddCapital.at(
      'World Bank GFDD.SI.05, 2020 (from the IMF Financial Soundness Indicators)',
      2020,
      note.bankCapitalToRiskAssets,
    ),
  ),
  badLoans: measured(share(0.03877550275), from.worldBank.at('FB.AST.NPER.ZS', 2025)),
  officeLoans: estimated(
    ofGdp(0.119),
    method.officeLoansFromBankCredit,
    from.worldBank.at(
      'World Bank WDI FD.AST.PRVT.GD.ZS (75.1% of GDP) times 0.158',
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
    share(0.1572),
    from.figaro.at(
      'FIGARO naio_10_fcp_ii4, 2024, c_dest BR, column P3_S14 (households), with the imports of every industry for the content of home-made products',
      2024,
      'Of what households buy, 5.0% is imported as it is or bought abroad and 10.8% is the imported part of things made at home. At basic prices, without taxes on products.',
    ),
    method.consumptionImportFigaro,
  ),
  fuel: measured(
    ofGdp(0.0103),
    from.worldBankTrade.at(
      'WDI TX.VAL.FUEL.ZS.UN, TM.VAL.FUEL.ZS.UN, TX.VAL.MRCH.CD.WT, TM.VAL.MRCH.CD.WT, NY.GDP.MKTP.CD, 2025',
      2025,
      'Exports of fuel 2.5% of GDP, imports 1.4%. Positive: the country loses when the price falls.',
    ),
    method.netCommodityExports,
  ),
  metals: measured(
    ofGdp(0.0149),
    from.worldBankTrade.at(
      'WDI TX.VAL.MMTL.ZS.UN, TM.VAL.MMTL.ZS.UN, TX.VAL.MRCH.CD.WT, TM.VAL.MRCH.CD.WT, NY.GDP.MKTP.CD, 2025',
      2025,
      'Exports of ores and metals 1.9% of GDP, imports 0.4%. Positive: the country loses when the price falls.',
    ),
    method.netCommodityExports,
  ),
  food: measured(
    ofGdp(0.0551),
    from.worldBankTrade.at(
      'WDI TX.VAL.FOOD.ZS.UN, TM.VAL.FOOD.ZS.UN, TX.VAL.MRCH.CD.WT, TM.VAL.MRCH.CD.WT, NY.GDP.MKTP.CD, 2025',
      2025,
      'Exports of food 6.2% of GDP, imports 0.7%. Positive: the country loses when the price falls.',
    ),
    method.netCommodityExports,
  ),
  visitorsSpend: measured(
    ofGdp(0.00458272),
    from.imfBopTravel.at(
      'IMF BOP (BPM6) SD Travel, CD_T credit (spending of foreign visitors in the country), USD, 2025, divided by WDI NY.GDP.MKTP.CD 2025',
      2025,
    ),
    method.travelShareGdp,
  ),
  travellersSpend: measured(
    ofGdp(0.00964247),
    from.imfBopTravel.at(
      'IMF BOP (BPM6) SD Travel, DB_T debit (spending of residents travelling abroad), USD, 2025, divided by WDI NY.GDP.MKTP.CD 2025',
      2025,
    ),
    method.travelShareGdp,
  ),
  sentHome: measured(
    ofGdp(0.00208696),
    from.worldBank.at('WDI BX.TRF.PWKR.DT.GD.ZS 2025, divided by 100', 2025),
  ),
  sentAway: measured(
    ofGdp(0.000815884),
    from.worldBank.at('WDI BM.TRF.PWKR.CD.DT 2025 divided by WDI NY.GDP.MKTP.CD 2025', 2025),
    method.remittancesOutShare,
  ),
  exportsBilledIn: measured(
    share({ USD: 0.9584, EUR: 0.02478, own: 0.01336, other: 0.003506 }),
    from.invoicing2025.at(
      'second sheet, columns ExportUSD_20 to ExportHome_20, BRA, 2023',
      2023,
      note.exportsBilledIn,
    ),
    method.billedOther,
  ),
  importsBilledIn: measured(
    share({ USD: 0.8034, EUR: 0.09679, own: 0.07175, other: 0.02806 }),
    from.invoicing2025.at(
      'second sheet, columns ImportUSD_20 to ImportHome_20, BRA, 2023',
      2023,
      note.importsBilledIn,
    ),
    method.billedOther,
  ),
  soldAtWorldPrice: measured(
    share({ fuel: 0.1424, metals: 0.1075, food: 0.3558 }),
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
    share({ fuel: 0.0979, metals: 0.0215, food: 0.0409 }),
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
      all: 0.4847,
      direct: 0.2465,
      shares: 0.02707,
      bonds: 0.01341,
      loans: 0.03967,
      reserves: 0.1571,
      derivatives: 0.0008505,
    }),
    from.imfIipKinds.at(
      {
        all: 'IMF IIP, BRA, A_P, IIP, US dollars, 2025',
        direct: 'IMF IIP, BRA, A_P, D, US dollars, 2025',
        shares: 'IMF IIP, BRA, A_P, P_F5_MV, US dollars, 2025',
        bonds: 'IMF IIP, BRA, A_P, P_F3_MV, US dollars, 2025',
        loans: 'IMF IIP, BRA, A_P, O, US dollars, 2025',
        reserves: 'IMF IIP, BRA, A_P, R, US dollars, 2025',
        derivatives: 'IMF IIP, BRA, A_P, F_F7_T, US dollars, 2025',
      },
      2025,
    ),
    method.foreignPosition,
  ),
  owes: measured(
    ofGdp({
      all: 0.9918,
      direct: 0.6213,
      shares: 0.1313,
      bonds: 0.1106,
      loans: 0.1285,
      derivatives: 0.0001097,
    }),
    from.imfIipKinds.at(
      {
        all: 'IMF IIP, BRA, L_P, IIP, US dollars, 2025',
        direct: 'IMF IIP, BRA, L_P, D, US dollars, 2025',
        shares: 'IMF IIP, BRA, L_P, P_F5_MV, US dollars, 2025',
        bonds: 'IMF IIP, BRA, L_P, P_F3_MV, US dollars, 2025',
        loans: 'IMF IIP, BRA, L_P, O, US dollars, 2025',
        derivatives: 'IMF IIP, BRA, L_P, F_F7_T, US dollars, 2025',
      },
      2025,
    ),
    method.foreignPosition,
  ),
  earns: measured(
    ofGdp({
      all: 0.01625,
      direct: 0.01137,
      shares: 0.0001351,
      bonds: 0.0004829,
      loans: 0.0003521,
      reserves: 0.003911,
    }),
    from.imfBopIncome.at(
      {
        all: 'IMF BOP, BRA, CD_T, _T_F_D4P, US dollars, 2025',
        direct: 'IMF BOP, BRA, CD_T, D_F_D4P, US dollars, 2025',
        shares: 'IMF BOP, BRA, CD_T, P_F5_D4S, US dollars, 2025',
        bonds: 'IMF BOP, BRA, CD_T, P_F3_D41, US dollars, 2025',
        loans: 'IMF BOP, BRA, CD_T, O_F_D4P, US dollars, 2025',
        reserves: 'IMF BOP, BRA, CD_T, R_F_D4P, US dollars, 2025',
      },
      2025,
    ),
    method.foreignIncome,
  ),
  pays: measured(
    ofGdp({ all: 0.05169, direct: 0.03854, shares: 0.002649, bonds: 0.004187, loans: 0.006313 }),
    from.imfBopIncome.at(
      {
        all: 'IMF BOP, BRA, DB_T, _T_F_D4P, US dollars, 2025',
        direct: 'IMF BOP, BRA, DB_T, D_F_D4P, US dollars, 2025',
        shares: 'IMF BOP, BRA, DB_T, P_F5_D4S, US dollars, 2025',
        bonds: 'IMF BOP, BRA, DB_T, P_F3_D41, US dollars, 2025',
        loans: 'IMF BOP, BRA, DB_T, O_F_D4P, US dollars, 2025',
      },
      2025,
    ),
    method.foreignIncome,
  ),
  rateOfOtherBanks: estimated(
    share(0.04189),
    method.policyRateAbroad,
    from.ourFill.at(
      'Mean of policy_rate of 78 other moneys, weighted by (exports + imports) x gdp of the countries on each',
      2026,
    ),
  ),
  sellsMachines: measured(
    share(0.003904),
    from.eurostatFigaroIi.at(
      'naio_10_fcp_ii4; c_orig=BR; all c_dest but its own; ind_ava=J62_63+C26+C28; all ind_use; 2023',
      2023,
      note.machineExportShare2,
    ),
    method.machineExportShare,
  ),
  debtIn: measured(
    share({ own: 0.2725, USD: 0.6384, EUR: 0.04668, other: 0.04246 }),
    from.imfIipcc.at(
      {
        own: 'IMF IIPCC, BRA, L_P, DLNRES_DIC, XDC over _T, USD, 2025',
        USD: 'IMF IIPCC, BRA, L_P, DLNRES_DIC, USD over _T, USD, 2025',
        EUR: 'IMF IIPCC, BRA, L_P, DLNRES_DIC, EUR over _T, USD, 2025',
        other: 'IMF IIPCC, BRA, L_P, DLNRES_DIC, _T less the others over _T, USD, 2025',
      },
      2025,
      note.foreignDebtInCurrency,
    ),
    method.debtCurrency,
  ),
  stateDebtIn: measured(
    share({ USD: 0.9525, EUR: 0.01803, other: 0.02947 }),
    from.wbIdsCurrency.at(
      {
        USD: 'International Debt Statistics, DT.CUR.USDL.ZS, BRA, 2025',
        EUR: 'International Debt Statistics, DT.CUR.EURO.ZS, BRA, 2025',
        other: 'International Debt Statistics, 1 less DT.CUR.USDL.ZS and DT.CUR.EURO.ZS, BRA, 2025',
      },
      2025,
      {
        other:
          'Long-term debt abroad of the state and public companies, and what the state guarantees. Debt in its own money, if any, is in here: the source has no line for it.',
        rest: 'Long-term debt abroad of the state and public companies, and what the state guarantees.',
      },
    ),
    method.debtCurrency,
  ),
  ownsIn: estimated(
    share({ own: 0.01839, USD: 0.5294, EUR: 0.2266, other: 0.2256 }),
    method.currencySharesFilled,
    from.imfIipSplit.at(
      'IMF IIP, BRA, A_P, by kind, 2025; currencies of each kind from the sources in the note',
      2025,
      {
        own: "Whole companies 44%: the money of the countries they are in, 2025; shares 6%: the IMF by currency, 2025; bonds 3%: the IMF by currency, 2025; loans and deposits 15%: the IMF by currency, 2026-Q2; reserves 32%: the world's mix, with 7% gold as other. This is its own money",
        rest: "Whole companies 44%: the money of the countries they are in, 2025; shares 6%: the IMF by currency, 2025; bonds 3%: the IMF by currency, 2025; loans and deposits 15%: the IMF by currency, 2026-Q2; reserves 32%: the world's mix, with 7% gold as other",
      },
    ),
  ),
  owesIn: measured(
    share({ own: 0.7383, USD: 0.227, EUR: 0.01792, other: 0.01684 }),
    from.imfIipSplit.at(
      'IMF IIP, BRA, L_P, by kind, 2025; currencies of each kind from the sources in the note',
      2025,
      {
        own: 'Shares and stakes 64%: its own money, in which they are priced; bonds and loans 36%: the IMF by currency, 2026-Q2. This is its own money',
        rest: 'Shares and stakes 64%: its own money, in which they are priced; bonds and loans 36%: the IMF by currency, 2026-Q2',
      },
    ),
    method.currencyShares,
  ),
} satisfies Partial<Country['abroad']>;

export const crime = {
  murders: measured(
    per100k(19.275),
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
