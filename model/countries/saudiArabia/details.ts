/** What stands beside the country: the facts that one looks for less often, in the same sections. */
import {
  aYear,
  dollars,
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
    per100k(162.4),
    method.workingAgeDeathsFromAdultMortality,
    from.wbWdiAdultMortality.at(
      'World Bank WDI SP.DYN.AMRT.MA and SP.DYN.AMRT.FE (probability of dying between 15 and 60, per 1,000)',
      2024,
      note.workingAgeDeathRate,
    ),
  ),
  suicides: modelled(
    per100k(0.95),
    from.wbWdiSuicide.at('World Bank WDI indicator SH.STA.SUIC.P5', 2021, note.suicideRate4),
  ),
  beliefs: modelled(
    share({ muslim: 0.875 }),
    from.ciaFactbook2026.at(
      'The World Factbook, edition of January 2026, middle-east/sa, People and Society: Religions',
      2020,
      'The Factbook lists: Muslim (official; citizens are 85-90% Sunni and 10-12% Shia), other (includes Eastern Orthodox, Protestant, Roman Catholic, Jewish, Hindu, Buddhist, and Sikh) (2020 est.). We add up the groups it names into seven.',
    ),
    method.religionFactbookGroups,
  ),
  cameFrom: modelled(
    share({
      BGD: 0.1727,
      YEM: 0.1461,
      IND: 0.1428,
      PAK: 0.1416,
      EGY: 0.1095,
      SDN: 0.0655,
      PHL: 0.0552,
      SYR: 0.0363,
      NPL: 0.0217,
      JOR: 0.0153,
      ETH: 0.0132,
      IDN: 0.0124,
      MMR: 0.0119,
      AFG: 0.0112,
      PSE: 0.0096,
      LKA: 0.0061,
      LBN: 0.0039,
      SOM: 0.0035,
    }),
    from.undesaIms2024.at(
      {
        BGD: 'International Migrant Stock 2024, Table 1, both sexes, mid-2024, destination SAU, origin BGD',
        YEM: 'International Migrant Stock 2024, Table 1, both sexes, mid-2024, destination SAU, origin YEM',
        IND: 'International Migrant Stock 2024, Table 1, both sexes, mid-2024, destination SAU, origin IND',
        PAK: 'International Migrant Stock 2024, Table 1, both sexes, mid-2024, destination SAU, origin PAK',
        EGY: 'International Migrant Stock 2024, Table 1, both sexes, mid-2024, destination SAU, origin EGY',
        SDN: 'International Migrant Stock 2024, Table 1, both sexes, mid-2024, destination SAU, origin SDN',
        PHL: 'International Migrant Stock 2024, Table 1, both sexes, mid-2024, destination SAU, origin PHL',
        SYR: 'International Migrant Stock 2024, Table 1, both sexes, mid-2024, destination SAU, origin SYR',
        NPL: 'International Migrant Stock 2024, Table 1, both sexes, mid-2024, destination SAU, origin NPL',
        JOR: 'International Migrant Stock 2024, Table 1, both sexes, mid-2024, destination SAU, origin JOR',
        ETH: 'International Migrant Stock 2024, Table 1, both sexes, mid-2024, destination SAU, origin ETH',
        IDN: 'International Migrant Stock 2024, Table 1, both sexes, mid-2024, destination SAU, origin IDN',
        MMR: 'International Migrant Stock 2024, Table 1, both sexes, mid-2024, destination SAU, origin MMR',
        AFG: 'International Migrant Stock 2024, Table 1, both sexes, mid-2024, destination SAU, origin AFG',
        PSE: 'International Migrant Stock 2024, Table 1, both sexes, mid-2024, destination SAU, origin PSE',
        LKA: 'International Migrant Stock 2024, Table 1, both sexes, mid-2024, destination SAU, origin LKA',
        LBN: 'International Migrant Stock 2024, Table 1, both sexes, mid-2024, destination SAU, origin LBN',
        SOM: 'International Migrant Stock 2024, Table 1, both sexes, mid-2024, destination SAU, origin SOM',
      },
      2024,
      {
        BGD: 'Share of the people born abroad who live here that were born in BGD',
        YEM: 'Share of the people born abroad who live here that were born in YEM',
        IND: 'Share of the people born abroad who live here that were born in IND',
        PAK: 'Share of the people born abroad who live here that were born in PAK',
        EGY: 'Share of the people born abroad who live here that were born in EGY',
        SDN: 'Share of the people born abroad who live here that were born in SDN',
        PHL: 'Share of the people born abroad who live here that were born in PHL',
        SYR: 'Share of the people born abroad who live here that were born in SYR',
        NPL: 'Share of the people born abroad who live here that were born in NPL',
        JOR: 'Share of the people born abroad who live here that were born in JOR',
        ETH: 'Share of the people born abroad who live here that were born in ETH',
        IDN: 'Share of the people born abroad who live here that were born in IDN',
        MMR: 'Share of the people born abroad who live here that were born in MMR',
        AFG: 'Share of the people born abroad who live here that were born in AFG',
        PSE: 'Share of the people born abroad who live here that were born in PSE',
        LKA: 'Share of the people born abroad who live here that were born in LKA',
        LBN: 'Share of the people born abroad who live here that were born in LBN',
        SOM: 'Share of the people born abroad who live here that were born in SOM',
      },
    ),
  ),
  netMigration: modelled(
    aYear(-0.00011),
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
    people(17_796_384),
    from.iloModel.at(
      'EAP_2EAP_SEX_AGE_NB_A; sex=SEX_T; classif1=AGE_YTHADULT_YGE15',
      2025,
      note.workforce,
    ),
  ),
  outForAYear: estimated(
    share(0.26691),
    method.fillClusterMedian,
    from.workSurveys.at(
      'median of 52 countries (income) of UNE_TUNE_SEX_AGE_DUR_NB_A',
      2025,
      note.longTermUnemployedShare2,
    ),
  ),
  findWorkInAMonth: estimated(
    share(0.0875),
    method.jobFindingFromLongTerm,
    from.teamLabourGroups.at(
      'long_term_unemployed_share 0.267 (estimated), fitted on 35 countries',
      2025,
      'Chance per month of finding a job, fitted from the share of unemployed out of work a year or more (27%), which is itself estimated for this country. Typical error about 2.4 percentage points.',
    ),
  ),
  takePart: modelled(
    share(0.67407),
    from.iloModel.at(
      'EAP_2WAP_SEX_AGE_RT_A; sex=SEX_T; classif1=AGE_YTHADULT_YGE15',
      2025,
      note.participationRate,
    ),
  ),
  selfEmployed: modelled(
    share(0.054719),
    from.iloModel.at(
      'EMP_2EMP_SEX_STE_NB_A; sex=SEX_T; STE_AGGREGATE_SLF / STE_AGGREGATE_TOTAL',
      2025,
      note.selfEmployedShare,
    ),
  ),
  readyForAi: modelled(
    index(0.577),
    from.imfAipi.at('IMF AI_HUB_AI_INFRASTRUCTURE, indicator AIPI, 2023', 2023),
  ),
  payOfGroups: estimated(
    ratio({
      farming: 0.302879,
      factory: 0.433652,
      trades: 0.4102,
      services: 0.539266,
      care: 1.392985,
      office: 1.062709,
      knowledge: 1.650397,
      executive: 2.576773,
    }),
    method.payByGroup,
    from.ilostatEarnings.at(
      'EAR_EMTA_SEX_OCU_CUR_NB_A; ISCO-08 major groups; CUR_TYPE_LCU; survey BA:627, 2022',
      2022,
      note.payByGroup2,
    ),
  ),
  payMedian: estimated(
    ratio(0.9159),
    method.payFromTenths,
    from.iloLabourIncomeTenths.at(
      'LAP_2LID_QTL_RT_A; all ten tenths; status I',
      2025,
      note.payMedian2,
    ),
  ),
  bestPaidTenthFrom: estimated(
    ratio(1.851),
    method.payFromTenths,
    from.iloLabourIncomeTenths.at(
      'LAP_2LID_QTL_RT_A; all ten tenths; status I',
      2025,
      note.payTopTenthFrom2,
    ),
  ),
  paySpreadWithin: estimated(
    ratio(0.4706),
    method.paySpreadFill,
    from.iloLabourIncomeTenths.at(
      'median of 44 countries: High income',
      2025,
      'The differences between occupations alone give a Gini index of 0.375, against 0.233 for all pay. Our pay by occupation is too far apart here, so the spread within could not be worked out.',
    ),
  ),
  payOfTenths: modelled(
    share({
      d1: 0.01428,
      d2: 0.03377,
      d3: 0.05179,
      d4: 0.06971,
      d5: 0.08489,
      d6: 0.09901,
      d7: 0.1122,
      d8: 0.1303,
      d9: 0.1651,
      d10: 0.2389,
    }),
    from.iloLabourIncomeTenths.at(
      {
        d1: 'LAP_2LID_QTL_RT_A; DCL_DECILE_01; status I',
        d2: 'LAP_2LID_QTL_RT_A; DCL_DECILE_02; status I',
        d3: 'LAP_2LID_QTL_RT_A; DCL_DECILE_03; status I',
        d4: 'LAP_2LID_QTL_RT_A; DCL_DECILE_04; status I',
        d5: 'LAP_2LID_QTL_RT_A; DCL_DECILE_05; status I',
        d6: 'LAP_2LID_QTL_RT_A; DCL_DECILE_06; status I',
        d7: 'LAP_2LID_QTL_RT_A; DCL_DECILE_07; status I',
        d8: 'LAP_2LID_QTL_RT_A; DCL_DECILE_08; status I',
        d9: 'LAP_2LID_QTL_RT_A; DCL_DECILE_09; status I',
        d10: 'LAP_2LID_QTL_RT_A; DCL_DECILE_10; status I',
      },
      2025,
      note.payShareByBand2,
    ),
  ),
  fromAbroad: measured(
    share(0.7813),
    from.gastatRegistersQ22026.at(
      'Register-based Labour Market Statistics, Q2 2026, table 2-2: non-Saudis 15203237, all 19459402',
      2026,
      'Register counts: social insurance, civil service and domestic workers. Military and security staff and workers in no register are left out. Of the non-Saudis, 10820468 are in social insurance, 4346173 work in homes and 36596 in the civil service.',
    ),
    method.foreignWorkerShareSau,
  ),
  bornAbroad: estimated(
    share(0.7813),
    method.migrantsFill,
    from.ourFill.at(
      'At least the counted share without citizenship (2026), which is larger than UN migrant stock 40.3% of the population (SM.POP.TOTL.ZS 2024) x 1.10, the median ratio of workers to population in 40 countries (High income); groups in the pattern of 42 countries: High income',
      2025,
      note.foreignBornWorkerShare,
    ),
  ),
  withoutCitizenship: measured(
    share(0.7813),
    from.gastatRegisters.at(
      'Register-based Labour Market Statistics, Q2 2026, table 2-2: non-Saudis 15203237, all 19459402',
      2026,
      'Share of all people at work who are without citizenship. Social insurance, civil service and homes. Soldiers, security staff and workers in no register are left out',
    ),
  ),
  bornAbroadByGroup: estimated(
    share({
      farming: 0.9557,
      factory: 0.9729,
      trades: 0.9814,
      services: 0.8272,
      care: 0.6651,
      office: 0.1438,
      knowledge: 0.5797,
      executive: 0.4776,
    }),
    method.migrantsFill,
    from.ourFill.at(
      'At least the counted share without citizenship (2026), which is larger than UN migrant stock 40.3% of the population (SM.POP.TOTL.ZS 2024) x 1.10, the median ratio of workers to population in 40 countries (High income); groups in the pattern of 42 countries: High income',
      2025,
      note.foreignBornShareByGroup,
    ),
  ),
  withoutCitizenshipByGroup: estimated(
    share({
      farming: 0.9557,
      factory: 0.9729,
      trades: 0.9814,
      services: 0.8272,
      care: 0.6651,
      office: 0.1438,
      knowledge: 0.5797,
      executive: 0.4776,
    }),
    method.migrantsByGroup,
    from.gastatRegisters.at(
      'Share of all workers from gastat_registers. Occupations in social insurance and in homes (tables 3-5 and 7-2), moved together until they give back the share of all workers',
      2026,
      note.noncitizenShareByGroup,
    ),
  ),
  tiedToTheirJob: estimated(
    share(1),
    method.jobTiedStay,
    from.ajelQiwa.at(
      'After the contract: another employer, a new contract, or leaving',
      2026,
      note.jobTiedStayShare,
    ),
  ),
  mustLeaveWithin: measured(
    months(1.97),
    from.ajelQiwa.at(
      "What the ministry's platform Qiwa says, as quoted by Ajel: 60 days after the contract ends",
      2025,
      "To find another employer, leave or sign again. The ministry's own text could not be opened",
    ),
    method.mustLeave,
  ),
} satisfies Partial<Country['work']>;

