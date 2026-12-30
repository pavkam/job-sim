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
  deathsOfWorkingAge: estimated(
    per100k(150.8),
    method.workingAgeDeathsFromAdultMortality,
    from.wbWdiAdultMortality.at(
      'World Bank WDI SP.DYN.AMRT.MA and SP.DYN.AMRT.FE (probability of dying between 15 and 60, per 1,000)',
      2020,
      note.workingAgeDeathRate,
    ),
  ),
  suicides: modelled(
    per100k(12.9),
    from.wbWdiSuicide.at('World Bank WDI indicator SH.STA.SUIC.P5', 2021, note.suicideRate4),
  ),
  beliefs: modelled(
    share({ christian: 0.474, muslim: 0.037, unaffiliated: 0.438, other: 0.051 }),
    from.ciaFactbook2026.at(
      'The World Factbook, edition of January 2026, europe/gm, People and Society: Religions',
      2022,
      'The Factbook lists: Roman Catholic 24.8%, Protestant 22.6%, Muslim 3.7%, other 5.1%, none 43.8% (2022 est.). We add up the groups it names into seven.',
    ),
    method.religionFactbookGroups,
  ),
  cameFrom: modelled(
    share({
      POL: 0.1125,
      TUR: 0.0898,
      UKR: 0.0846,
      RUS: 0.0679,
      ROU: 0.0578,
      KAZ: 0.0535,
      SYR: 0.0514,
      ITA: 0.0261,
      AFG: 0.0214,
      CZE: 0.0206,
      BGR: 0.0202,
      BIH: 0.0191,
      SRB: 0.0181,
      IRN: 0.0169,
      HRV: 0.0162,
      IND: 0.016,
      IRQ: 0.0158,
      GRC: 0.0145,
      AUT: 0.0127,
      HUN: 0.0127,
      CHN: 0.01,
      ESP: 0.01,
      MAR: 0.0093,
      FRA: 0.0093,
      USA: 0.0091,
      MKD: 0.0088,
      VNM: 0.0084,
    }),
    from.undesaIms2024.at(
      {
        POL: 'International Migrant Stock 2024, Table 1, both sexes, mid-2024, destination DEU, origin POL',
        TUR: 'International Migrant Stock 2024, Table 1, both sexes, mid-2024, destination DEU, origin TUR',
        UKR: 'International Migrant Stock 2024, Table 1, both sexes, mid-2024, destination DEU, origin UKR',
        RUS: 'International Migrant Stock 2024, Table 1, both sexes, mid-2024, destination DEU, origin RUS',
        ROU: 'International Migrant Stock 2024, Table 1, both sexes, mid-2024, destination DEU, origin ROU',
        KAZ: 'International Migrant Stock 2024, Table 1, both sexes, mid-2024, destination DEU, origin KAZ',
        SYR: 'International Migrant Stock 2024, Table 1, both sexes, mid-2024, destination DEU, origin SYR',
        ITA: 'International Migrant Stock 2024, Table 1, both sexes, mid-2024, destination DEU, origin ITA',
        AFG: 'International Migrant Stock 2024, Table 1, both sexes, mid-2024, destination DEU, origin AFG',
        CZE: 'International Migrant Stock 2024, Table 1, both sexes, mid-2024, destination DEU, origin CZE',
        BGR: 'International Migrant Stock 2024, Table 1, both sexes, mid-2024, destination DEU, origin BGR',
        BIH: 'International Migrant Stock 2024, Table 1, both sexes, mid-2024, destination DEU, origin BIH',
        SRB: 'International Migrant Stock 2024, Table 1, both sexes, mid-2024, destination DEU, origin SRB',
        IRN: 'International Migrant Stock 2024, Table 1, both sexes, mid-2024, destination DEU, origin IRN',
        HRV: 'International Migrant Stock 2024, Table 1, both sexes, mid-2024, destination DEU, origin HRV',
        IND: 'International Migrant Stock 2024, Table 1, both sexes, mid-2024, destination DEU, origin IND',
        IRQ: 'International Migrant Stock 2024, Table 1, both sexes, mid-2024, destination DEU, origin IRQ',
        GRC: 'International Migrant Stock 2024, Table 1, both sexes, mid-2024, destination DEU, origin GRC',
        AUT: 'International Migrant Stock 2024, Table 1, both sexes, mid-2024, destination DEU, origin AUT',
        HUN: 'International Migrant Stock 2024, Table 1, both sexes, mid-2024, destination DEU, origin HUN',
        CHN: 'International Migrant Stock 2024, Table 1, both sexes, mid-2024, destination DEU, origin CHN',
        ESP: 'International Migrant Stock 2024, Table 1, both sexes, mid-2024, destination DEU, origin ESP',
        MAR: 'International Migrant Stock 2024, Table 1, both sexes, mid-2024, destination DEU, origin MAR',
        FRA: 'International Migrant Stock 2024, Table 1, both sexes, mid-2024, destination DEU, origin FRA',
        USA: 'International Migrant Stock 2024, Table 1, both sexes, mid-2024, destination DEU, origin USA',
        MKD: 'International Migrant Stock 2024, Table 1, both sexes, mid-2024, destination DEU, origin MKD',
        VNM: 'International Migrant Stock 2024, Table 1, both sexes, mid-2024, destination DEU, origin VNM',
      },
      2024,
      {
        POL: 'Share of the people born abroad who live here that were born in POL',
        TUR: 'Share of the people born abroad who live here that were born in TUR',
        UKR: 'Share of the people born abroad who live here that were born in UKR',
        RUS: 'Share of the people born abroad who live here that were born in RUS',
        ROU: 'Share of the people born abroad who live here that were born in ROU',
        KAZ: 'Share of the people born abroad who live here that were born in KAZ',
        SYR: 'Share of the people born abroad who live here that were born in SYR',
        ITA: 'Share of the people born abroad who live here that were born in ITA',
        AFG: 'Share of the people born abroad who live here that were born in AFG',
        CZE: 'Share of the people born abroad who live here that were born in CZE',
        BGR: 'Share of the people born abroad who live here that were born in BGR',
        BIH: 'Share of the people born abroad who live here that were born in BIH',
        SRB: 'Share of the people born abroad who live here that were born in SRB',
        IRN: 'Share of the people born abroad who live here that were born in IRN',
        HRV: 'Share of the people born abroad who live here that were born in HRV',
        IND: 'Share of the people born abroad who live here that were born in IND',
        IRQ: 'Share of the people born abroad who live here that were born in IRQ',
        GRC: 'Share of the people born abroad who live here that were born in GRC',
        AUT: 'Share of the people born abroad who live here that were born in AUT',
        HUN: 'Share of the people born abroad who live here that were born in HUN',
        CHN: 'Share of the people born abroad who live here that were born in CHN',
        ESP: 'Share of the people born abroad who live here that were born in ESP',
        MAR: 'Share of the people born abroad who live here that were born in MAR',
        FRA: 'Share of the people born abroad who live here that were born in FRA',
        USA: 'Share of the people born abroad who live here that were born in USA',
        MKD: 'Share of the people born abroad who live here that were born in MKD',
        VNM: 'Share of the people born abroad who live here that were born in VNM',
      },
    ),
  ),
  netMigration: modelled(
    aYear(0.00604),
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
    people(44_265_222),
    from.iloModel.at(
      'EAP_2EAP_SEX_AGE_NB_A; sex=SEX_T; classif1=AGE_YTHADULT_YGE15',
      2025,
      note.workforce,
    ),
  ),
  outForAYear: measured(
    share(0.278661),
    from.workSurveys.at(
      'UNE_TUNE_SEX_AGE_DUR_NB_A; sex=SEX_T; DUR_AGGREGATE_MGE12 / the sum of all durations given; survey BA:2242',
      2025,
      note.longTermUnemployedShare3,
    ),
    method.longTermShare,
  ),
  findWorkInAMonth: measured(
    share(0.0931),
    from.eurostatLfsiLongQ.at(
      'Eurostat lfsi_long_q, wstatus=UNE_EMP, unit=PC_UNE, s_adj=SA, sex=T, mean of last 4 quarters (quarterly 25.4%)',
      2026,
      note.jobFindingRate3,
    ),
    method.jobFindingQuarterToMonth,
  ),
  takePart: modelled(
    share(0.61139),
    from.iloModel.at(
      'EAP_2WAP_SEX_AGE_RT_A; sex=SEX_T; classif1=AGE_YTHADULT_YGE15',
      2025,
      note.participationRate,
    ),
  ),
  selfEmployed: modelled(
    share(0.084456),
    from.iloModel.at(
      'EMP_2EMP_SEX_STE_NB_A; sex=SEX_T; STE_AGGREGATE_SLF / STE_AGGREGATE_TOTAL',
      2025,
      note.selfEmployedShare,
    ),
  ),
  informalOutsideFarms: measured(
    share(0.03802),
    from.ilostatSdgInformal.at(
      'SDG_0831_SEX_ECO_RT_A; sex=SEX_T; classif1=ECO_SECTOR_NAG; survey BB:5863',
      2022,
      note.informalShareNonfarm,
    ),
  ),
  readyForAi: modelled(
    index(0.753),
    from.imfAipi.at('IMF AI_HUB_AI_INFRASTRUCTURE, indicator AIPI, 2023', 2023),
  ),
  payOfGroups: estimated(
    ratio({
      farming: 0.708067,
      factory: 0.867121,
      trades: 0.75473,
      services: 0.599182,
      care: 1.104979,
      office: 0.855111,
      knowledge: 1.192774,
      executive: 1.978222,
    }),
    method.payByGroup,
    from.ilostatEarnings.at(
      'EAR_EMTA_SEX_OCU_CUR_NB_A; ISCO-08 major groups; CUR_TYPE_LCU; survey BB:5863, 2022',
      2022,
      note.payByGroup2,
    ),
  ),
  worry: measured(
    share(0.373),
    from.eurostatEiBscoM.at(
      'BS-UE-NY, seasonally adjusted balance, mean of 2025-12 to 2026-11',
      2026,
    ),
    method.worryMean12m,
  ),
  payMedian: measured(
    ratio(0.8554),
    from.iloPaySpread.at(
      'EAR_EMTM_SEX_NB_A / EAR_EMTA_SEX_NB_A; SEX_T; survey BB:5863',
      2022,
      note.payMedian,
    ),
    method.payMedian,
  ),
  bestPaidTenthFrom: estimated(
    ratio(1.751),
    method.payTopTenth,
    from.iloPaySpread.at(
      'EAR_EMTM_SEX_NB_A / EAR_EMTA_SEX_NB_A; SEX_T; survey BB:5863',
      2022,
      note.payTopTenthFrom,
    ),
  ),
  paySpreadWithin: estimated(
    ratio(0.5328),
    method.paySpreadWithin,
    from.iloPaySpread.at(
      'EAR_EMTG_SEX_NB_A; SEX_T; survey BB:5863',
      2022,
      'Gini index of pay to be met: 0.357 (published). Differences between occupations alone give 0.210.',
    ),
  ),
  payOfTenths: modelled(
    share({
      d1: 0.01,
      d2: 0.02663,
      d3: 0.04655,
      d4: 0.06399,
      d5: 0.08014,
      d6: 0.09534,
      d7: 0.1121,
      d8: 0.1326,
      d9: 0.162,
      d10: 0.2706,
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
    share(0.2164),
    from.ilostatForeignBorn.at(
      'ILOSTAT EMP_TEMP_SEX_OCU_CBR_NB_A, 2025, survey BA:2242, OCU_ISCO08_TOTAL, CBR_BIR_FOREIGN / CBR_BIR_TOTAL',
      2025,
      note.foreignBornWorkerShare2,
    ),
  ),
  withoutCitizenship: measured(
    share(0.1483),
    from.ilostatNoncitizen.at(
      'ILOSTAT EMP_TEMP_SEX_OCU_CCT_NB_A, 2025, survey BA:2242, OCU_ISCO08_TOTAL, CCT_CIT_NONCIT / CCT_CIT_TOTAL',
      2025,
      note.noncitizenWorkerShare2,
    ),
  ),
  bornAbroadByGroup: estimated(
    share({
      farming: 0.1984,
      factory: 0.2897,
      trades: 0.3635,
      services: 0.3205,
      care: 0.1764,
      office: 0.1398,
      knowledge: 0.1569,
      executive: 0.1714,
    }),
    method.migrantsByGroup,
    from.ilostatForeignBorn.at(
      'ILOSTAT EMP_TEMP_SEX_OCU_CBR_NB_A, 2025, survey BA:2242, ISCO-08 major groups weighted by EMP_TEMP_SEX_OC2_NB_A 2024',
      2025,
      note.foreignBornShareByGroup2,
    ),
  ),
  withoutCitizenshipByGroup: estimated(
    share({
      farming: 0.1545,
      factory: 0.2046,
      trades: 0.2733,
      services: 0.2453,
      care: 0.1125,
      office: 0.0855,
      knowledge: 0.0944,
      executive: 0.1091,
    }),
    method.migrantsByGroup,
    from.ilostatNoncitizen.at(
      'ILOSTAT EMP_TEMP_SEX_OCU_CCT_NB_A, 2025, survey BA:2242, ISCO-08 major groups weighted by EMP_TEMP_SEX_OC2_NB_A 2024',
      2025,
      note.noncitizenShareByGroup2,
    ),
  ),
  tiedToTheirJob: estimated(
    share(0.0976),
    method.jobTiedStay,
    from.eurostatPermits.at(
      '615957 valid permits for work on 31 December 2025 (Eurostat migr_resvalid, EMP) / 6310384 workers without citizenship (ILOSTAT EMP_TEMP_SEX_AGE_CCT_NB_A, 2025)',
      2025,
      note.jobTiedStayShare3,
    ),
  ),
  mustLeaveWithin: estimated(
    months(3),
    method.mustLeaveEu,
    from.euSinglePermit.at(
      'Directive (EU) 2024/1233, Article 11(4)(a), in national law by 21 May 2026 (Article 18)',
      2026,
      note.mustLeaveMonths,
    ),
  ),
  ageWithoutCitizenship: estimated(
    years(41.82),
    method.noncitizenAge,
    from.ilostatAgeCitizenship.at(
      'ILOSTAT EMP_TEMP_SEX_AGE_CCT_NB_A, 2025, CCT_CIT_NONCIT by AGE_AGGREGATE; within each band the mean of all workers from EMP_TEMP_SEX_AGE_NB_A, 2025',
      2025,
      'Mean age of the workers without citizenship. All workers: 44.1',
    ),
  ),
} satisfies Partial<Country['work']>;

export const jobLoss = {
  benefitMonths: modelled(
    months(12),
    from.oecdNrr.at(
      'OECD DF_NRR, single person without children, previous earnings 100% of the average wage, no earnings while unemployed, unemployment duration months 1 to 60; last month with a rate of at least 90% of the month-2 rate',
      2025,
      note.benefitMonths2,
    ),
    method.benefitMonths,
  ),
  assistance: modelled(
    share(0.31),
    from.oecdTaxbenNrr.at(
      'OECD TaxBEN DF_NRR, NHIDU, single person, earlier pay 100% of the average wage, month 60, with social assistance and rent supplements, 2025',
      2025,
      note.assistanceReplacement,
    ),
  ),
  assistanceReaches: estimated(
    share(0.83),
    method.assistanceCoverageSplit,
    from.iloSiq.at(
      'ILO SDG_0131_SEX_SOC_RT SOC_CONTIG_UNE 100% (2022) less the insurance ratio 0.5939 (deu_ba_amr_2025, see benefit_coverage)',
      2022,
      "The split gives 1, everyone, but ILO's count of recipients is an upper bound. The middle of 0.66 (take-up in France) and 1 is used. Studies of all eligible households find lower take-up: 44% in Germany (DIW 2019), 50 to 60% in Finland (IZA 2007), but most of those households are not out of work",
    ),
  ),
  haveARight: measured(
    share(0.8287),
    from.deuBaAmr2025.at(
      'BA Monatsberichte January to December 2025, table 5.4: inflows into unemployment from work 2648931, of them into the insurance branch (SGB III) 2195275',
      2025,
      'Share of those who became unemployed from work in 2025 who entered the insurance branch. A few there have no claim, so slightly high',
    ),
    method.benefitInflowShare,
  ),
} satisfies Partial<Country['jobLoss']>;

export const leavingWork = {
  pensionAge: modelled(
    years(66.2),
    from.oecdPagDps.at(
      'OECD Pensions at a Glance, DSD_PAG@DF_DPS, MEASURE=CRPLF22, mean of SEX=M and SEX=F',
      2024,
      'The current age at which someone who began work at 22 gets a full pension: men 66.2, women 66.2',
    ),
  ),
  pension: modelled(
    share(0.421),
    from.oecdPagPrr.at(
      'OECD Pensions at a Glance, DSD_PAG@DF_PRR, MEASURE=GPRR100, SEX=M, OPTIONALITY=M',
      2024,
      note.pensionReplacement2,
    ),
  ),
  pensionReaches: measured(
    share(1),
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
      2022,
      note.disabilityCoverage2,
    ),
  ),
  retireEarly: estimated(
    share(0.0512),
    method.earlyExitAgeMix,
    from.cpsDws2026.at(
      'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:2242, 2025',
      2025,
      '28% of workers are 55 or older. US pathways: where early pensions or long benefits for older people are open the share is higher (Tatsiramos 2010).',
    ),
  ),
  retireEarlyYears: estimated(
    years(3.72),
    method.earlyExitYears,
    from.cpsDws2026.at(
      'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:2242, 2025; pension age 66.2',
      2025,
      'Mean years from leaving until the usual pension age of 66.2 (OECD); those 65 or older at the layoff count with none',
    ),
  ),
  leaveIll: estimated(
    share(0.0211),
    method.earlyExitAgeMix,
    from.cpsDws2026.at(
      'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 6) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:2242, 2025',
      2025,
      '28% of workers are 55 or older. US pathways: where early pensions or long benefits for older people are open the share is higher (Tatsiramos 2010).',
    ),
  ),
  leaveIllYears: estimated(
    years(17.69),
    method.earlyExitYears,
    from.cpsDws2026.at(
      'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 6) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:2242, 2025; pension age 66.2',
      2025,
      'Mean years from leaving until the usual pension age of 66.2 (OECD); those 65 or older at the layoff count with none',
    ),
  ),
} satisfies Partial<Country['leavingWork']>;

