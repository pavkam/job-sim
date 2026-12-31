import { countryModel } from '../kit/country';
import { estimatedBy, withRest } from '../kit/estimate';
import { joined, words } from '../kit/number';
import * as method from '../methods';
import * as note from '../notes';
import * as by from '../series';
import * as table from '../tables';
import { normalTaxation } from '../taxation/normal';
import { worldSupply } from '../work/supply';
import { centralAfricanFranc } from '../money/centralAfricanFranc';

export const gabon = countryModel({
  name: 'Gabon',
  code: 'GAB',
  region: 'Africa',
  incomeLevel: 'Upper-middle income',

  // Who lives there

  population: {
    size: by.population.size.of(2_593_130, 2025),
    ages: by.population.ages.of(
      { '0_14': 0.3624284865, '15_64': 0.5962706452, '65_plus': 0.04130086831 },
      2025,
    ),
    births: by.population.births.of(0.027127, 2024),
    boysPerGirl: by.population.boysPerGirl.of(1.021, 2024),
    girlsLostInFirstYear: by.population.girlsLostInFirstYear.of(0.0227, 2024),
    boysLostInFirstYear: by.population.boysLostInFirstYear.of(0.0291, 2024),
    yearsOfLife: by.population.yearsOfLife.of(68.511, 2024),
    middleAgeOfAdults: by.population.middleAgeOfAdults.of(36.8, 2026),
    yearsLeftAtMiddleAge: by.population.yearsLeftAtMiddleAge.of(36.7, 2026, {
      note: note.yearsLeftAtMiddleAge3,
    }),
    deathsOfWorkingAge: estimatedBy(method.workingAgeDeathsFromAdultMortality),
    suicides: by.population.suicides.of(7.3, 2021),
    beliefs: by.population.beliefs.of(
      { other: 0.02, christian: 0.802, muslim: 0.108, unaffiliated: 0.07 },
      2021,
      {
        at: 'The World Factbook, edition of January 2026, africa/gb, People and Society: Religions',
        note: 'The Factbook lists: Protestant 46.4% (Revival Church 37%, other Protestant 9.4%), Roman Catholic 29.8%, other Christian 4%, Muslim 10.8%, traditional/animist 1.1%, other 0.9%, none 7% (2019-21 est.). We add up the groups it names into seven.',
      },
    ),
    cameFrom: table.population.cameFrom.GAB,
    netMigration: by.population.netMigration.of(0.00151, 2024),
  },

  // Work and pay

  work: {
    force: by.work.force.of(837_367, 2025),
    employed: by.work.employed.of(691_485, 2025),
    unemployed: by.work.unemployed.of(0.174215, 2025),
    outForAYear: by.work.outForAYear.of(0.636081, 2024, {
      at: 'UNE_TUNE_SEX_AGE_DUR_NB_A; sex=SEX_T; DUR_AGGREGATE_MGE12 / the sum of all durations given; survey BA:583',
    }),
    findWorkInAMonth: estimatedBy(method.jobFindingFromLongTerm),
    takePart: by.work.takePart.of(0.50648, 2025),
    forTheState: by.work.forTheState.workSurveys.of(0.21029, 2024, {
      at: 'EMP_TEMP_SEX_AGE_INS_NB_A; sex=SEX_T; survey BA:583',
    }),
    selfEmployed: by.work.selfEmployed.of(0.434575, 2025),
    informal: by.work.informal.of(0.86054, 2024, {
      at: 'EMP_NIFL_SEX_RT_A; sex=SEX_T; survey BA:583',
    }),
    informalOutsideFarms: by.work.informalOutsideFarms.of(0.85909, 2024, {
      at: 'SDG_0831_SEX_ECO_RT_A; sex=SEX_T; classif1=ECO_SECTOR_NAG; survey BA:583',
    }),
    averagePay: estimatedBy(method.averagePayFromCostRatio),
    readyForAi: by.work.readyForAi.of(0.323, 2023),
    groups: estimatedBy(method.groupSplitOwn),
    payOfGroups: estimatedBy(method.payByGroupCluster),
    payMedian: estimatedBy(method.payFromTenths),
    bestPaidTenthFrom: estimatedBy(method.payFromTenths),
    paySpreadWithin: estimatedBy(method.paySpreadWithin),
    payOfTenths: by.work.payOfTenths.of(
      {
        d1: 0.0083,
        d2: 0.02282,
        d3: 0.03483,
        d4: 0.0458,
        d5: 0.05638,
        d6: 0.06529,
        d7: 0.07666,
        d8: 0.1051,
        d9: 0.1612,
        d10: 0.4237,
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
    bornAbroad: estimatedBy(method.migrantsFill),
    withoutCitizenship: by.work.withoutCitizenship.of(0.1597, 2024, {
      at: 'ILOSTAT EMP_TEMP_SEX_OCU_CCT_NB_A, 2024, survey BA:583, OCU_ISCO08_TOTAL, CCT_CIT_NONCIT / CCT_CIT_TOTAL',
    }),
    bornAbroadByGroup: estimatedBy(method.migrantsFill),
    withoutCitizenshipByGroup: estimatedBy(method.migrantsByGroup),
    ageWithoutCitizenship: estimatedBy(method.noncitizenAge),
    fullTimeHours: estimatedBy(method.fullTimeHoursByBands),
    payWhereTheyCameFrom: estimatedBy(method.migrantsHome),
    workWhereTheyCameFrom: estimatedBy(method.migrantsHome),
  },

  jobs: {
    workers: withRest(
      by.jobs.workers.of({ doctors: 0.001831 }, 2022),
      estimatedBy(method.occupationSplitOwn, method.detailPublishedNurses, method.detailSplitUs),
    ),
    pay: estimatedBy(method.payByOccupationUsSpread, method.healthPayRelation),
    hours: withRest(table.jobs.hours.GAB, estimatedBy(method.hoursOfGroup)),
    byIsco: by.jobs.byIsco.of(
      {
        '1': 19_644,
        '2': 72_714,
        '3': 28_227,
        '4': 45_218,
        '5': 203_814,
        '7': 83_239,
        '8': 36_199,
        '96': 202_429,
      },
      2025,
    ),
    informalByIsco: by.jobs.informalByIsco.of(
      { '0': 0.7965, '2': 0.8646, '3': 0.855, '4': 0.8392, '6': 0.9913 },
      2024,
      {
        at: 'EES_TEES_SEX_IFL_OCU_NB_A, GAB, BA:583, both sexes, informal over all, ISCO-08 major groups',
      },
    ),
    stateByIsic: by.jobs.stateByIsic.of(
      { A: 0, B: 0, C: 0, D: 0, G: 0, I: 0, N: 0, O: 0.9216, P: 0.691, Q: 0.7561, R: 0 },
      2024,
      {
        at: 'EMP_TEMP_SEX_ECO_INS_NB_A, GAB, BA:583, both sexes, public over all, ISIC rev. 4 sections',
      },
    ),
    byIsic: table.jobs.byIsic.GAB,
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
    benefitReaches: by.jobLoss.benefitReaches.of(0, 2019, { note: note.benefitCoverage3 }),
    assistance: estimatedBy(method.assistancePoorestPeers),
    assistanceReaches: estimatedBy(method.assistanceCoverage),
    haveARight: estimatedBy(method.benefitRightAfterJobLoss),
    notice: by.jobLoss.notice.of({ y1: 3, y5: 3, y10: 4 }, 2019, {
      at: words(
        'Panel 2003-2019, EW2020, Gabon, Notice period for redundancy dismissal, ',
        {
          y1: '1 year of tenure: 13',
          y5: '5 years of tenure: 13',
          y10: '10 years of tenure: 17.33',
        },
        ' weeks',
      ),
    }),
    severance: by.jobLoss.severance.of({ y1: 0, y5: 1, y10: 2 }, 2019, {
      at: words(
        'Panel 2003-2019, EW2020, Gabon, Severance pay for redundancy dismissal, ',
        {
          y1: '1 year of tenure: 0',
          y5: '5 years of tenure: 4.33',
          y10: '10 years of tenure: 8.67',
        },
        ' weeks',
      ),
    }),
    temporary: by.jobLoss.temporary.ilostatContracts.of(0.4721, 2024, {
      at: 'EES_TEES_SEX_IND_JBC_NB_A, survey BA:583, 2024: 115.699 with an end date, 129.39 without, thousand',
    }),
    temporaryByGroup: estimatedBy(method.temporaryByBranch),
    temporaryLasts: estimatedBy(method.fillMedian),
    shortTimeMonths: estimatedBy(method.lawNotRead),
  },

  leavingWork: {
    pensionAge: estimatedBy(method.pensionAgeFill),
    pension: estimatedBy(method.fillMedian),
    pensionReaches: by.leavingWork.pensionReaches.of(0.388, 2010),
    disabilityReaches: estimatedBy(method.fillMedian),
    retireEarly: estimatedBy(method.earlyExitAgeMix),
    retireEarlyYears: estimatedBy(method.earlyExitYears),
    leaveIll: estimatedBy(method.earlyExitAgeMix),
    leaveIllYears: estimatedBy(method.earlyExitYears),
  },

  // The state

  state: {
    income: by.state.income.oecdTaxes.of(0.125961, 2025, {
      at: 'OECD Global Revenue Statistics (DF_RSGLOBAL), sector S1311, 2024, 13.59% of GDP; over IMF WoRLD revenue G1 2024 (20.92% of GDP): 65.0% of the state income; times the state income of the WEO, 19.39% of GDP (2025)',
      note: note.taxRevenue2,
    }),
    spends: by.state.spends.imfOutlook.of(0.31516563, 2025),
    onWelfare: estimatedBy(method.fillMedian),
    onUnemployment: estimatedBy(method.unemploymentSpending),
    onHealth: by.state.onHealth.of(0.0205877304, 2023),
    onPolice: estimatedBy(method.fillMedian),
    onPrisons: estimatedBy(method.fillMedian),
    balance: by.state.balance.imfOutlook.of(-0.1213009, 2025),
    debt: by.state.debt.imfOutlook.of(0.84181223, 2025),
    interestPaid: by.state.interestPaid.imfOutlook.of(0.059393, 2025, {
      note: "Interest bill 5.0% of GDP over gross debt, general government, after the interest the state receives. The World Bank's interest payments of the central government give less (3.92% in 2021)",
    }),
    yearsUntilRepaid: estimatedBy(method.fillMedian),
    trusted: estimatedBy(method.gapMedianPeers),
    stateOwesTo: estimatedBy(method.debtHoldersFill),
    invests: by.state.invests.wbInvestmentByOwner.of(0.10626, 2025),
    budgetRule: by.state.budgetRule.cemac2024.of({ number: 1 }, 2025),
    ruleLimits: by.state.ruleLimits.cemac2024.of({ union: { debt: 0.7, deficit: 0.015 } }, 2025),
  },

  taxation: normalTaxation.adjusted({
    brings: by.taxation.brings.oecdTaxes.of(
      {
        other: 0.00717038,
        consumption: 0.0443062,
        income: 0.010645,
        profit: 0.0440428,
        property: 0.00267691,
        social: 0,
        trade: 0.0171201,
      },
      2025,
      {
        at: words(
          'OECD Global Revenue Statistics (DF_RSGLOBAL), sector S1311, 2024, 13.59% of GDP; this kind is ',
          {
            other: '5.7%',
            consumption: '35.2%',
            income: '8.5%',
            profit: '35.0%',
            property: '2.1%',
            social: '0.0%',
            trade: '13.6%',
          },
          ' of the taxes, applied to tax_revenue',
        ),
      },
    ),
  }),

  // Money and banks

  currency: centralAfricanFranc,

  money: {
    arrangement: by.money.arrangement.of({ peg: 1 }, 2026, {
      at: 'Appendix II.9, pp. 19-23: Gabon, row "Conventional peg", column "Exchange rate anchor, euro", CEMAC',
    }),
    inflationThisYear: by.money.inflationThisYear.of(0.00825, 2026, {
      note: 'From December to December: 1.3%',
    }),
  },

  banks: {
    capital: by.banks.capital.of(0.0859, 2023),
    capitalForRisk: by.banks.capitalForRisk.of(0.1924, 2020),
    badLoans: by.banks.badLoans.of(0.07575026618, 2023),
    officeLoans: estimatedBy(method.officeLoansFromBankCredit),
    officesEmpty: estimatedBy(method.officeVacancyNatural),
    countryOwesBanksAbroad: by.banks.countryOwesBanksAbroad.of(1_803_000_000, 2025, {
      at: 'WS_LBS_D_PUB, 2025-Q4, stocks, claims, loans and deposits (G), all reporting countries (5A), counterparty GA',
    }),
    countryOwesAbroadWithinAYear: by.banks.countryOwesAbroadWithinAYear.wbIdsShort.of(
      0.01204,
      2025,
    ),
  },

  // Trade, and what is owned abroad

  abroad: {
    inWhatHouseholdsBuy: estimatedBy(method.fillMedian),
    fuel: by.abroad.fuel.of(0.3066, 2023, {
      note: 'Exports of fuel 32.0% of GDP, imports 1.4%. Positive: the country loses when the price falls.',
    }),
    metals: by.abroad.metals.of(0.137, 2023, {
      note: 'Exports of ores and metals 13.8% of GDP, imports 0.1%. Positive: the country loses when the price falls.',
    }),
    food: by.abroad.food.of(-0.0254, 2023, {
      note: 'Exports of food 0.6% of GDP, imports 3.1%. Positive: the country loses when the price falls.',
    }),
    visitorsSpend: by.abroad.visitorsSpend.of(0.00174894, 2015),
    travellersSpend: by.abroad.travellersSpend.of(0.0161535, 2015),
    sentHome: by.abroad.sentHome.of(0.00128331, 2015),
    sentAway: by.abroad.sentAway.of(0.00846209, 2015),
    exportsBilledIn: estimatedBy(method.billedFill),
    importsBilledIn: estimatedBy(method.billedFill),
    soldAtWorldPrice: by.abroad.soldAtWorldPrice.of(
      { food: 0.0006, fuel: 0.5503, metals: 0.0135 },
      2015,
      {
        at: words(
          'World Bank ',
          { food: 'TX.VAL.FOOD.ZS.UN', fuel: 'TX.VAL.FUEL.ZS.UN', metals: 'TX.VAL.MMTL.ZS.UN' },
          ' x TX.VAL.MRCH.CD.WT / BX.GSR.GNFS.CD, mean of 2013, 2014, 2015',
        ),
        note: 'Old: the country has not reported its trade since 2015.',
      },
    ),
    boughtAtWorldPrice: by.abroad.boughtAtWorldPrice.of(
      { food: 0.0818, fuel: 0.0828, metals: 0.0037 },
      2015,
      {
        at: words(
          'World Bank ',
          { food: 'TM.VAL.FOOD.ZS.UN', fuel: 'TM.VAL.FUEL.ZS.UN', metals: 'TM.VAL.MMTL.ZS.UN' },
          ' x TM.VAL.MRCH.CD.WT / BM.GSR.GNFS.CD, mean of 2013, 2014, 2015',
        ),
        note: 'Old: the country has not reported its trade since 2015.',
      },
    ),
    countryOwnsAbroad: by.abroad.countryOwnsAbroad.wbReserves.of({ reserves: 0.02809 }, 2024),
    rateOfOtherBanks: estimatedBy(method.policyRateAbroad),
    stateDebtAbroadIn: by.abroad.stateDebtAbroadIn.of(
      { other: 0.2818, EUR: 0.1152, USD: 0.603 },
      2025,
    ),
    agreements: by.abroad.agreements.wtoRta.of({ afcfta: 2019, cemac: 1999 }, 2026, {
      at: words(
        'Export of all agreements, sheet 1, RTA ID ',
        { afcfta: '1086,', cemac: '95,' },
        ' columns Current signatories, Type and Entry into Force',
      ),
      note: {
        afcfta: 'African Continental Free Trade Area (AfCFTA): free trade in goods.',
        cemac: 'Economic and Monetary Community of Central Africa (CEMAC): a customs union.',
      },
    }),
  },

  links: {
    sellsTo: table.links.sellsTo.GAB,
    ownsCompaniesIn: joined(
      by.links.ownsCompaniesIn.imfDip.of({ other: 37_700_000 }, 2025, {
        at: 'IMF DIP, reported by partners, INWD_D_NETLA_FALL_ALL, counterpart GAB, sum of 72 small pairs',
      }),
      by.links.ownsCompaniesIn.imfDipMeasured.of(
        { CIV: 77_830_000, FRA: 588_400_000, MAR: 70_050_000, ZAF: 75_450_000 },
        2025,
      ),
    ),
  },

  // What the country makes

  economy: {
    gdp: by.economy.gdp.worldBank.of(23_752_244_220, 2025),
    gdpAtHomePrices: by.economy.gdpAtHomePrices.of(58_042_052_830, 2025),
    growth: by.economy.growth.of(0.03232343378, 2025),
    usualGrowth: by.economy.usualGrowth.of(0.029, 2031, {
      note: 'Middle of the last three years of the forecast: 2.9, 2.9, 2.9%',
    }),
    usualRiseOfPrices: by.economy.usualRiseOfPrices.of(0.00397, 2031, {
      note: 'Middle of the last three years of the forecast: 0.0, 0.4, 0.6%',
    }),
    inflation: by.economy.inflation.of(0.0176766609, 2025),
    inflationExpected: by.economy.inflationExpected.of(0.0188216, 2031, {
      note: 'Yearly projections: 2026 0.8%, 2027 1.9%, 2028 2.1%, 2029 2.1%, 2030 2.1%, 2031 2.2%',
    }),
    inflationByYear: joined(
      by.economy.inflationByYear.of({ '2026': 0.008254 }, 2026, {
        note: note.inflationExpectedByYear,
      }),
      by.economy.inflationByYear.of({ '2027': 0.019426 }, 2027),
      by.economy.inflationByYear.of({ '2028': 0.021152 }, 2028),
      by.economy.inflationByYear.of({ '2029': 0.021197 }, 2029),
      by.economy.inflationByYear.of({ '2030': 0.02144 }, 2030),
      by.economy.inflationByYear.of({ '2031': 0.021529 }, 2031),
    ),
    householdsBuy: by.economy.householdsBuy.worldBank.of(0.4996185741, 2025),
    investment: by.economy.investment.worldBank.of(0.2686582226, 2025),
    stateBuys: by.economy.stateBuys.worldBank.of(0.100828782, 2025),
    exports: by.economy.exports.worldBank.of(0.4356998716, 2025),
    imports: by.economy.imports.worldBank.of(0.3048054503, 2025),
    goesToWorkers: by.economy.goesToWorkers.of(0.28871, 2025),
    capitalPerGdp: by.economy.capitalPerGdp.of(2.2304, 2023),
    wearOfCapital: by.economy.wearOfCapital.of(0.0547, 2023),
    wearsOutWithoutHomes: estimatedBy(method.wearWithoutHomes),
    homes: estimatedBy(method.banksFill),
    wearOfHomes: estimatedBy(method.banksFill),
    resourceRents: by.economy.resourceRents.of(0.1849, 2021),
    slumpsLast: estimatedBy(method.slumpMonths),
    miningIsFuel: estimatedBy(method.miningFuelShareRents),
    miningIsTheStates: estimatedBy(method.miningStateShare),
  },

  industries: {
    valueAdded: withRest(
      by.industries.valueAdded.unAmaBranches.of({ agri: 0.061528, construction: 0.032785 }, 2024),
      estimatedBy(method.sectorUn),
    ),
    paysEmployees: estimatedBy(method.fillMedian),
    workForThemselves: withRest(
      table.industries.workForThemselves.GAB,
      estimatedBy(method.kindPayGroup),
    ),
    workers: estimatedBy(method.sectorSplitOwn),
    soldToHouseholds: estimatedBy(method.fillMedian),
    soldAbroad: estimatedBy(method.fillMedian, method.miningExportShare),
    groups: estimatedBy(method.groupBySectorCluster),
    buildsFor: estimatedBy(method.constructionShareFill),
    capital: estimatedBy(method.capitalFill),
    /** Nobody publishes what its industries buy from each other, so it has the table of the world. */
    buysFrom: worldSupply,
  },

  companies: {
    debt: estimatedBy(method.companyDebtFill),
    bankLoans: estimatedBy(method.banksFill),
    loanRate: estimatedBy(method.banksFill),
    cash: estimatedBy(method.banksFill),
    profitsOwnedAbroad: estimatedBy(method.profitOwnedAbroadFill),
    profitsFromAbroad: estimatedBy(method.profitReceivedAbroadFill),
    machinesFromAbroad: estimatedBy(method.machineImportFill),
    pricePerProfit: estimatedBy(method.fillMedian),
    safeReturn: estimatedBy(method.safeReturn),
    ownersAskForRisk: by.companies.ownersAskForRisk.of(0.159, 2026),
    lendersAskForRisk: estimatedBy(method.lendersAskRisk),
    lostToCrime: estimatedBy(method.gapMedianPeers),
    theftInsured: estimatedBy(method.gapMedianPeers),
    capital: estimatedBy(method.capitalFill),
    borrowed: estimatedBy(method.fillMedian),
    profitTax: by.companies.profitTax.of(0.3, 2026),
    newCapitalTax: estimatedBy(method.newCapitalTaxFill),
    employersCloseBySize: estimatedBy(method.largeClosingElsewhere),
    staffInClosingBySize: estimatedBy(method.largeClosingElsewhere),
  },

  farms: {
    capitalPerWorker: estimatedBy(method.farmCapital),
    workers: by.farms.workers.of({ alone: 0.7937, employees: 0.1921, helping: 0.0142 }, 2024, {
      at: 'EMP_TEMP_SEX_STE_ECO_NB, BA:583, ECO_AGGREGATE_AGR, 2024',
      note: 'Employers are not told apart and stand among those on their own. 1% had no clear status and are spread like the rest',
    }),
  },

  // Households and homes

  households: {
    /** The survey asked what people spend. */
    surveyCounts: 'spending',
    income: by.households.income.of(
      {
        d1: 0.0224,
        d2: 0.0381,
        d3: 0.0485,
        d4: 0.0599,
        d5: 0.0721,
        d6: 0.0853,
        d7: 0.1034,
        d8: 0.1267,
        d9: 0.1663,
        d10: 0.2772,
      },
      2017,
      {
        at: words('PIP pip endpoint, survey EGEP 2017, welfare_type=consumption; ', {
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
    inequality: by.households.inequality.of(0.3802, 2017, {
      at: 'PIP pip endpoint, survey EGEP 2017, welfare_type=consumption; gini',
    }),
    wealth: estimatedBy(method.fillMedian),
    spend: by.households.spend.incomeSurveys.of(
      {
        d1: 0.0224,
        d2: 0.0381,
        d3: 0.0485,
        d4: 0.0599,
        d5: 0.0721,
        d6: 0.0853,
        d7: 0.1034,
        d8: 0.1267,
        d9: 0.1663,
        d10: 0.2772,
      },
      2017,
      {
        at: words(
          'PIP pip endpoint, survey EGEP 2017, welfare_type=consumption; ',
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
    mortgagesUnpaid: estimatedBy(method.mortgageNplFromBankNpl),
    eatOutCheaply: estimatedBy(method.eatingOutCheapFill),
    rent: estimatedBy(method.actualRentTotal),
    rentByIncome: estimatedBy(method.actualRentFilled),
    homes: estimatedBy(method.tenantsFilled),
    tenantsMove: estimatedBy(method.tenantsMovedFilled),
    runningRents: estimatedBy(method.rentRuleFilled),
    povertyLine: by.households.povertyLine.of(1344, 2025, {
      at: 'PIP pip endpoint, year 2025, fill_gaps, column spl: 6.417 international dollars of 2021 a day',
      note: '6.42 a day in international dollars of 2021. The newest survey is of 2017, and the World Bank carries it on to 2025. What one person lives on, after taxes and help from the state; pay is before tax, and one pay often feeds a family.',
    }),
    belowPovertyLine: by.households.belowPovertyLine.of(0.2549, 2025, {
      note: note.belowPovertyLine2,
    }),
    livesAs: by.households.livesAs.of(
      {
        alone: 0.07876,
        couple_children: 0.3241,
        couple: 0.05527,
        parent_alone: 0.0711,
        wider: 0.4708,
      },
      2024,
      {
        at: words(
          'GED_TWAP_HHT_NB, BA:583, ',
          {
            alone: 'HHT_AGGREGATE_O,',
            couple_children: 'HHT_AGGREGATE_K,',
            couple: 'HHT_AGGREGATE_C,',
            parent_alone: 'HHT_AGGREGATE_L,',
            wider: 'HHT_AGGREGATE_E,',
          },
          ' 2024',
        ),
      },
    ),
    atWorkByHousehold: by.households.atWorkByHousehold.of(
      {
        men: {
          alone: 0.785,
          couple_children: 0.859,
          couple: 0.7932,
          parent_alone: 0.8227,
          wider: 0.5654,
        },
        women: {
          alone: 0.5338,
          couple_children: 0.4596,
          couple: 0.4091,
          parent_alone: 0.6661,
          wider: 0.458,
        },
      },
      2024,
      {
        at: words(
          'GED_PEPR_SEX_HHT_CHL_RT, BA:583, ',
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
          ' 2024',
        ),
      },
    ),
    otherEarner: estimatedBy(method.otherEarner),
    online: by.households.online.of(0.6872, 2024),
    electricity: by.households.electricity.of(0.951, 2024),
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
    murders: estimatedBy(method.gapMedianPeers),
    thefts: estimatedBy(method.gapMedianPeers),
  },
});
