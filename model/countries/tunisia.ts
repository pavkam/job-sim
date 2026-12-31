import { countryModel } from '../kit/country';
import { estimatedBy, withRest } from '../kit/estimate';
import { joined, measured, share, words } from '../kit/number';
import * as method from '../methods';
import { stillCurrency } from '../money/currency';
import * as note from '../notes';
import * as by from '../series';
import * as from from '../sources';
import * as table from '../tables';
import { normalTaxation } from '../taxation/normal';
import { worldSupply } from '../work/supply';

export const tunisia = countryModel({
  name: 'Tunisia',
  code: 'TUN',
  region: 'Africa',
  incomeLevel: 'Lower-middle income',

  // Who lives there

  population: {
    size: by.population.size.of(12_348_573, 2025),
    ages: by.population.ages.of(
      { '0_14': 0.2356086813, '15_64': 0.6650148159, '65_plus': 0.09937650286 },
      2025,
    ),
    births: by.population.births.of(0.01337, 2024),
    boysPerGirl: by.population.boysPerGirl.of(1.05, 2024),
    girlsLostInFirstYear: by.population.girlsLostInFirstYear.of(0.0091, 2024),
    boysLostInFirstYear: by.population.boysLostInFirstYear.of(0.0104, 2024),
    yearsOfLife: by.population.yearsOfLife.of(76.711, 2024),
    middleAgeOfAdults: by.population.middleAgeOfAdults.of(43.5, 2026),
    yearsLeftAtMiddleAge: by.population.yearsLeftAtMiddleAge.of(35.7, 2026, {
      note: 'At the age of 43.5, if people of each age go on dying as often as now',
    }),
    deathsOfWorkingAge: estimatedBy(method.workingAgeDeathsFromAdultMortality),
    suicides: by.population.suicides.of(1.84, 2021),
    beliefs: by.population.beliefs.of({ other: 0.005, muslim: 0.99 }, 2026, {
      at: 'The World Factbook, edition of January 2026, africa/ts, People and Society: Religions',
      note: "The Factbook lists: Muslim (official; Sunni) 99%, other (includes Christian, Jewish, Shia Muslim, and Baha'i) <1%. We add up the groups it names into seven. The Factbook gives no year for these shares; 2026 is the year of its last edition.",
    }),
    cameFrom: table.population.cameFrom.TUN,
    netMigration: by.population.netMigration.of(-0.00155, 2024),
  },

  // Work and pay

  work: {
    force: by.work.force.of(4_267_222, 2025),
    employed: by.work.employed.of(3_611_931, 2025),
    unemployed: by.work.unemployed.of(0.153564, 2025),
    outForAYear: by.work.outForAYear.of(0.639224, 2021, {
      at: 'UNE_TUNE_SEX_AGE_DUR_NB_A; sex=SEX_T; DUR_AGGREGATE_MGE12 / the sum of all durations given; survey BB:16926',
    }),
    findWorkInAMonth: estimatedBy(method.jobFindingFromLongTerm),
    takePart: by.work.takePart.of(0.45208, 2025),
    forTheState: by.work.forTheState.workSurveys.of(0.205857, 2021, {
      at: 'EMP_TEMP_SEX_AGE_INS_NB_A; sex=SEX_T; survey BB:16926',
    }),
    selfEmployed: by.work.selfEmployed.of(0.193509, 2025),
    informal: by.work.informal.of(0.36899, 2019, {
      at: 'EMP_NIFL_SEX_RT_A; sex=SEX_T; survey BA:743',
    }),
    informalOutsideFarms: by.work.informalOutsideFarms.of(0.30296, 2019, {
      at: 'SDG_0831_SEX_ECO_RT_A; sex=SEX_T; classif1=ECO_SECTOR_NAG; survey BA:743',
    }),
    averagePay: estimatedBy(method.averagePayFromCostRatio),
    readyForAi: by.work.readyForAi.of(0.465, 2023),
    groups: estimatedBy(method.groupSplitOwn),
    payOfGroups: estimatedBy(method.payByGroup),
    payMedian: by.work.payMedian.of(0.8112, 2019, {
      at: 'EAR_EMTM_SEX_NB_A / EAR_EMTA_SEX_NB_A; SEX_T; survey BA:743',
    }),
    bestPaidTenthFrom: estimatedBy(method.payTopTenth),
    paySpreadWithin: estimatedBy(method.paySpreadWithin),
    payOfTenths: by.work.payOfTenths.of(
      {
        d1: 0.01388,
        d2: 0.03019,
        d3: 0.04894,
        d4: 0.06601,
        d5: 0.08018,
        d6: 0.09305,
        d7: 0.1098,
        d8: 0.1317,
        d9: 0.168,
        d10: 0.2583,
      },
      2025,
    ),
    bornAbroad: estimatedBy(method.migrantsFill),
    withoutCitizenship: estimatedBy(method.migrantsFill),
    bornAbroadByGroup: estimatedBy(method.migrantsFill),
    withoutCitizenshipByGroup: estimatedBy(method.migrantsFill),
    ageWithoutCitizenship: estimatedBy(method.noncitizenAge),
    lowestPay: estimatedBy(method.minimumToMiddle),
    fullTimeHours: estimatedBy(method.fullTimeHoursByBands),
    agreementsCover: by.work.agreementsCover.ilostatAgreements.of(0.629, 2019, {
      at: 'ILR_CBCT_NOC_RT_A (FX:1724), 2019',
    }),
    workplaces: by.work.workplaces.iloWorkplaceSize.of(
      { large: 0.2761, middle: 0.153, small: 0.5709 },
      2019,
      {
        at: 'EMP_TEMP_SEX_ECO_EST_NB, BA:743, making, building, mines and power, and market services, 2019',
        note: 'Everyone at work, by the size of the place where they work, so a branch of a large company can count as small. Without farms and the state. 15% did not know the size and are left out',
      },
    ),
    payWhereTheyCameFrom: estimatedBy(method.migrantsHome),
    workWhereTheyCameFrom: estimatedBy(method.migrantsHome),
  },

  jobs: {
    workers: withRest(
      by.jobs.workers.of({ primary_teach: 0.027978 }, 2023, {
        at: 'SE.PRM.TCHR 2023 + SE.PRE.TCHR 2016 Teachers in primary and pre-primary education (number, World Bank WDI from UNESCO)',
        note: 'The newest count of each, from two different years: 84,596 primary teachers in 2023 and 16,458 pre-primary teachers in 2016, divided by all workers. The year of this record is the newer one. Teaching assistants and private-school teachers are counted differently between countries.',
      }),
      estimatedBy(
        method.occupationSplitOwn,
        method.detailPublishedLowered,
        method.detailPublishedNurses,
        method.detailSplitUs,
      ),
    ),
    pay: estimatedBy(method.payByOccupationUsSpread, method.healthPayRelation),
    hours: withRest(table.jobs.hours.TUN, estimatedBy(method.hoursOfGroup, method.hoursFill)),
    byIsco: by.jobs.byIsco.of(
      {
        '1': 141_463,
        '2': 375_663,
        '3': 197_355,
        '4': 148_915,
        '5': 645_653,
        '7': 558_118,
        '8': 502_462,
        '96': 1_042_304,
      },
      2025,
    ),
    informalByIsco: by.jobs.informalByIsco.of(
      {
        '1': 0.0282,
        '2': 0.0735,
        '3': 0.0971,
        '4': 0.1054,
        '5': 0.3082,
        '6': 0.6787,
        '7': 0.4799,
        '8': 0.1636,
        '9': 0.5525,
      },
      2019,
      {
        at: 'EES_TEES_SEX_IFL_OCU_NB_A, TUN, BA:743, both sexes, informal over all, ISCO-08 major groups',
      },
    ),
    stateByIsic: table.jobs.stateByIsic.TUN,
    byIsic: table.jobs.byIsic.TUN,
    payShare: estimatedBy(method.payShareByGroup),
    gdpShare: estimatedBy(method.gdpShareByGroup),
    spendingShare: estimatedBy(method.consumptionShareByGroup),
    investmentShare: estimatedBy(method.investmentShareByGroup),
    incomeFrom: estimatedBy(method.incomeSourceByGroup),
  },

  // Who loses a job, and who leaves work

  jobLoss: {
    benefit: estimatedBy(method.benefitLaws),
    benefitMonths: estimatedBy(method.benefitLaws),
    benefitReaches: by.jobLoss.benefitReaches.of(0.03, 2019, { note: '' }),
    assistance: estimatedBy(method.assistancePoorestPeers),
    assistanceReaches: estimatedBy(method.assistanceCoverage),
    haveARight: estimatedBy(method.benefitRightAfterJobLoss),
    benefitSteps: withRest(
      measured(
        share({ m13: 0 }),
        from.benefitLawTun.at(
          '"représente le montant du dernier salaire perçu dans la limite du SMIG, et est versée pendant 12 mois maximum"',
          2019,
          'The last pay, but never more than the minimum wage, which decides at average pay. Both of 2019, the newest pay at the ILO. Only when a company closes or cuts jobs for economic reasons. The same at five years',
        ),
        method.benefitLaws,
      ),
      estimatedBy(method.benefitLaws),
    ),
    notice: by.jobLoss.notice.of({ y1: 1, y5: 1, y10: 1 }, 2019),
    severance: by.jobLoss.severance.of({ y1: 0.989, y5: 4.945, y10: 6 }, 2019, {
      at: words(
        'Panel 2003-2019, EW2020, Tunisia, Severance pay for redundancy dismissal, ',
        {
          y1: '1 year of tenure: 4.29',
          y5: '5 years of tenure: 21.43',
          y10: '10 years of tenure: 26',
        },
        ' weeks',
      ),
    }),
    temporary: by.jobLoss.temporary.ilostatContracts.of(0.3438, 2021, {
      at: 'EES_TEES_SEX_IND_JBC_NB_A, survey BB:16926, 2021: 1046.746 with an end date, 1997.787 without, thousand',
    }),
    temporaryByGroup: estimatedBy(method.temporaryByBranch),
    temporaryLasts: estimatedBy(method.fillMedian),
    shortTimeMonths: estimatedBy(method.lawNotRead),
  },

  leavingWork: {
    pensionAge: estimatedBy(method.pensionAgeFill),
    pension: estimatedBy(method.fillMedian),
    pensionReaches: by.leavingWork.pensionReaches.of(1, 2021),
    disabilityReaches: by.leavingWork.disabilityReaches.of(0.124, 2021),
    retireEarly: estimatedBy(method.earlyExitAgeMix),
    retireEarlyYears: estimatedBy(method.earlyExitYears),
    leaveIll: estimatedBy(method.earlyExitAgeMix),
    leaveIllYears: estimatedBy(method.earlyExitYears),
  },

  // The state

  state: {
    income: by.state.income.oecdTaxes.of(0.266024, 2025, {
      at: 'OECD Global Revenue Statistics (DF_RSGLOBAL), sector S1311, 2024, 25.68% of GDP; over IMF WoRLD revenue G1 2024 (27.95% of GDP): 91.9% of the state income; times the state income of the WEO, 28.96% of GDP (2025)',
      note: note.taxRevenue2,
    }),
    spends: by.state.spends.imfOutlook.of(0.34225286, 2025),
    onWelfare: estimatedBy(method.fillMedian),
    onUnemployment: estimatedBy(method.unemploymentSpending),
    onHealth: by.state.onHealth.of(0.043189435, 2023),
    onPolice: estimatedBy(method.fillMedian),
    onPrisons: estimatedBy(method.fillMedian),
    balance: by.state.balance.imfOutlook.of(-0.05270269, 2025),
    debt: by.state.debt.imfOutlook.of(0.81739055, 2025),
    interestPaid: by.state.interestPaid.imfOutlook.of(0.046038, 2025, {
      note: 'Interest bill 3.8% of GDP over gross debt, general government, after the interest the state receives. The World Bank has no interest payments for this country since 2019 to compare it with',
    }),
    yearsUntilRepaid: estimatedBy(method.fillMedian),
    trusted: estimatedBy(method.gapMedianPeers),
    stateOwesTo: by.state.stateOwesTo.imfMfs.of(
      { abroad: 0.4105, banks: 0.2498, central_bank: 0.1255, funds: 0.0567, others: 0.1576 },
      2025,
      {
        at: 'IMF MFS_CBS, MFS_ODC, MFS_OFC, TUN, 2025, claims on central (S1311MIXED) and on state and local government (S13M1), over WEO GGXWDG_NGDP x NGDP. Abroad: World Bank external debt statistics DT.DOD.DECT.CD.GG.AR.US over WEO debt, end of 2025',
        note: {
          abroad:
            'What the state owes abroad at the end of 2025, from external debt statistics, over all its debt.',
          others: 'What is left of the debt.',
          rest: '',
        },
      },
    ),
    invests: estimatedBy(method.fillMedian),
  },

  taxation: normalTaxation.adjusted({
    brings: by.taxation.brings.oecdTaxes.of(
      {
        other: 0.0114493,
        consumption: 0.115294,
        income: 0.0844019,
        profit: 0.0363515,
        property: 0.00346011,
        social: 0,
        trade: 0.0150669,
      },
      2025,
      {
        at: words(
          'OECD Global Revenue Statistics (DF_RSGLOBAL), sector S1311, 2024, 25.68% of GDP; this kind is ',
          {
            other: '4.3%',
            consumption: '43.3%',
            income: '31.7%',
            profit: '13.7%',
            property: '1.3%',
            social: '0.0%',
            trade: '5.7%',
          },
          ' of the taxes, applied to tax_revenue',
        ),
      },
    ),
  }),

  // Money and banks

  currency: stillCurrency({
    name: 'Tunisian dinar',
    bank: {
      rate: measured(
        share(0.07),
        from.cbRateTun.at('"Key interest rate on 29/12/2026: 7.00000 %"', 2026, 'Key rate'),
      ),
    },
    seen: from.imfAr2026.at(
      'Appendix II.9, pp. 19-23: Tunisia, row "Crawl-like arrangement", column "Other"',
      2026,
      note.monetaryRegime,
    ),
  }),

  money: {
    arrangement: by.money.arrangement.of({ crawl_like: 1 }, 2026, {
      at: 'Appendix II.9, pp. 19-23: Tunisia, row "Crawl-like arrangement", column "Other"',
    }),
    steeredAgainst: by.money.steeredAgainst.of({ EUR: 1 }, 2026, {
      at: 'Appendix II.9, pp. 19-23: Tunisia, row "Crawl-like arrangement", column "Other"',
      note: note.managedAgainst2,
    }),
    bankSteers: by.money.bankSteers.of({ indicators: 1 }, 2026, {
      at: 'Appendix II.9, pp. 19-23: Tunisia, row "Crawl-like arrangement", column "Other"',
      note: note.policySteers,
    }),
    inflationThisYear: by.money.inflationThisYear.of(0.0547, 2026, {
      note: 'From December to December: 6.0%',
    }),
  },

  banks: {
    capital: estimatedBy(method.banksFill),
    capitalForRisk: by.banks.capitalForRisk.of(0.121, 2015),
    badLoans: estimatedBy(method.fillMedian),
    officeLoans: estimatedBy(method.officeLoansFromBankCredit),
    officesEmpty: estimatedBy(method.officeVacancyNatural),
    countryOwesBanksAbroad: by.banks.countryOwesBanksAbroad.of(3_205_000_000, 2025, {
      at: 'WS_LBS_D_PUB, 2025-Q4, stocks, claims, loans and deposits (G), all reporting countries (5A), counterparty TN',
    }),
    countryOwesAbroadWithinAYear: by.banks.countryOwesAbroadWithinAYear.wbQeds.of(0.3441, 2025),
  },

  // Trade, and what is owned abroad

  abroad: {
    inWhatHouseholdsBuy: by.abroad.inWhatHouseholdsBuy.oecdTiva2026.of(0.4116, 2022),
    fuel: by.abroad.fuel.of(-0.071, 2024, {
      note: 'Exports of fuel 2.4% of GDP, imports 9.5%. Positive: the country loses when the price falls.',
    }),
    metals: by.abroad.metals.of(-0.016, 2024, {
      note: 'Exports of ores and metals 0.6% of GDP, imports 2.2%. Positive: the country loses when the price falls.',
    }),
    food: by.abroad.food.of(-0.0012, 2024, {
      note: 'Exports of food 5.7% of GDP, imports 5.8%. Positive: the country loses when the price falls.',
    }),
    visitorsSpend: by.abroad.visitorsSpend.of(0.0557005, 2025),
    travellersSpend: by.abroad.travellersSpend.of(0.0174213, 2025),
    sentHome: by.abroad.sentHome.of(0.0676821, 2025),
    sentAway: by.abroad.sentAway.of(0.00134806, 2025),
    exportsBilledIn: by.abroad.exportsBilledIn.of(
      { other: 0.02484, EUR: 0.7985, USD: 0.1766 },
      2024,
      { note: note.exportsBilledIn7 },
    ),
    importsBilledIn: by.abroad.importsBilledIn.of(
      { other: 0.06321, EUR: 0.5211, USD: 0.4156 },
      2024,
      { note: note.importsBilledIn6 },
    ),
    soldAtWorldPrice: by.abroad.soldAtWorldPrice.of(
      { food: 0.1307, fuel: 0.068, metals: 0.0157 },
      2024,
      {
        at: words(
          'World Bank ',
          { food: 'TX.VAL.FOOD.ZS.UN', fuel: 'TX.VAL.FUEL.ZS.UN', metals: 'TX.VAL.MMTL.ZS.UN' },
          ' x TX.VAL.MRCH.CD.WT / BX.GSR.GNFS.CD, mean of 2022, 2023, 2024',
        ),
      },
    ),
    boughtAtWorldPrice: by.abroad.boughtAtWorldPrice.of(
      { food: 0.1255, fuel: 0.1855, metals: 0.0446 },
      2024,
      {
        at: words(
          'World Bank ',
          { food: 'TM.VAL.FOOD.ZS.UN', fuel: 'TM.VAL.FUEL.ZS.UN', metals: 'TM.VAL.MMTL.ZS.UN' },
          ' x TM.VAL.MRCH.CD.WT / BM.GSR.GNFS.CD, mean of 2022, 2023, 2024',
        ),
      },
    ),
    countryOwnsAbroad: by.abroad.countryOwnsAbroad.imfIipKinds.of(
      { all: 0.2064, direct: 0.01395, loans: 0.02244, reserves: 0.1653, shares: 0.004692 },
      2025,
      {
        at: words(
          'IMF IIP, TUN, A_P, ',
          { all: 'IIP,', direct: 'D,', loans: 'O,', reserves: 'R,', shares: 'P_F5_MV,' },
          ' US dollars, 2025',
        ),
      },
    ),
    countryOwesAbroad: by.abroad.countryOwesAbroad.of(
      { all: 1.605, bonds: 0.03084, direct: 0.7807, loans: 0.7537, shares: 0.03944 },
      2025,
      {
        at: words(
          'IMF IIP, TUN, L_P, ',
          { all: 'IIP,', bonds: 'P_F3_MV,', direct: 'D,', loans: 'O,', shares: 'P_F5_MV,' },
          ' US dollars, 2025',
        ),
      },
    ),
    earns: by.abroad.earns.of(
      { all: 0.006208, direct: 0.001285, loans: 0.004363, shares: 0.0005594 },
      2025,
      {
        at: words(
          'IMF BOP, TUN, CD_T, ',
          { all: '_T_F_D4P,', direct: 'D_F_D4P,', loans: 'O_F_D4P,', shares: 'P_F5_D4S,' },
          ' US dollars, 2025',
        ),
      },
    ),
    pays: by.abroad.pays.of(
      { all: 0.03854, direct: 0.02384, loans: 0.01192, shares: 0.002772 },
      2025,
      {
        at: words(
          'IMF BOP, TUN, DB_T, ',
          { all: '_T_F_D4P,', direct: 'D_F_D4P,', loans: 'O_F_D4P,', shares: 'P_F5_D4S,' },
          ' US dollars, 2025',
        ),
      },
    ),
    rateOfOtherBanks: estimatedBy(method.policyRateAbroad),
    sellsMachines: estimatedBy(method.machineExportSplit),
    stateDebtAbroadIn: by.abroad.stateDebtAbroadIn.of(
      { other: 0.2528, EUR: 0.3958, USD: 0.3514 },
      2025,
      {
        note: words(
          'Long-term debt abroad of the state and public companies, and what the state ',
          {
            other:
              'guarantees. 7% is in yen. Debt in its own money, if any, is in here: the source has no line for it.',
            rest: 'guarantees.',
          },
        ),
      },
    ),
    countryOwnsAbroadIn: estimatedBy(method.currencySharesFilled),
    countryOwesAbroadIn: estimatedBy(method.currencySharesFilled),
    agreements: joined(
      by.abroad.agreements.wtoRta.of(
        {
          afcfta: 2019,
          agadir_agreement: 2007,
          comesa: 2019,
          efta_tunisia: 2005,
          gstp: 1989,
          pafta: 1998,
          ptn: 1973,
          turkey_tunisia: 2005,
        },
        2026,
        {
          at: words(
            'Export of all agreements, sheet 1, RTA ID ',
            {
              afcfta: '1086,',
              agadir_agreement: '583,',
              comesa: '121,',
              efta_tunisia: '37,',
              gstp: '146,',
              pafta: '16,',
              ptn: '147,',
              turkey_tunisia: '35,',
            },
            ' columns Current signatories, Type and Entry into Force',
          ),
          note: {
            afcfta: 'African Continental Free Trade Area (AfCFTA): free trade in goods.',
            agadir_agreement: 'Agadir Agreement: free trade in goods.',
            comesa: 'Common Market for Eastern and Southern Africa (COMESA): a customs union.',
            efta_tunisia: 'EFTA - Tunisia: free trade in goods.',
            gstp: 'Global System of Trade Preferences among Developing Countries (GSTP): lower customs on some goods.',
            pafta: 'Pan-Arab Free Trade Area (PAFTA): free trade in goods.',
            ptn: 'Protocol on Trade Negotiations (PTN): lower customs on some goods.',
            turkey_tunisia: 'Türkiye - Tunisia: free trade in goods.',
          },
        },
      ),
      by.abroad.agreements.ecTradeAgreements.of({ eu_tunisia: 1998 }, 2026),
      by.abroad.agreements.ukPreferentialTariffs.of({ uk_tunisia: 2021 }, 2026),
    ),
  },

  links: {
    sellsTo: table.links.sellsTo.TUN,
    ownsCompaniesIn: joined(
      by.links.ownsCompaniesIn.imfDip.of({ other: 334_000_000 }, 2025, {
        at: 'IMF DIP, reported by partners, INWD_D_NETLA_FALL_ALL, counterpart TUN, sum of 72 small pairs',
        note: 'All pairs come to 1.9 billion dollars, and the total of direct investment abroad in the record by kind to 0.8 billion dollars (2025), a difference of 1.1 billion dollars. Two things make that total larger: it leaves in the loans that companies abroad gave to their owners here, which this table takes off, and some countries value companies there at market prices and here by the books, as the USA does.',
      }),
      by.links.ownsCompaniesIn.imfDipMeasured.of(
        { DZA: 88_050_000, FRA: 659_600_000, MAR: 57_660_000, PRT: 484_900_000 },
        2025,
      ),
      by.links.ownsCompaniesIn.imfDipMeasured.of({ SAU: 294_400_000 }, 2023, {
        at: 'IMF DIP, SAU, reported, INWD_D_NETLA_FALL_ALL, counterpart TUN, 2023',
        note: 'TUN does not report, so this is what SAU reports.',
      }),
    ),
  },

  // What the country makes

  economy: {
    gdp: by.economy.gdp.worldBank.of(57_278_949_480, 2025),
    gdpAtHomePrices: by.economy.gdpAtHomePrices.of(188_111_845_800, 2025),
    growth: by.economy.growth.of(0.02493110107, 2025),
    usualGrowth: by.economy.usualGrowth.of(0.01493, 2031, {
      note: 'Middle of the last three years of the forecast: 1.5, 1.5, 1.5%',
    }),
    usualRiseOfPrices: by.economy.usualRiseOfPrices.of(0.07661, 2031, {
      note: 'Middle of the last three years of the forecast: 6.9, 7.7, 7.8%',
    }),
    inflation: by.economy.inflation.of(0.05151001976, 2025),
    inflationExpected: by.economy.inflationExpected.of(0.073209, 2031, {
      note: 'Yearly projections: 2026 5.5%, 2027 6.3%, 2028 7.1%, 2029 7.9%, 2030 8.4%, 2031 8.8%',
    }),
    inflationByYear: joined(
      by.economy.inflationByYear.of({ '2026': 0.054696 }, 2026, {
        note: note.inflationExpectedByYear,
      }),
      by.economy.inflationByYear.of({ '2027': 0.062893 }, 2027),
      by.economy.inflationByYear.of({ '2028': 0.070807 }, 2028),
      by.economy.inflationByYear.of({ '2029': 0.079001 }, 2029),
      by.economy.inflationByYear.of({ '2030': 0.084245 }, 2030),
      by.economy.inflationByYear.of({ '2031': 0.088 }, 2031),
    ),
    householdsBuy: by.economy.householdsBuy.worldBank.of(0.7948510301, 2025),
    investment: by.economy.investment.worldBank.of(0.1541393399, 2025),
    stateBuys: by.economy.stateBuys.worldBank.of(0.183022114, 2025),
    exports: by.economy.exports.worldBank.of(0.4749452494, 2025),
    imports: by.economy.imports.worldBank.of(0.5512103383, 2025),
    goesToWorkers: by.economy.goesToWorkers.of(0.49161, 2025, { note: note.labourShare }),
    capitalPerGdp: by.economy.capitalPerGdp.of(3.3227, 2023),
    wearOfCapital: by.economy.wearOfCapital.of(0.0431, 2023),
    wearsOutWithoutHomes: estimatedBy(method.wearWithoutHomes),
    homes: estimatedBy(method.banksFill),
    wearOfHomes: estimatedBy(method.banksFill),
    resourceRents: by.economy.resourceRents.of(0.0225, 2021),
    slumpsLast: estimatedBy(method.slumpMonths),
    miningIsFuel: by.economy.miningIsFuel.of(0.878, 2024),
    miningIsTheStates: estimatedBy(method.miningStateShareFill),
  },

  industries: {
    valueAdded: withRest(table.industries.valueAdded.TUN, estimatedBy(method.tivaSplit)),
    paysEmployees: withRest(
      by.industries.paysEmployees.of(
        {
          agri: 0.1706,
          mining: 0.3683,
          construction: 0.5689,
          info_comms: 0.3597,
          public_admin: 0.758,
          education: 0.8545,
        },
        2024,
        {
          at: words(
            'UNdata, National Accounts Official Country Data, Table 2.6, D.1 over B.1g, ISIC rev. 4 ',
            {
              agri: 'A,',
              mining: 'B,',
              construction: 'F,',
              info_comms: 'J,',
              public_admin: 'O,',
              education: 'P,',
            },
            ' 2024',
          ),
        },
      ),
      estimatedBy(method.kindPayGroup, method.fillMedian),
    ),
    workForThemselves: table.industries.workForThemselves.TUN,
    workers: estimatedBy(method.sectorSplitOwn),
    soldToHouseholds: estimatedBy(method.fillMedian),
    soldAbroad: table.industries.soldAbroad.TUN,
    groups: estimatedBy(method.groupBySector),
    buildsFor: estimatedBy(method.constructionShareFill),
    capital: estimatedBy(method.capitalFill),
    /** Nobody publishes what its industries buy from each other, so it has the table of the world. */
    buysFrom: worldSupply,
  },

  companies: {
    debt: estimatedBy(method.companyDebtFill),
    bankLoans: estimatedBy(method.bankLoansCompaniesCredit),
    loanRate: estimatedBy(method.banksFill),
    cash: estimatedBy(method.banksFill),
    profitsOwnedAbroad: by.companies.profitsOwnedAbroad.of(0.0588, 2023, {
      at: 'IMF BOP, debit: D_F5_D4S (direct investment income on equity, with reinvested earnings) + P_F5_D4S (portfolio equity income), 2021, 2022, 2023, 0.0299 of GDP (World Bank NY.GDP.MKTP.CD); over GDP times one minus the labour share (0.5084 of GDP)',
    }),
    profitsFromAbroad: by.companies.profitsFromAbroad.of(0.0009, 2023),
    machinesFromAbroad: estimatedBy(method.machineImportFill),
    marketValue: by.companies.marketValue.of(0.209199, 2025),
    pricePerProfit: by.companies.pricePerProfit.of(12, 2026, {
      note: 'Median of the trailing price-to-earnings ratios of 46 listed companies; a median of companies, not the price of the whole market over its profits',
    }),
    safeReturn: estimatedBy(method.safeReturn),
    ownersAskForRisk: by.companies.ownersAskForRisk.of(0.139, 2026),
    lendersAskForRisk: estimatedBy(method.lendersAskRisk),
    lostToCrime: estimatedBy(method.gapMedianPeers),
    theftInsured: estimatedBy(method.gapMedianPeers),
    capital: estimatedBy(method.capitalFill),
    borrowed: estimatedBy(method.fillMedian),
    profitTax: by.companies.profitTax.of(0.2, 2026),
    newCapitalTax: by.companies.newCapitalTax.of(0.09903, 2025),
    employersCloseBySize: estimatedBy(method.largeClosingElsewhere),
    staffInClosingBySize: estimatedBy(method.largeClosingElsewhere),
  },

  farms: {
    capitalPerWorker: estimatedBy(method.farmCapital),
    workers: by.farms.workers.of(
      { alone: 0.3597, employees: 0.4023, employers: 0.1152, helping: 0.1228 },
      2019,
      {
        at: 'EMP_TEMP_SEX_STE_ECO_NB, BA:743, ECO_AGGREGATE_AGR, 2019',
        note: 'The newer survey of 2021 has too many people without a clear status, or is of another kind',
      },
    ),
  },

  // Households and homes

  households: {
    /** The survey asked what people spend. */
    surveyCounts: 'spending',
    income: by.households.income.of(
      {
        d1: 0.0308,
        d2: 0.0458,
        d3: 0.0565,
        d4: 0.0665,
        d5: 0.0767,
        d6: 0.0877,
        d7: 0.1011,
        d8: 0.1183,
        d9: 0.1466,
        d10: 0.2698,
      },
      2021,
      {
        at: words('PIP pip endpoint, survey NSHBCSL 2021.23, welfare_type=consumption; ', {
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
    inequality: by.households.inequality.of(0.3372, 2021, {
      at: 'PIP pip endpoint, survey NSHBCSL 2021.23, welfare_type=consumption; gini',
    }),
    wealth: estimatedBy(method.fillMedian),
    spend: by.households.spend.incomeSurveys.of(
      {
        d1: 0.0308,
        d2: 0.0458,
        d3: 0.0565,
        d4: 0.0665,
        d5: 0.0767,
        d6: 0.0877,
        d7: 0.1011,
        d8: 0.1183,
        d9: 0.1466,
        d10: 0.2698,
      },
      2021,
      {
        at: words(
          'PIP pip endpoint, survey NSHBCSL 2021.23, welfare_type=consumption; ',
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
    savingsLast: estimatedBy(method.savingsMonthsFindex),
    mortgages: estimatedBy(method.fillMedian),
    otherDebt: estimatedBy(method.fillMedian),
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
    povertyLine: by.households.povertyLine.of(1135, 2025, {
      at: 'PIP pip endpoint, year 2025, fill_gaps, column spl: 7.996 international dollars of 2021 a day',
      note: '8.00 a day in international dollars of 2021. The newest survey is of 2021, and the World Bank carries it on to 2025. What one person lives on, after taxes and help from the state; pay is before tax, and one pay often feeds a family.',
    }),
    belowPovertyLine: by.households.belowPovertyLine.of(0.1779, 2025, {
      note: note.belowPovertyLine6,
    }),
    livesAs: by.households.livesAs.of(
      {
        alone: 0.003939,
        couple_children: 0.75,
        couple: 0.06198,
        parent_alone: 0.017,
        wider: 0.1671,
      },
      2022,
      {
        at: words(
          'GED_TWAP_HHT_NB, BA:743, ',
          {
            alone: 'HHT_AGGREGATE_O,',
            couple_children: 'HHT_AGGREGATE_K,',
            couple: 'HHT_AGGREGATE_C,',
            parent_alone: 'HHT_AGGREGATE_L,',
            wider: 'HHT_AGGREGATE_E,',
          },
          ' 2022',
        ),
      },
    ),
    atWorkByHousehold: by.households.atWorkByHousehold.of(
      {
        men: { couple_children: 0.9477, couple: 0.8299, wider: 0.7338 },
        women: { couple_children: 0.1468, couple: 0.08096, parent_alone: 0.2363, wider: 0.2913 },
      },
      2022,
      {
        at: words(
          'GED_PEPR_SEX_HHT_CHL_RT, BA:743, ',
          {
            'men.couple_children': 'SEX_M, HHT_AGGREGATE_K,',
            'men.couple': 'SEX_M, HHT_AGGREGATE_C,',
            'men.wider': 'SEX_M, HHT_AGGREGATE_E,',
            'women.couple_children': 'SEX_F, HHT_AGGREGATE_K,',
            'women.couple': 'SEX_F, HHT_AGGREGATE_C,',
            'women.parent_alone': 'SEX_F, HHT_AGGREGATE_L,',
            'women.wider': 'SEX_F, HHT_AGGREGATE_E,',
          },
          ' 2022',
        ),
      },
    ),
    otherEarner: estimatedBy(method.otherEarner),
    online: by.households.online.of(0.777, 2025),
    electricity: by.households.electricity.of(1, 2024),
  },

  homes: {
    tenure: estimatedBy(method.tenantsFilled),
    taxOfGdp: by.homes.taxOfGdp.of(0.00008983, 2021),
  },

  baskets: {
    spending: estimatedBy(method.spendingShareFill),
    byIndustry: estimatedBy(method.spendingRatioFill),
    incomeFrom: estimatedBy(method.fillMedian),
  },

  // Crime

  crime: {
    murders: by.crime.murders.of(4.693, 2020),
    thefts: estimatedBy(method.gapMedianPeers),
  },
});