export const jobLoss = {
  benefitMonths: estimated(
    months(9),
    method.fillMedian,
    from.ourFill.at('Median of 42 countries: High income', 2025, note.benefitMonths),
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
    share(0.3386),
    method.assistanceCoverage,
    from.iloSdg131.at(
      'ILO SDG_0131_SEX_SOC_RT SOC_CONTIG_VULN 51.3% (2022) x take-up 0.66 (DREES 2022, p. 24)',
      2022,
      note.assistanceCoverage3,
    ),
  ),
  supportCap: measured(
    dollars(25_200),
    from.sauSil2024.at(
      'Social Insurance Law, Article 48 (3): at most SAR 9000 a month for three months and SAR 7500 for nine more, SAR 94500 in all',
      2025,
      'SAR 94500 at the 2025 average rate of the World Bank (PA.NUS.FCRF), 3.75 riyals a dollar.',
    ),
    method.sanedCapTotal,
  ),
} satisfies Partial<Country['jobLoss']>;

export const leavingWork = {
  pension: modelled(
    share(0.702),
    from.oecdPagPrr.at(
      'OECD Pensions at a Glance, DSD_PAG@DF_PRR, MEASURE=GPRR100, SEX=M, OPTIONALITY=M',
      2024,
      note.pensionReplacement2,
    ),
  ),
  pensionReaches: measured(
    share(0.245),
    from.iloSiq.at(
      'ILOSTAT SDG_0131_SEX_SOC_RT_A, classif1=SOC_CONTIG_PENSION, sex=SEX_T, undefined',
      2022,
      note.pensionCoverage2,
    ),
  ),
  disabilityReaches: measured(
    share(0.057),
    from.iloSiq.at(
      'ILOSTAT SDG_0131_SEX_SOC_RT_A, classif1=SOC_CONTIG_DISAB, sex=SEX_T, undefined',
      2022,
      note.disabilityCoverage2,
    ),
  ),
  retireEarly: estimated(
    share(0.04145),
    method.fillMedian,
    from.ourFill.at('Median of 66 countries: High income', 2025, note.earlyExitRetireShare16),
  ),
  retireEarlyYears: estimated(
    years(2.97),
    method.fillMedian,
    from.ourFill.at('Median of 66 countries: High income', 2025, note.earlyExitRetireYears),
  ),
  leaveIll: estimated(
    share(0.02055),
    method.fillMedian,
    from.ourFill.at('Median of 66 countries: High income', 2025, note.earlyExitDisabledShare16),
  ),
  leaveIllYears: estimated(
    years(17.56),
    method.fillMedian,
    from.ourFill.at('Median of 66 countries: High income', 2025, note.earlyExitDisabledYears),
  ),
} satisfies Partial<Country['leavingWork']>;

