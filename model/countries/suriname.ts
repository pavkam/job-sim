import { countryModel } from '../kit/country';
import { estimatedBy, withRest } from '../kit/estimate';
import { joined, words } from '../kit/number';
import * as method from '../methods';
import { stillCurrency } from '../money/currency';
import * as note from '../notes';
import * as by from '../series';
import * as from from '../sources';
import * as table from '../tables';
import { normalTaxation } from '../taxation/normal';
import { worldSupply } from '../work/supply';

export const suriname = countryModel({
  name: 'Suriname',
  code: 'SUR',
  region: 'Americas',
  incomeLevel: 'Upper-middle income',

  // Who lives there

  population: {
    size: by.population.size.of(639_850, 2025),
    ages: by.population.ages.of(
      { '0_14': 0.2533734469, '15_64': 0.6647136048, '65_plus': 0.08191294835 },
      2025,
    ),
    yearsOfLife: by.population.yearsOfLife.of(73.757, 2024),
    middleAgeOfAdults: by.population.middleAgeOfAdults.of(40.9, 2026),
    yearsLeftAtMiddleAge: by.population.yearsLeftAtMiddleAge.of(36.2, 2026, {
      note: 'At the age of 40.9, if people of each age go on dying as often as now',
    }),
    deathsOfWorkingAge: estimatedBy(method.workingAgeDeathsFromAdultMortality),
    suicides: by.population.suicides.of(22.26, 2021),
    beliefs: by.population.beliefs.of(
      { other: 0.067, christian: 0.496, hindu: 0.223, muslim: 0.138, unaffiliated: 0.075 },
      2012,
      {
        at: 'The World Factbook, edition of January 2026, south-america/ns, People and Society: Religions',
        note: "The Factbook lists: Protestant 23.6% (includes Evangelical 11.2%, Moravian 11.2%, Reformed 0.7%, Lutheran 0.5%), Hindu 22.3%, Roman Catholic 21.6%, Muslim 13.8%, other Christian 3.2%, Winti 1.8%, Jehovah's Witness 1.2%, other 1.7%, none 7.5%, unspecified 3.2% (2012 est.). We add up the groups it names into seven.",
      },
    ),
    cameFrom: by.population.cameFrom.of(
      { BRA: 0.1165, CHN: 0.1139, GUY: 0.2836, NLD: 0.0727 },
      2024,
    ),
    netMigration: by.population.netMigration.of(-0.00121, 2024),
  },

  // Work and pay

  work: {
    force: by.work.force.of(262_032, 2025),
    employed: by.work.employed.of(242_001, 2025),
    unemployed: by.work.unemployed.of(0.076445, 2025),
    outForAYear: by.work.outForAYear.of(0.45215, 2022, {
      at: 'UNE_TUNE_SEX_AGE_DUR_NB_A; sex=SEX_T; DUR_AGGREGATE_MGE12 / the sum of all durations given; survey BB:15691',
      note: 'Unemployed for 12 months or more, divided by all unemployed whose duration is known, national labour-force survey. The duration is unknown for 39% of them.',
    }),
    findWorkInAMonth: estimatedBy(method.jobFindingFromLongTerm),
    takePart: by.work.takePart.of(0.5485, 2025),
    forTheState: by.work.forTheState.workSurveys.of(0.273146, 2022, {
      at: 'EMP_TEMP_SEX_AGE_INS_NB_A; sex=SEX_T; survey BB:15691',
    }),
    selfEmployed: by.work.selfEmployed.of(0.230908, 2025),
    informal: by.work.informal.of(0.55598, 2022, {
      at: 'EMP_NIFL_SEX_RT_A; sex=SEX_T; survey BB:15691',
    }),
    informalOutsideFarms: by.work.informalOutsideFarms.of(0.5451, 2022, {
      at: 'SDG_0831_SEX_ECO_RT_A; sex=SEX_T; classif1=ECO_SECTOR_NAG; survey BB:15691',
    }),
    averagePay: estimatedBy(method.averagePayFromCostRatio),
    readyForAi: by.work.readyForAi.of(0.418, 2023),
    groups: estimatedBy(method.groupSplitOwn),
    payOfGroups: estimatedBy(method.payByGroup),
    payMedian: by.work.payMedian.of(0.7663, 2022, {
      at: 'EAR_EMTM_SEX_NB_A / EAR_EMTA_SEX_NB_A; SEX_T; survey BB:15691',
    }),
    bestPaidTenthFrom: estimatedBy(method.payTopTenth),
    paySpreadWithin: estimatedBy(method.paySpreadWithin),
    payOfTenths: by.work.payOfTenths.of(
      {
        d1: 0.01045,
        d2: 0.025,
        d3: 0.03916,
        d4: 0.05336,
        d5: 0.06764,
        d6: 0.08405,
        d7: 0.1045,
        d8: 0.1297,
        d9: 0.1691,
        d10: 0.3171,
      },
      2025,
      {
        at: words(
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
          ' status I',
        ),
        note: note.payShareByBand2,
      },
    ),
    bornAbroad: by.work.bornAbroad.of(0.0348, 2022, {
      at: 'ILOSTAT EMP_TEMP_SEX_OCU_CBR_NB_A, 2022, survey BB:15691, OCU_ISCO08_TOTAL, CBR_BIR_FOREIGN / CBR_BIR_TOTAL',
    }),
    withoutCitizenship: estimatedBy(method.migrantsFill),
    bornAbroadByGroup: estimatedBy(method.migrantsByGroup),
    withoutCitizenshipByGroup: estimatedBy(method.migrantsFill),
    ageWithoutCitizenship: estimatedBy(method.noncitizenAge),
    lowestPay: estimatedBy(method.minimumToMiddle),
    fullTimeHours: estimatedBy(method.fullTimeHoursFill),
    workplaces: withRest(
      by.work.workplaces.iloWorkplaceSize.of({ large: 0.2156 }, 2022, {
        at: 'EMP_TEMP_SEX_ECO_EST_NB, BB:15691, making, building, mines and power, and market services, 2022',
        note: 'Workers by the size of their workplace, outside farming and government. A branch of a large company can be small. Reported counts are 43,355 in places with 1–4 people, 59,651 with 5–49 and 28,307 with 50 or more. Only the large share is observed. We allocate 40.15% of the middle group to 5–9, the median of 77 surveys. Allocating none or all puts the 1–9 share between 33.02% and 78.44%, and 10–49 between 0% and 45.43%. We exclude 6,558 with unknown size. The shares cover 131,313 with a known size. ILO flags 50 or more in construction as unreliable (U). In mining and utilities the total differs from the counts shown by 474 people and the unknown group is blank. We leave that difference unassigned.',
      }),
      estimatedBy(method.workplaceSizeSplit),
    ),
    payWhereTheyCameFrom: estimatedBy(method.migrantsHome),
    workWhereTheyCameFrom: estimatedBy(method.migrantsHome),
    yearsInTheJob: estimatedBy(method.fillMedian),
  },

  jobs: {
    workers: withRest(
      joined(
        by.jobs.workers.of({ doctors: 0.003521 }, 2023),
        by.jobs.workers.of({ primary_teach: 0.024364 }, 2021, {
          at: 'SE.PRM.TCHR 2021 + SE.PRE.TCHR 2019 Teachers in primary and pre-primary education (number, World Bank WDI from UNESCO)',
          note: 'The newest count of each, from two different years: 5,068 primary teachers in 2021 and 828 pre-primary teachers in 2019, divided by all workers. The year of this record is the newer one. Teaching assistants and private-school teachers are counted differently between countries.',
        }),
      ),
      estimatedBy(method.occupationSplitOwn, method.detailPublishedNurses, method.detailSplitUs),
    ),
    pay: estimatedBy(method.payByOccupationUsSpread, method.healthPayRelation),
    hours: estimatedBy(method.hoursFill),
    byIsco: by.jobs.byIsco.of(
      {
        '1': 8597,
        '2': 35_713,
        '3': 20_434,
        '4': 27_364,
        '5': 56_116,
        '7': 14_141,
        '8': 12_658,
        '96': 66_977,
      },
      2025,
    ),
    informalByIsco: by.jobs.informalByIsco.of(
      {
        '1': 0.2092,
        '2': 0.2245,
        '3': 0.3648,
        '4': 0.3111,
        '5': 0.5561,
        '6': 0.7992,
        '7': 0.7984,
        '8': 0.635,
        '9': 0.677,
      },
      2022,
      {
        at: 'EES_TEES_SEX_IFL_OCU_NB_A, SUR, BB:15691, both sexes, informal over all, ISCO-08 major groups',
      },
    ),
    stateByIsic: by.jobs.stateByIsic.of(
      {
        A: 0.1272,
        C: 0.056,
        E: 0.2542,
        G: 0,
        H: 0.1732,
        N: 0.435,
        O: 0.6775,
        P: 0.8246,
        Q: 0.3972,
        T: 0,
      },
      2022,
      {
        at: 'EMP_TEMP_SEX_ECO_INS_NB_A, SUR, BB:15691, both sexes, public over all, ISIC rev. 4 sections',
      },
    ),
    byIsic: table.jobs.byIsic.SUR,
    payShare: estimatedBy(method.payShareByGroup),
    gdpShare: estimatedBy(method.gdpShareByGroup),
    spendingShare: estimatedBy(method.consumptionShareByGroup),
    investmentShare: estimatedBy(method.investmentShareByGroup),
    incomeFrom: estimatedBy(method.incomeSourceByGroup),
  },

  // Who loses a job, and who leaves work

  jobLoss: {
    benefit: estimatedBy(method.fillMedian),
    benefitMonths: estimatedBy(method.fillMedian),
    benefitReaches: by.jobLoss.benefitReaches.of(0, 2019, {
      note: 'Zero means no unemployment benefit scheme or none paying out, as reported to ILO. ILO also has 2021 (0.0%), a pandemic year, not used',
    }),
    assistance: estimatedBy(method.assistancePoorestPeers),
    assistanceReaches: estimatedBy(method.assistanceCoverage),
    haveARight: estimatedBy(method.benefitRightAfterJobLoss),
    notice: by.jobLoss.notice.of({ y1: 0, y5: 0, y10: 0 }, 2019, {
      at: words(
        'Panel 2003-2019, EW2020, Suriname, Notice period for redundancy dismissal, ',
        { y1: '1 year', y5: '5 years', y10: '10 years' },
        ' of tenure: 0 weeks',
      ),
    }),
    severance: by.jobLoss.severance.of({ y1: 0.923, y5: 1.154, y10: 4 }, 2019, {
      at: words(
        'Panel 2003-2019, EW2020, Suriname, Severance pay for redundancy dismissal, ',
        { y1: '1 year of tenure: 4', y5: '5 years of tenure: 5', y10: '10 years of tenure: 17.33' },
        ' weeks',
      ),
    }),
    temporary: by.jobLoss.temporary.ilostatContracts.of(0.4368, 2016, {
      at: 'EES_TEES_SEX_IND_JBC_NB_A, survey BB:15691, 2016: 15.255 with an end date, 19.672 without, thousand',
    }),
    temporaryByGroup: estimatedBy(method.temporaryByBranch),
    temporaryLasts: estimatedBy(method.fillMedian),
    shortTimeMonths: estimatedBy(method.lawNotRead),
  },

  leavingWork: {
    pensionAge: estimatedBy(method.pensionAgeFill),
    pension: estimatedBy(method.fillMedian),
    pensionReaches: by.leavingWork.pensionReaches.of(1, 2020),
    disabilityReaches: by.leavingWork.disabilityReaches.of(0.633, 2021),
    retireEarly: estimatedBy(method.earlyExitAgeMix),
    retireEarlyYears: estimatedBy(method.earlyExitYears),
    leaveIll: estimatedBy(method.earlyExitAgeMix),
    leaveIllYears: estimatedBy(method.earlyExitYears),
  },

  // The state

  state: {
    income: by.state.income.oecdTaxes.of(0.210434, 2025, {
      at: 'OECD Global Revenue Statistics (DF_RSGLOBAL), sector S1311, 2024, 19.16% of GDP; over IMF WoRLD revenue G1 2024 (26.77% of GDP): 71.6% of the state income; times the state income of the WEO, 29.41% of GDP (2025)',
      note: note.taxRevenue2,
    }),
    spends: by.state.spends.imfOutlook.of(0.37754559, 2025),
    onWelfare: estimatedBy(method.fillMedian),
    onUnemployment: estimatedBy(method.unemploymentSpending),
    onHealth: by.state.onHealth.of(0.033523376, 2023),
    onPolice: estimatedBy(method.fillMedian),
    onPrisons: estimatedBy(method.fillMedian),
    balance: by.state.balance.imfOutlook.of(-0.08349296, 2025),
    debt: by.state.debt.imfOutlook.of(0.96869836, 2025),
    debtHeldAbroad: by.state.debtHeldAbroad.wbQpsd.of(0.839432, 2026, {
      at: 'World Bank Quarterly Public Sector Debt, DP.DOD.DECX.CR.CG.CD / (DP.DOD.DECX.CR.CG.CD + DP.DOD.DECD.CR.CG.CD), central government, 2026Q2',
      note: note.publicDebtHeldAbroad2,
    }),
    interestPaid: by.state.interestPaid.imfOutlook.of(0.039155, 2025, {
      note: 'Interest bill 3.8% of GDP over gross debt, general government, after the interest the state receives. The World Bank has no interest payments for this country since 2019 to compare it with',
    }),
    yearsUntilRepaid: estimatedBy(method.fillMedian),
    trusted: estimatedBy(method.gapMedianPeers),
    assetsAbroad: by.state.assetsAbroad.of(0.1743, 2025, {
      at: 'IMF IIP, assets, SUR, 2025: O_FL1_S13 + P_F5_S13_MV',
      note: 'End of 2025. loans and deposits 0.8, shares 0.0 billion dollars. Not reported: bonds, so the whole may be larger. A fund that the country counts outside the state is not in it, nor are the reserves of the central bank.',
    }),
    stateOwesTo: estimatedBy(method.debtHoldersFill),
    invests: estimatedBy(method.fillMedian),
    stateOwesIn: by.state.stateOwesIn.wbPublicDebtCurrency.of(
      { other: 0.86419, own: 0.13581 },
      2026,
      {
        at: 'Quarterly Public Sector Debt, DP.DOD.DECN.CR.CG.CD and DP.DOD.DECF.CR.CG.CD, 2026Q2',
        note: words(
          '',
          { other: 'All foreign money together: the source does not split it. Debt', own: 'Debt' },
          ' of the central government only.',
        ),
      },
    ),
  },

  taxation: normalTaxation.adjusted({
    brings: by.taxation.brings.oecdTaxes.of(
      {
        other: 0.00817168,
        consumption: 0.0686383,
        income: 0.0355675,
        profit: 0.0576237,
        property: 0.000101064,
        social: 0,
        trade: 0.0403315,
      },
      2025,
      {
        at: words(
          'OECD Global Revenue Statistics (DF_RSGLOBAL), sector S1311, 2024, 19.16% of GDP; this kind is ',
          {
            other: '3.9%',
            consumption: '32.6%',
            income: '16.9%',
            profit: '27.4%',
            trade: '19.2%',
            rest: '0.0%',
          },
          ' of the taxes, applied to tax_revenue',
        ),
        note: {
          other:
            'Income tax without a known payer: 946.7 million SRD in 2024 for the central government, published by the OECD under heading 1300. That is 3.37% of all taxes, by our calculation. Nobody says whether people or companies paid it, so it stays here',
          rest: '',
        },
      },
    ),
  }),

  // Money and banks

  currency: stillCurrency({
    name: 'Surinamese dollar',
    bank: {},
    seen: from.imfAr2026.at(
      'Appendix II.9, pp. 19-23: Suriname, row "Floating", column "Monetary aggregate target"',
      2026,
      note.monetaryRegime,
    ),
  }),

  money: {
    arrangement: by.money.arrangement.of({ floating: 1 }, 2026, {
      at: 'Appendix II.9, pp. 19-23: Suriname, row "Floating", column "Monetary aggregate target"',
    }),
    steeredAgainst: by.money.steeredAgainst.of({ none: 1 }, 2026, {
      at: 'Appendix II.9, pp. 19-23: Suriname, row "Floating", column "Monetary aggregate target"',
      note: note.managedAgainst3,
    }),
    bankSteers: by.money.bankSteers.of({ money: 1 }, 2026, {
      at: 'Appendix II.9, pp. 19-23: Suriname, row "Floating", column "Monetary aggregate target"',
    }),
    inflationThisYear: by.money.inflationThisYear.of(0.10539, 2026, {
      note: 'From December to December: 12.4%',
    }),
  },

  banks: {
    paysTimeSavers: by.banks.paysTimeSavers.wbDepositRate.of(0.0669, 2025),
    capital: estimatedBy(method.banksFill),
    capitalForRisk: estimatedBy(method.banksFill),
    badLoans: estimatedBy(method.fillMedian),
    officeLoans: estimatedBy(method.officeLoansFromBankCredit),
    officesEmpty: estimatedBy(method.officeVacancyNatural),
    countryOwesBanksAbroad: by.banks.countryOwesBanksAbroad.of(506_500_000, 2025, {
      at: 'WS_LBS_D_PUB, 2025-Q4, stocks, claims, loans and deposits (G), all reporting countries (5A), counterparty SR',
    }),
    countryOwesAbroadWithinAYear: by.banks.countryOwesAbroadWithinAYear.wbQeds.of(0.1185, 2025),
  },

  // Trade, and what is owned abroad

  abroad: {
    inWhatHouseholdsBuy: estimatedBy(method.fillMedian),
    fuel: by.abroad.fuel.of(-0.054, 2025, {
      note: 'Exports of fuel 0.0% of GDP, imports 5.4%. Positive: the country loses when the price falls.',
    }),
    metals: by.abroad.metals.of(0.0007, 2025, {
      note: 'Exports of ores and metals 0.4% of GDP, imports 0.4%. Positive: the country loses when the price falls.',
    }),
    food: by.abroad.food.of(-0.0513, 2025, {
      note: 'Exports of food 1.7% of GDP, imports 6.8%. Positive: the country loses when the price falls.',
    }),
    visitorsSpend: by.abroad.visitorsSpend.of(0.00690002, 2025),
    travellersSpend: by.abroad.travellersSpend.of(0.0192695, 2025),
    sentHome: by.abroad.sentHome.of(0.0371171, 2025),
    sentAway: by.abroad.sentAway.of(0.0224211, 2025),
    exportsBilledIn: by.abroad.exportsBilledIn.of(
      { other: 0.0001016, EUR: 0.006969, own: 0.0001028, USD: 0.9928 },
      2023,
    ),
    importsBilledIn: by.abroad.importsBilledIn.of(
      { other: 0.008289, EUR: 0.138, own: 0, USD: 0.8537 },
      2023,
    ),
    soldAtWorldPrice: by.abroad.soldAtWorldPrice.of(
      { food: 0.0351, fuel: 0.042, metals: 0.0134 },
      2024,
      {
        at: words(
          'World Bank ',
          { food: 'TX.VAL.FOOD.ZS.UN', fuel: 'TX.VAL.FUEL.ZS.UN', metals: 'TX.VAL.MMTL.ZS.UN' },
          ' x TX.VAL.MRCH.CD.WT / BX.GSR.GNFS.CD, mean of 2021, 2022, 2024',
        ),
      },
    ),
    boughtAtWorldPrice: by.abroad.boughtAtWorldPrice.of(
      { food: 0.0796, fuel: 0.063, metals: 0.0036 },
      2025,
    ),
    countryOwnsAbroad: by.abroad.countryOwnsAbroad.imfIipKinds.of(
      {
        all: 1.063,
        bonds: 0.1132,
        direct: 0.04286,
        loans: 0.5645,
        reserves: 0.341,
        shares: 0.001616,
      },
      2025,
      {
        at: words(
          'IMF IIP, SUR, A_P, ',
          {
            all: 'IIP,',
            bonds: 'P_F3_MV,',
            direct: 'D,',
            loans: 'O,',
            reserves: 'R,',
            shares: 'P_F5_MV,',
          },
          ' US dollars, 2025',
        ),
      },
    ),
    countryOwesAbroad: by.abroad.countryOwesAbroad.of(
      { all: 2.463, bonds: 0.4134, direct: 1.375, loans: 0.6752 },
      2025,
      {
        at: words(
          'IMF IIP, SUR, L_P, ',
          { all: 'IIP,', bonds: 'P_F3_MV,', direct: 'D,', loans: 'O,' },
          ' US dollars, 2025',
        ),
      },
    ),
    earns: by.abroad.earns.of(
      { all: 0.01302, bonds: 0.001021, direct: 0, loans: 0.01199, reserves: 0, shares: 0 },
      2025,
    ),
    pays: by.abroad.pays.of(
      { all: 0.07689, bonds: 0.01959, direct: 0.03858, loans: 0.01871, shares: 0 },
      2025,
    ),
    rateOfOtherBanks: estimatedBy(method.policyRateAbroad),
    stateDebtAbroadIn: by.abroad.stateDebtAbroadIn.of(
      { other: 0.08009, EUR: 0.0242, USD: 0.8957 },
      2025,
    ),
    countryOwnsAbroadIn: estimatedBy(method.currencySharesFilled),
    countryOwesAbroadIn: estimatedBy(method.currencySharesFilled),
    agreements: joined(
      by.abroad.agreements.ecTradeAgreements.of({ eu_cariforum_states: 2008 }, 2026, {
        note: note.inTradeAgreement7,
      }),
      by.abroad.agreements.ukPreferentialTariffs.of({ uk_cariforum_states: 2021 }, 2026, {
        note: note.inTradeAgreement53,
      }),
    ),
  },

  links: {
    sellsTo: table.links.sellsTo.SUR,
    ownsCompaniesIn: joined(
      by.links.ownsCompaniesIn.imfDip.of({ other: 9_997_000 }, 2025, {
        at: 'IMF DIP, reported by partners, INWD_D_NETLA_FALL_ALL, counterpart SUR, sum of 64 small pairs',
        note: 'All pairs come to 0.6 billion dollars, and the total of direct investment abroad in the record by kind to 0.2 billion dollars (2025), a difference of 0.4 billion dollars. Two things make that total larger: it leaves in the loans that companies abroad gave to their owners here, which this table takes off, and some countries value companies there at market prices and here by the books, as the USA does.',
      }),
      by.links.ownsCompaniesIn.imfDipMeasured.of({ MEX: 24_030_000, NLD: 525_200_000 }, 2025, {
        note: words('SUR does not report, so this is what ', {
          MEX: 'MEX reports.',
          NLD: 'NLD reports. Many companies there only pass the money on to other countries.',
        }),
      }),
    ),
  },

  // What the country makes

  economy: {
    gdp: by.economy.gdp.worldBank.of(4_745_177_947, 2025),
    gdpAtHomePrices: by.economy.gdpAtHomePrices.of(14_711_547_500, 2025),
    growth: by.economy.growth.of(0.04009757755, 2025),
    usualGrowth: by.economy.usualGrowth.of(0.03155, 2031, {
      note: 'Middle of the last three years of the forecast: 43.0, 3.2, 3.0%',
    }),
    usualRiseOfPrices: by.economy.usualRiseOfPrices.of(-0.00553, 2031, {
      note: 'Middle of the last three years of the forecast: 1.7, -0.8, -0.6%',
    }),
    inflation: by.economy.inflation.of(0.09205468188, 2025),
    inflationExpected: by.economy.inflationExpected.of(0.0729157, 2031, {
      note: 'Yearly projections: 2026 10.5%, 2027 12.4%, 2028 6.0%, 2029 5.0%, 2030 5.0%, 2031 5.0%',
    }),
    inflationByYear: joined(
      by.economy.inflationByYear.of({ '2026': 0.10539 }, 2026, {
        note: note.inflationExpectedByYear,
      }),
      by.economy.inflationByYear.of({ '2027': 0.12425 }, 2027),
      by.economy.inflationByYear.of({ '2028': 0.060348 }, 2028),
      by.economy.inflationByYear.of({ '2029': 0.05 }, 2029),
      by.economy.inflationByYear.of({ '2030': 0.05 }, 2030),
      by.economy.inflationByYear.of({ '2031': 0.05 }, 2031),
    ),
    householdsBuy: by.economy.householdsBuy.unSnaMainAggregates.of(0.51536, 2024),
    investment: by.economy.investment.unSnaMainAggregates.of(0.296885, 2024),
    stateBuys: by.economy.stateBuys.unSnaMainAggregates.of(0.137872, 2024),
    exports: by.economy.exports.unSnaMainAggregates.of(0.627367, 2024),
    imports: by.economy.imports.unSnaMainAggregates.of(0.577484, 2024),
    goesToWorkers: by.economy.goesToWorkers.of(0.49918, 2025),
    capitalPerGdp: by.economy.capitalPerGdp.of(5.5727, 2023),
    wearOfCapital: by.economy.wearOfCapital.of(0.0818, 2023),
    wearsOutWithoutHomes: estimatedBy(method.wearWithoutHomes),
    homes: estimatedBy(method.banksFill),
    wearOfHomes: estimatedBy(method.banksFill),
    resourceRents: by.economy.resourceRents.of(0.0959, 2021),
    slumpsLast: estimatedBy(method.slumpMonths),
    miningIsFuel: estimatedBy(method.miningFuelShareRents),
    miningIsTheStates: estimatedBy(method.miningStateShare),
  },

  industries: {
    valueAdded: withRest(
      by.industries.valueAdded.undataAccounts.of(
        {
          agri: 0.067701,
          mining: 0.048315,
          utilities: 0.017615,
          construction: 0.086295,
          info_comms: 0.023812,
          real_estate: 0.022599,
          public_admin: 0.040021,
          education: 0.017208,
        },
        2024,
        {
          at: words(
            'UNdata, National Accounts Official Country Data, Table 2.4, series 1000, ISIC rev. 4 ',
            {
              agri: 'A',
              mining: 'B',
              utilities: 'D+E',
              construction: 'F',
              info_comms: 'J',
              real_estate: 'L',
              public_admin: 'O',
              education: 'P',
            },
            ' over B.1*g, 2024',
          ),
        },
      ),
      estimatedBy(method.sectorAccounts),
    ),
    paysEmployees: estimatedBy(method.fillMedian),
    workForThemselves: withRest(
      table.industries.workForThemselves.SUR,
      estimatedBy(method.kindPayGroup, method.fillMedian),
    ),
    workers: estimatedBy(method.sectorSplitOwn, method.missingIndustryWorkers),
    soldToHouseholds: estimatedBy(method.fillMedian),
    soldAbroad: estimatedBy(method.fillMedian, method.miningExportShare),
    groups: estimatedBy(method.groupBySectorCluster),
    buildsFor: estimatedBy(method.constructionShareFill),
    capital: estimatedBy(method.capitalFill),
    /** Nobody publishes what its industries buy from each other, so it has the table of the world. */
    buysFrom: worldSupply,
  },

  companies: {
    debt: by.companies.debt.of(0.2703, 2024),
    bankLoans: estimatedBy(method.bankLoansCompaniesCredit),
    loanRate: by.companies.loanRate.wbLendingRate.of(0.145, 2025),
    cash: estimatedBy(method.banksFill),
    profitsOwnedAbroad: by.companies.profitsOwnedAbroad.of(0, 2023, {
      at: 'IMF BOP, debit: D_F5_D4S (direct investment income on equity, with reinvested earnings) + P_F5_D4S (portfolio equity income) when reported for every year, 2021, 2022, 2023, -0.0181 of GDP (World Bank NY.GDP.MKTP.CD); over GDP times one minus the labour share (0.5008 of GDP)',
    }),
    profitsFromAbroad: by.companies.profitsFromAbroad.of(0, 2023),
    machinesFromAbroad: estimatedBy(method.machineImportFill),
    pricePerProfit: estimatedBy(method.fillMedian),
    safeReturn: estimatedBy(method.safeReturn),
    ownersAskForRisk: by.companies.ownersAskForRisk.of(0.139, 2026),
    lendersAskForRisk: estimatedBy(method.lendersAskRisk),
    lostToCrime: estimatedBy(method.gapMedianPeers),
    theftInsured: estimatedBy(method.gapMedianPeers),
    capital: estimatedBy(method.capitalFill),
    borrowed: estimatedBy(method.fillMedian),
    profitTax: estimatedBy(method.fillMedian),
    newCapitalTax: estimatedBy(method.newCapitalTaxFill),
    employersCloseBySize: estimatedBy(method.largeClosingElsewhere),
    staffInClosingBySize: estimatedBy(method.largeClosingElsewhere),
  },

  farms: {
    capitalPerWorker: estimatedBy(method.farmCapital),
    workers: by.farms.workers.of(
      { alone: 0.2573, employees: 0.5195, employers: 0.04793, helping: 0.1753 },
      2022,
      {
        at: 'EMP_TEMP_SEX_STE_ECO_NB, BB:15691, ECO_AGGREGATE_AGR, 2022',
        note: '4% had no clear status and are spread like the rest',
      },
    ),
  },

  // Households and homes

  households: {
    /** The survey asked what people spend. */
    surveyCounts: 'spending',
    income: by.households.income.of(
      {
        d1: 0.0221,
        d2: 0.0373,
        d3: 0.0503,
        d4: 0.0611,
        d5: 0.0708,
        d6: 0.0823,
        d7: 0.0985,
        d8: 0.1216,
        d9: 0.1552,
        d10: 0.3007,
      },
      2022,
      {
        at: words('PIP pip endpoint, survey SSLC 2022, welfare_type=consumption; ', {
          d1: 'decile1',
          d2: 'decile2',
          d3: 'decile3',
          d4: 'decile4',
          d5: 'decile5',
          d6: 'decile6',
          d7: 'decile7',
          d8: 'decile8',
          d9: 'decile9',
          d10: 'decile10',
        }),
      },
    ),
    inequality: by.households.inequality.of(0.3918, 2022, {
      at: 'PIP pip endpoint, survey SSLC 2022, welfare_type=consumption; gini',
    }),
    wealth: estimatedBy(method.fillMedian),
    spend: by.households.spend.incomeSurveys.of(
      {
        d1: 0.0221,
        d2: 0.0373,
        d3: 0.0503,
        d4: 0.0611,
        d5: 0.0708,
        d6: 0.0823,
        d7: 0.0985,
        d8: 0.1216,
        d9: 0.1552,
        d10: 0.3007,
      },
      2022,
      {
        at: words(
          'PIP pip endpoint, survey SSLC 2022, welfare_type=consumption; ',
          {
            d1: 'decile1',
            d2: 'decile2',
            d3: 'decile3',
            d4: 'decile4',
            d5: 'decile5',
            d6: 'decile6',
            d7: 'decile7',
            d8: 'decile8',
            d9: 'decile9',
            d10: 'decile10',
          },
          ' of consumption',
        ),
      },
    ),
    save: estimatedBy(method.fillMedian),
    payTaxes: estimatedBy(method.taxProgressivity),
    savingsLast: estimatedBy(method.gapMedianPeers),
    mortgages: estimatedBy(method.householdSplit),
    otherDebt: estimatedBy(method.householdSplit),
    shortOfMoney: estimatedBy(method.shortOfMoneyLink),
    shortOfMoneyOweHomeLoans: estimatedBy(method.shortOfMoneyLoans),
    shortOfMoneyOweOtherLoans: estimatedBy(method.shortOfMoneyLoans),
    shortOfMoneyIncome: estimatedBy(method.shortOfMoneyLoans),
    shortOfMoneySpending: estimatedBy(method.shortOfMoneyLoans),
    shortOfMoneyOwns: estimatedBy(method.shortOfMoneyLoans),
    becomesShortOfMoney: estimatedBy(method.becomesShortElsewhere),
    mortgagesUnpaid: estimatedBy(method.gapMedianPeers),
    eatOutCheaply: estimatedBy(method.eatingOutCheapFill),
    rent: estimatedBy(method.actualRentTotal),
    rentByIncome: estimatedBy(method.actualRentFilled),
    homes: estimatedBy(method.tenantsFilled),
    tenantsMove: estimatedBy(method.tenantsMovedFilled),
    runningRents: estimatedBy(method.rentRuleFilled),
    povertyLine: by.households.povertyLine.of(1583, 2025, {
      at: 'PIP pip endpoint, year 2025, fill_gaps, column spl: 8.696 international dollars of 2021 a day',
      note: '8.70 a day in international dollars of 2021. The newest survey is of 2022, and the World Bank carries it on to 2025. What one person lives on, after taxes and help from the state; pay is before tax, and one pay often feeds a family.',
    }),
    belowPovertyLine: by.households.belowPovertyLine.of(0.2166, 2025, {
      note: note.belowPovertyLine7,
    }),
    livesAs: by.households.livesAs.of(
      {
        alone: 0.06029,
        couple_children: 0.4069,
        couple: 0.09139,
        parent_alone: 0.04926,
        wider: 0.3922,
      },
      2016,
      {
        at: words(
          'GED_TWAP_HHT_NB, BB:15691, ',
          {
            alone: 'HHT_AGGREGATE_O,',
            couple_children: 'HHT_AGGREGATE_K,',
            couple: 'HHT_AGGREGATE_C,',
            parent_alone: 'HHT_AGGREGATE_L,',
            wider: 'HHT_AGGREGATE_E,',
          },
          ' 2016',
        ),
      },
    ),
    atWorkByHousehold: by.households.atWorkByHousehold.of(
      {
        men: {
          alone: 0.7722,
          couple_children: 0.9054,
          couple: 0.8632,
          parent_alone: 0.9126,
          wider: 0.7817,
        },
        women: {
          alone: 0.6177,
          couple_children: 0.5781,
          couple: 0.5021,
          parent_alone: 0.7055,
          wider: 0.5804,
        },
      },
      2016,
      {
        at: words(
          'GED_PEPR_SEX_HHT_CHL_RT, BB:15691, ',
          {
            'men.alone': 'SEX_M, HHT_AGGREGATE_O,',
            'men.couple_children': 'SEX_M, HHT_AGGREGATE_K,',
            'men.couple': 'SEX_M, HHT_AGGREGATE_C,',
            'men.parent_alone': 'SEX_M, HHT_AGGREGATE_L,',
            'men.wider': 'SEX_M, HHT_AGGREGATE_E,',
            'women.alone': 'SEX_F, HHT_AGGREGATE_O,',
            'women.couple_children': 'SEX_F, HHT_AGGREGATE_K,',
            'women.couple': 'SEX_F, HHT_AGGREGATE_C,',
            'women.parent_alone': 'SEX_F, HHT_AGGREGATE_L,',
            'women.wider': 'SEX_F, HHT_AGGREGATE_E,',
          },
          ' 2016',
        ),
      },
    ),
    otherEarner: estimatedBy(method.otherEarner),
    online: by.households.online.of(0.874, 2023),
    electricity: by.households.electricity.of(0.99, 2024),
  },

  homes: {
    tenure: estimatedBy(method.tenantsFilled),
    taxOfGdp: estimatedBy(method.homeTaxGdp),
  },

  baskets: {
    spending: estimatedBy(method.spendingShareFill),
    byIndustry: estimatedBy(method.spendingRatioFill),
    incomeFrom: estimatedBy(method.fillMedian),
  },

  // Crime

  crime: {
    murders: by.crime.murders.of(6.519, 2023),
    thefts: estimatedBy(method.gapMedianPeers),
  },
});