export const households = {
  inequality: measured(
    share(0.3366),
    from.incomeSurveys.at(
      'PIP pip endpoint, survey GSOEP-LIS 2022, welfare_type=income; gini',
      2022,
      note.gini3,
    ),
  ),
  wealth: joined(
    estimated(
      share({
        d1: 0.00071303,
        d2: 0.0014669,
        d3: 0.0030178,
        d4: 0.0062084,
        d5: 0.012772,
        d6: 0.026276,
        d7: 0.054057,
        d8: 0.11121,
        d9: 0.22879,
      }),
      method.wealthDeciles,
      from.oecdWealthDb.at(
        'OECD Wealth Distribution Database, DF_WEALTH: SH_TOP10 (share of net wealth of the top 10%) and SH_BOT40 (bottom 40%), split by method',
        2021,
        note.wealthShareByBand2,
      ),
    ),
    measured(
      share({ d10: 0.55549 }),
      from.oecdWealthDb.at(
        'OECD Wealth Distribution Database, DF_WEALTH: SH_TOP10 (share of net wealth of the top 10%) and SH_BOT40 (bottom 40%), top tenth as published',
        2021,
      ),
    ),
  ),
  spend: estimated(
    share({
      d1: 0.0502127,
      d2: 0.0776768,
      d3: 0.0713531,
      d4: 0.0833155,
      d5: 0.0931089,
      d6: 0.103245,
      d7: 0.107424,
      d8: 0.121918,
      d9: 0.114021,
      d10: 0.177725,
    }),
    method.fillMedian,
    from.ourFill.at(
      'Median of 8 countries: Europe and Central Asia, High income',
      2025,
      note.consumptionShareByBand,
    ),
  ),
  save: estimated(
    share({
      d1: -0.36125,
      d2: -0.36125,
      d3: -0.04825,
      d4: -0.04825,
      d5: 0.05265,
      d6: 0.05265,
      d7: 0.15405,
      d8: 0.15405,
      d9: 0.3758,
      d10: 0.3758,
    }),
    method.fillMedian,
    from.ourFill.at(
      'Median of 8 countries: Europe and Central Asia, High income',
      2025,
      note.savingRateByBand,
    ),
  ),
  payTaxes: estimated(
    share({
      d1: 0.0099517,
      d2: 0.019861,
      d3: 0.02718,
      d4: 0.032189,
      d5: 0.052854,
      d6: 0.060225,
      d7: 0.094079,
      d8: 0.10868,
      d9: 0.21361,
      d10: 0.38137,
    }),
    method.taxProgressivity,
    from.ourFill.at(
      'Income share of this tenth times the median of (income tax share / income share) over 10 measured countries, Europe and Central Asia, High income',
      2025,
      note.taxShareByBand2,
    ),
  ),
  ownTheirHome: measured(
    share(0.443),
    from.destatisWista202602.at(
      'Section 3.1, p. 3: owner-occupied share of occupied dwellings 44.3% in 2022 (45.9% in 2011), census 2022',
      2022,
      'Share of lived-in dwellings whose owner lives in them. Highest at ages 60 to 69 (60.1%).',
    ),
  ),
  mortgagesUnpaid: measured(
    share(0.011),
    from.ebaRiskDashboard.at(
      'EBA Risk Dashboard Q3 2026, Statistical Annex T23_3 (NPL ratio, households, of which mortgages), Sep-26',
      2026,
      note.mortgageDefaultRate7,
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
  debtService: measured(
    share(0.053),
    from.bisDsr.at('WS_DSR; borrowers H; 2026-Q2', 2026, note.householdDebtServiceRatio),
  ),
  holds: measured(
    share({
      equity_listed: 0.08579,
      business_unlisted: 0.058151,
      housing: 0.57181,
      deposits: 0.15809,
      bonds: 0.011016,
      pensions: 0.11513,
    }),
    from.eurostatHouseholdBalanceSheets.at(
      {
        equity_listed:
          'nasa_10_f_bs S14_S15 ASS NCO: F511 listed shares + F52 investment fund shares, 2024',
        business_unlisted:
          'nasa_10_f_bs S14_S15 ASS NCO: F512 unlisted shares + F519 other equity, 2024',
        housing: 'nama_10_nfa_bs S14_S15: N111N dwellings + N211N land, 2024',
        deposits: 'nasa_10_f_bs S14_S15 ASS NCO: F2 currency and deposits, 2024',
        bonds: 'nasa_10_f_bs S14_S15 ASS NCO: F3 debt securities, 2024',
        pensions:
          'nasa_10_f_bs S14_S15 ASS NCO: F62 life insurance + F63_F64_F65 pension entitlements and claims, 2024',
      },
      2024,
      {
        equity_listed: 'Investment fund shares are counted here although some funds hold bonds',
        housing:
          'Dwellings and all land of households, including a little land that is not under homes',
        rest: '',
      },
    ),
    method.wealthByAsset,
  ),
  rent: measured(
    share(0.0692),
    from.oecdRentsPaid.at(
      'Actual rentals for housing (CP041, COICOP 2018), over final consumption of households and those that serve them (P3, S1M), current prices, 2025',
      2025,
      note.actualRentShare,
    ),
    method.actualRentAccounts,
  ),
  rentByIncome: measured(
    share({ q1: 0.227, q2: 0.154, q3: 0.098, q4: 0.065, q5: 0.031 }),
    from.eurostatHbs.at(
      {
        q1: 'Eurostat hbs_str_t223, 2020, fifth 1 of equivalised income: actual rentals for housing (CP041), per mille of the spending of this fifth',
        q2: 'Eurostat hbs_str_t223, 2020, fifth 2 of equivalised income: actual rentals for housing (CP041), per mille of the spending of this fifth',
        q3: 'Eurostat hbs_str_t223, 2020, fifth 3 of equivalised income: actual rentals for housing (CP041), per mille of the spending of this fifth',
        q4: 'Eurostat hbs_str_t223, 2020, fifth 4 of equivalised income: actual rentals for housing (CP041), per mille of the spending of this fifth',
        q5: 'Eurostat hbs_str_t223, 2020, fifth 5 of equivalised income: actual rentals for housing (CP041), per mille of the spending of this fifth',
      },
      2020,
    ),
    method.actualRentShare,
  ),
  homes: measured(
    share({
      q1: {
        own_outright: 0.1731,
        own_mortgage: 0.05113,
        rent_market: 0.6385,
        rent_reduced: 0.07973,
        other: 0.05751,
      },
      q2: {
        own_outright: 0.2334,
        own_mortgage: 0.1112,
        rent_market: 0.5806,
        rent_reduced: 0.03536,
        other: 0.03946,
      },
      q3: {
        own_outright: 0.2568,
        own_mortgage: 0.1823,
        rent_market: 0.5061,
        rent_reduced: 0.02237,
        other: 0.03243,
      },
      q4: {
        own_outright: 0.2687,
        own_mortgage: 0.2513,
        rent_market: 0.4451,
        rent_reduced: 0.01153,
        other: 0.02334,
      },
      q5: {
        own_outright: 0.313,
        own_mortgage: 0.302,
        rent_market: 0.361,
        rent_reduced: 0.005964,
        other: 0.01812,
      },
    }),
    from.oecdHm13.at(
      {
        'q2.own_outright': 'HM1.3, sheet HM1.3.A4, Germany, 2024, fifth 2 of 5',
        'q2.own_mortgage': 'HM1.3, sheet HM1.3.A4, Germany, 2024, fifth 2 of 5',
        'q2.rent_market': 'HM1.3, sheet HM1.3.A4, Germany, 2024, fifth 2 of 5',
        'q2.rent_reduced': 'HM1.3, sheet HM1.3.A4, Germany, 2024, fifth 2 of 5',
        'q2.other': 'HM1.3, sheet HM1.3.A4, Germany, 2024, fifth 2 of 5',
        'q3.own_outright': 'HM1.3, sheet HM1.3.A4, Germany, 2024, fifth 3 of 5',
        'q3.own_mortgage': 'HM1.3, sheet HM1.3.A4, Germany, 2024, fifth 3 of 5',
        'q3.rent_market': 'HM1.3, sheet HM1.3.A4, Germany, 2024, fifth 3 of 5',
        'q3.rent_reduced': 'HM1.3, sheet HM1.3.A4, Germany, 2024, fifth 3 of 5',
        'q3.other': 'HM1.3, sheet HM1.3.A4, Germany, 2024, fifth 3 of 5',
        'q4.own_outright': 'HM1.3, sheet HM1.3.A4, Germany, 2024, fifth 4 of 5',
        'q4.own_mortgage': 'HM1.3, sheet HM1.3.A4, Germany, 2024, fifth 4 of 5',
        'q4.rent_market': 'HM1.3, sheet HM1.3.A4, Germany, 2024, fifth 4 of 5',
        'q4.rent_reduced': 'HM1.3, sheet HM1.3.A4, Germany, 2024, fifth 4 of 5',
        'q4.other': 'HM1.3, sheet HM1.3.A4, Germany, 2024, fifth 4 of 5',
        'q5.own_outright': 'HM1.3, sheet HM1.3.A4, Germany, 2024, fifth 5 of 5',
        'q5.own_mortgage': 'HM1.3, sheet HM1.3.A4, Germany, 2024, fifth 5 of 5',
        'q5.rent_market': 'HM1.3, sheet HM1.3.A4, Germany, 2024, fifth 5 of 5',
        'q5.rent_reduced': 'HM1.3, sheet HM1.3.A4, Germany, 2024, fifth 5 of 5',
        'q5.other': 'HM1.3, sheet HM1.3.A4, Germany, 2024, fifth 5 of 5',
        rest: 'HM1.3, sheet HM1.3.A4, Germany, 2024, fifth 1 of 5',
      },
      2024,
      note.homeTenureByIncome,
    ),
  ),
  tenantsMove: estimated(
    share(0.08425),
    method.tenantsMoved,
    from.eurostatIlcHcmp05.at(
      'ilc_hcmp05, DE, 2012, RENT_MKT, all areas: 35.6% moved within five years',
      2012,
      'Tenants at market rents. Old: Europe asked this only in 2012. 35.6% had moved in within five years.',
    ),
  ),
  runningRents: measured(
    share({ prices: 0.026, steps: 0.03, local_level: 0.92, other: 0.024 }),
    from.iwIndexLeases2025.at(
      'IW short report 51/2025, page 2, survey of 5,149 tenants in 2024',
      2024,
      {
        prices: 'Leases tied to the consumer price index.',
        steps: 'Leases with fixed steps.',
        local_level:
          'Open-ended leases. The rent may be raised up to what is usual for similar homes in the area. The law gives no right to a cut.',
        other: 'Leases for a fixed time, other kinds, or no answer.',
      },
    ),
  ),
  localRentsOver: measured(
    months(72),
    from.deCivilCodeRent.at(
      'Civil Code, section 558, paragraph 2',
      2026,
      'The usual rent of an area is made of rents agreed or changed in the last six years.',
    ),
  ),
  mostRentRise: measured(
    share(0.2),
    from.deCivilCodeRent.at(
      'Civil Code, section 558, paragraph 3',
      2026,
      '15% where homes are short and the state has named the area.',
    ),
  ),
  povertyLine: modelled(
    dollarsAYear(12_140),
    from.wbPipLine.at(
      'PIP pip endpoint, year 2025, fill_gaps, column spl: 32.909 international dollars of 2021 a day',
      2025,
      '32.91 a day in international dollars of 2021. The newest survey is of 2022, and the World Bank carries it on to 2025. What one person lives on, after taxes and help from the state; pay is before tax, and one pay often feeds a family.',
    ),
    method.povertyLine,
  ),
  belowPovertyLine: modelled(
    share(0.1333),
    from.wbPipLine.at(
      'PIP pip endpoint, year 2025, fill_gaps, column spr',
      2025,
      note.belowPovertyLine7,
    ),
  ),
} satisfies Partial<Country['households']>;

export const state = {
  onWelfare: measured(
    ofGdp(0.204016),
    from.imfStateBooks.at(
      'IMF GFS_COFOG, GF10_T (Social protection (health is under its own heading)), sector S13 general government, % of GDP',
      2024,
    ),
  ),
  onUnemployment: measured(
    ofGdp(0.0165714),
    from.imfStateBooks.at(
      'IMF GFS_COFOG, GF1050_T (Unemployment benefits), sector S13 general government, % of GDP',
      2024,
    ),
  ),
  onHealth: measured(ofGdp(0.0929177761), from.worldBank.at('SH.XPD.GHED.GD.ZS', 2023)),
  onPolice: measured(
    ofGdp(0.00752812),
    from.imfStateBooks.at(
      'IMF GFS_COFOG, GF0310_T (Police services), sector S13 general government, % of GDP',
      2024,
    ),
  ),
  onPrisons: measured(
    ofGdp(0.000984761),
    from.imfStateBooks.at(
      'IMF GFS_COFOG, GF0340_T (Prisons), sector S13 general government, % of GDP',
      2024,
    ),
  ),
  yearsUntilRepaid: modelled(
    years(7.1),
    from.imfFm2026apr.at(
      'IMF Fiscal Monitor April 2026, Methodological and Statistical Appendix, Table A23, Average Term to Maturity, 2026 (years), Germany',
      2026,
      note.debtMaturity,
    ),
  ),
  rateOnNewDebt: measured(
    share(0.0260919),
    from.oecdFinmark.at(
      'OECD DSD_STES@DF_FINMARK IRLT, 2025, percent a year divided by 100',
      2025,
      note.governmentBondYield10y,
    ),
  ),
  trusted: measured(
    share(0.36),
    from.oecdTrustSurvey.at(
      'OECD Government at a Glance 2025, DF_GOV_TDG_2025, MEASURE=TRUST_NG, SCALE=HMH (high and moderately high)',
      2023,
      note.trustInGovernment15,
    ),
  ),
  fund: measured(
    ofGdp(0),
    from.usIcs2025.at(
      'section 6, Sovereign Wealth Funds, DEU: "The German government does not currently have a sovereign wealth fund or an asset management bureau."',
      2025,
      note.swfAssetsShareGdp,
    ),
  ),
  assetsAbroad: measured(
    ofGdp(0.05989),
    from.imfIip.at(
      'IMF IIP, assets, DEU, 2025: O_FL1_S13 + P_F3_S13_MV + P_F5_S13_MV',
      2025,
      'End of 2025. loans and deposits 126.8, bonds 135.1, shares 44.5 billion dollars. A fund that the country counts outside the state is not in it, nor are the reserves of the central bank.',
    ),
    method.stateAbroad,
  ),
  owesTo: measured(
    share({ abroad: 0.5125, central_bank: 0.1947, banks: 0.1764, funds: 0.08784, others: 0.02845 }),
    from.eurostatGov10ddGgd.at(
      'gov_10dd_ggd, GD, S13, TOTAL, MIO_NAC, DE, 2025, sector2 S2, S121, S122_S123, S124-S129 over S1_S2',
      2025,
    ),
    method.debtHolders,
  ),
  invests: measured(
    ofGdp(0.03456),
    from.oecdGovernmentAccounts.at(
      'OECD DSD_NASEC10@DF_TABLE12_EXP, DEU, S13, P51G, current prices, 2025, over GDP in national currency (World Bank NY.GDP.MKTP.CN)',
      2025,
      note.stateInvestmentShareGdp2,
    ),
    method.stateInvestment,
  ),
  owesIn: measured(
    share({ EUR: 0.99483, other: 0.00517 }),
    from.eurostatDebtCurrency.at(
      'gov_10dd_dcur, S13, GD, DE, 2025, currency of issue NAC, FOR, EUR, USD',
      2025,
      { EUR: '', other: 'Dollars are in here too: the country does not report them apart.' },
    ),
    method.stateDebtCurrency,
  ),
} satisfies Partial<Country['state']>;

export const economy = {
  gdpAtHomePrices: measured(
    dollarsAYear(6_380_026_001_000),
    from.worldBank.at('NY.GDP.MKTP.PP.CD', 2025),
  ),
  growth: measured(share(0.002289421517), from.worldBank.at('NY.GDP.MKTP.KD.ZG', 2025)),
  usualGrowth: modelled(
    share(0.00655),
    from.imfWeoTrend.at(
      'WEO, NGDP_RPCH, 2029, 2030, 2031',
      2031,
      'Middle of the last three years of the forecast: 0.9, 0.7, 0.6%',
    ),
    method.trendGrowth,
  ),
  usualRiseOfPrices: modelled(
    share(0.0215),
    from.imfWeoTrend.at(
      'WEO, NGDP_D, 2029, 2030, 2031',
      2031,
      'Middle of the last three years of the forecast: 2.1, 2.1, 2.1%',
    ),
    method.trendGrowth,
  ),
  inflation: measured(share(0.02171787709), from.worldBank.at('FP.CPI.TOTL.ZG', 2025)),
  inflationExpected: modelled(
    share(0.023287),
    from.imfOutlook.at(
      'WEO PCPIPCH (inflation, average consumer prices), IMF staff projections 2026-2031, edition published 2026-10-13',
      2031,
      'Yearly projections: 2026 2.7%, 2027 3.1%, 2028 2.0%, 2029 2.1%, 2030 2.1%, 2031 2.1%',
    ),
    method.inflationExpected,
  ),
  inflationByYear: joined(
    modelled(
      share({ '2026': 0.027148 }),
      from.imfOutlook.at(
        'WEO PCPIPCH (inflation, average consumer prices), 2026',
        2026,
        note.inflationExpectedByYear,
      ),
    ),
    modelled(
      share({ '2027': 0.031163 }),
      from.imfOutlook.at(
        'WEO PCPIPCH (inflation, average consumer prices), 2027',
        2027,
        note.inflationExpectedByYear,
      ),
    ),
    modelled(
      share({ '2028': 0.019524 }),
      from.imfOutlook.at(
        'WEO PCPIPCH (inflation, average consumer prices), 2028',
        2028,
        note.inflationExpectedByYear,
      ),
    ),
    modelled(
      share({ '2029': 0.020565 }),
      from.imfOutlook.at(
        'WEO PCPIPCH (inflation, average consumer prices), 2029',
        2029,
        note.inflationExpectedByYear,
      ),
    ),
    modelled(
      share({ '2030': 0.020756 }),
      from.imfOutlook.at(
        'WEO PCPIPCH (inflation, average consumer prices), 2030',
        2030,
        note.inflationExpectedByYear,
      ),
    ),
    modelled(
      share({ '2031': 0.020621 }),
      from.imfOutlook.at(
        'WEO PCPIPCH (inflation, average consumer prices), 2031',
        2031,
        note.inflationExpectedByYear,
      ),
    ),
  ),
  capitalPerGdp: modelled(
    ratio(4.1183),
    from.pwt110.at('Penn World Table 11.0, rnna / rgdpna, 2023', 2023, note.capitalOutputRatio),
    method.capitalOutputRatio,
  ),
  wearOfCapital: modelled(
    share(0.0364),
    from.pwt110.at('Penn World Table 11.0, delta, 2023', 2023, note.depreciationRate),
  ),
  homes: measured(
    ofGdp(1.9206),
    from.eurostatNfaDwellings.at(
      'Eurostat nama_10_nfa_bs, S1, N111N (dwellings, net), CP_MNAC, 2024, over nama_10_gdp B1GQ CP_MNAC',
      2024,
      note.dwellingsStock2,
    ),
    method.dwellingsStock,
  ),
  wearOfHomes: measured(
    share(0.029),
    from.eurostatNfaDwellings.at(
      'Eurostat nama_10_nfa_st (N111N, all industries, CLV15_MNAC) and nama_10_a64_p5 (N111G, P51G, CLV15_MNAC), 14 years to 2024',
      2024,
      note.dwellingsWear2,
    ),
    method.dwellingsWear,
  ),
  resourceRents: modelled(
    ofGdp(0.0008),
    from.wbWdiRents.at('WDI NY.GDP.TOTL.RT.ZS, 2021', 2021, note.resourceRentsShareGdp),
  ),
} satisfies Partial<Country['economy']>;

export const companies = {
  debt: measured(
    ofGdp(0.8948),
    from.imfGddCompanies.at(
      'IMF Global Debt Database, F3T4_S11_POGDP_PT (non-financial corporations, loans and debt securities, % of GDP)',
      2024,
    ),
  ),
  bankLoans: measured(
    ofGdp(0.303),
    from.ecbBsiCompanies.at(
      'ECB BSI.M.DE.N.A.A20.A.1.U2.2240.Z01.E, loans to companies by banks, December 2025, over GDP (Eurostat nama_10_gdp, B1GQ, CP_MEUR)',
      2025,
      note.bankLoansCompanies3,
    ),
    method.bankLoansCompaniesEcb,
  ),
  loanRate: measured(
    share(0.0385),
    from.ecbMirCompanies.at(
      'ECB MIR.M.DE.B.A2I.AM.R.A.2240.EUR.N, cost of borrowing for corporations, new business, mean of 12 months of 2025',
      2025,
      note.lendingRateCompanies4,
    ),
    method.lendingRateMean,
  ),
  cash: measured(
    ofGdp(0.2039),
    from.eurostatFinAccounts.at(
      'Eurostat nasa_10_f_bs, S11, F2 (currency and deposits), assets, non-consolidated, 2024, over nama_10_gdp B1GQ CP_MNAC',
      2024,
      note.companyCash,
    ),
    method.companyCash,
  ),
  profitsOwnedAbroad: measured(
    share(0.0306),
    from.imfPayments.at(
      'IMF BOP, debit: D_F5_D4S (direct investment income on equity, with reinvested earnings) + P_F5_D4S (portfolio equity income), 2021, 2022, 2023, 0.0113 of GDP (World Bank NY.GDP.MKTP.CD); over GDP times one minus the labour share (0.3689 of GDP)',
      2023,
      'All income above pay, as the engine counts profits, includes the self-employed and owner-occupied homes. Over the operating surplus of corporations alone (Eurostat nasa_10_nf_tr B2A3G S11+S12, 0.2367 of GDP) it would be 0.0477.',
    ),
    method.profitOwnedAbroad,
  ),
  profitsFromAbroad: measured(
    ofGdp(0.0342),
    from.imfPayments.at(
      'IMF BOP, credit (CD_T): D_F5_D4S (direct investment income on equity, with reinvested earnings), 2021, 2022, 2023, over World Bank NY.GDP.MKTP.CD of the same years',
      2023,
      note.profitReceivedAbroad,
    ),
    method.profitReceivedAbroad,
  ),
  machinesFromAbroad: measured(
    share(0.2942),
    from.eurostatFigaroIi.at(
      'naio_10_fcp_ii4; c_dest=DE; ind_ava=J62_63+C26+C28; all ind_use; 2023',
      2023,
      'Imported over all use of software and computer services, computers and electronics, and machinery (J62_63 0.17, C26 0.59, C28 0.29)',
    ),
    method.machineImportShare,
  ),
  marketValue: measured(
    ofGdp(0.566305),
    from.worldBank.at(
      'WDI CM.MKT.LCAP.GD.ZS (World Federation of Exchanges), 2025, divided by 100',
      2025,
    ),
  ),
  pricePerProfit: measured(
    ratio(19.88),
    from.damodaranCountryAverages.at(
      'Damodaran, Country Averages (data as of January 2026), column median(Trailing PE), row Germany',
      2026,
      'Median of the trailing price-to-earnings ratios of 520 listed companies; a median of companies, not the price of the whole market over its profits',
    ),
  ),
  lostToCrime: estimated(
    ofGdp(0.000119),
    method.businessCrimeFromPolice,
    from.bkaPks2024T07.at(
      'PKS 2024 Tabelle 07, Schadenssumme of keys *10*00, *15*00, *25*00 and *45*00; over Eurostat GDP 2024 (4386940 m EUR)',
      2024,
      'Only theft from business premises that the police recorded. Fraud and theft that nobody reports are not in it, so this is a low figure',
    ),
  ),
  theftInsured: estimated(
    ofGdp(0.0002),
    method.insuredTheftFromPolice,
    from.bkaPks2024T07.at(
      'PKS 2024 Tabelle 07, Schadenssumme of keys 435*00 (burglary of homes) and ***100 (motor cars); over Eurostat GDP 2024 (4386940 m EUR)',
      2024,
      'The value the police recorded as taken. Not all of it is insured and some cars are found again, so this is likely a high figure',
    ),
  ),
  capital: measured(
    ratio(1.712),
    from.eurostatNfaIndustry.at(
      'Eurostat nama_10_nfa_st, TOTAL, N11N less N111N, CRC_MNAC, 2023, over nama_10_gdp B1GQ CP_MNAC',
      2023,
      note.businessCapitalToGdp,
    ),
    method.businessCapital,
  ),
  debtService: measured(
    share(0.331),
    from.bisDsr.at('WS_DSR; borrowers N; 2026-Q2', 2026, note.companyDebtServiceRatio),
  ),
} satisfies Partial<Country['companies']>;

export const banks = {
  capital: measured(
    share(0.0749),
    from.wbBankCapital.at(
      'World Bank FB.BNK.CAPA.ZS, 2025 (from the IMF Financial Soundness Indicators)',
      2025,
      note.bankCapitalToAssets,
    ),
  ),
  capitalForRisk: measured(
    share(0.1919),
    from.wbGfddCapital.at(
      'World Bank GFDD.SI.05, 2020 (from the IMF Financial Soundness Indicators)',
      2020,
      note.bankCapitalToRiskAssets,
    ),
  ),
  badLoans: measured(share(0.01890579457), from.worldBank.at('FB.AST.NPER.ZS', 2025)),
  officeLoans: estimated(
    ofGdp(0.057),
    method.officeLoansEba,
    from.ebaRiskDashboard.at(
      'EBA Risk Dashboard Q3 2026, T21_6 (commercial real estate loans, 258.4 bn EUR, Sep-26) / Eurostat nama_10_gdp B1GQ CP_MEUR (4529710 m EUR)',
      2026,
      note.officeLoans,
    ),
  ),
} satisfies Partial<Country['banks']>;

export const abroad = {
  inWhatHouseholdsBuy: measured(
    share(0.2703),
    from.figaro.at(
      'FIGARO naio_10_fcp_ii4, 2024, c_dest DE, column P3_S14 (households), with the imports of every industry for the content of home-made products',
      2024,
      'Of what households buy, 14.7% is imported as it is or bought abroad and 12.3% is the imported part of things made at home. At basic prices, without taxes on products.',
    ),
    method.consumptionImportFigaro,
  ),
  fuel: measured(
    ofGdp(-0.0158),
    from.worldBankTrade.at(
      'WDI TX.VAL.FUEL.ZS.UN, TM.VAL.FUEL.ZS.UN, TX.VAL.MRCH.CD.WT, TM.VAL.MRCH.CD.WT, NY.GDP.MKTP.CD, 2025',
      2025,
      'Exports of fuel 0.6% of GDP, imports 2.2%. Positive: the country loses when the price falls.',
    ),
    method.netCommodityExports,
  ),
  metals: measured(
    ofGdp(-0.0026),
    from.worldBankTrade.at(
      'WDI TX.VAL.MMTL.ZS.UN, TM.VAL.MMTL.ZS.UN, TX.VAL.MRCH.CD.WT, TM.VAL.MRCH.CD.WT, NY.GDP.MKTP.CD, 2025',
      2025,
      'Exports of ores and metals 1.0% of GDP, imports 1.3%. Positive: the country loses when the price falls.',
    ),
    method.netCommodityExports,
  ),
  food: measured(
    ofGdp(-0.0062),
    from.worldBankTrade.at(
      'WDI TX.VAL.FOOD.ZS.UN, TM.VAL.FOOD.ZS.UN, TX.VAL.MRCH.CD.WT, TM.VAL.MRCH.CD.WT, NY.GDP.MKTP.CD, 2025',
      2025,
      'Exports of food 2.3% of GDP, imports 2.9%. Positive: the country loses when the price falls.',
    ),
    method.netCommodityExports,
  ),
  visitorsSpend: measured(
    ofGdp(0.00837945),
    from.imfBopTravel.at(
      'IMF BOP (BPM6) SD Travel, CD_T credit (spending of foreign visitors in the country), USD, 2025, divided by WDI NY.GDP.MKTP.CD 2025',
      2025,
    ),
    method.travelShareGdp,
  ),
  travellersSpend: measured(
    ofGdp(0.0262851),
    from.imfBopTravel.at(
      'IMF BOP (BPM6) SD Travel, DB_T debit (spending of residents travelling abroad), USD, 2025, divided by WDI NY.GDP.MKTP.CD 2025',
      2025,
    ),
    method.travelShareGdp,
  ),
  sentHome: measured(
    ofGdp(0.00466943),
    from.worldBank.at('WDI BX.TRF.PWKR.DT.GD.ZS 2025, divided by 100', 2025),
  ),
  sentAway: measured(
    ofGdp(0.00521145),
    from.worldBank.at('WDI BM.TRF.PWKR.CD.DT 2025 divided by WDI NY.GDP.MKTP.CD 2025', 2025),
    method.remittancesOutShare,
  ),
  exportsBilledIn: measured(
    share({ USD: 0.1611, EUR: 0.751, other: 0.0879 }),
    from.invoicing2025.at(
      'second sheet, columns ExportUSD_20 to ExportHome_20, DEU, 2023',
      2023,
      'Trade in goods. Its own money is the euro. The Chinese yuan has 2%, inside other.',
    ),
    method.billedOther,
  ),
  importsBilledIn: measured(
    share({ USD: 0.2009, EUR: 0.7425, other: 0.05659 }),
    from.invoicing2025.at(
      'second sheet, columns ImportUSD_20 to ImportHome_20, DEU, 2023',
      2023,
      note.importsBilledIn3,
    ),
    method.billedOther,
  ),
  soldAtWorldPrice: measured(
    share({ fuel: 0.0166, metals: 0.024, food: 0.054 }),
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
    share({ fuel: 0.0637, metals: 0.033, food: 0.0727 }),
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
      all: 3.313,
      direct: 0.7059,
      shares: 0.6122,
      bonds: 0.5239,
      loans: 1.017,
      reserves: 0.1107,
      derivatives: 0.344,
    }),
    from.imfIipKinds.at(
      {
        all: 'IMF IIP, DEU, A_P, IIP, US dollars, 2025',
        direct: 'IMF IIP, DEU, A_P, D, US dollars, 2025',
        shares: 'IMF IIP, DEU, A_P, P_F5_MV, US dollars, 2025',
        bonds: 'IMF IIP, DEU, A_P, P_F3_MV, US dollars, 2025',
        loans: 'IMF IIP, DEU, A_P, O, US dollars, 2025',
        reserves: 'IMF IIP, DEU, A_P, R, US dollars, 2025',
        derivatives: 'IMF IIP, DEU, A_P, F_F7_T, US dollars, 2025',
      },
      2025,
    ),
    method.foreignPosition,
  ),
  owes: measured(
    ofGdp({
      all: 2.472,
      direct: 0.5054,
      shares: 0.3567,
      bonds: 0.5499,
      loans: 0.7328,
      derivatives: 0.3275,
    }),
    from.imfIipKinds.at(
      {
        all: 'IMF IIP, DEU, L_P, IIP, US dollars, 2025',
        direct: 'IMF IIP, DEU, L_P, D, US dollars, 2025',
        shares: 'IMF IIP, DEU, L_P, P_F5_MV, US dollars, 2025',
        bonds: 'IMF IIP, DEU, L_P, P_F3_MV, US dollars, 2025',
        loans: 'IMF IIP, DEU, L_P, O, US dollars, 2025',
        derivatives: 'IMF IIP, DEU, L_P, F_F7_T, US dollars, 2025',
      },
      2025,
    ),
    method.foreignPosition,
  ),
  earns: measured(
    ofGdp({ all: 0.0856, direct: 0.03797, shares: 0.007364, bonds: 0.01278, loans: 0.02727 }),
    from.imfBopIncome.at(
      {
        all: 'IMF BOP, DEU, CD_T, _T_F_D4P, US dollars, 2025',
        direct: 'IMF BOP, DEU, CD_T, D_F_D4P, US dollars, 2025',
        shares: 'IMF BOP, DEU, CD_T, P_F5_D4S, US dollars, 2025',
        bonds: 'IMF BOP, DEU, CD_T, P_F3_D41, US dollars, 2025',
        loans: 'IMF BOP, DEU, CD_T, O_F_D4P, US dollars, 2025',
      },
      2025,
    ),
    method.foreignIncome,
  ),
  pays: measured(
    ofGdp({ all: 0.05106, direct: 0.01904, shares: 0.005543, bonds: 0.006438, loans: 0.02004 }),
    from.imfBopIncome.at(
      {
        all: 'IMF BOP, DEU, DB_T, _T_F_D4P, US dollars, 2025',
        direct: 'IMF BOP, DEU, DB_T, D_F_D4P, US dollars, 2025',
        shares: 'IMF BOP, DEU, DB_T, P_F5_D4S, US dollars, 2025',
        bonds: 'IMF BOP, DEU, DB_T, P_F3_D41, US dollars, 2025',
        loans: 'IMF BOP, DEU, DB_T, O_F_D4P, US dollars, 2025',
      },
      2025,
    ),
    method.foreignIncome,
  ),
  rateOfOtherBanks: estimated(
    share(0.04993),
    method.policyRateAbroad,
    from.ourFill.at(
      'Mean of policy_rate of 78 other moneys, weighted by (exports + imports) x gdp of the countries on each',
      2026,
      note.policyRateAbroad2,
    ),
  ),
  sellsMachines: measured(
    share(0.067708),
    from.eurostatFigaroIi.at(
      'naio_10_fcp_ii4; c_orig=DE; all c_dest but its own; ind_ava=J62_63+C26+C28; all ind_use; 2023',
      2023,
      note.machineExportShare2,
    ),
    method.machineExportShare,
  ),
  debtIn: measured(
    share({ EUR: 0.8578, USD: 0.08986, other: 0.05231 }),
    from.imfIipcc.at(
      {
        EUR: 'IMF IIPCC, DEU, L_P, DLNRES_DIC, XDC over _T, USD, 2025',
        USD: 'IMF IIPCC, DEU, L_P, DLNRES_DIC, USD over _T, USD, 2025',
        other: 'IMF IIPCC, DEU, L_P, DLNRES_DIC, _T less the others over _T, USD, 2025',
      },
      2025,
      {
        EUR: 'Debt that the state, banks and companies owe abroad. Stakes in companies are not in it. This is its own money.',
        rest: 'Debt that the state, banks and companies owe abroad. Stakes in companies are not in it.',
      },
    ),
    method.debtCurrency,
  ),
  ownsIn: estimated(
    share({ USD: 0.1803, EUR: 0.6661, other: 0.1536 }),
    method.currencySharesFilled,
    from.imfIipSplit.at(
      'IMF IIP, DEU, A_P, by kind, 2025; currencies of each kind from the sources in the note',
      2025,
      {
        EUR: "Whole companies 18%: the money of the countries they are in, 2025; shares 21%: the IMF by currency, 2025; bonds 18%: the IMF by currency, 2025; loans and deposits 40%: the IMF by currency, 2026-Q2; reserves 4%: the world's mix, with 82% gold as other. This is its own money",
        rest: "Whole companies 18%: the money of the countries they are in, 2025; shares 21%: the IMF by currency, 2025; bonds 18%: the IMF by currency, 2025; loans and deposits 40%: the IMF by currency, 2026-Q2; reserves 4%: the world's mix, with 82% gold as other",
      },
    ),
  ),
  owesIn: measured(
    share({ USD: 0.0688, EUR: 0.8952, other: 0.03599 }),
    from.imfIipSplit.at(
      'IMF IIP, DEU, L_P, by kind, 2025; currencies of each kind from the sources in the note',
      2025,
      {
        EUR: 'Shares and stakes 27%: its own money, in which they are priced; bonds and loans 73%: the IMF by currency, 2026-Q2. This is its own money',
        rest: 'Shares and stakes 27%: its own money, in which they are priced; bonds and loans 73%: the IMF by currency, 2026-Q2',
      },
    ),
    method.currencyShares,
  ),
} satisfies Partial<Country['abroad']>;