export const households = {
  inequality: estimated(
    share(0.3236),
    method.fillMedian,
    from.ourFill.at('Median of 49 countries: High income', 2025, note.gini),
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
      'Median share of this tenth over 27 measured countries: High income',
      2025,
      note.wealthShareByBand,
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
      d1: 0.011859,
      d2: 0.019318,
      d3: 0.025635,
      d4: 0.030373,
      d5: 0.05514,
      d6: 0.063655,
      d7: 0.094884,
      d8: 0.11093,
      d9: 0.22071,
      d10: 0.3675,
    }),
    method.taxProgressivity,
    from.ourFill.at(
      'Income share of this tenth times the median of (income tax share / income share) over 15 measured countries, High income',
      2025,
      note.taxShareByBand2,
    ),
  ),
  ownTheirHome: measured(
    share(0.654),
    from.sgzHousing2024.at(
      'Saudi household ownership rate 65.4 percent by the end of 2024, from the Housing Program annual report 2024',
      2024,
      'Saudi households only, about half of all households. Foreign households are not counted and no ownership figure for them was found. The central bank gives over 66% for the end of 2025.',
    ),
  ),
  mortgagesUnpaid: estimated(
    share(0.0068),
    method.mortgageNplFromBankNpl,
    from.worldBank.at(
      'World Bank WDI FB.AST.NPER.ZS (1.0%) times 0.65',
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
    share(0.0722),
    method.actualRentTotal,
    from.ourFill.at(
      'Rent by fifth of income, all fifths together 8.8% of spending, times 0.82',
      2024,
    ),
  ),
  rentByIncome: estimated(
    share({ q1: 0.2209, q2: 0.1257, q3: 0.0935, q4: 0.0594, q5: 0.0326 }),
    method.actualRentFilled,
    from.ourFill.at(
      {
        q1: 'Filled: 66.4% tenants in this fifth, times 33.3% of spending',
        q2: 'Filled: 55.4% tenants in this fifth, times 22.7% of spending',
        q3: 'Filled: 45.9% tenants in this fifth, times 20.4% of spending',
        q4: 'Filled: 35.9% tenants in this fifth, times 16.5% of spending',
        q5: 'Filled: 27.2% tenants in this fifth, times 12.0% of spending',
      },
      2010,
    ),
  ),
  homes: estimated(
    share({
      q1: { rent_market: 0.664 },
      q2: { rent_market: 0.5537 },
      q3: { rent_market: 0.4592 },
      q4: { rent_market: 0.3594 },
      q5: { rent_market: 0.272 },
    }),
    method.tenantsFilled,
    from.ourFill.at(
      {
        'q1.rent_market':
          'Filled: 46.2% of all households, from the census of 2010, times 1.44 in this fifth',
        'q2.rent_market':
          'Filled: 46.2% of all households, from the census of 2010, times 1.20 in this fifth',
        'q3.rent_market':
          'Filled: 46.2% of all households, from the census of 2010, times 0.99 in this fifth',
        'q4.rent_market':
          'Filled: 46.2% of all households, from the census of 2010, times 0.78 in this fifth',
        'q5.rent_market':
          'Filled: 46.2% of all households, from the census of 2010, times 0.59 in this fifth',
      },
      2010,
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
    dollarsAYear(5823),
    from.wbPipLine.at(
      'PIP pip endpoint, year 2025, fill_gaps, column spl: 26.898 international dollars of 2021 a day',
      2025,
      '26.90 a day in international dollars of 2021. There is no household survey of this country: the World Bank predicts how its people live from GDP per person, child mortality, life expectancy and how many live in the countryside, so this is rough. What one person lives on, after taxes and help from the state; pay is before tax, and one pay often feeds a family.',
    ),
    method.povertyLine,
  ),
  belowPovertyLine: modelled(
    share(0.135),
    from.wbPipLine.at(
      'PIP pip endpoint, year 2025, fill_gaps, column spr',
      2025,
      note.belowPovertyLine10,
    ),
  ),
} satisfies Partial<Country['households']>;

export const state = {
  onWelfare: estimated(
    ofGdp(0.1379),
    method.fillMedian,
    from.ourFill.at('Median of 47 countries: High income', 2025, note.welfareSpending),
  ),
  onUnemployment: estimated(
    ofGdp(0.00537103),
    method.unemploymentSpending,
    from.ourFill.at(
      'Median of 40 countries that pay unemployment benefits: High income',
      2025,
      note.unemploymentSpending2,
    ),
  ),
  onHealth: measured(ofGdp(0.0442276096), from.worldBank.at('SH.XPD.GHED.GD.ZS', 2023)),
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
    years(8.6),
    from.imfFm2026apr.at(
      'IMF Fiscal Monitor April 2026, Methodological and Statistical Appendix, Table A24, Average Term to Maturity, 2026 (years), Saudi Arabia',
      2026,
      note.debtMaturity3,
    ),
  ),
  trusted: estimated(
    share(0.366),
    method.gapMedianPeers,
    from.oecdTrustSurvey.at(
      'median of 30 countries with the same income level: AUS BEL CAN CHL CRI CZE DNK EST FIN FRA DEU GRC ISL IRL ITA KOR LVA LUX NLD NZL NOR PRT SVK SVN ESP SWE CHE GBR AUT JPN',
      2023,
      note.trustInGovernment9,
    ),
  ),
  fund: measured(
    ofGdp(0.7067),
    from.pifAr2025.at(
      'PIF release on its 2025 annual report, as filed with the US FARA register on 17 August 2026: "Assets under management exceed $900 billion"',
      2025,
      'Public Investment Fund: 900 billion US dollars against a GDP of 1,274. The fund gives only a lower bound, "more than 900 billion dollars". Most of it is invested in Saudi Arabia; the share abroad is not published.',
    ),
    method.swfShareGdp,
  ),
  fromResources: measured(
    share(0.546),
    from.samaFsr2026.at(
      'Financial Stability Report 2026, section on public finance: non-oil revenues 45.4 percent of total revenue in 2025',
      2025,
      'Oil revenues fell 19.8% in 2025 and the deficit was SAR 276.6 billion, 5.8% of GDP. In the third quarter of 2026 oil was 45% of revenue (Ministry of Finance).',
    ),
    method.oilShareRevenue,
  ),
  owesTo: estimated(
    share({ abroad: 0.3456, central_bank: 0.1014, banks: 0.4139, funds: 0.09484, others: 0.04424 }),
    method.debtHoldersFill,
    from.ourFill.at(
      'Abroad: World Bank external debt statistics DT.DOD.DECT.CD.GG.AR.US over WEO debt, end of 2025. At home: IMF MFS for banks, else median over BEL BGR CZE DNK DEU EST IRL GRC ESP FRA HRV ITA CYP LVA LTU HUN MLT NLD AUT POL PRT ROU SVN SVK FIN SWE NOR GBR USA AUS BHS CHL CRI JPN NZL TTO URY',
      2025,
      {
        abroad:
          'What the state owes abroad at the end of 2025, from external debt statistics, over all its debt.',
        banks: 'What it says that the state owes it, as the IMF has it, over the debt.',
        rest: 'Not published. The middle value of 37 countries (High income), scaled so that all holders add up to 1.',
      },
    ),
  ),
  invests: measured(
    ofGdp(0.03255),
    from.wbInvestmentByOwner.at(
      'World Bank NE.GDI.FTOT.ZS less NE.GDI.FPRV.ZS, SAU, 2025',
      2025,
      note.stateInvestmentShareGdp,
    ),
    method.stateInvestment,
  ),
} satisfies Partial<Country['state']>;

