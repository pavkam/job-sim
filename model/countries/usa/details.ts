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
    per100k(270.6),
    method.workingAgeDeathsFromAdultMortality,
    from.wbWdiAdultMortality.at(
      'World Bank WDI SP.DYN.AMRT.MA and SP.DYN.AMRT.FE (probability of dying between 15 and 60, per 1,000)',
      2023,
      note.workingAgeDeathRate,
    ),
  ),
  suicides: modelled(
    per100k(15.63),
    from.wbWdiSuicide.at('World Bank WDI indicator SH.STA.SUIC.P5', 2021, note.suicideRate4),
  ),
  beliefs: modelled(
    share({
      christian: 0.706,
      muslim: 0.009,
      unaffiliated: 0.228,
      buddhist: 0.007,
      hindu: 0.007,
      jewish: 0.019,
      other: 0.024,
    }),
    from.ciaFactbook2026.at(
      'The World Factbook, edition of January 2026, north-america/us, People and Society: Religions',
      2014,
      "The Factbook lists: Protestant 46.5%, Roman Catholic 20.8%, Jewish 1.9%, Church of Jesus Christ 1.6%, other Christian 0.9%, Muslim 0.9%, Jehovah's Witness 0.8%, Buddhist 0.7%, Hindu 0.7%, other 1.8%, unaffiliated 22.8%, don't know/refused 0.6% (2014 est.). We add up the groups it names into seven.",
    ),
    method.religionFactbookGroups,
  ),
  cameFrom: modelled(
    share({
      MEX: 0.2154,
      IND: 0.0604,
      CHN: 0.0475,
      PHL: 0.0432,
      PRI: 0.0368,
      SLV: 0.03,
      DOM: 0.0283,
      VNM: 0.0274,
      CUB: 0.0266,
      GTM: 0.0248,
      DEU: 0.0217,
      KOR: 0.0207,
      COL: 0.0193,
      CAN: 0.0181,
      HND: 0.0178,
      JAM: 0.0174,
      GBR: 0.0171,
      HTI: 0.0152,
      VEN: 0.0146,
      BRA: 0.0141,
      NGA: 0.0108,
      ECU: 0.0107,
      JPN: 0.0105,
      PER: 0.0098,
      RUS: 0.0086,
      PAK: 0.0086,
      UKR: 0.0086,
      IRN: 0.0082,
      POL: 0.0076,
      ETH: 0.0069,
      ITA: 0.0069,
      BGD: 0.0068,
      GUY: 0.006,
      THA: 0.0059,
      NIC: 0.0056,
      IRQ: 0.0052,
      HKG: 0.0051,
      NPL: 0.005,
      EGY: 0.005,
      GHA: 0.0049,
      FRA: 0.0048,
      TTO: 0.0046,
      ARG: 0.004,
      KEN: 0.004,
      MMR: 0.0038,
      AFG: 0.0038,
      ROU: 0.0034,
      LAO: 0.0034,
      TUR: 0.0034,
      KHM: 0.0033,
      ISR: 0.0033,
      ESP: 0.0032,
      PAN: 0.0031,
      ZAF: 0.0031,
      LBN: 0.0029,
      PRT: 0.0027,
      GRC: 0.0025,
      IRL: 0.0024,
    }),
    from.undesaIms2024.at(
      {
        MEX: 'International Migrant Stock 2024, Table 1, both sexes, mid-2024, destination USA, origin MEX',
        IND: 'International Migrant Stock 2024, Table 1, both sexes, mid-2024, destination USA, origin IND',
        CHN: 'International Migrant Stock 2024, Table 1, both sexes, mid-2024, destination USA, origin CHN',
        PHL: 'International Migrant Stock 2024, Table 1, both sexes, mid-2024, destination USA, origin PHL',
        PRI: 'International Migrant Stock 2024, Table 1, both sexes, mid-2024, destination USA, origin PRI',
        SLV: 'International Migrant Stock 2024, Table 1, both sexes, mid-2024, destination USA, origin SLV',
        DOM: 'International Migrant Stock 2024, Table 1, both sexes, mid-2024, destination USA, origin DOM',
        VNM: 'International Migrant Stock 2024, Table 1, both sexes, mid-2024, destination USA, origin VNM',
        CUB: 'International Migrant Stock 2024, Table 1, both sexes, mid-2024, destination USA, origin CUB',
        GTM: 'International Migrant Stock 2024, Table 1, both sexes, mid-2024, destination USA, origin GTM',
        DEU: 'International Migrant Stock 2024, Table 1, both sexes, mid-2024, destination USA, origin DEU',
        KOR: 'International Migrant Stock 2024, Table 1, both sexes, mid-2024, destination USA, origin KOR',
        COL: 'International Migrant Stock 2024, Table 1, both sexes, mid-2024, destination USA, origin COL',
        CAN: 'International Migrant Stock 2024, Table 1, both sexes, mid-2024, destination USA, origin CAN',
        HND: 'International Migrant Stock 2024, Table 1, both sexes, mid-2024, destination USA, origin HND',
        JAM: 'International Migrant Stock 2024, Table 1, both sexes, mid-2024, destination USA, origin JAM',
        GBR: 'International Migrant Stock 2024, Table 1, both sexes, mid-2024, destination USA, origin GBR',
        HTI: 'International Migrant Stock 2024, Table 1, both sexes, mid-2024, destination USA, origin HTI',
        VEN: 'International Migrant Stock 2024, Table 1, both sexes, mid-2024, destination USA, origin VEN',
        BRA: 'International Migrant Stock 2024, Table 1, both sexes, mid-2024, destination USA, origin BRA',
        NGA: 'International Migrant Stock 2024, Table 1, both sexes, mid-2024, destination USA, origin NGA',
        ECU: 'International Migrant Stock 2024, Table 1, both sexes, mid-2024, destination USA, origin ECU',
        JPN: 'International Migrant Stock 2024, Table 1, both sexes, mid-2024, destination USA, origin JPN',
        PER: 'International Migrant Stock 2024, Table 1, both sexes, mid-2024, destination USA, origin PER',
        RUS: 'International Migrant Stock 2024, Table 1, both sexes, mid-2024, destination USA, origin RUS',
        PAK: 'International Migrant Stock 2024, Table 1, both sexes, mid-2024, destination USA, origin PAK',
        UKR: 'International Migrant Stock 2024, Table 1, both sexes, mid-2024, destination USA, origin UKR',
        IRN: 'International Migrant Stock 2024, Table 1, both sexes, mid-2024, destination USA, origin IRN',
        POL: 'International Migrant Stock 2024, Table 1, both sexes, mid-2024, destination USA, origin POL',
        ETH: 'International Migrant Stock 2024, Table 1, both sexes, mid-2024, destination USA, origin ETH',
        ITA: 'International Migrant Stock 2024, Table 1, both sexes, mid-2024, destination USA, origin ITA',
        BGD: 'International Migrant Stock 2024, Table 1, both sexes, mid-2024, destination USA, origin BGD',
        GUY: 'International Migrant Stock 2024, Table 1, both sexes, mid-2024, destination USA, origin GUY',
        THA: 'International Migrant Stock 2024, Table 1, both sexes, mid-2024, destination USA, origin THA',
        NIC: 'International Migrant Stock 2024, Table 1, both sexes, mid-2024, destination USA, origin NIC',
        IRQ: 'International Migrant Stock 2024, Table 1, both sexes, mid-2024, destination USA, origin IRQ',
        HKG: 'International Migrant Stock 2024, Table 1, both sexes, mid-2024, destination USA, origin HKG',
        NPL: 'International Migrant Stock 2024, Table 1, both sexes, mid-2024, destination USA, origin NPL',
        EGY: 'International Migrant Stock 2024, Table 1, both sexes, mid-2024, destination USA, origin EGY',
        GHA: 'International Migrant Stock 2024, Table 1, both sexes, mid-2024, destination USA, origin GHA',
        FRA: 'International Migrant Stock 2024, Table 1, both sexes, mid-2024, destination USA, origin FRA',
        TTO: 'International Migrant Stock 2024, Table 1, both sexes, mid-2024, destination USA, origin TTO',
        ARG: 'International Migrant Stock 2024, Table 1, both sexes, mid-2024, destination USA, origin ARG',
        KEN: 'International Migrant Stock 2024, Table 1, both sexes, mid-2024, destination USA, origin KEN',
        MMR: 'International Migrant Stock 2024, Table 1, both sexes, mid-2024, destination USA, origin MMR',
        AFG: 'International Migrant Stock 2024, Table 1, both sexes, mid-2024, destination USA, origin AFG',
        ROU: 'International Migrant Stock 2024, Table 1, both sexes, mid-2024, destination USA, origin ROU',
        LAO: 'International Migrant Stock 2024, Table 1, both sexes, mid-2024, destination USA, origin LAO',
        TUR: 'International Migrant Stock 2024, Table 1, both sexes, mid-2024, destination USA, origin TUR',
        KHM: 'International Migrant Stock 2024, Table 1, both sexes, mid-2024, destination USA, origin KHM',
        ISR: 'International Migrant Stock 2024, Table 1, both sexes, mid-2024, destination USA, origin ISR',
        ESP: 'International Migrant Stock 2024, Table 1, both sexes, mid-2024, destination USA, origin ESP',
        PAN: 'International Migrant Stock 2024, Table 1, both sexes, mid-2024, destination USA, origin PAN',
        ZAF: 'International Migrant Stock 2024, Table 1, both sexes, mid-2024, destination USA, origin ZAF',
        LBN: 'International Migrant Stock 2024, Table 1, both sexes, mid-2024, destination USA, origin LBN',
        PRT: 'International Migrant Stock 2024, Table 1, both sexes, mid-2024, destination USA, origin PRT',
        GRC: 'International Migrant Stock 2024, Table 1, both sexes, mid-2024, destination USA, origin GRC',
        IRL: 'International Migrant Stock 2024, Table 1, both sexes, mid-2024, destination USA, origin IRL',
      },
      2024,
      {
        MEX: 'Share of the people born abroad who live here that were born in MEX',
        IND: 'Share of the people born abroad who live here that were born in IND',
        CHN: 'Share of the people born abroad who live here that were born in CHN',
        PHL: 'Share of the people born abroad who live here that were born in PHL',
        PRI: 'Share of the people born abroad who live here that were born in PRI',
        SLV: 'Share of the people born abroad who live here that were born in SLV',
        DOM: 'Share of the people born abroad who live here that were born in DOM',
        VNM: 'Share of the people born abroad who live here that were born in VNM',
        CUB: 'Share of the people born abroad who live here that were born in CUB',
        GTM: 'Share of the people born abroad who live here that were born in GTM',
        DEU: 'Share of the people born abroad who live here that were born in DEU',
        KOR: 'Share of the people born abroad who live here that were born in KOR',
        COL: 'Share of the people born abroad who live here that were born in COL',
        CAN: 'Share of the people born abroad who live here that were born in CAN',
        HND: 'Share of the people born abroad who live here that were born in HND',
        JAM: 'Share of the people born abroad who live here that were born in JAM',
        GBR: 'Share of the people born abroad who live here that were born in GBR',
        HTI: 'Share of the people born abroad who live here that were born in HTI',
        VEN: 'Share of the people born abroad who live here that were born in VEN',
        BRA: 'Share of the people born abroad who live here that were born in BRA',
        NGA: 'Share of the people born abroad who live here that were born in NGA',
        ECU: 'Share of the people born abroad who live here that were born in ECU',
        JPN: 'Share of the people born abroad who live here that were born in JPN',
        PER: 'Share of the people born abroad who live here that were born in PER',
        RUS: 'Share of the people born abroad who live here that were born in RUS',
        PAK: 'Share of the people born abroad who live here that were born in PAK',
        UKR: 'Share of the people born abroad who live here that were born in UKR',
        IRN: 'Share of the people born abroad who live here that were born in IRN',
        POL: 'Share of the people born abroad who live here that were born in POL',
        ETH: 'Share of the people born abroad who live here that were born in ETH',
        ITA: 'Share of the people born abroad who live here that were born in ITA',
        BGD: 'Share of the people born abroad who live here that were born in BGD',
        GUY: 'Share of the people born abroad who live here that were born in GUY',
        THA: 'Share of the people born abroad who live here that were born in THA',
        NIC: 'Share of the people born abroad who live here that were born in NIC',
        IRQ: 'Share of the people born abroad who live here that were born in IRQ',
        HKG: 'Share of the people born abroad who live here that were born in HKG',
        NPL: 'Share of the people born abroad who live here that were born in NPL',
        EGY: 'Share of the people born abroad who live here that were born in EGY',
        GHA: 'Share of the people born abroad who live here that were born in GHA',
        FRA: 'Share of the people born abroad who live here that were born in FRA',
        TTO: 'Share of the people born abroad who live here that were born in TTO',
        ARG: 'Share of the people born abroad who live here that were born in ARG',
        KEN: 'Share of the people born abroad who live here that were born in KEN',
        MMR: 'Share of the people born abroad who live here that were born in MMR',
        AFG: 'Share of the people born abroad who live here that were born in AFG',
        ROU: 'Share of the people born abroad who live here that were born in ROU',
        LAO: 'Share of the people born abroad who live here that were born in LAO',
        TUR: 'Share of the people born abroad who live here that were born in TUR',
        KHM: 'Share of the people born abroad who live here that were born in KHM',
        ISR: 'Share of the people born abroad who live here that were born in ISR',
        ESP: 'Share of the people born abroad who live here that were born in ESP',
        PAN: 'Share of the people born abroad who live here that were born in PAN',
        ZAF: 'Share of the people born abroad who live here that were born in ZAF',
        LBN: 'Share of the people born abroad who live here that were born in LBN',
        PRT: 'Share of the people born abroad who live here that were born in PRT',
        GRC: 'Share of the people born abroad who live here that were born in GRC',
        IRL: 'Share of the people born abroad who live here that were born in IRL',
      },
    ),
  ),
  netMigration: modelled(
    aYear(0.00422),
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
    people(177_432_218),
    from.iloModel.at(
      'EAP_2EAP_SEX_AGE_NB_A; sex=SEX_T; classif1=AGE_YTHADULT_YGE15',
      2025,
      note.workforce,
    ),
  ),
  outForAYear: measured(
    share(0.137994),
    from.workSurveys.at(
      'UNE_TUNE_SEX_AGE_DUR_NB_A; sex=SEX_T; DUR_AGGREGATE_MGE12 / the sum of all durations given; survey BA:453',
      2025,
      note.longTermUnemployedShare3,
    ),
    method.longTermShare,
  ),
  findWorkInAMonth: measured(
    share(0.2448),
    from.blsCpsFlows.at(
      'BLS series LNS17100000 (unemployed to employed flow) / LNS13000000 (unemployed, previous month), mean of last 12 months',
      2026,
      'Chance per month: share of unemployed people who are employed a month later',
    ),
    method.jobFindingUsCps,
  ),
  takePart: modelled(
    share(0.61631),
    from.iloModel.at(
      'EAP_2WAP_SEX_AGE_RT_A; sex=SEX_T; classif1=AGE_YTHADULT_YGE15',
      2025,
      note.participationRate,
    ),
  ),
  selfEmployed: modelled(
    share(0.06046),
    from.iloModel.at(
      'EMP_2EMP_SEX_STE_NB_A; sex=SEX_T; STE_AGGREGATE_SLF / STE_AGGREGATE_TOTAL',
      2025,
      note.selfEmployedShare,
    ),
  ),
  readyForAi: modelled(
    index(0.771),
    from.imfAipi.at('IMF AI_HUB_AI_INFRASTRUCTURE, indicator AIPI, 2023', 2023),
  ),
  payOfGroups: estimated(
    ratio({
      farming: 0.560274,
      factory: 0.815766,
      trades: 0.697276,
      services: 0.578823,
      care: 1.097185,
      office: 0.705136,
      knowledge: 1.20495,
      executive: 1.625333,
    }),
    method.payByGroup,
    from.ilostatEarnings.at(
      'EAR_EMTA_SEX_OCU_CUR_NB_A; ISCO-08 major groups; CUR_TYPE_LCU; survey BA:453, 2025',
      2025,
      note.payByGroup2,
    ),
  ),
  payMedian: measured(
    ratio(0.7143),
    from.iloPaySpread.at(
      'EAR_EMTM_SEX_NB_A / EAR_EMTA_SEX_NB_A; SEX_T; survey BA:453',
      2025,
      note.payMedian,
    ),
    method.payMedian,
  ),
  bestPaidTenthFrom: estimated(
    ratio(2.044),
    method.payTopTenth,
    from.iloPaySpread.at(
      'EAR_EMTM_SEX_NB_A / EAR_EMTA_SEX_NB_A; SEX_T; survey BA:453',
      2025,
      note.payTopTenthFrom,
    ),
  ),
  paySpreadWithin: estimated(
    ratio(0.6683),
    method.paySpreadWithin,
    from.iloPaySpread.at(
      'EAR_EMTG_SEX_NB_A; SEX_T; survey BA:453',
      2025,
      'Gini index of pay to be met: 0.437 (published). Differences between occupations alone give 0.264.',
    ),
  ),
  payOfTenths: modelled(
    share({
      d1: 0.01537,
      d2: 0.03276,
      d3: 0.04457,
      d4: 0.05595,
      d5: 0.06804,
      d6: 0.0815,
      d7: 0.0984,
      d8: 0.1217,
      d9: 0.1592,
      d10: 0.3225,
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
    share(0.2009),
    from.ilostatForeignBorn.at(
      'ILOSTAT EMP_TEMP_SEX_OCU_CBR_NB_A, 2025, survey BA:453, OCU_ISCO08_TOTAL, CBR_BIR_FOREIGN / CBR_BIR_TOTAL',
      2025,
      note.foreignBornWorkerShare2,
    ),
  ),
  withoutCitizenship: measured(
    share(0.0945),
    from.ilostatNoncitizen.at(
      'ILOSTAT EMP_TEMP_SEX_OCU_CCT_NB_A, 2025, survey BA:453, OCU_ISCO08_TOTAL, CCT_CIT_NONCIT / CCT_CIT_TOTAL',
      2025,
      note.noncitizenWorkerShare2,
    ),
  ),
  bornAbroadByGroup: estimated(
    share({
      farming: 0.3362,
      factory: 0.2672,
      trades: 0.2878,
      services: 0.2079,
      care: 0.1791,
      office: 0.1409,
      knowledge: 0.1782,
      executive: 0.1629,
    }),
    method.migrantsByGroup,
    from.ilostatForeignBorn.at(
      'ILOSTAT EMP_TEMP_SEX_OCU_CBR_NB_A, 2025, survey BA:453, ISCO-08 major groups weighted by EMP_TEMP_SEX_OC2_NB_A 2025',
      2025,
      note.foreignBornShareByGroup2,
    ),
  ),
  withoutCitizenshipByGroup: estimated(
    share({
      farming: 0.2366,
      factory: 0.1591,
      trades: 0.1786,
      services: 0.1144,
      care: 0.0696,
      office: 0.0493,
      knowledge: 0.0644,
      executive: 0.0557,
    }),
    method.migrantsByGroup,
    from.ilostatNoncitizen.at(
      'ILOSTAT EMP_TEMP_SEX_OCU_CCT_NB_A, 2025, survey BA:453, ISCO-08 major groups weighted by EMP_TEMP_SEX_OC2_NB_A 2025',
      2025,
      note.noncitizenShareByGroup2,
    ),
  ),
  tiedToTheirJob: estimated(
    share(0.0946),
    method.jobTiedStay,
    from.ohssNonimmigrants.at(
      '1,700,000 temporary workers and their families in 2024, less the 14% under 18 (Tables 1 and 4a) / 15448901 workers without citizenship (ILOSTAT EMP_TEMP_SEX_AGE_CCT_NB_A, 2025)',
      2024,
      'Rather too high: husbands and wives without a job are still in it. People without papers are not in it: they have no right to stay, with or without a job',
    ),
  ),
  mustLeaveWithin: measured(
    months(1.97),
    from.ecfr2141.at(
      '8 CFR 214.1(l)(2): up to 60 days in a row, or until the permit ends if that is sooner',
      2026,
      'For the classes of visa that the paragraph names. Seasonal workers are not among them',
    ),
    method.mustLeave,
  ),
  ageWithoutCitizenship: estimated(
    years(41.52),
    method.noncitizenAge,
    from.ilostatAgeCitizenship.at(
      'ILOSTAT EMP_TEMP_SEX_AGE_CCT_NB_A, 2025, CCT_CIT_NONCIT by AGE_AGGREGATE; within each band the mean of all workers from EMP_TEMP_SEX_AGE_NB_A, 2025',
      2025,
      'Mean age of the workers without citizenship. All workers: 42.6',
    ),
  ),
} satisfies Partial<Country['work']>;

export const jobLoss = {
  benefitMonths: modelled(
    months(6),
    from.oecdNrr.at(
      'OECD DF_NRR, single person without children, previous earnings 100% of the average wage, no earnings while unemployed, unemployment duration months 1 to 60; last month with a rate of at least 90% of the month-2 rate',
      2025,
      note.benefitMonths2,
    ),
    method.benefitMonths,
  ),
  assistance: modelled(
    share(0.06),
    from.oecdTaxbenNrr.at(
      'OECD TaxBEN DF_NRR, NHIDU, single person, earlier pay 100% of the average wage, month 60, with social assistance and rent supplements, 2025',
      2025,
      note.assistanceReplacement,
    ),
  ),
  assistanceReaches: estimated(
    share(0.5782),
    method.assistanceCoverage,
    from.iloSdg131.at(
      'ILO SDG_0131_SEX_SOC_RT SOC_CONTIG_VULN 87.6% (2023) x take-up 0.66 (DREES 2022, p. 24)',
      2023,
      note.assistanceCoverage3,
    ),
  ),
  haveARight: measured(
    share(0.37),
    from.cpsDws2026.at(
      'CPS Displaced Worker Supplements January 2020 to 2026, layoffs 2017 to 2025: share who received unemployment insurance (docs/research/cohorts.md, section 1, all displaced)',
      2025,
      'Displaced workers: plant closings, slack work, position abolished',
    ),
  ),
} satisfies Partial<Country['jobLoss']>;

export const leavingWork = {
  pensionAge: modelled(
    years(66.7),
    from.oecdPagDps.at(
      'OECD Pensions at a Glance, DSD_PAG@DF_DPS, MEASURE=CRPLF22, mean of SEX=M and SEX=F',
      2024,
      'The current age at which someone who began work at 22 gets a full pension: men 66.7, women 66.7',
    ),
  ),
  pension: modelled(
    share(0.397),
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
      2023,
      note.pensionCoverage2,
    ),
  ),
  disabilityReaches: measured(
    share(1),
    from.iloSiq.at(
      'ILOSTAT SDG_0131_SEX_SOC_RT_A, classif1=SOC_CONTIG_DISAB, sex=SEX_T, undefined',
      2023,
      note.disabilityCoverage2,
    ),
  ),
  retireEarly: estimated(
    share(0.0517),
    method.earlyExitAgeMix,
    from.cpsDws2026.at(
      'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:453, 2025',
      2025,
      note.earlyExitRetireShare13,
    ),
  ),
  retireEarlyYears: estimated(
    years(3.05),
    method.earlyExitYears,
    from.cpsDws2026.at(
      'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:453, 2025; pension age 66.7',
      2025,
      'Mean years from leaving until the usual pension age of 66.7 (OECD); those 65 or older at the layoff count with none',
    ),
  ),
  leaveIll: estimated(
    share(0.0197),
    method.earlyExitAgeMix,
    from.cpsDws2026.at(
      'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 6) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:453, 2025',
      2025,
      note.earlyExitDisabledShare13,
    ),
  ),
  leaveIllYears: estimated(
    years(19.78),
    method.earlyExitYears,
    from.cpsDws2026.at(
      'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 6) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:453, 2025; pension age 66.7',
      2025,
      'Mean years from leaving until the usual pension age of 66.7 (OECD); those 65 or older at the layoff count with none',
    ),
  ),
} satisfies Partial<Country['leavingWork']>;