export const crime = {
  murders: measured(
    per100k(0.911),
    from.wbWdiHomicide.at('World Bank WDI indicator VC.IHR.PSRC.P5', 2023, note.homicideRate3),
  ),
  thefts: measured(
    per100k(1785.5),
    from.eurostatCrimOffCat.at(
      'Eurostat crim_off_cat, unit=P_HTHAB, sum of ICCS0502 theft, ICCS0501 burglary and ICCS0401 robbery, latest year with all three',
      2024,
      note.theftRate15,
    ),
    method.theftSum,
  ),
  police: measured(
    per100k(320.4),
    from.eurostatCrimJustJob.at(
      'Eurostat crim_just_job, isco08=OC5412 (police officers), sex=T, unit=P_HTHAB',
      2024,
      note.policeOfficers,
    ),
  ),
} satisfies Partial<Country['crime']>;

export const taxLaw = {
  fullTimePay: estimated(
    dollarsAYear(75_370),
    method.taxAveragePay,
    from.oecdTaxSteps.at(
      'DSD_TAX_PIT@DF_PIT_TOP_EARN_THRESH, WGE 66700 / PA.NUS.FCRF 0.885, 2025',
      2025,
      note.taxAveragePay,
    ),
  ),
  incomeTaxFrom: estimated(
    ratio({ s1: 0, s2: 0.1813, s3: 0.67, s4: 1, s5: 1.33, s6: 4.1653 }),
    method.taxStepsPaid,
    from.oecdTaxSteps.at(
      'DSD_TAX_PIT@DF_PIT_CENT and DF_PIT_SUB_NON_PROG with DF_PIT_AV, DEU, 2025, over the average wage 66700',
      2025,
      note.incomeTaxFrom,
    ),
  ),
  incomeTaxTakes: estimated(
    share({ s1: 0, s2: 0.1726, s3: 0.2662, s4: 0.3597, s5: 0.4519, s6: 0.4835 }),
    method.taxStepsPaid,
    from.oecdTaxSteps.at(
      'DSD_TAX_PIT@DF_PIT_CENT and DF_PIT_SUB_NON_PROG with DF_PIT_AV, DEU, 2025, over the average wage 66700',
      2025,
      note.incomeTaxRate,
    ),
  ),
  workerPaysFrom: measured(
    ratio({ s1: 0, s2: 0.9918, s3: 1.4483 }),
    from.oecdTaxSteps.at(
      'DSD_TAX_SSC@DF_SSC_EMPLOYEE, DEU, 2025, over the average wage 66700',
      2025,
      'As the law writes it. A last step at 0 is a ceiling; without one there is none. Rates times 1.028, so that they give what the OECD publishes at average pay',
    ),
    method.contributionSteps,
  ),
  workerPays: measured(
    share({ s1: 0.2155, s2: 0.109, s3: 0 }),
    from.oecdTaxSteps.at(
      'DSD_TAX_SSC@DF_SSC_EMPLOYEE, DEU, 2025, over the average wage 66700',
      2025,
      'As the law writes it. A last step at 0 is a ceiling; without one there is none. Rates times 1.028, so that they give what the OECD publishes at average pay',
    ),
    method.contributionSteps,
  ),
  companyPaysFrom: measured(
    ratio({ s1: 0, s2: 0.9918, s3: 1.4483 }),
    from.oecdTaxSteps.at(
      'DSD_TAX_SSC@DF_SSC_EMPLOYER, DEU, 2025, over the average wage 66700',
      2025,
      note.companyContributionFrom,
    ),
    method.contributionSteps,
  ),
  companyPays: measured(
    share({ s1: 0.2095, s2: 0.106, s3: 0 }),
    from.oecdTaxSteps.at(
      'DSD_TAX_SSC@DF_SSC_EMPLOYER, DEU, 2025, over the average wage 66700',
      2025,
      note.companyContributionRate,
    ),
    method.contributionSteps,
  ),
} satisfies Partial<Country['taxLaw']>;