export const economy = {
  gdpAtHomePrices: measured(
    dollarsAYear(2_730_445_856_000),
    from.worldBank.at('NY.GDP.MKTP.PP.CD', 2025),
  ),
  growth: measured(share(0.04594604562), from.worldBank.at('NY.GDP.MKTP.KD.ZG', 2025)),
  usualGrowth: modelled(
    share(0.03505),
    from.imfWeoTrend.at(
      'WEO, NGDP_RPCH, 2029, 2030, 2031',
      2031,
      'Middle of the last three years of the forecast: 3.4, 3.5, 3.6%',
    ),
    method.trendGrowth,
  ),
  usualRiseOfPrices: modelled(
    share(0.00861),
    from.imfWeoTrend.at(
      'WEO, NGDP_D, 2029, 2030, 2031',
      2031,
      'Middle of the last three years of the forecast: 0.5, 0.9, 1.0%',
    ),
    method.trendGrowth,
  ),
  inflation: measured(share(0.02035599448), from.worldBank.at('FP.CPI.TOTL.ZG', 2025)),
  inflationExpected: modelled(
    share(0.0202237),
    from.imfOutlook.at(
      'WEO PCPIPCH (inflation, average consumer prices), IMF staff projections 2026-2031, edition published 2026-10-13',
      2031,
      'Yearly projections: 2026 1.9%, 2027 2.2%, 2028 2.0%, 2029 2.0%, 2030 2.0%, 2031 2.0%',
    ),
    method.inflationExpected,
  ),
  inflationByYear: joined(
    modelled(
      share({ '2026': 0.019132 }),
      from.imfOutlook.at(
        'WEO PCPIPCH (inflation, average consumer prices), 2026',
        2026,
        note.inflationExpectedByYear,
      ),
    ),
    modelled(
      share({ '2027': 0.022213 }),
      from.imfOutlook.at(
        'WEO PCPIPCH (inflation, average consumer prices), 2027',
        2027,
        note.inflationExpectedByYear,
      ),
    ),
    modelled(
      share({ '2028': 0.02 }),
      from.imfOutlook.at(
        'WEO PCPIPCH (inflation, average consumer prices), 2028',
        2028,
        note.inflationExpectedByYear,
      ),
    ),
    modelled(
      share({ '2029': 0.02 }),
      from.imfOutlook.at(
        'WEO PCPIPCH (inflation, average consumer prices), 2029',
        2029,
        note.inflationExpectedByYear,
      ),
    ),
    modelled(
      share({ '2030': 0.02 }),
      from.imfOutlook.at(
        'WEO PCPIPCH (inflation, average consumer prices), 2030',
        2030,
        note.inflationExpectedByYear,
      ),
    ),
    modelled(
      share({ '2031': 0.02 }),
      from.imfOutlook.at(
        'WEO PCPIPCH (inflation, average consumer prices), 2031',
        2031,
        note.inflationExpectedByYear,
      ),
    ),
  ),
  capitalPerGdp: modelled(
    ratio(4.3031),
    from.pwt110.at('Penn World Table 11.0, rnna / rgdpna, 2023', 2023, note.capitalOutputRatio),
    method.capitalOutputRatio,
  ),
  wearOfCapital: modelled(
    share(0.063),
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
    ofGdp(0.2557),
    from.wbWdiRents.at('WDI NY.GDP.TOTL.RT.ZS, 2021', 2021, note.resourceRentsShareGdp),
  ),
} satisfies Partial<Country['economy']>;