export const households = {
  inequality: measured(
    share(0.4176),
    from.incomeSurveys.at(
      'PIP pip endpoint, survey CPS-ASEC-LIS 2024, welfare_type=income; gini',
      2024,
      note.gini3,
    ),
  ),
  wealth: joined(
    estimated(
      share({
        d1: 0.00036557,
        d2: 0.00076133,
        d3: 0.0015855,
        d4: 0.003302,
        d5: 0.0068768,
        d6: 0.014322,
        d7: 0.029826,
        d8: 0.062115,
        d9: 0.12936,
      }),
      method.wealthDeciles,
      from.oecdWealthDb.at(
        'OECD Wealth Distribution Database, DF_WEALTH: SH_TOP10 (share of net wealth of the top 10%) and SH_BOT40 (bottom 40%), split by method',
        2022,
        note.wealthShareByBand2,
      ),
    ),
    measured(
      share({ d10: 0.75149 }),
      from.oecdWealthDb.at(
        'OECD Wealth Distribution Database, DF_WEALTH: SH_TOP10 (share of net wealth of the top 10%) and SH_BOT40 (bottom 40%), top tenth as published',
        2022,
      ),
    ),
  ),
  spend: estimated(
    share({
      d1: 0.048663,
      d2: 0.0778809,
      d3: 0.0699493,
      d4: 0.0809211,
      d5: 0.091055,
      d6: 0.102348,
      d7: 0.104049,
      d8: 0.122917,
      d9: 0.118382,
      d10: 0.183836,
    }),
    method.fillMedian,
    from.ourFill.at('Median of 14 countries: High income', 2025, note.consumptionShareByBand),
  ),
  save: estimated(
    share({
      d1: -0.5012,
      d2: -0.5012,
      d3: -0.0719,
      d4: -0.0719,
      d5: 0.01115,
      d6: 0.01115,
      d7: 0.1274,
      d8: 0.1274,
      d9: 0.33145,
      d10: 0.33145,
    }),
    method.fillMedian,
    from.ourFill.at('Median of 12 countries: High income', 2025, note.savingRateByBand),
  ),
  payTaxes: estimated(
    share({
      d1: 0.0068151,
      d2: 0.013082,
      d3: 0.018374,
      d4: 0.023132,
      d5: 0.044622,
      d6: 0.054146,
      d7: 0.086128,
      d8: 0.10683,
      d9: 0.22455,
      d10: 0.42232,
    }),
    method.taxProgressivity,
    from.ourFill.at(
      'Income share of this tenth times the median of (income tax share / income share) over 15 measured countries, High income',
      2025,
      note.taxShareByBand2,
    ),
  ),
  ownTheirHome: measured(
    share(0.657),
    from.censusHvs2025q4.at(
      'Press release, p. 1: homeownership rate 65.7% in the fourth quarter of 2025',
      2025,
      'Share of occupied homes lived in by their owner (Current Population Survey / Housing Vacancy Survey).',
    ),
  ).within(
    { low: 0.652, high: 0.662, covers: 0.9 },
    from.censusHvs2025q4.at(
      'Table 4, fourth quarter 2025: margin of error 0.5 points, for a 90% interval',
      2025,
    ),
  ),
  mortgagesUnpaid: estimated(
    share(0.0063),
    method.mortgageNplFromBankNpl,
    from.worldBank.at(
      'World Bank WDI FB.AST.NPER.ZS (1.0%) times 0.65',
      2025,
      note.mortgageDefaultRate6,
    ),
  ),
  eatOutCheaply: measured(
    share({
      d1: 0.574,
      d2: 0.574,
      d3: 0.555,
      d4: 0.555,
      d5: 0.56,
      d6: 0.56,
      d7: 0.522,
      d8: 0.522,
      d9: 0.476,
      d10: 0.476,
    }),
    from.blsCeSeries.at(
      {
        d3: 'BLS CE LABSTAT series CXU190400LB0103M (fast food, carry out, delivery, cafeterias) and CXU190500LB0103M (full-service restaurants), fifth 2 of income before taxes; fast food / (fast food + full service), mean of 2022 (0.554) and 2023 (0.556)',
        d4: 'BLS CE LABSTAT series CXU190400LB0103M (fast food, carry out, delivery, cafeterias) and CXU190500LB0103M (full-service restaurants), fifth 2 of income before taxes; fast food / (fast food + full service), mean of 2022 (0.554) and 2023 (0.556)',
        d5: 'BLS CE LABSTAT series CXU190400LB0104M (fast food, carry out, delivery, cafeterias) and CXU190500LB0104M (full-service restaurants), fifth 3 of income before taxes; fast food / (fast food + full service), mean of 2022 (0.534) and 2023 (0.586)',
        d6: 'BLS CE LABSTAT series CXU190400LB0104M (fast food, carry out, delivery, cafeterias) and CXU190500LB0104M (full-service restaurants), fifth 3 of income before taxes; fast food / (fast food + full service), mean of 2022 (0.534) and 2023 (0.586)',
        d7: 'BLS CE LABSTAT series CXU190400LB0105M (fast food, carry out, delivery, cafeterias) and CXU190500LB0105M (full-service restaurants), fifth 4 of income before taxes; fast food / (fast food + full service), mean of 2022 (0.513) and 2023 (0.532)',
        d8: 'BLS CE LABSTAT series CXU190400LB0105M (fast food, carry out, delivery, cafeterias) and CXU190500LB0105M (full-service restaurants), fifth 4 of income before taxes; fast food / (fast food + full service), mean of 2022 (0.513) and 2023 (0.532)',
        d9: 'BLS CE LABSTAT series CXU190400LB0106M (fast food, carry out, delivery, cafeterias) and CXU190500LB0106M (full-service restaurants), fifth 5 of income before taxes; fast food / (fast food + full service), mean of 2022 (0.454) and 2023 (0.498)',
        d10: 'BLS CE LABSTAT series CXU190400LB0106M (fast food, carry out, delivery, cafeterias) and CXU190500LB0106M (full-service restaurants), fifth 5 of income before taxes; fast food / (fast food + full service), mean of 2022 (0.454) and 2023 (0.498)',
        rest: 'BLS CE LABSTAT series CXU190400LB0102M (fast food, carry out, delivery, cafeterias) and CXU190500LB0102M (full-service restaurants), fifth 1 of income before taxes; fast food / (fast food + full service), mean of 2022 (0.543) and 2023 (0.605)',
      },
      2023,
      'Both tenths of a fifth take the value of the fifth',
    ),
    method.eatingOutCheap,
  ),
  debtService: measured(
    share(0.081),
    from.bisDsr.at('WS_DSR; borrowers H; 2026-Q2', 2026, note.householdDebtServiceRatio),
  ),
  holds: measured(
    share({
      equity_listed: 0.33487,
      business_unlisted: 0.086037,
      housing: 0.25604,
      deposits: 0.09932,
      bonds: 0.027774,
      pensions: 0.19596,
    }),
    from.fedDfa.at(
      {
        equity_listed:
          'DFA dfa-networth-levels-detail.csv, 2026:Q3, sum of all wealth groups: Corporate equities and mutual fund shares',
        business_unlisted:
          'DFA dfa-networth-levels-detail.csv, 2026:Q3, sum of all wealth groups: Miscellaneous other equity',
        housing:
          'DFA dfa-networth-levels-detail.csv, 2026:Q3, sum of all wealth groups: Real estate',
        deposits:
          'DFA dfa-networth-levels-detail.csv, 2026:Q3, sum of all wealth groups: Deposits + Money market fund shares',
        bonds:
          'DFA dfa-networth-levels-detail.csv, 2026:Q3, sum of all wealth groups: Debt securities',
        pensions:
          'DFA dfa-networth-levels-detail.csv, 2026:Q3, sum of all wealth groups: Life insurance reserves + Annuities + DC pension entitlements + DB pension entitlements',
      },
      2026,
      {
        equity_listed: 'Mutual fund shares are counted here although some funds hold bonds',
        business_unlisted:
          'Equity in businesses that are not corporations (the Financial Accounts item for noncorporate business)',
        pensions:
          'Includes the promises of defined-benefit pensions, which the household survey does not count',
        rest: '',
      },
    ),
    method.wealthByAsset,
  ),
  ownShares: measured(
    share({
      d1: 0.10237,
      d2: 0.2323,
      d3: 0.33853,
      d4: 0.48921,
      d5: 0.54316,
      d6: 0.65891,
      d7: 0.73902,
      d8: 0.83769,
      d9: 0.9084,
      d10: 0.94919,
    }),
    from.fedScf2022.at(
      {
        d1: 'SCF 2022 summary extract SCFP2022.csv: HEQUITY > 0, weighted by WGT, tenth 1 of usual income NORMINC',
        d2: 'SCF 2022 summary extract SCFP2022.csv: HEQUITY > 0, weighted by WGT, tenth 2 of usual income NORMINC',
        d3: 'SCF 2022 summary extract SCFP2022.csv: HEQUITY > 0, weighted by WGT, tenth 3 of usual income NORMINC',
        d4: 'SCF 2022 summary extract SCFP2022.csv: HEQUITY > 0, weighted by WGT, tenth 4 of usual income NORMINC',
        d5: 'SCF 2022 summary extract SCFP2022.csv: HEQUITY > 0, weighted by WGT, tenth 5 of usual income NORMINC',
        d6: 'SCF 2022 summary extract SCFP2022.csv: HEQUITY > 0, weighted by WGT, tenth 6 of usual income NORMINC',
        d7: 'SCF 2022 summary extract SCFP2022.csv: HEQUITY > 0, weighted by WGT, tenth 7 of usual income NORMINC',
        d8: 'SCF 2022 summary extract SCFP2022.csv: HEQUITY > 0, weighted by WGT, tenth 8 of usual income NORMINC',
        d9: 'SCF 2022 summary extract SCFP2022.csv: HEQUITY > 0, weighted by WGT, tenth 9 of usual income NORMINC',
        d10: 'SCF 2022 summary extract SCFP2022.csv: HEQUITY > 0, weighted by WGT, tenth 10 of usual income NORMINC',
      },
      2022,
      'Shares held directly, in funds, or in retirement and managed accounts',
    ),
    method.equityShareByBand,
  ),
  rent: measured(
    share(0.037),
    from.beaNipaRents.at(
      'Table 2.4.5U: rental of tenant-occupied nonfarm housing (DTENRC) over personal consumption expenditures (DPCERC), 2025',
      2025,
      note.actualRentShare,
    ),
    method.actualRentAccounts,
  ),
  rentByIncome: measured(
    share({ q1: 0.1701, q2: 0.1295, q3: 0.1067, q4: 0.0697, q5: 0.036 }),
    from.blsApiCe.at(
      {
        q1: 'BLS CE 2023 annual means, series CXU<item>LB0102M (fifth 1 of income before taxes): rented dwellings, over average annual expenditures less personal insurance, pensions and cash contributions',
        q2: 'BLS CE 2023 annual means, series CXU<item>LB0103M (fifth 2 of income before taxes): rented dwellings, over average annual expenditures less personal insurance, pensions and cash contributions',
        q3: 'BLS CE 2023 annual means, series CXU<item>LB0104M (fifth 3 of income before taxes): rented dwellings, over average annual expenditures less personal insurance, pensions and cash contributions',
        q4: 'BLS CE 2023 annual means, series CXU<item>LB0105M (fifth 4 of income before taxes): rented dwellings, over average annual expenditures less personal insurance, pensions and cash contributions',
        q5: 'BLS CE 2023 annual means, series CXU<item>LB0106M (fifth 5 of income before taxes): rented dwellings, over average annual expenditures less personal insurance, pensions and cash contributions',
      },
      2023,
    ),
    method.actualRentShare,
  ),
  homes: measured(
    share({
      q1: { own_outright: 0.27, own_mortgage: 0.1797, rent_market: 0.5166, other: 0.0337 },
      q2: { own_outright: 0.289, own_mortgage: 0.3055, rent_market: 0.3867, other: 0.01869 },
      q3: { own_outright: 0.261, own_mortgage: 0.4172, rent_market: 0.3091, other: 0.01276 },
      q4: { own_outright: 0.2373, own_mortgage: 0.5151, rent_market: 0.2391, other: 0.008415 },
      q5: { own_outright: 0.2402, own_mortgage: 0.5777, rent_market: 0.1767, other: 0.005387 },
    }),
    from.oecdHm13.at(
      {
        'q2.own_outright': 'HM1.3, sheet HM1.3.A4, United States, 2023, fifth 2 of 5',
        'q2.own_mortgage': 'HM1.3, sheet HM1.3.A4, United States, 2023, fifth 2 of 5',
        'q2.rent_market': 'HM1.3, sheet HM1.3.A4, United States, 2023, fifth 2 of 5',
        'q2.other': 'HM1.3, sheet HM1.3.A4, United States, 2023, fifth 2 of 5',
        'q3.own_outright': 'HM1.3, sheet HM1.3.A4, United States, 2023, fifth 3 of 5',
        'q3.own_mortgage': 'HM1.3, sheet HM1.3.A4, United States, 2023, fifth 3 of 5',
        'q3.rent_market': 'HM1.3, sheet HM1.3.A4, United States, 2023, fifth 3 of 5',
        'q3.other': 'HM1.3, sheet HM1.3.A4, United States, 2023, fifth 3 of 5',
        'q4.own_outright': 'HM1.3, sheet HM1.3.A4, United States, 2023, fifth 4 of 5',
        'q4.own_mortgage': 'HM1.3, sheet HM1.3.A4, United States, 2023, fifth 4 of 5',
        'q4.rent_market': 'HM1.3, sheet HM1.3.A4, United States, 2023, fifth 4 of 5',
        'q4.other': 'HM1.3, sheet HM1.3.A4, United States, 2023, fifth 4 of 5',
        'q5.own_outright': 'HM1.3, sheet HM1.3.A4, United States, 2023, fifth 5 of 5',
        'q5.own_mortgage': 'HM1.3, sheet HM1.3.A4, United States, 2023, fifth 5 of 5',
        'q5.rent_market': 'HM1.3, sheet HM1.3.A4, United States, 2023, fifth 5 of 5',
        'q5.other': 'HM1.3, sheet HM1.3.A4, United States, 2023, fifth 5 of 5',
        rest: 'HM1.3, sheet HM1.3.A4, United States, 2023, fifth 1 of 5',
      },
      2023,
      {
        'q1.rent_market':
          'Share of the households in this fifth of income, the first being the poorest. Tenants who pay a reduced rent are in it too, as this country does not tell them apart.',
        'q2.rent_market':
          'Share of the households in this fifth of income, the first being the poorest. Tenants who pay a reduced rent are in it too, as this country does not tell them apart.',
        'q3.rent_market':
          'Share of the households in this fifth of income, the first being the poorest. Tenants who pay a reduced rent are in it too, as this country does not tell them apart.',
        'q4.rent_market':
          'Share of the households in this fifth of income, the first being the poorest. Tenants who pay a reduced rent are in it too, as this country does not tell them apart.',
        'q5.rent_market':
          'Share of the households in this fifth of income, the first being the poorest. Tenants who pay a reduced rent are in it too, as this country does not tell them apart.',
        rest: 'Share of the households in this fifth of income, the first being the poorest.',
      },
    ),
  ),
  tenantsMove: measured(
    share(0.1617),
    from.usCensusMobility.at(
      'Table A-4, 2023, in renter-occupied units: total movers 16337 of 101024 thousand',
      2023,
      'People living in rented homes, at market or reduced rents, who lived somewhere else a year before.',
    ),
  ),
  runningRents: estimated(
    share({ contract_end: 1 }),
    method.rentRunningRule,
    from.oecdPh61.at(
      'PH6.1, table PH6.1.2, United States, typical minimum duration',
      2023,
      'No rule for the rent within a lease is named, and a lease typically runs 12 months. So we take the rent as set anew at its end.',
    ),
  ),
  rentContract: measured(
    months(12),
    from.oecdPh61.at(
      'PH6.1, table PH6.1.2, United States, typical minimum duration',
      2023,
      note.rentContractMonths,
    ),
  ),
  povertyLine: modelled(
    dollarsAYear(16_460),
    from.wbPipLine.at(
      'PIP pip endpoint, year 2025, fill_gaps, column spl: 37.917 international dollars of 2021 a day',
      2025,
      '37.92 a day in international dollars of 2021. The newest survey is of 2024, and the World Bank carries it on to 2025. What one person lives on, after taxes and help from the state; pay is before tax, and one pay often feeds a family.',
    ),
    method.povertyLine,
  ),
  belowPovertyLine: modelled(
    share(0.2016),
    from.wbPipLine.at(
      'PIP pip endpoint, year 2025, fill_gaps, column spr',
      2025,
      note.belowPovertyLine9,
    ),
  ),
} satisfies Partial<Country['households']>;