export const companies = {
  debt: measured(
    ofGdp(0.4603),
    from.imfGddCompanies.at(
      'IMF Global Debt Database, F3T4_S11_POGDP_PT (non-financial corporations, loans and debt securities, % of GDP)',
      2024,
    ),
  ),
  bankLoans: estimated(
    ofGdp(0.2853),
    method.banksFill,
    from.ecbBsiCompanies.at(
      'median of the 38 measured countries of high income in this file',
      2025,
      note.bankLoansCompanies2,
    ),
  ),
  loanRate: estimated(
    share(0.0475),
    method.banksFill,
    from.wbLendingRate.at(
      'median of the 56 measured countries of high income in this file',
      2025,
      note.lendingRateCompanies,
    ),
  ),
  cash: estimated(
    ofGdp(0.2442),
    method.banksFill,
    from.eurostatFinAccounts.at(
      'median of the 38 measured countries of high income in this file',
      2025,
      note.companyCash2,
    ),
  ),
  profitsOwnedAbroad: estimated(
    share(0.0155),
    method.profitOwnedAbroadIncome,
    from.imfPayments.at(
      'IMF BOP, debit: IN1 (all primary income paid abroad), 2021, 2022, 2023, 0.017 of GDP, times 0.6341, the median equity part of it in 61 countries of high income; over GDP times one minus the labour share (0.6977 of GDP)',
      2023,
      note.profitOwnedAbroad3,
    ),
  ),
  profitsFromAbroad: estimated(
    ofGdp(0.012),
    method.profitReceivedAbroadIncome,
    from.imfPayments.at(
      'IMF BOP, credit (CD_T): IN1 (primary income), 2021, 2022, 2023, over GDP, times 0.477, the median equity part of primary income received in High income countries',
      2023,
      note.profitReceivedAbroad3,
    ),
  ),
  machinesFromAbroad: measured(
    share(0.6978),
    from.eurostatFigaroIi.at(
      'naio_10_fcp_ii4; c_dest=SA; ind_ava=J62_63+C26+C28; all ind_use; 2023',
      2023,
      'Imported over all use of software and computer services, computers and electronics, and machinery (J62_63 0.24, C26 0.98, C28 0.83)',
    ),
    method.machineImportShare,
  ),
  marketValue: measured(
    ofGdp(1.852),
    from.worldBank.at(
      'WDI CM.MKT.LCAP.GD.ZS (World Federation of Exchanges), 2025, divided by 100',
      2025,
    ),
  ),
  pricePerProfit: measured(
    ratio(18.05),
    from.damodaranCountryAverages.at(
      'Damodaran, Country Averages (data as of January 2026), column median(Trailing PE), row Saudi Arabia',
      2026,
      'Median of the trailing price-to-earnings ratios of 326 listed companies; a median of companies, not the price of the whole market over its profits',
    ),
  ),
  lostToCrime: estimated(
    ofGdp(0.000068),
    method.gapMedianPeers,
    from.bkaPks2024T07.at(
      'median of 27 countries with the same income level: DEU AUT BEL BGR CHE CYP CZE DNK ESP FIN FRA GRC HRV IRL ISL LIE LTU LUX LVA MLT NLD POL PRT ROU SVK SVN SWE',
      2024,
      note.businessCrimeCost10,
    ),
  ),
  theftInsured: estimated(
    ofGdp(0.000114),
    method.gapMedianPeers,
    from.bkaPks2024T07.at(
      'median of 27 countries with the same income level: DEU AUT BEL BGR CHE CYP CZE DNK ESP FIN FRA GRC HRV IRL ISL LIE LTU LUX LVA MLT NLD POL PRT ROU SVK SVN SWE',
      2024,
      note.insuredTheftLosses10,
    ),
  ),
  capital: estimated(
    ratio(1.8178),
    method.capitalFill,
    from.eurostatNfaIndustry.at(
      'Median of 35 measured countries in Europe and the OECD (1.8178); not scaled by the Penn World Table (4.3031): across the measured countries its capital per GDP does not follow what is measured here',
      2023,
      note.businessCapitalToGdp,
    ),
  ),
} satisfies Partial<Country['companies']>;