export const state = {
  onWelfare: measured(
    ofGdp(0.077983),
    from.imfStateBooks.at(
      'IMF GFS_COFOG, GF10_T (Social protection (health is under its own heading)), sector S13 general government, % of GDP',
      2024,
    ),
  ),
  onUnemployment: measured(
    ofGdp(0.00113),
    from.oecdSocx.at(
      'OECD Social Expenditure (DF_SOCX_AGG), public (ES10), all types of spending, TP71 Unemployment, % of GDP',
      2023,
      'The IMF has no figure for this country',
    ),
  ),
  onHealth: measured(ofGdp(0.0900711727), from.worldBank.at('SH.XPD.GHED.GD.ZS', 2023)),
  onPolice: estimated(
    ofGdp(0.00930152),
    method.fillMedian,
    from.ourFill.at('Median of 43 countries: High income', 2025, note.policeSpending),
  ),
  onPrisons: estimated(
    ofGdp(0.00152693),
    method.fillMedian,
    from.ourFill.at('Median of 42 countries: High income', 2025, note.prisonSpending),
  ),
  yearsUntilRepaid: modelled(
    years(5.8),
    from.imfFm2026apr.at(
      'IMF Fiscal Monitor April 2026, Methodological and Statistical Appendix, Table A23, Average Term to Maturity, 2026 (years), United States',
      2026,
      note.debtMaturity,
    ),
  ),
  rateOnNewDebt: measured(
    share(0.0429167),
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
      'median of 30 countries with the same income level: AUS BEL CAN CHL CRI CZE DNK EST FIN FRA DEU GRC ISL IRL ITA KOR LVA LUX NLD NZL NOR PRT SVK SVN ESP SWE CHE GBR AUT JPN',
      2023,
      'No published figure for this country. Estimated from similar countries (North America, high income).',
    ),
  ),
  fund: measured(
    ofGdp(0.002815),
    from.apfcFy26.at(
      'audited statements, 30 June 2026: "had an audited total Fund balance of $91.9 billion"',
      2026,
      'Alaska Permanent Fund. The fund of one state of the USA, set against the GDP of the whole country. Funds of other states are not counted.',
    ),
    method.swfShareGdp,
  ),
  assetsAbroad: measured(
    ofGdp(0.002001),
    from.imfIip.at(
      'IMF IIP, assets, USA, 2025: O_FL1_S13 + P_F3_S13_MV + P_F5_S13_MV',
      2025,
      'End of 2025. loans and deposits 61.8, bonds 0.0, shares 0.0 billion dollars. A fund that the country counts outside the state is not in it, nor are the reserves of the central bank.',
    ),
    method.stateAbroad,
  ),
  owesTo: measured(
    share({ abroad: 0.2822, central_bank: 0.121, banks: 0.07746, funds: 0.3189, others: 0.2004 }),
    from.usFedZ1.at(
      'Z.1, 2026:Q3, tables F3.2.s and F3.4.s, holders of Treasury and municipal securities over FL893061105 + FL893062005',
      2026,
      {
        others: 'Households, companies, and states and towns that hold federal bonds.',
        rest: 'Bonds of the federal state, the states and the towns, at market value. What the federal state owes its own funds is not in it.',
      },
    ),
    method.debtHolders,
  ),
  invests: measured(
    ofGdp(0.03259),
    from.oecdGovernmentAccounts.at(
      'OECD DSD_NASEC10@DF_TABLE12_EXP, USA, S13, P51G, current prices, 2025, over GDP in national currency (World Bank NY.GDP.MKTP.CN)',
      2025,
      note.stateInvestmentShareGdp2,
    ),
    method.stateInvestment,
  ),
  owesIn: measured(
    share({ USD: 0.99638, other: 0.00362 }),
    from.wbPublicDebtCurrency.at(
      'Quarterly Public Sector Debt, DP.DOD.DECN.CR.GG.CD and DP.DOD.DECF.CR.GG.CD, 2026Q2',
      2026,
      { USD: '', other: 'All foreign money together: the source does not split it.' },
    ),
    method.stateDebtCurrency,
  ),
} satisfies Partial<Country['state']>;