export const banks = {
  capital: measured(
    share(0.1386),
    from.wbBankCapital.at(
      'World Bank FB.BNK.CAPA.ZS, 2025 (from the IMF Financial Soundness Indicators)',
      2025,
      note.bankCapitalToAssets,
    ),
  ),
  capitalForRisk: measured(
    share(0.2034),
    from.wbGfddCapital.at(
      'World Bank GFDD.SI.05, 2020 (from the IMF Financial Soundness Indicators)',
      2020,
      note.bankCapitalToRiskAssets,
    ),
  ),
  badLoans: measured(share(0.01037816192), from.worldBank.at('FB.AST.NPER.ZS', 2025)),
  officeLoans: estimated(
    ofGdp(0.1021),
    method.officeLoansFromBankCredit,
    from.worldBank.at(
      'World Bank WDI FD.AST.PRVT.GD.ZS (64.5% of GDP) times 0.158',
      2025,
      note.officeLoans5,
    ),
  ),
  officesEmpty: estimated(
    share(0.0625),
    method.officeVacancyNatural,
    from.shillingVacancy1992.at(
      'Shilling, Sirmans and Corgel, Journal of Urban Economics 31, pp. 140-143: mean natural vacancy rates from 3.91% to 8.59%; we take the middle',
      1992,
      note.officeVacancy,
    ),
  ),
} satisfies Partial<Country['banks']>;