export const economy = {
  gdpAtHomePrices: measured(
    dollarsAYear(30_769_700_000_000),
    from.worldBank.at('NY.GDP.MKTP.PP.CD', 2025),
  ),
  growth: measured(share(0.02161381956), from.worldBank.at('NY.GDP.MKTP.KD.ZG', 2025)),
  usualGrowth: modelled(
    share(0.01755),
    from.imfWeoTrend.at(
      'WEO, NGDP_RPCH, 2029, 2030, 2031',
      2031,
      'Middle of the last three years of the forecast: 1.9, 1.8, 1.8%',
    ),
    method.trendGrowth,
  ),
  usualRiseOfPrices: modelled(
    share(0.01862),
    from.imfWeoTrend.at(
      'WEO, NGDP_D, 2029, 2030, 2031',
      2031,
      'Middle of the last three years of the forecast: 1.9, 1.9, 1.7%',
    ),
    method.trendGrowth,
  ),
  inflation: measured(share(0.02949525205), from.worldBank.at('FP.CPI.TOTL.ZG', 2024)),
  inflationExpected: modelled(
    share(0.0237785),
    from.imfOutlook.at(
      'WEO PCPIPCH (inflation, average consumer prices), IMF staff projections 2026-2031, edition published 2026-10-13',
      2031,
      'Yearly projections: 2026 3.6%, 2027 2.8%, 2028 2.1%, 2029 1.9%, 2030 1.9%, 2031 1.9%',
    ),
    method.inflationExpected,
  ),
  inflationByYear: joined(
    modelled(
      share({ '2026': 0.036478 }),
      from.imfOutlook.at(
        'WEO PCPIPCH (inflation, average consumer prices), 2026',
        2026,
        note.inflationExpectedByYear,
      ),
    ),
    modelled(
      share({ '2027': 0.028346 }),
      from.imfOutlook.at(
        'WEO PCPIPCH (inflation, average consumer prices), 2027',
        2027,
        note.inflationExpectedByYear,
      ),
    ),
    modelled(
      share({ '2028': 0.021131 }),
      from.imfOutlook.at(
        'WEO PCPIPCH (inflation, average consumer prices), 2028',
        2028,
        note.inflationExpectedByYear,
      ),
    ),
    modelled(
      share({ '2029': 0.018651 }),
      from.imfOutlook.at(
        'WEO PCPIPCH (inflation, average consumer prices), 2029',
        2029,
        note.inflationExpectedByYear,
      ),
    ),
    modelled(
      share({ '2030': 0.019028 }),
      from.imfOutlook.at(
        'WEO PCPIPCH (inflation, average consumer prices), 2030',
        2030,
        note.inflationExpectedByYear,
      ),
    ),
    modelled(
      share({ '2031': 0.019164 }),
      from.imfOutlook.at(
        'WEO PCPIPCH (inflation, average consumer prices), 2031',
        2031,
        note.inflationExpectedByYear,
      ),
    ),
  ),
  capitalPerGdp: modelled(
    ratio(3.2359),
    from.pwt110.at('Penn World Table 11.0, rnna / rgdpna, 2023', 2023, note.capitalOutputRatio),
    method.capitalOutputRatio,
  ),
  wearOfCapital: modelled(
    share(0.0479),
    from.pwt110.at('Penn World Table 11.0, delta, 2023', 2023, note.depreciationRate),
  ),
  homes: estimated(
    ofGdp(1.2237),
    method.banksFill,
    from.eurostatNfaDwellings.at(
      'median of the 28 measured countries of high income in this file',
      2025,
      note.dwellingsStock,
    ),
  ),
  wearOfHomes: estimated(
    share(0.0256),
    method.banksFill,
    from.eurostatNfaDwellings.at(
      'median of the 28 measured countries of high income in this file',
      2025,
      note.dwellingsWear,
    ),
  ),
  resourceRents: modelled(
    ofGdp(0.0128),
    from.wbWdiRents.at('WDI NY.GDP.TOTL.RT.ZS, 2021', 2021, note.resourceRentsShareGdp),
  ),
} satisfies Partial<Country['economy']>;

export const companies = {
  debt: measured(
    ofGdp(0.7377),
    from.imfGddCompanies.at(
      'IMF Global Debt Database, F3T4_S11_POGDP_PT (non-financial corporations, loans and debt securities, % of GDP)',
      2024,
    ),
  ),
  bankLoans: estimated(
    ofGdp(0.1745),
    method.bankLoansCompaniesPart,
    from.oecdFinBs.at(
      'OECD DSD_NASEC20@DF_T720R_A, USA, S11, F4 (loans), liabilities, non-consolidated, 2025, over GDP in national currency (World Bank NY.GDP.MKTP.CN), times 0.3742, the part banks hold in the euro area',
      2025,
      note.bankLoansCompanies,
    ),
  ),
  loanRate: measured(
    share(0.0325),
    from.wbLendingRate.at(
      'World Bank WDI FR.INR.LEND, lending interest rate (%), 2021',
      2021,
      note.lendingRateCompanies3,
    ),
  ),
  cash: measured(
    ofGdp(0.1775),
    from.oecdFinBs.at(
      'OECD DSD_NASEC20@DF_T720R_A, USA, S11, F2 (currency and deposits), assets, non-consolidated, 2025, over GDP in national currency (World Bank NY.GDP.MKTP.CN)',
      2025,
      note.companyCash,
    ),
    method.companyCash,
  ),
  profitsOwnedAbroad: measured(
    share(0.042),
    from.imfPayments.at(
      'IMF BOP, debit: D_F5_D4S (direct investment income on equity, with reinvested earnings) + P_F5_D4S (portfolio equity income), 2021, 2022, 2023, 0.0186 of GDP (World Bank NY.GDP.MKTP.CD); over GDP times one minus the labour share (0.4419 of GDP)',
      2023,
      note.profitOwnedAbroad,
    ),
    method.profitOwnedAbroad,
  ),
  profitsFromAbroad: measured(
    ofGdp(0.0342),
    from.imfPayments.at(
      'IMF BOP, credit (CD_T): D_F5_D4S (direct investment income on equity, with reinvested earnings) + P_F5_D4S (portfolio equity income), 2021, 2022, 2023, over World Bank NY.GDP.MKTP.CD of the same years',
      2023,
    ),
    method.profitReceivedAbroad,
  ),
  machinesFromAbroad: measured(
    share(0.2451),
    from.eurostatFigaroIi.at(
      'naio_10_fcp_ii4; c_dest=US; ind_ava=J62_63+C26+C28; all ind_use; 2023',
      2023,
      'Imported over all use of software and computer services, computers and electronics, and machinery (J62_63 0.10, C26 0.49, C28 0.35)',
    ),
    method.machineImportShare,
  ),
  marketValue: measured(
    ofGdp(2.24045),
    from.worldBank.at(
      'WDI CM.MKT.LCAP.GD.ZS (World Federation of Exchanges), 2025, divided by 100',
      2025,
    ),
  ),
  pricePerProfit: measured(
    ratio(22.61),
    from.damodaranCountryAverages.at(
      'Damodaran, Country Averages (data as of January 2026), column median(Trailing PE), row United States',
      2026,
      'Median of the trailing price-to-earnings ratios of 4770 listed companies; a median of companies, not the price of the whole market over its profits',
    ),
  ),
  lostToCrime: estimated(
    ofGdp(0.000068),
    method.gapMedianPeers,
    from.bkaPks2024T07.at(
      'median of 27 countries with the same income level: DEU AUT BEL BGR CHE CYP CZE DNK ESP FIN FRA GRC HRV IRL ISL LIE LTU LUX LVA MLT NLD POL PRT ROU SVK SVN SWE',
      2024,
      'No published figure for this country. Estimated from similar countries (North America, high income).',
    ),
  ),
  theftInsured: estimated(
    ofGdp(0.000114),
    method.gapMedianPeers,
    from.bkaPks2024T07.at(
      'median of 27 countries with the same income level: DEU AUT BEL BGR CHE CYP CZE DNK ESP FIN FRA GRC HRV IRL ISL LIE LTU LUX LVA MLT NLD POL PRT ROU SVK SVN SWE',
      2024,
      'No published figure for this country. Estimated from similar countries (North America, high income).',
    ),
  ),
  capital: measured(
    ratio(1.988),
    from.oecdFixedAssets.at(
      'OECD DSD_NAMAIN10@DF_TABLE9A, USA, S1, total activity, N11N less N111N, current prices, 2023, over GDP in national currency (World Bank NY.GDP.MKTP.CN)',
      2023,
      note.businessCapitalToGdp,
    ),
    method.businessCapital,
  ),
  debtService: measured(
    share(0.386),
    from.bisDsr.at('WS_DSR; borrowers N; 2026-Q2', 2026, note.companyDebtServiceRatio),
  ),
} satisfies Partial<Country['companies']>;

export const banks = {
  capital: measured(
    share(0.0917),
    from.wbBankCapital.at(
      'World Bank FB.BNK.CAPA.ZS, 2025 (from the IMF Financial Soundness Indicators)',
      2025,
      note.bankCapitalToAssets,
    ),
  ),
  capitalForRisk: measured(
    share(0.1628),
    from.wbGfddCapital.at(
      'World Bank GFDD.SI.05, 2020 (from the IMF Financial Soundness Indicators)',
      2020,
      note.bankCapitalToRiskAssets,
    ),
  ),
  badLoans: measured(share(0.00960307384), from.worldBank.at('FB.AST.NPER.ZS', 2025)),
  officeLoans: estimated(
    ofGdp(0.0705),
    method.officeLoansFromBankCredit,
    from.worldBank.at(
      'World Bank WDI FD.AST.PRVT.GD.ZS (44.5% of GDP) times 0.158',
      2025,
      note.officeLoans5,
    ),
  ),
  officesEmpty: measured(
    share(0.225),
    from.allworkJll2025.at(
      'Allwork.Space, 20 October 2025, quoting JLL: national office vacancy 22.5% in Q3 2025',
      2025,
      "A property adviser's market survey, not official statistics; advisers count differently",
    ),
  ),
} satisfies Partial<Country['banks']>;

export const abroad = {
  inWhatHouseholdsBuy: measured(
    share(0.1187),
    from.figaro.at(
      'FIGARO naio_10_fcp_ii4, 2024, c_dest US, column P3_S14 (households), with the imports of every industry for the content of home-made products',
      2024,
      'Of what households buy, 6.8% is imported as it is or bought abroad and 5.0% is the imported part of things made at home. At basic prices, without taxes on products.',
    ),
    method.consumptionImportFigaro,
  ),
  fuel: measured(
    ofGdp(0.0052),
    from.worldBankTrade.at(
      'WDI TX.VAL.FUEL.ZS.UN, TM.VAL.FUEL.ZS.UN, TX.VAL.MRCH.CD.WT, TM.VAL.MRCH.CD.WT, NY.GDP.MKTP.CD, 2025',
      2025,
      'Exports of fuel 1.2% of GDP, imports 0.7%. Positive: the country loses when the price falls.',
    ),
    method.netCommodityExports,
  ),
  metals: measured(
    ofGdp(-0.0007),
    from.worldBankTrade.at(
      'WDI TX.VAL.MMTL.ZS.UN, TM.VAL.MMTL.ZS.UN, TX.VAL.MRCH.CD.WT, TM.VAL.MRCH.CD.WT, NY.GDP.MKTP.CD, 2025',
      2025,
      'Exports of ores and metals 0.2% of GDP, imports 0.3%. Positive: the country loses when the price falls.',
    ),
    method.netCommodityExports,
  ),
  food: measured(
    ofGdp(-0.0013),
    from.worldBankTrade.at(
      'WDI TX.VAL.FOOD.ZS.UN, TM.VAL.FOOD.ZS.UN, TX.VAL.MRCH.CD.WT, TM.VAL.MRCH.CD.WT, NY.GDP.MKTP.CD, 2025',
      2025,
      'Exports of food 0.6% of GDP, imports 0.8%. Positive: the country loses when the price falls.',
    ),
    method.netCommodityExports,
  ),
  visitorsSpend: measured(
    ofGdp(0.00695798),
    from.imfBopTravel.at(
      'IMF BOP (BPM6) SD Travel, CD_T credit (spending of foreign visitors in the country), USD, 2025, divided by WDI NY.GDP.MKTP.CD 2025',
      2025,
    ),
    method.travelShareGdp,
  ),
  travellersSpend: measured(
    ofGdp(0.00627351),
    from.imfBopTravel.at(
      'IMF BOP (BPM6) SD Travel, DB_T debit (spending of residents travelling abroad), USD, 2025, divided by WDI NY.GDP.MKTP.CD 2025',
      2025,
    ),
    method.travelShareGdp,
  ),
  sentHome: measured(
    ofGdp(0.000303708),
    from.worldBank.at('WDI BX.TRF.PWKR.DT.GD.ZS 2025, divided by 100', 2025),
  ),
  sentAway: measured(
    ofGdp(0.00346211),
    from.worldBank.at('WDI BM.TRF.PWKR.CD.DT 2025 divided by WDI NY.GDP.MKTP.CD 2025', 2025),
    method.remittancesOutShare,
  ),
  exportsBilledIn: measured(
    share({ USD: 0.9582, EUR: 0.0129, other: 0.0289 }),
    from.invoicing2025.at(
      'second sheet, columns ExportUSD_20 to ExportHome_20, USA, 2023',
      2023,
      'Trade in goods. Its own money is the US dollar.',
    ),
    method.billedOther,
  ),
  importsBilledIn: measured(
    share({ USD: 0.9479, EUR: 0.0302, other: 0.0219 }),
    from.invoicing2025.at(
      'second sheet, columns ImportUSD_20 to ImportHome_20, USA, 2023',
      2023,
      'Trade in goods. Its own money is the US dollar.',
    ),
    method.billedOther,
  ),
  soldAtWorldPrice: measured(
    share({ fuel: 0.1161, metals: 0.0186, food: 0.0598 }),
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
    share({ fuel: 0.0599, metals: 0.0184, food: 0.0554 }),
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
      all: 1.39,
      direct: 0.4477,
      shares: 0.4903,
      bonds: 0.1321,
      loans: 0.2131,
      reserves: 0.04521,
      derivatives: 0.06189,
    }),
    from.imfIipKinds.at(
      {
        all: 'IMF IIP, USA, A_P, IIP, US dollars, 2025',
        direct: 'IMF IIP, USA, A_P, D, US dollars, 2025',
        shares: 'IMF IIP, USA, A_P, P_F5_MV, US dollars, 2025',
        bonds: 'IMF IIP, USA, A_P, P_F3_MV, US dollars, 2025',
        loans: 'IMF IIP, USA, A_P, O, US dollars, 2025',
        reserves: 'IMF IIP, USA, A_P, R, US dollars, 2025',
        derivatives: 'IMF IIP, USA, A_P, F_F7_T, US dollars, 2025',
      },
      2025,
    ),
    method.foreignPosition,
  ),
  owes: measured(
    ofGdp({
      all: 2.099,
      direct: 0.4691,
      shares: 0.7165,
      bonds: 0.5213,
      loans: 0.3301,
      derivatives: 0.06218,
    }),
    from.imfIipKinds.at(
      {
        all: 'IMF IIP, USA, L_P, IIP, US dollars, 2025',
        direct: 'IMF IIP, USA, L_P, D, US dollars, 2025',
        shares: 'IMF IIP, USA, L_P, P_F5_MV, US dollars, 2025',
        bonds: 'IMF IIP, USA, L_P, P_F3_MV, US dollars, 2025',
        loans: 'IMF IIP, USA, L_P, O, US dollars, 2025',
        derivatives: 'IMF IIP, USA, L_P, F_F7_T, US dollars, 2025',
      },
      2025,
    ),
    method.foreignPosition,
  ),
  earns: measured(
    ofGdp({
      all: 0.04928,
      direct: 0.02235,
      shares: 0.01188,
      bonds: 0.005663,
      loans: 0.009176,
      reserves: 0.0002089,
    }),
    from.imfBopIncome.at(
      {
        all: 'IMF BOP, USA, CD_T, _T_F_D4P, US dollars, 2025',
        direct: 'IMF BOP, USA, CD_T, D_F_D4P, US dollars, 2025',
        shares: 'IMF BOP, USA, CD_T, P_F5_D4S, US dollars, 2025',
        bonds: 'IMF BOP, USA, CD_T, P_F3_D41, US dollars, 2025',
        loans: 'IMF BOP, USA, CD_T, O_F_D4P, US dollars, 2025',
        reserves: 'IMF BOP, USA, CD_T, R_F_D4P, US dollars, 2025',
      },
      2025,
    ),
    method.foreignIncome,
  ),
  pays: measured(
    ofGdp({ all: 0.05009, direct: 0.01119, shares: 0.008287, bonds: 0.01952, loans: 0.01109 }),
    from.imfBopIncome.at(
      {
        all: 'IMF BOP, USA, DB_T, _T_F_D4P, US dollars, 2025',
        direct: 'IMF BOP, USA, DB_T, D_F_D4P, US dollars, 2025',
        shares: 'IMF BOP, USA, DB_T, P_F5_D4S, US dollars, 2025',
        bonds: 'IMF BOP, USA, DB_T, P_F3_D41, US dollars, 2025',
        loans: 'IMF BOP, USA, DB_T, O_F_D4P, US dollars, 2025',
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
    ),
  ),
  sellsMachines: measured(
    share(0.068068),
    from.eurostatFigaroIi.at(
      'naio_10_fcp_ii4; c_orig=US; all c_dest but its own; ind_ava=J62_63+C26+C28; all ind_use; 2023',
      2023,
      note.machineExportShare2,
    ),
    method.machineExportShare,
  ),
  debtIn: measured(
    share({ USD: 0.9182, EUR: 0.04538, other: 0.03637 }),
    from.imfIipcc.at(
      {
        USD: 'IMF IIPCC, USA, L_P, DLNRES_DIC, XDC over _T, USD, 2025',
        EUR: 'IMF IIPCC, USA, L_P, DLNRES_DIC, EUR over _T, USD, 2025',
        other: 'IMF IIPCC, USA, L_P, DLNRES_DIC, _T less the others over _T, USD, 2025',
      },
      2025,
      {
        USD: 'Debt that the state, banks and companies owe abroad. Stakes in companies are not in it. This is its own money.',
        rest: 'Debt that the state, banks and companies owe abroad. Stakes in companies are not in it.',
      },
    ),
    method.debtCurrency,
  ),
  ownsIn: estimated(
    share({ USD: 0.3305, EUR: 0.2386, other: 0.4308 }),
    method.currencySharesFilled,
    from.imfIipSplit.at(
      'IMF IIP, USA, A_P, by kind, 2025; currencies of each kind from the sources in the note',
      2025,
      {
        USD: "Whole companies 30%: the money of the countries they are in, 2025; shares 37%: the money of the countries they are in, 2025; bonds 10%: the IMF by currency, 2025; loans and deposits 19%: the IMF by currency, 2026-Q2; reserves 3%: the world's mix, with 82% gold as other. This is its own money",
        rest: "Whole companies 30%: the money of the countries they are in, 2025; shares 37%: the money of the countries they are in, 2025; bonds 10%: the IMF by currency, 2025; loans and deposits 19%: the IMF by currency, 2026-Q2; reserves 3%: the world's mix, with 82% gold as other",
      },
    ),
  ),
  owesIn: measured(
    share({ USD: 0.965, EUR: 0.02014, other: 0.0149 }),
    from.imfIipSplit.at(
      'IMF IIP, USA, L_P, by kind, 2025; currencies of each kind from the sources in the note',
      2025,
      {
        USD: 'Shares and stakes 55%: its own money, in which they are priced; bonds and loans 45%: the IMF by currency, 2026-Q2. This is its own money',
        rest: 'Shares and stakes 55%: its own money, in which they are priced; bonds and loans 45%: the IMF by currency, 2026-Q2',
      },
    ),
    method.currencyShares,
  ),
} satisfies Partial<Country['abroad']>;

export const crime = {
  murders: measured(
    per100k(5.763),
    from.wbWdiHomicide.at('World Bank WDI indicator VC.IHR.PSRC.P5', 2023, note.homicideRate3),
  ),
  thefts: estimated(
    per100k(1017.1),
    method.gapMedianPeers,
    from.eurostatCrimOffCat.at(
      'median of 27 countries with the same income level: BEL BGR CZE DNK DEU IRL GRC ESP FRA HRV CYP LVA LTU LUX MLT NLD AUT POL PRT ROU SVN SVK FIN SWE ISL LIE CHE',
      2024,
      'No published figure for this country. Estimated from similar countries (North America, high income).',
    ),
  ),
} satisfies Partial<Country['crime']>;