export const abroad = {
  inWhatHouseholdsBuy: measured(
    share(0.2719),
    from.figaro.at(
      'FIGARO naio_10_fcp_ii4, 2024, c_dest SA, column P3_S14 (households), with the imports of every industry for the content of home-made products',
      2024,
      'Of what households buy, 24.4% is imported as it is or bought abroad and 2.8% is the imported part of things made at home. At basic prices, without taxes on products.',
    ),
    method.consumptionImportFigaro,
  ),
  fuel: measured(
    ofGdp(0.1839),
    from.worldBankTrade.at(
      'WDI TX.VAL.FUEL.ZS.UN, TM.VAL.FUEL.ZS.UN, TX.VAL.MRCH.CD.WT, TM.VAL.MRCH.CD.WT, NY.GDP.MKTP.CD, 2025',
      2025,
      'Exports of fuel 19.3% of GDP, imports 0.9%. Positive: the country loses when the price falls.',
    ),
    method.netCommodityExports,
  ),
  metals: measured(
    ofGdp(-0.0032),
    from.worldBankTrade.at(
      'WDI TX.VAL.MMTL.ZS.UN, TM.VAL.MMTL.ZS.UN, TX.VAL.MRCH.CD.WT, TM.VAL.MRCH.CD.WT, NY.GDP.MKTP.CD, 2025',
      2025,
      'Exports of ores and metals 0.3% of GDP, imports 0.6%. Positive: the country loses when the price falls.',
    ),
    method.netCommodityExports,
  ),
  food: measured(
    ofGdp(-0.019),
    from.worldBankTrade.at(
      'WDI TX.VAL.FOOD.ZS.UN, TM.VAL.FOOD.ZS.UN, TX.VAL.MRCH.CD.WT, TM.VAL.MRCH.CD.WT, NY.GDP.MKTP.CD, 2025',
      2025,
      'Exports of food 0.6% of GDP, imports 2.4%. Positive: the country loses when the price falls.',
    ),
    method.netCommodityExports,
  ),
  visitorsSpend: measured(
    ofGdp(0.0334719),
    from.imfBopTravel.at(
      'IMF BOP (BPM6) SD Travel, CD_T credit (spending of foreign visitors in the country), USD, 2025, divided by WDI NY.GDP.MKTP.CD 2025',
      2025,
    ),
    method.travelShareGdp,
  ),
  travellersSpend: measured(
    ofGdp(0.0231214),
    from.imfBopTravel.at(
      'IMF BOP (BPM6) SD Travel, DB_T debit (spending of residents travelling abroad), USD, 2025, divided by WDI NY.GDP.MKTP.CD 2025',
      2025,
    ),
    method.travelShareGdp,
  ),
  sentHome: measured(
    ofGdp(0.000275268),
    from.worldBank.at('WDI BX.TRF.PWKR.DT.GD.ZS 2025, divided by 100', 2025),
  ),
  sentAway: measured(
    ofGdp(0.0460831),
    from.worldBank.at('WDI BM.TRF.PWKR.CD.DT 2025 divided by WDI NY.GDP.MKTP.CD 2025', 2025),
    method.remittancesOutShare,
  ),
  exportsBilledIn: estimated(
    share({ USD: 0.7665, EUR: 0.0657, own: 0.0911, other: 0.07665 }),
    method.billedFill,
    from.invoicing2025.at('median of 21 countries: High income', 2023, note.exportsBilledIn4),
  ),
  importsBilledIn: measured(
    share({ USD: 0.8718, EUR: 0.04619, own: 0.0441, other: 0.03793 }),
    from.invoicing2025.at(
      'second sheet, columns ImportUSD_20 to ImportHome_20, SAU, 2024',
      2024,
      note.importsBilledIn,
    ),
    method.billedOther,
  ),
  soldAtWorldPrice: measured(
    share({ fuel: 0.6661, metals: 0.0129, food: 0.016 }),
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
    share({ fuel: 0.0402, metals: 0.021, food: 0.089 }),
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
      all: 1.263,
      direct: 0.2037,
      shares: 0.3401,
      bonds: 0.05818,
      loans: 0.3001,
      reserves: 0.3614,
    }),
    from.imfIipKinds.at(
      {
        all: 'IMF IIP, SAU, A_P, IIP, US dollars, 2025',
        direct: 'IMF IIP, SAU, A_P, D, US dollars, 2025',
        shares: 'IMF IIP, SAU, A_P, P_F5_MV, US dollars, 2025',
        bonds: 'IMF IIP, SAU, A_P, P_F3_MV, US dollars, 2025',
        loans: 'IMF IIP, SAU, A_P, O, US dollars, 2025',
        reserves: 'IMF IIP, SAU, A_P, R, US dollars, 2025',
      },
      2025,
    ),
    method.foreignPosition,
  ),
  owes: measured(
    ofGdp({ all: 0.6959, direct: 0.2303, shares: 0.08352, bonds: 0.192, loans: 0.1901 }),
    from.imfIipKinds.at(
      {
        all: 'IMF IIP, SAU, L_P, IIP, US dollars, 2025',
        direct: 'IMF IIP, SAU, L_P, D, US dollars, 2025',
        shares: 'IMF IIP, SAU, L_P, P_F5_MV, US dollars, 2025',
        bonds: 'IMF IIP, SAU, L_P, P_F3_MV, US dollars, 2025',
        loans: 'IMF IIP, SAU, L_P, O, US dollars, 2025',
      },
      2025,
    ),
    method.foreignPosition,
  ),
  earns: measured(
    ofGdp({ all: 0.03206, direct: 0.004707, shares: 0.01188, bonds: 0.00894, loans: 0.006532 }),
    from.imfBopIncome.at(
      {
        all: 'IMF BOP, SAU, CD_T, _T_F_D4P, US dollars, 2025',
        direct: 'IMF BOP, SAU, CD_T, D_F_D4P, US dollars, 2025',
        shares: 'IMF BOP, SAU, CD_T, P_F5_D4S, US dollars, 2025',
        bonds: 'IMF BOP, SAU, CD_T, P_F3_D41, US dollars, 2025',
        loans: 'IMF BOP, SAU, CD_T, O_F_D4P, US dollars, 2025',
      },
      2025,
    ),
    method.foreignIncome,
  ),
  pays: measured(
    ofGdp({ all: 0.0234, direct: 0.00668, shares: 0.004643, bonds: 0.007085, loans: 0.004994 }),
    from.imfBopIncome.at(
      {
        all: 'IMF BOP, SAU, DB_T, _T_F_D4P, US dollars, 2025',
        direct: 'IMF BOP, SAU, DB_T, D_F_D4P, US dollars, 2025',
        shares: 'IMF BOP, SAU, DB_T, P_F5_D4S, US dollars, 2025',
        bonds: 'IMF BOP, SAU, DB_T, P_F3_D41, US dollars, 2025',
        loans: 'IMF BOP, SAU, DB_T, O_F_D4P, US dollars, 2025',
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
  sellsMachines: measured(
    share(0.000422),
    from.eurostatFigaroIi.at(
      'naio_10_fcp_ii4; c_orig=SA; all c_dest but its own; ind_ava=J62_63+C26+C28; all ind_use; 2023',
      2023,
      note.machineExportShare2,
    ),
    method.machineExportShare,
  ),
  ownsIn: estimated(
    share({ own: 0, USD: 0.3979, EUR: 0.2918, other: 0.3104 }),
    method.currencySharesFilled,
    from.imfIipSplit.at(
      'IMF IIP, SAU, A_P, by kind, 2025; currencies of each kind from the sources in the note',
      2025,
      {
        own: "Whole companies 16%: the money of the countries they are in, as those report it, 2025; shares 27%: the money of the countries they are in, 2025; bonds 5%: the middle of similar countries; loans and deposits 24%: the middle of similar countries; reserves 29%: the world's mix, with 9% gold as other. This is its own money",
        rest: "Whole companies 16%: the money of the countries they are in, as those report it, 2025; shares 27%: the money of the countries they are in, 2025; bonds 5%: the middle of similar countries; loans and deposits 24%: the middle of similar countries; reserves 29%: the world's mix, with 9% gold as other",
      },
    ),
  ),
  owesIn: estimated(
    share({ own: 0.6178, USD: 0.2746, EUR: 0.07448, other: 0.03315 }),
    method.currencySharesFilled,
    from.imfIipSplit.at(
      'IMF IIP, SAU, L_P, by kind, 2025; currencies of each kind from the sources in the note',
      2025,
      {
        own: 'Shares and stakes 45%: its own money, in which they are priced; bonds and loans 55%: own money filled, the rest as in the middle of similar countries. This is its own money',
        rest: 'Shares and stakes 45%: its own money, in which they are priced; bonds and loans 55%: own money filled, the rest as in the middle of similar countries',
      },
    ),
  ),
} satisfies Partial<Country['abroad']>;

export const crime = {
  murders: measured(
    per100k(0.935),
    from.wbWdiHomicide.at('World Bank WDI indicator VC.IHR.PSRC.P5', 2019, note.homicideRate3),
  ),
  thefts: estimated(
    per100k(1017.1),
    method.gapMedianPeers,
    from.eurostatCrimOffCat.at(
      'median of 27 countries with the same income level: BEL BGR CZE DNK DEU IRL GRC ESP FRA HRV CYP LVA LTU LUX MLT NLD AUT POL PRT ROU SVN SVK FIN SWE ISL LIE CHE',
      2024,
      note.theftRate9,
    ),
  ),
} satisfies Partial<Country['crime']>;