export const cohorts = {
  displaced: measured(
    ratio({
      farm_labour: 1.324,
      farm_sellers: 0.995,
      factory: 1.369,
      builders: 1.329,
      drivers: 0.94,
      labourers: 1.223,
      cashiers: 0.909,
      shop_market: 1.135,
      fast_food: 1.38,
      hospitality: 1.242,
      cleaners: 1.012,
      health: 0.538,
      teachers: 0.414,
      care_workers: 0.616,
      protect_armed: 0.517,
      office_clerks: 1.047,
      call_centre: 1.211,
      software: 1.107,
      business_pro: 1.022,
      knowledge_other: 0.981,
      managers: 0.978,
      farm_workers: 1.215,
      builders_drivers: 1.143,
      shops: 1.077,
      health_teaching: 0.485,
      care_protect: 0.587,
      clerks: 1.106,
    }),
    from.cpsDws2026.at(
      'CPS Displaced Worker Supplements January 2020-2026 (PESD2 1-3, PESD3 1-3, PESCOW1 1-5, weight PWSUPWGT) over employed people of the same surveys (PWCMPWGT)',
      2025,
      {
        farm_labour:
          'Hired farm hands: 2.00 in 100 lose a job in a layoff each year, all workers 1.51 (layoffs of 2017-2025).',
        farm_sellers:
          'Farmers and fishers who sell: 1.50 in 100 lose a job in a layoff each year, all workers 1.51 (layoffs of 2017-2025).',
        factory:
          'Factory workers: 2.06 in 100 lose a job in a layoff each year, all workers 1.51 (layoffs of 2017-2025).',
        builders:
          'Builders and electricians: 2.00 in 100 lose a job in a layoff each year, all workers 1.51 (layoffs of 2017-2025).',
        drivers:
          'Drivers and delivery: 1.42 in 100 lose a job in a layoff each year, all workers 1.51 (layoffs of 2017-2025).',
        labourers:
          'Labourers and refuse collectors: 1.84 in 100 lose a job in a layoff each year, all workers 1.51 (layoffs of 2017-2025).',
        cashiers:
          'Cashiers: 1.37 in 100 lose a job in a layoff each year, all workers 1.51 (layoffs of 2017-2025).',
        shop_market:
          'Shop and market sellers: 1.71 in 100 lose a job in a layoff each year, all workers 1.51 (layoffs of 2017-2025).',
        fast_food:
          'Fast food and kitchen helpers: 2.08 in 100 lose a job in a layoff each year, all workers 1.51 (layoffs of 2017-2025).',
        hospitality:
          'Cooks, waiters and hairdressers: 1.87 in 100 lose a job in a layoff each year, all workers 1.51 (layoffs of 2017-2025).',
        cleaners:
          'Cleaners and domestic workers: 1.52 in 100 lose a job in a layoff each year, all workers 1.51 (layoffs of 2017-2025).',
        health:
          'Doctors, nurses and health staff: 0.81 in 100 lose a job in a layoff each year, all workers 1.51 (layoffs of 2017-2025).',
        teachers:
          'Teachers: 0.62 in 100 lose a job in a layoff each year, all workers 1.51 (layoffs of 2017-2025).',
        care_workers:
          'Care workers and childcare: 0.93 in 100 lose a job in a layoff each year, all workers 1.51 (layoffs of 2017-2025).',
        protect_armed:
          'Police, fire, security and armed forces: 0.78 in 100 lose a job in a layoff each year, all workers 1.51 (layoffs of 2017-2025).',
        office_clerks:
          'Office clerks and secretaries: 1.58 in 100 lose a job in a layoff each year, all workers 1.51 (layoffs of 2017-2025).',
        call_centre:
          'Customer service and call-centre clerks: 1.82 in 100 lose a job in a layoff each year, all workers 1.51 (layoffs of 2017-2025).',
        software:
          'Software and IT professionals: 1.67 in 100 lose a job in a layoff each year, all workers 1.51 (layoffs of 2017-2025).',
        business_pro:
          'Finance and business professionals: 1.54 in 100 lose a job in a layoff each year, all workers 1.51 (layoffs of 2017-2025).',
        knowledge_other:
          'Engineers, scientists, lawyers and creative professionals: 1.48 in 100 lose a job in a layoff each year, all workers 1.51 (layoffs of 2017-2025).',
        managers:
          'Managers and executives: 1.47 in 100 lose a job in a layoff each year, all workers 1.51 (layoffs of 2017-2025).',
        farm_workers:
          'Farm hands, and farmers and fishers who sell: 1.83 in 100 lose a job in a layoff each year, all workers 1.51 (layoffs of 2017-2025).',
        builders_drivers:
          'Builders, electricians and drivers: 1.72 in 100 lose a job in a layoff each year, all workers 1.51 (layoffs of 2017-2025).',
        shops:
          'Shop and market sellers and cashiers: 1.62 in 100 lose a job in a layoff each year, all workers 1.51 (layoffs of 2017-2025).',
        health_teaching:
          'Health staff and teachers: 0.73 in 100 lose a job in a layoff each year, all workers 1.51 (layoffs of 2017-2025).',
        care_protect:
          'Care workers, police, fire, security and armed forces: 0.89 in 100 lose a job in a layoff each year, all workers 1.51 (layoffs of 2017-2025).',
        clerks:
          'Office, customer service and call-centre clerks: 1.67 in 100 lose a job in a layoff each year, all workers 1.51 (layoffs of 2017-2025).',
      },
    ),
    method.cohortDisplacedPerYear,
  ),
  degree: measured(
    share({
      farm_labour: 0.087,
      farm_sellers: 0.132,
      factory: 0.129,
      builders: 0.115,
      drivers: 0.122,
      labourers: 0.092,
      cashiers: 0.091,
      shop_market: 0.249,
      fast_food: 0.074,
      hospitality: 0.151,
      cleaners: 0.085,
      health: 0.596,
      teachers: 0.83,
      care_workers: 0.196,
      protect_armed: 0.266,
      office_clerks: 0.271,
      call_centre: 0.273,
      software: 0.793,
      business_pro: 0.594,
      knowledge_other: 0.639,
      managers: 0.596,
      farm_workers: 0.102,
      builders_drivers: 0.118,
      shops: 0.208,
      health_teaching: 0.695,
      care_protect: 0.216,
      clerks: 0.272,
    }),
    from.cpsDws2026.at(
      'CPS January 2020, 2022, 2024 and 2026 basic monthly microdata, employed people (PEMLR 1-2) weighted by PWCMPWGT, occupation PTIO1OCD (PEIO1OCD in 2020) mapped Census 2018 > SOC 2018 > ISCO-08 > cohort, PEEDUCA 43 or more',
      2025,
      {
        farm_labour:
          "Hired farm hands: share with a bachelor's degree or more, people at work in January 2020-2026.",
        farm_sellers:
          "Farmers and fishers who sell: share with a bachelor's degree or more, people at work in January 2020-2026.",
        factory:
          "Factory workers: share with a bachelor's degree or more, people at work in January 2020-2026.",
        builders:
          "Builders and electricians: share with a bachelor's degree or more, people at work in January 2020-2026.",
        drivers:
          "Drivers and delivery: share with a bachelor's degree or more, people at work in January 2020-2026.",
        labourers:
          "Labourers and refuse collectors: share with a bachelor's degree or more, people at work in January 2020-2026.",
        cashiers:
          "Cashiers: share with a bachelor's degree or more, people at work in January 2020-2026.",
        shop_market:
          "Shop and market sellers: share with a bachelor's degree or more, people at work in January 2020-2026.",
        fast_food:
          "Fast food and kitchen helpers: share with a bachelor's degree or more, people at work in January 2020-2026.",
        hospitality:
          "Cooks, waiters and hairdressers: share with a bachelor's degree or more, people at work in January 2020-2026.",
        cleaners:
          "Cleaners and domestic workers: share with a bachelor's degree or more, people at work in January 2020-2026.",
        health:
          "Doctors, nurses and health staff: share with a bachelor's degree or more, people at work in January 2020-2026.",
        teachers:
          "Teachers: share with a bachelor's degree or more, people at work in January 2020-2026.",
        care_workers:
          "Care workers and childcare: share with a bachelor's degree or more, people at work in January 2020-2026.",
        protect_armed:
          "Police, fire, security and armed forces: share with a bachelor's degree or more, people at work in January 2020-2026.",
        office_clerks:
          "Office clerks and secretaries: share with a bachelor's degree or more, people at work in January 2020-2026.",
        call_centre:
          "Customer service and call-centre clerks: share with a bachelor's degree or more, people at work in January 2020-2026.",
        software:
          "Software and IT professionals: share with a bachelor's degree or more, people at work in January 2020-2026.",
        business_pro:
          "Finance and business professionals: share with a bachelor's degree or more, people at work in January 2020-2026.",
        knowledge_other:
          "Engineers, scientists, lawyers and creative professionals: share with a bachelor's degree or more, people at work in January 2020-2026.",
        managers:
          "Managers and executives: share with a bachelor's degree or more, people at work in January 2020-2026.",
        farm_workers:
          "Farm hands, and farmers and fishers who sell: share with a bachelor's degree or more, people at work in January 2020-2026.",
        builders_drivers:
          "Builders, electricians and drivers: share with a bachelor's degree or more, people at work in January 2020-2026.",
        shops:
          "Shop and market sellers and cashiers: share with a bachelor's degree or more, people at work in January 2020-2026.",
        health_teaching:
          "Health staff and teachers: share with a bachelor's degree or more, people at work in January 2020-2026.",
        care_protect:
          "Care workers, police, fire, security and armed forces: share with a bachelor's degree or more, people at work in January 2020-2026.",
        clerks:
          "Office, customer service and call-centre clerks: share with a bachelor's degree or more, people at work in January 2020-2026.",
      },
    ),
    method.cohortFromCps,
  ),
  medianAge: measured(
    years({
      farm_labour: 40,
      farm_sellers: 42,
      factory: 41,
      builders: 41,
      drivers: 45,
      labourers: 37,
      cashiers: 25,
      shop_market: 37,
      fast_food: 32,
      hospitality: 35,
      cleaners: 45,
      health: 40,
      teachers: 43,
      care_workers: 39,
      protect_armed: 40,
      office_clerks: 43,
      call_centre: 37,
      software: 39,
      business_pro: 44,
      knowledge_other: 42,
      managers: 46,
      farm_workers: 40,
      builders_drivers: 43,
      shops: 34,
      health_teaching: 41,
      care_protect: 39,
      clerks: 41,
    }),
    from.cpsDws2026.at(
      'CPS January 2020, 2022, 2024 and 2026 basic monthly microdata, employed people (PEMLR 1-2) weighted by PWCMPWGT, occupation PTIO1OCD (PEIO1OCD in 2020) mapped Census 2018 > SOC 2018 > ISCO-08 > cohort, PRTAGE',
      2025,
      {
        farm_labour: 'Hired farm hands: age of the middle person at work, January 2020-2026.',
        farm_sellers:
          'Farmers and fishers who sell: age of the middle person at work, January 2020-2026.',
        factory: 'Factory workers: age of the middle person at work, January 2020-2026.',
        builders: 'Builders and electricians: age of the middle person at work, January 2020-2026.',
        drivers: 'Drivers and delivery: age of the middle person at work, January 2020-2026.',
        labourers:
          'Labourers and refuse collectors: age of the middle person at work, January 2020-2026.',
        cashiers: 'Cashiers: age of the middle person at work, January 2020-2026.',
        shop_market:
          'Shop and market sellers: age of the middle person at work, January 2020-2026.',
        fast_food:
          'Fast food and kitchen helpers: age of the middle person at work, January 2020-2026.',
        hospitality:
          'Cooks, waiters and hairdressers: age of the middle person at work, January 2020-2026.',
        cleaners:
          'Cleaners and domestic workers: age of the middle person at work, January 2020-2026.',
        health:
          'Doctors, nurses and health staff: age of the middle person at work, January 2020-2026.',
        teachers: 'Teachers: age of the middle person at work, January 2020-2026.',
        care_workers:
          'Care workers and childcare: age of the middle person at work, January 2020-2026.',
        protect_armed:
          'Police, fire, security and armed forces: age of the middle person at work, January 2020-2026.',
        office_clerks:
          'Office clerks and secretaries: age of the middle person at work, January 2020-2026.',
        call_centre:
          'Customer service and call-centre clerks: age of the middle person at work, January 2020-2026.',
        software:
          'Software and IT professionals: age of the middle person at work, January 2020-2026.',
        business_pro:
          'Finance and business professionals: age of the middle person at work, January 2020-2026.',
        knowledge_other:
          'Engineers, scientists, lawyers and creative professionals: age of the middle person at work, January 2020-2026.',
        managers: 'Managers and executives: age of the middle person at work, January 2020-2026.',
        farm_workers:
          'Farm hands, and farmers and fishers who sell: age of the middle person at work, January 2020-2026.',
        builders_drivers:
          'Builders, electricians and drivers: age of the middle person at work, January 2020-2026.',
        shops:
          'Shop and market sellers and cashiers: age of the middle person at work, January 2020-2026.',
        health_teaching:
          'Health staff and teachers: age of the middle person at work, January 2020-2026.',
        care_protect:
          'Care workers, police, fire, security and armed forces: age of the middle person at work, January 2020-2026.',
        clerks:
          'Office, customer service and call-centre clerks: age of the middle person at work, January 2020-2026.',
      },
    ),
    method.cohortFromCps,
  ),
  ownTheirHome: measured(
    share({
      farm_labour: 0.564,
      farm_sellers: 0.667,
      factory: 0.68,
      builders: 0.648,
      drivers: 0.622,
      labourers: 0.564,
      cashiers: 0.55,
      shop_market: 0.663,
      fast_food: 0.506,
      hospitality: 0.565,
      cleaners: 0.507,
      health: 0.748,
      teachers: 0.755,
      care_workers: 0.578,
      protect_armed: 0.694,
      office_clerks: 0.686,
      call_centre: 0.627,
      software: 0.691,
      business_pro: 0.74,
      knowledge_other: 0.705,
      managers: 0.776,
      farm_workers: 0.598,
      builders_drivers: 0.635,
      shops: 0.634,
      health_teaching: 0.751,
      care_protect: 0.612,
      clerks: 0.665,
    }),
    from.cpsDws2026.at(
      'CPS January 2020, 2022, 2024 and 2026 basic monthly microdata, employed people (PEMLR 1-2) weighted by PWCMPWGT, occupation PTIO1OCD (PEIO1OCD in 2020) mapped Census 2018 > SOC 2018 > ISCO-08 > cohort, HETENURE 1 (living quarters owned by a member of the household)',
      2025,
      {
        farm_labour:
          'Hired farm hands: share living in a home their household owns (CPS asks about the household, not who holds the deed).',
        farm_sellers:
          'Farmers and fishers who sell: share living in a home their household owns (CPS asks about the household, not who holds the deed).',
        factory:
          'Factory workers: share living in a home their household owns (CPS asks about the household, not who holds the deed).',
        builders:
          'Builders and electricians: share living in a home their household owns (CPS asks about the household, not who holds the deed).',
        drivers:
          'Drivers and delivery: share living in a home their household owns (CPS asks about the household, not who holds the deed).',
        labourers:
          'Labourers and refuse collectors: share living in a home their household owns (CPS asks about the household, not who holds the deed).',
        cashiers:
          'Cashiers: share living in a home their household owns (CPS asks about the household, not who holds the deed).',
        shop_market:
          'Shop and market sellers: share living in a home their household owns (CPS asks about the household, not who holds the deed).',
        fast_food:
          'Fast food and kitchen helpers: share living in a home their household owns (CPS asks about the household, not who holds the deed).',
        hospitality:
          'Cooks, waiters and hairdressers: share living in a home their household owns (CPS asks about the household, not who holds the deed).',
        cleaners:
          'Cleaners and domestic workers: share living in a home their household owns (CPS asks about the household, not who holds the deed).',
        health:
          'Doctors, nurses and health staff: share living in a home their household owns (CPS asks about the household, not who holds the deed).',
        teachers:
          'Teachers: share living in a home their household owns (CPS asks about the household, not who holds the deed).',
        care_workers:
          'Care workers and childcare: share living in a home their household owns (CPS asks about the household, not who holds the deed).',
        protect_armed:
          'Police, fire, security and armed forces: share living in a home their household owns (CPS asks about the household, not who holds the deed).',
        office_clerks:
          'Office clerks and secretaries: share living in a home their household owns (CPS asks about the household, not who holds the deed).',
        call_centre:
          'Customer service and call-centre clerks: share living in a home their household owns (CPS asks about the household, not who holds the deed).',
        software:
          'Software and IT professionals: share living in a home their household owns (CPS asks about the household, not who holds the deed).',
        business_pro:
          'Finance and business professionals: share living in a home their household owns (CPS asks about the household, not who holds the deed).',
        knowledge_other:
          'Engineers, scientists, lawyers and creative professionals: share living in a home their household owns (CPS asks about the household, not who holds the deed).',
        managers:
          'Managers and executives: share living in a home their household owns (CPS asks about the household, not who holds the deed).',
        farm_workers:
          'Farm hands, and farmers and fishers who sell: share living in a home their household owns (CPS asks about the household, not who holds the deed).',
        builders_drivers:
          'Builders, electricians and drivers: share living in a home their household owns (CPS asks about the household, not who holds the deed).',
        shops:
          'Shop and market sellers and cashiers: share living in a home their household owns (CPS asks about the household, not who holds the deed).',
        health_teaching:
          'Health staff and teachers: share living in a home their household owns (CPS asks about the household, not who holds the deed).',
        care_protect:
          'Care workers, police, fire, security and armed forces: share living in a home their household owns (CPS asks about the household, not who holds the deed).',
        clerks:
          'Office, customer service and call-centre clerks: share living in a home their household owns (CPS asks about the household, not who holds the deed).',
      },
    ),
    method.cohortFromCps,
  ),
  savingsLast: estimated(
    months({
      farm_labour: 0.617,
      farm_sellers: 0.617,
      factory: 0.617,
      builders: 0.617,
      drivers: 0.617,
      labourers: 0.617,
      cashiers: 0.895,
      shop_market: 0.895,
      fast_food: 0.895,
      hospitality: 0.895,
      cleaners: 0.895,
      health: 1.731,
      teachers: 1.731,
      care_workers: 0.895,
      protect_armed: 0.895,
      office_clerks: 0.895,
      call_centre: 0.895,
      software: 1.731,
      business_pro: 1.731,
      knowledge_other: 1.731,
      managers: 1.731,
      farm_workers: 0.617,
      builders_drivers: 0.617,
      shops: 0.895,
      health_teaching: 1.731,
      care_protect: 0.895,
      clerks: 0.895,
    }),
    method.cohortFromScfClass,
    from.scf2022.at(
      {
        farm_labour:
          'SCFP2022.csv, family heads aged 25-64 who work for someone else (OCCAT1 1), occupation class OCCAT2 "other (production, craft, repair, operators, labourers, farm work)", weight WGT over the five implicates; median of LIQ / (WAGEINC / 12)',
        farm_sellers:
          'SCFP2022.csv, family heads aged 25-64 who work for someone else (OCCAT1 1), occupation class OCCAT2 "other (production, craft, repair, operators, labourers, farm work)", weight WGT over the five implicates; median of LIQ / (WAGEINC / 12)',
        factory:
          'SCFP2022.csv, family heads aged 25-64 who work for someone else (OCCAT1 1), occupation class OCCAT2 "other (production, craft, repair, operators, labourers, farm work)", weight WGT over the five implicates; median of LIQ / (WAGEINC / 12)',
        builders:
          'SCFP2022.csv, family heads aged 25-64 who work for someone else (OCCAT1 1), occupation class OCCAT2 "other (production, craft, repair, operators, labourers, farm work)", weight WGT over the five implicates; median of LIQ / (WAGEINC / 12)',
        drivers:
          'SCFP2022.csv, family heads aged 25-64 who work for someone else (OCCAT1 1), occupation class OCCAT2 "other (production, craft, repair, operators, labourers, farm work)", weight WGT over the five implicates; median of LIQ / (WAGEINC / 12)',
        labourers:
          'SCFP2022.csv, family heads aged 25-64 who work for someone else (OCCAT1 1), occupation class OCCAT2 "other (production, craft, repair, operators, labourers, farm work)", weight WGT over the five implicates; median of LIQ / (WAGEINC / 12)',
        health:
          'SCFP2022.csv, family heads aged 25-64 who work for someone else (OCCAT1 1), occupation class OCCAT2 "managerial or professional", weight WGT over the five implicates; median of LIQ / (WAGEINC / 12)',
        teachers:
          'SCFP2022.csv, family heads aged 25-64 who work for someone else (OCCAT1 1), occupation class OCCAT2 "managerial or professional", weight WGT over the five implicates; median of LIQ / (WAGEINC / 12)',
        software:
          'SCFP2022.csv, family heads aged 25-64 who work for someone else (OCCAT1 1), occupation class OCCAT2 "managerial or professional", weight WGT over the five implicates; median of LIQ / (WAGEINC / 12)',
        business_pro:
          'SCFP2022.csv, family heads aged 25-64 who work for someone else (OCCAT1 1), occupation class OCCAT2 "managerial or professional", weight WGT over the five implicates; median of LIQ / (WAGEINC / 12)',
        knowledge_other:
          'SCFP2022.csv, family heads aged 25-64 who work for someone else (OCCAT1 1), occupation class OCCAT2 "managerial or professional", weight WGT over the five implicates; median of LIQ / (WAGEINC / 12)',
        managers:
          'SCFP2022.csv, family heads aged 25-64 who work for someone else (OCCAT1 1), occupation class OCCAT2 "managerial or professional", weight WGT over the five implicates; median of LIQ / (WAGEINC / 12)',
        farm_workers:
          'SCFP2022.csv, family heads aged 25-64 who work for someone else (OCCAT1 1), occupation class OCCAT2 "other (production, craft, repair, operators, labourers, farm work)", weight WGT over the five implicates; median of LIQ / (WAGEINC / 12)',
        builders_drivers:
          'SCFP2022.csv, family heads aged 25-64 who work for someone else (OCCAT1 1), occupation class OCCAT2 "other (production, craft, repair, operators, labourers, farm work)", weight WGT over the five implicates; median of LIQ / (WAGEINC / 12)',
        health_teaching:
          'SCFP2022.csv, family heads aged 25-64 who work for someone else (OCCAT1 1), occupation class OCCAT2 "managerial or professional", weight WGT over the five implicates; median of LIQ / (WAGEINC / 12)',
        rest: 'SCFP2022.csv, family heads aged 25-64 who work for someone else (OCCAT1 1), occupation class OCCAT2 "technical, sales or services", weight WGT over the five implicates; median of LIQ / (WAGEINC / 12)',
      },
      2022,
      {
        farm_labour:
          'Median months of wages held in transaction accounts (checking, savings, money market, call, prepaid), 90% interval 0.56 to 0.71. Same for every cohort of the class.',
        farm_sellers:
          'Median months of wages held in transaction accounts (checking, savings, money market, call, prepaid), 90% interval 0.56 to 0.71. Same for every cohort of the class.',
        factory:
          'Median months of wages held in transaction accounts (checking, savings, money market, call, prepaid), 90% interval 0.56 to 0.71. Same for every cohort of the class.',
        builders:
          'Median months of wages held in transaction accounts (checking, savings, money market, call, prepaid), 90% interval 0.56 to 0.71. Same for every cohort of the class.',
        drivers:
          'Median months of wages held in transaction accounts (checking, savings, money market, call, prepaid), 90% interval 0.56 to 0.71. Same for every cohort of the class.',
        labourers:
          'Median months of wages held in transaction accounts (checking, savings, money market, call, prepaid), 90% interval 0.56 to 0.71. Same for every cohort of the class.',
        health:
          'Median months of wages held in transaction accounts (checking, savings, money market, call, prepaid), 90% interval 1.61 to 1.85. Same for every cohort of the class.',
        teachers:
          'Median months of wages held in transaction accounts (checking, savings, money market, call, prepaid), 90% interval 1.61 to 1.85. Same for every cohort of the class.',
        software:
          'Median months of wages held in transaction accounts (checking, savings, money market, call, prepaid), 90% interval 1.61 to 1.85. Same for every cohort of the class.',
        business_pro:
          'Median months of wages held in transaction accounts (checking, savings, money market, call, prepaid), 90% interval 1.61 to 1.85. Same for every cohort of the class.',
        knowledge_other:
          'Median months of wages held in transaction accounts (checking, savings, money market, call, prepaid), 90% interval 1.61 to 1.85. Same for every cohort of the class.',
        managers:
          'Median months of wages held in transaction accounts (checking, savings, money market, call, prepaid), 90% interval 1.61 to 1.85. Same for every cohort of the class.',
        farm_workers:
          'Median months of wages held in transaction accounts (checking, savings, money market, call, prepaid), 90% interval 0.56 to 0.71. Same for every cohort of the class.',
        builders_drivers:
          'Median months of wages held in transaction accounts (checking, savings, money market, call, prepaid), 90% interval 0.56 to 0.71. Same for every cohort of the class.',
        health_teaching:
          'Median months of wages held in transaction accounts (checking, savings, money market, call, prepaid), 90% interval 1.61 to 1.85. Same for every cohort of the class.',
        rest: 'Median months of wages held in transaction accounts (checking, savings, money market, call, prepaid), 90% interval 0.78 to 1.03. Same for every cohort of the class.',
      },
    ),
  ),
  mortgages: estimated(
    share({
      farm_labour: 0.45,
      farm_sellers: 0.45,
      factory: 0.45,
      builders: 0.45,
      drivers: 0.45,
      labourers: 0.45,
      cashiers: 0.434,
      shop_market: 0.434,
      fast_food: 0.434,
      hospitality: 0.434,
      cleaners: 0.434,
      health: 0.616,
      teachers: 0.616,
      care_workers: 0.434,
      protect_armed: 0.434,
      office_clerks: 0.434,
      call_centre: 0.434,
      software: 0.616,
      business_pro: 0.616,
      knowledge_other: 0.616,
      managers: 0.616,
      farm_workers: 0.45,
      builders_drivers: 0.45,
      shops: 0.434,
      health_teaching: 0.616,
      care_protect: 0.434,
      clerks: 0.434,
    }),
    method.cohortFromScfClass,
    from.scf2022.at(
      {
        farm_labour:
          'SCFP2022.csv, family heads aged 25-64 who work for someone else (OCCAT1 1), occupation class OCCAT2 "other (production, craft, repair, operators, labourers, farm work)", weight WGT over the five implicates; HNH_MORT',
        farm_sellers:
          'SCFP2022.csv, family heads aged 25-64 who work for someone else (OCCAT1 1), occupation class OCCAT2 "other (production, craft, repair, operators, labourers, farm work)", weight WGT over the five implicates; HNH_MORT',
        factory:
          'SCFP2022.csv, family heads aged 25-64 who work for someone else (OCCAT1 1), occupation class OCCAT2 "other (production, craft, repair, operators, labourers, farm work)", weight WGT over the five implicates; HNH_MORT',
        builders:
          'SCFP2022.csv, family heads aged 25-64 who work for someone else (OCCAT1 1), occupation class OCCAT2 "other (production, craft, repair, operators, labourers, farm work)", weight WGT over the five implicates; HNH_MORT',
        drivers:
          'SCFP2022.csv, family heads aged 25-64 who work for someone else (OCCAT1 1), occupation class OCCAT2 "other (production, craft, repair, operators, labourers, farm work)", weight WGT over the five implicates; HNH_MORT',
        labourers:
          'SCFP2022.csv, family heads aged 25-64 who work for someone else (OCCAT1 1), occupation class OCCAT2 "other (production, craft, repair, operators, labourers, farm work)", weight WGT over the five implicates; HNH_MORT',
        health:
          'SCFP2022.csv, family heads aged 25-64 who work for someone else (OCCAT1 1), occupation class OCCAT2 "managerial or professional", weight WGT over the five implicates; HNH_MORT',
        teachers:
          'SCFP2022.csv, family heads aged 25-64 who work for someone else (OCCAT1 1), occupation class OCCAT2 "managerial or professional", weight WGT over the five implicates; HNH_MORT',
        software:
          'SCFP2022.csv, family heads aged 25-64 who work for someone else (OCCAT1 1), occupation class OCCAT2 "managerial or professional", weight WGT over the five implicates; HNH_MORT',
        business_pro:
          'SCFP2022.csv, family heads aged 25-64 who work for someone else (OCCAT1 1), occupation class OCCAT2 "managerial or professional", weight WGT over the five implicates; HNH_MORT',
        knowledge_other:
          'SCFP2022.csv, family heads aged 25-64 who work for someone else (OCCAT1 1), occupation class OCCAT2 "managerial or professional", weight WGT over the five implicates; HNH_MORT',
        managers:
          'SCFP2022.csv, family heads aged 25-64 who work for someone else (OCCAT1 1), occupation class OCCAT2 "managerial or professional", weight WGT over the five implicates; HNH_MORT',
        farm_workers:
          'SCFP2022.csv, family heads aged 25-64 who work for someone else (OCCAT1 1), occupation class OCCAT2 "other (production, craft, repair, operators, labourers, farm work)", weight WGT over the five implicates; HNH_MORT',
        builders_drivers:
          'SCFP2022.csv, family heads aged 25-64 who work for someone else (OCCAT1 1), occupation class OCCAT2 "other (production, craft, repair, operators, labourers, farm work)", weight WGT over the five implicates; HNH_MORT',
        health_teaching:
          'SCFP2022.csv, family heads aged 25-64 who work for someone else (OCCAT1 1), occupation class OCCAT2 "managerial or professional", weight WGT over the five implicates; HNH_MORT',
        rest: 'SCFP2022.csv, family heads aged 25-64 who work for someone else (OCCAT1 1), occupation class OCCAT2 "technical, sales or services", weight WGT over the five implicates; HNH_MORT',
      },
      2022,
      {
        farm_labour:
          'Share of families with a mortgage or home-equity loan on their home, 90% interval 0.41 to 0.49. Same for every cohort of the class.',
        farm_sellers:
          'Share of families with a mortgage or home-equity loan on their home, 90% interval 0.41 to 0.49. Same for every cohort of the class.',
        factory:
          'Share of families with a mortgage or home-equity loan on their home, 90% interval 0.41 to 0.49. Same for every cohort of the class.',
        builders:
          'Share of families with a mortgage or home-equity loan on their home, 90% interval 0.41 to 0.49. Same for every cohort of the class.',
        drivers:
          'Share of families with a mortgage or home-equity loan on their home, 90% interval 0.41 to 0.49. Same for every cohort of the class.',
        labourers:
          'Share of families with a mortgage or home-equity loan on their home, 90% interval 0.41 to 0.49. Same for every cohort of the class.',
        health:
          'Share of families with a mortgage or home-equity loan on their home, 90% interval 0.57 to 0.65. Same for every cohort of the class.',
        teachers:
          'Share of families with a mortgage or home-equity loan on their home, 90% interval 0.57 to 0.65. Same for every cohort of the class.',
        software:
          'Share of families with a mortgage or home-equity loan on their home, 90% interval 0.57 to 0.65. Same for every cohort of the class.',
        business_pro:
          'Share of families with a mortgage or home-equity loan on their home, 90% interval 0.57 to 0.65. Same for every cohort of the class.',
        knowledge_other:
          'Share of families with a mortgage or home-equity loan on their home, 90% interval 0.57 to 0.65. Same for every cohort of the class.',
        managers:
          'Share of families with a mortgage or home-equity loan on their home, 90% interval 0.57 to 0.65. Same for every cohort of the class.',
        farm_workers:
          'Share of families with a mortgage or home-equity loan on their home, 90% interval 0.41 to 0.49. Same for every cohort of the class.',
        builders_drivers:
          'Share of families with a mortgage or home-equity loan on their home, 90% interval 0.41 to 0.49. Same for every cohort of the class.',
        health_teaching:
          'Share of families with a mortgage or home-equity loan on their home, 90% interval 0.57 to 0.65. Same for every cohort of the class.',
        rest: 'Share of families with a mortgage or home-equity loan on their home, 90% interval 0.40 to 0.48. Same for every cohort of the class.',
      },
    ),
  ),
  ownShares: estimated(
    share({
      farm_labour: 0.523,
      farm_sellers: 0.523,
      factory: 0.523,
      builders: 0.523,
      drivers: 0.523,
      labourers: 0.523,
      cashiers: 0.598,
      shop_market: 0.598,
      fast_food: 0.598,
      hospitality: 0.598,
      cleaners: 0.598,
      health: 0.815,
      teachers: 0.815,
      care_workers: 0.598,
      protect_armed: 0.598,
      office_clerks: 0.598,
      call_centre: 0.598,
      software: 0.815,
      business_pro: 0.815,
      knowledge_other: 0.815,
      managers: 0.815,
      farm_workers: 0.523,
      builders_drivers: 0.523,
      shops: 0.598,
      health_teaching: 0.815,
      care_protect: 0.598,
      clerks: 0.598,
    }),
    method.cohortFromScfClass,
    from.scf2022.at(
      {
        farm_labour:
          'SCFP2022.csv, family heads aged 25-64 who work for someone else (OCCAT1 1), occupation class OCCAT2 "other (production, craft, repair, operators, labourers, farm work)", weight WGT over the five implicates; HEQUITY (direct stocks, stock funds, retirement and managed accounts in stock)',
        farm_sellers:
          'SCFP2022.csv, family heads aged 25-64 who work for someone else (OCCAT1 1), occupation class OCCAT2 "other (production, craft, repair, operators, labourers, farm work)", weight WGT over the five implicates; HEQUITY (direct stocks, stock funds, retirement and managed accounts in stock)',
        factory:
          'SCFP2022.csv, family heads aged 25-64 who work for someone else (OCCAT1 1), occupation class OCCAT2 "other (production, craft, repair, operators, labourers, farm work)", weight WGT over the five implicates; HEQUITY (direct stocks, stock funds, retirement and managed accounts in stock)',
        builders:
          'SCFP2022.csv, family heads aged 25-64 who work for someone else (OCCAT1 1), occupation class OCCAT2 "other (production, craft, repair, operators, labourers, farm work)", weight WGT over the five implicates; HEQUITY (direct stocks, stock funds, retirement and managed accounts in stock)',
        drivers:
          'SCFP2022.csv, family heads aged 25-64 who work for someone else (OCCAT1 1), occupation class OCCAT2 "other (production, craft, repair, operators, labourers, farm work)", weight WGT over the five implicates; HEQUITY (direct stocks, stock funds, retirement and managed accounts in stock)',
        labourers:
          'SCFP2022.csv, family heads aged 25-64 who work for someone else (OCCAT1 1), occupation class OCCAT2 "other (production, craft, repair, operators, labourers, farm work)", weight WGT over the five implicates; HEQUITY (direct stocks, stock funds, retirement and managed accounts in stock)',
        health:
          'SCFP2022.csv, family heads aged 25-64 who work for someone else (OCCAT1 1), occupation class OCCAT2 "managerial or professional", weight WGT over the five implicates; HEQUITY (direct stocks, stock funds, retirement and managed accounts in stock)',
        teachers:
          'SCFP2022.csv, family heads aged 25-64 who work for someone else (OCCAT1 1), occupation class OCCAT2 "managerial or professional", weight WGT over the five implicates; HEQUITY (direct stocks, stock funds, retirement and managed accounts in stock)',
        software:
          'SCFP2022.csv, family heads aged 25-64 who work for someone else (OCCAT1 1), occupation class OCCAT2 "managerial or professional", weight WGT over the five implicates; HEQUITY (direct stocks, stock funds, retirement and managed accounts in stock)',
        business_pro:
          'SCFP2022.csv, family heads aged 25-64 who work for someone else (OCCAT1 1), occupation class OCCAT2 "managerial or professional", weight WGT over the five implicates; HEQUITY (direct stocks, stock funds, retirement and managed accounts in stock)',
        knowledge_other:
          'SCFP2022.csv, family heads aged 25-64 who work for someone else (OCCAT1 1), occupation class OCCAT2 "managerial or professional", weight WGT over the five implicates; HEQUITY (direct stocks, stock funds, retirement and managed accounts in stock)',
        managers:
          'SCFP2022.csv, family heads aged 25-64 who work for someone else (OCCAT1 1), occupation class OCCAT2 "managerial or professional", weight WGT over the five implicates; HEQUITY (direct stocks, stock funds, retirement and managed accounts in stock)',
        farm_workers:
          'SCFP2022.csv, family heads aged 25-64 who work for someone else (OCCAT1 1), occupation class OCCAT2 "other (production, craft, repair, operators, labourers, farm work)", weight WGT over the five implicates; HEQUITY (direct stocks, stock funds, retirement and managed accounts in stock)',
        builders_drivers:
          'SCFP2022.csv, family heads aged 25-64 who work for someone else (OCCAT1 1), occupation class OCCAT2 "other (production, craft, repair, operators, labourers, farm work)", weight WGT over the five implicates; HEQUITY (direct stocks, stock funds, retirement and managed accounts in stock)',
        health_teaching:
          'SCFP2022.csv, family heads aged 25-64 who work for someone else (OCCAT1 1), occupation class OCCAT2 "managerial or professional", weight WGT over the five implicates; HEQUITY (direct stocks, stock funds, retirement and managed accounts in stock)',
        rest: 'SCFP2022.csv, family heads aged 25-64 who work for someone else (OCCAT1 1), occupation class OCCAT2 "technical, sales or services", weight WGT over the five implicates; HEQUITY (direct stocks, stock funds, retirement and managed accounts in stock)',
      },
      2022,
      {
        farm_labour:
          'Share of families holding any shares, directly or through funds or retirement accounts, 90% interval 0.47 to 0.56. Same for every cohort of the class.',
        farm_sellers:
          'Share of families holding any shares, directly or through funds or retirement accounts, 90% interval 0.47 to 0.56. Same for every cohort of the class.',
        factory:
          'Share of families holding any shares, directly or through funds or retirement accounts, 90% interval 0.47 to 0.56. Same for every cohort of the class.',
        builders:
          'Share of families holding any shares, directly or through funds or retirement accounts, 90% interval 0.47 to 0.56. Same for every cohort of the class.',
        drivers:
          'Share of families holding any shares, directly or through funds or retirement accounts, 90% interval 0.47 to 0.56. Same for every cohort of the class.',
        labourers:
          'Share of families holding any shares, directly or through funds or retirement accounts, 90% interval 0.47 to 0.56. Same for every cohort of the class.',
        health:
          'Share of families holding any shares, directly or through funds or retirement accounts, 90% interval 0.80 to 0.84. Same for every cohort of the class.',
        teachers:
          'Share of families holding any shares, directly or through funds or retirement accounts, 90% interval 0.80 to 0.84. Same for every cohort of the class.',
        software:
          'Share of families holding any shares, directly or through funds or retirement accounts, 90% interval 0.80 to 0.84. Same for every cohort of the class.',
        business_pro:
          'Share of families holding any shares, directly or through funds or retirement accounts, 90% interval 0.80 to 0.84. Same for every cohort of the class.',
        knowledge_other:
          'Share of families holding any shares, directly or through funds or retirement accounts, 90% interval 0.80 to 0.84. Same for every cohort of the class.',
        managers:
          'Share of families holding any shares, directly or through funds or retirement accounts, 90% interval 0.80 to 0.84. Same for every cohort of the class.',
        farm_workers:
          'Share of families holding any shares, directly or through funds or retirement accounts, 90% interval 0.47 to 0.56. Same for every cohort of the class.',
        builders_drivers:
          'Share of families holding any shares, directly or through funds or retirement accounts, 90% interval 0.47 to 0.56. Same for every cohort of the class.',
        health_teaching:
          'Share of families holding any shares, directly or through funds or retirement accounts, 90% interval 0.80 to 0.84. Same for every cohort of the class.',
        rest: 'Share of families holding any shares, directly or through funds or retirement accounts, 90% interval 0.56 to 0.64. Same for every cohort of the class.',
      },
    ),
  ),
} satisfies Partial<Country['cohorts']>;

export const taxLaw = {
  fullTimePay: estimated(
    dollarsAYear(73_520),
    method.taxAveragePay,
    from.oecdTaxSteps.at(
      'DSD_TAX_PIT@DF_PIT_TOP_EARN_THRESH, WGE 73520 / PA.NUS.FCRF 1, 2025',
      2025,
      note.taxAveragePay,
    ),
  ),
  incomeTaxFrom: estimated(
    ratio({
      s1: 0,
      s2: 0.1769,
      s3: 0.3391,
      s4: 0.8362,
      s5: 1.5826,
      s6: 2.8605,
      s7: 3.5845,
      s8: 8.6963,
    }),
    method.taxStepsLaw,
    from.oecdTaxSteps.at(
      'DSD_TAX_PIT@DF_PIT_CENT and DF_PIT_SUB_NON_PROG with DF_PIT_AV, USA, 2025, over the average wage 73520',
      2025,
      note.incomeTaxFrom2,
    ),
  ),
  incomeTaxTakes: estimated(
    share({
      s1: 0,
      s2: 0.1665,
      s3: 0.1865,
      s4: 0.2865,
      s5: 0.3065,
      s6: 0.3865,
      s7: 0.4165,
      s8: 0.4365,
    }),
    method.taxStepsLaw,
    from.oecdTaxSteps.at(
      'DSD_TAX_PIT@DF_PIT_CENT and DF_PIT_SUB_NON_PROG with DF_PIT_AV, USA, 2025, over the average wage 73520',
      2025,
      note.incomeTaxRate2,
    ),
  ),
  workerPaysFrom: measured(
    ratio({ s1: 0, s2: 2.3953 }),
    from.oecdTaxSteps.at(
      'DSD_TAX_SSC@DF_SSC_EMPLOYEE, USA, 2025, over the average wage 73520',
      2025,
      note.workerContributionFrom,
    ),
    method.contributionSteps,
  ),
  workerPays: measured(
    share({ s1: 0.0765, s2: 0.0145 }),
    from.oecdTaxSteps.at(
      'DSD_TAX_SSC@DF_SSC_EMPLOYEE, USA, 2025, over the average wage 73520',
      2025,
      note.workerContributionRate,
    ),
    method.contributionSteps,
  ),
  companyPaysFrom: measured(
    ratio({ s1: 0, s2: 1.1425, s3: 28.7432, s4: 32.6441 }),
    from.oecdTaxSteps.at(
      'DSD_TAX_SSC@DF_SSC_EMPLOYER, USA, 2025, over the average wage 73520',
      2025,
      note.companyContributionFrom,
    ),
    method.contributionSteps,
  ),
  companyPays: measured(
    share({ s1: 0.0825, s2: 0.0765, s3: 0.0145, s4: 0.0235 }),
    from.oecdTaxSteps.at(
      'DSD_TAX_SSC@DF_SSC_EMPLOYER, USA, 2025, over the average wage 73520',
      2025,
      note.companyContributionRate,
    ),
    method.contributionSteps,
  ),
} satisfies Partial<Country['taxLaw']>;
