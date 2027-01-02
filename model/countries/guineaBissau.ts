import { countryModel } from '../kit/country';
import { estimatedBy, withRest } from '../kit/estimate';
import { joined, words } from '../kit/number';
import * as method from '../methods';
import * as note from '../notes';
import * as by from '../series';
import * as table from '../tables';
import { normalTaxation } from '../taxation/normal';
import { worldSupply } from '../work/supply';
import { westAfricanFranc } from '../money/westAfricanFranc';

export const guineaBissau = countryModel({
  name: 'Guinea-Bissau',
  code: 'GNB',
  region: 'Africa',
  incomeLevel: 'Low income',

  // Who lives there

  population: {
    size: by.population.size.of(2_249_515, 2025),
    ages: by.population.ages.of(
      { '0_14': 0.3832517231, '15_64': 0.5843759655, '65_plus': 0.03237231136 },
      2025,
    ),
    yearsOfLife: by.population.yearsOfLife.of(64.254, 2024),
    middleAgeOfAdults: by.population.middleAgeOfAdults.of(34, 2026),
    yearsLeftAtMiddleAge: by.population.yearsLeftAtMiddleAge.of(37.9, 2026, {
      note: 'At the age of 34.0, if people of each age go on dying as often as now',
    }),
    deathsOfWorkingAge: estimatedBy(method.workingAgeDeathsFromAdultMortality),
    suicides: by.population.suicides.of(7.67, 2021),
    beliefs: by.population.beliefs.of(
      { other: 0.306, christian: 0.189, muslim: 0.461, unaffiliated: 0.044 },
      2020,
      {
        at: 'The World Factbook, edition of January 2026, africa/pu, People and Society: Religions',
        note: 'The Factbook lists: Muslim 46.1%, folk religions 30.6%, Christian 18.9%, other or unaffiliated 4.4% (2020 est.). We add up the groups it names into seven.',
      },
    ),
    cameFrom: by.population.cameFrom.of(
      {
        CAN: 0.0023,
        CPV: 0.0224,
        FRA: 0.0044,
        GIN: 0.2013,
        GMB: 0.0609,
        LBR: 0.0353,
        MRT: 0.0227,
        PRT: 0.0335,
        SEN: 0.5068,
        SLE: 0.0326,
        USA: 0.0126,
      },
      2024,
    ),
    netMigration: by.population.netMigration.of(-0.00072, 2024),
  },

  // Work and pay

  work: {
    force: by.work.force.of(897_397, 2025),
    employed: by.work.employed.of(873_746, 2025),
    unemployed: by.work.unemployed.of(0.026355, 2025),
    outForAYear: by.work.outForAYear.of(0.447632, 2022, {
      at: 'UNE_TUNE_SEX_AGE_DUR_NB_A; sex=SEX_T; DUR_AGGREGATE_MGE12 / the sum of all durations given; survey BB:15952',
    }),
    findWorkInAMonth: estimatedBy(method.jobFindingFromLongTerm),
    takePart: by.work.takePart.of(0.64683, 2025),
    forTheState: by.work.forTheState.workSurveys.of(0.065076, 2022, {
      at: 'EMP_TEMP_SEX_AGE_INS_NB_A; sex=SEX_T; survey BB:15952',
    }),
    selfEmployed: by.work.selfEmployed.of(0.75588, 2025),
    informal: by.work.informal.of(0.94172, 2022, {
      at: 'EMP_NIFL_SEX_RT_A; sex=SEX_T; survey BB:15952',
    }),
    informalOutsideFarms: by.work.informalOutsideFarms.of(0.84995, 2022, {
      at: 'SDG_0831_SEX_ECO_RT_A; sex=SEX_T; classif1=ECO_SECTOR_NAG; survey BB:15952',
    }),
    averagePay: estimatedBy(method.averagePayFromCostRatio),
    readyForAi: by.work.readyForAi.of(0.265, 2023),
    groups: estimatedBy(method.groupSplitOwn),
    payOfGroups: estimatedBy(method.payByGroup),
    payMedian: by.work.payMedian.of(0.6823, 2022, {
      at: 'EAR_EMTM_SEX_NB_A / EAR_EMTA_SEX_NB_A; SEX_T; survey BB:15952',
    }),
    bestPaidTenthFrom: estimatedBy(method.payTopTenth),
    paySpreadWithin: estimatedBy(method.paySpreadWithin),
    payOfTenths: by.work.payOfTenths.of(
      {
        d1: 0.0047,
        d2: 0.00983,
        d3: 0.01657,
        d4: 0.02653,
        d5: 0.03866,
        d6: 0.0527,
        d7: 0.07268,
        d8: 0.1057,
        d9: 0.1767,
        d10: 0.4959,
      },
      2025,
    ),
    bornAbroad: estimatedBy(method.migrantsFill),
    withoutCitizenship: by.work.withoutCitizenship.of(0.0138, 2022, {
      at: 'ILOSTAT EMP_TEMP_SEX_OCU_CCT_NB_A, 2022, survey BB:15952, OCU_ISCO08_TOTAL, CCT_CIT_NONCIT / CCT_CIT_TOTAL',
    }),
    bornAbroadByGroup: estimatedBy(method.migrantsFill),
    withoutCitizenshipByGroup: estimatedBy(method.migrantsByGroup),
    ageWithoutCitizenship: estimatedBy(method.noncitizenAge),
    lowestPay: estimatedBy(method.minimumToMiddle),
    fullTimeHours: estimatedBy(method.fullTimeHoursByBands),
    workplaces: by.work.workplaces.iloWorkplaceSize.of(
      { large: 0.01831, middle: 0.03779, small: 0.9439 },
      2018,
      {
        at: 'EMP_TEMP_SEX_ECO_EST_NB, BA:15635, making, building, mines and power, and market services, 2018',
        note: 'Workers by the size of their workplace, outside farming and government. A branch of a large company can be small. We exclude 17,797 with unknown size. The shares cover 129,178 with a known size. ILO flags 10–19, 20–49, 50 or more in manufacturing as unreliable (U). The survey lacks these sizes in construction — 50 or more (blank, U). In construction the total differs from the counts shown by 95 people. We leave that difference unassigned. ILO flags 20–49 in construction as unreliable (U). The survey lacks these sizes in mining and utilities — 5–9 (blank, U), 10–19 (no row), 20–49 (blank, U), 50 or more (blank, U). In mining and utilities the total differs from the counts shown by 330 people. We leave that difference unassigned. ILO flags unknown size in mining and utilities as unreliable (U).',
      },
    ),
    payWhereTheyCameFrom: estimatedBy(method.migrantsHome),
    workWhereTheyCameFrom: estimatedBy(method.migrantsHome),
    yearsInTheJob: estimatedBy(method.fillMedian),
  },

  jobs: {
    workers: withRest(
      by.jobs.workers.of({ doctors: 0.000607 }, 2022),
      estimatedBy(method.occupationSplitOwn, method.detailPublishedNurses, method.detailSplitUs),
    ),
    pay: estimatedBy(method.payByOccupationUsSpread, method.healthPayRelation),
    hours: withRest(table.jobs.hours.GNB, estimatedBy(method.hoursOfGroup)),
    byIsco: by.jobs.byIsco.of(
      {
        '1': 2881,
        '2': 36_279,
        '3': 8762,
        '4': 12_328,
        '5': 147_937,
        '7': 53_953,
        '8': 23_053,
        '96': 588_554,
      },
      2025,
    ),
    informalByIsco: by.jobs.informalByIsco.of(
      { '0': 0.437, '2': 0.5335, '3': 0.5978, '4': 0.5027, '5': 0.8577, '8': 0.8699, '9': 0.9819 },
      2022,
      {
        at: 'EES_TEES_SEX_IFL_OCU_NB_A, GNB, BB:15952, both sexes, informal over all, ISCO-08 major groups',
      },
    ),
    stateByIsic: table.jobs.stateByIsic.GNB,
    byIsic: table.jobs.byIsic.GNB,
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
    benefitReaches: by.jobLoss.benefitReaches.of(0, 2022),
    assistance: estimatedBy(method.assistancePoorestPeers),
    assistanceReaches: estimatedBy(method.assistanceCoverage),
    haveARight: estimatedBy(method.benefitRightAfterJobLoss),
    notice: by.jobLoss.notice.of({ y1: 0, y5: 0, y10: 0 }, 2019, {
      at: words(
        'Panel 2003-2019, EW2020, Guinea-Bissau, Notice period for redundancy dismissal, ',
        { y1: '1 year', y5: '5 years', y10: '10 years' },
        ' of tenure: 0 weeks',
      ),
    }),
    severance: by.jobLoss.severance.of({ y1: 3, y5: 5, y10: 10 }, 2019, {
      at: words(
        'Panel 2003-2019, EW2020, Guinea-Bissau, Severance pay for redundancy dismissal, ',
        {
          y1: '1 year of tenure: 13',
          y5: '5 years of tenure: 21.67',
          y10: '10 years of tenure: 43.33',
        },
        ' weeks',
      ),
    }),
    temporary: by.jobLoss.temporary.ilostatContracts.of(0.2495, 2018, {
      at: 'EES_TEES_SEX_IND_JBC_NB_A, survey BA:15635, 2018: 9.079 with an end date, 27.31 without, thousand',
    }),
    temporaryByGroup: estimatedBy(method.temporaryByBranch),
    temporaryLasts: estimatedBy(method.fillMedian),
    shortTimeMonths: estimatedBy(method.lawNotRead),
  },

  leavingWork: {
    pensionAge: estimatedBy(method.pensionAgeFill),
    pension: estimatedBy(method.fillMedian),
    pensionReaches: by.leavingWork.pensionReaches.of(0.147, 2020),
    disabilityReaches: by.leavingWork.disabilityReaches.of(0.04, 2020),
    retireEarly: estimatedBy(method.earlyExitAgeMix),
    retireEarlyYears: estimatedBy(method.earlyExitYears),
    leaveIll: estimatedBy(method.earlyExitAgeMix),
    leaveIllYears: estimatedBy(method.earlyExitYears),
  },

  // The state

  state: {
    income: by.state.income.imfWorld.of(0.0762178, 2025, {
      at: 'IMF WoRLD, sector S1311MIXED, 2024: taxes G11 + social contributions as revenue G1 less taxes G11, grants G13 and other revenue G14, 8.83% of GDP; over IMF WoRLD revenue G1 2024 (14.79% of GDP): 59.7% of the state income; times the state income of the WEO, 12.77% of GDP (2025)',
    }),
    spends: by.state.spends.imfOutlookModelled.of(0.1944274, 2025),
    onWelfare: estimatedBy(method.fillMedian),
    onUnemployment: estimatedBy(method.unemploymentSpending),
    onHealth: by.state.onHealth.of(0.009383629, 2023),
    onPolice: estimatedBy(method.fillMedian),
    onPrisons: estimatedBy(method.fillMedian),
    balance: by.state.balance.imfOutlookModelled.of(-0.06674629, 2025),
    debt: by.state.debt.imfOutlookModelled.of(0.75104673, 2025),
    interestPaid: by.state.interestPaid.imfOutlook.of(0.049621, 2025, {
      note: "Interest bill 3.7% of GDP over gross debt, general government, after the interest the state receives. The World Bank's interest payments of the central government give less (3.30% in 2024)",
    }),
    yearsUntilRepaid: estimatedBy(method.fillMedian),
    trusted: estimatedBy(method.gapMedianPeers),
    stateOwesTo: estimatedBy(method.debtHoldersBooks),
    invests: by.state.invests.wbInvestmentByOwner.of(0.05442, 2025),
    budgetRule: by.state.budgetRule.imfFiscalRulesWb.of({ unread: 1 }, 2021, {
      at: 'LU_Fiscal_Rules_Thru_2022.dta, Guinea Bissau, 2021',
      note: note.budgetRuleState4,
    }),
  },

  taxation: normalTaxation.adjusted({
    brings: by.taxation.brings.imfWorld.of(
      {
        other: 0.00764058,
        consumption: 0.0339507,
        income: 0.0082813,
        profit: 0.0139784,
        property: 0.00034275,
        social: 3.45366e-9,
        trade: 0.0120241,
      },
      2025,
      {
        at: words(
          'IMF WoRLD, sector S1311MIXED, 2024: taxes G11 + social contributions as revenue G1 less taxes G11, grants G13 and other revenue G14, 8.83% of GDP; this kind is ',
          {
            other: '10.0%',
            consumption: '44.5%',
            income: '10.9%',
            profit: '18.3%',
            property: '0.4%',
            social: '0.0%',
            trade: '15.8%',
          },
          ' of the taxes, applied to tax_revenue',
        ),
      },
    ),
  }),

  // Money and banks

  currency: westAfricanFranc,

  money: {
    arrangement: by.money.arrangement.of({ peg: 1 }, 2026, {
      at: 'Appendix II.9, pp. 19-23: Guinea-Bissau, row "Conventional peg", column "Exchange rate anchor, euro", WAEMU',
    }),
    inflationThisYear: by.money.inflationThisYear.of(0.025, 2026, {
      note: 'From December to December: 2.5%',
    }),
    aim: by.money.aim.bdfFrancs.of({ law: 1 }, 2026),
  },

  banks: {
    capital: estimatedBy(method.banksFill),
    capitalForRisk: estimatedBy(method.banksFill),
    badLoans: estimatedBy(method.fillMedian),
    officeLoans: estimatedBy(method.officeLoansFromBankCredit),
    officesEmpty: estimatedBy(method.officeVacancyNatural),
    countryOwesBanksAbroad: by.banks.countryOwesBanksAbroad.of(50_180_000, 2025, {
      at: 'WS_LBS_D_PUB, 2025-Q4, stocks, claims, loans and deposits (G), all reporting countries (5A), counterparty GW',
    }),
    countryOwesAbroadWithinAYear: by.banks.countryOwesAbroadWithinAYear.wbIdsShort.of(
      0.0001515,
      2025,
    ),
  },

  // Trade, and what is owned abroad

  abroad: {
    inWhatHouseholdsBuy: estimatedBy(method.fillMedian),
    food: by.abroad.food.of(0.0569, 2018, {
      note: 'Exports of food 15.0% of GDP, imports 9.3%. Positive: the country loses when the price falls.',
    }),
    visitorsSpend: by.abroad.visitorsSpend.of(0.0103357, 2024),
    travellersSpend: by.abroad.travellersSpend.of(0.0372238, 2024),
    sentHome: by.abroad.sentHome.of(0.0989064, 2024),
    sentAway: by.abroad.sentAway.of(0.0385634, 2024),
    exportsBilledIn: by.abroad.exportsBilledIn.of({ other: 0, EUR: 0.7812, USD: 0.2188 }, 2023, {
      note: note.exportsBilledIn7,
    }),
    importsBilledIn: by.abroad.importsBilledIn.of({ other: 0, EUR: 0.8021, USD: 0.1979 }, 2023, {
      note: note.importsBilledIn6,
    }),
    soldAtWorldPrice: estimatedBy(method.worldPriceShareFill),
    boughtAtWorldPrice: by.abroad.boughtAtWorldPrice.of(
      { food: 0.3419, fuel: 0.1284, metals: 0.0051 },
      2018,
      {
        at: words(
          'World Bank ',
          { food: 'TM.VAL.FOOD.ZS.UN', fuel: 'TM.VAL.FUEL.ZS.UN', metals: 'TM.VAL.MMTL.ZS.UN' },
          ' x TM.VAL.MRCH.CD.WT / BM.GSR.GNFS.CD, mean of 2016, 2017, 2018',
        ),
        note: note.worldPriceShareImports2,
      },
    ),
    countryOwnsAbroad: by.abroad.countryOwnsAbroad.imfIipKinds.of(
      {
        all: 0.5291,
        bonds: 0.08753,
        direct: 0.002347,
        loans: 0.2477,
        reserves: 0.1915,
        shares: 0.00006157,
      },
      2024,
      {
        at: words(
          'IMF IIP, GNB, A_P, ',
          {
            all: 'IIP,',
            bonds: 'P_F3_MV,',
            direct: 'D,',
            loans: 'O,',
            reserves: 'R,',
            shares: 'P_F5_MV,',
          },
          ' US dollars, 2024',
        ),
      },
    ),
    countryOwesAbroad: by.abroad.countryOwesAbroad.of(
      { all: 0.8791, bonds: 0.2695, direct: 0.1757, loans: 0.4339 },
      2024,
      {
        at: words(
          'IMF IIP, GNB, L_P, ',
          { all: 'IIP,', bonds: 'P_F3_MV,', direct: 'D,', loans: 'O,' },
          ' US dollars, 2024',
        ),
      },
    ),
    earns: by.abroad.earns.of(
      { all: 0.005386, bonds: 0.002749, direct: 0.0001707, loans: 0.002466 },
      2024,
      {
        at: words(
          'IMF BOP, GNB, CD_T, ',
          { all: '_T_F_D4P,', bonds: 'P_F3_D41,', direct: 'D_F_D4P,', loans: 'O_F_D4P,' },
          ' US dollars, 2024',
        ),
      },
    ),
    pays: by.abroad.pays.of(
      { all: 0.01757, bonds: 0.009959, direct: 0.005065, loans: 0.002549 },
      2024,
      {
        at: words(
          'IMF BOP, GNB, DB_T, ',
          { all: '_T_F_D4P,', bonds: 'P_F3_D41,', direct: 'D_F_D4P,', loans: 'O_F_D4P,' },
          ' US dollars, 2024',
        ),
      },
    ),
    rateOfOtherBanks: estimatedBy(method.policyRateAbroad),
    stateDebtAbroadIn: by.abroad.stateDebtAbroadIn.of({ other: 0.4001, EUR: 0, USD: 0.5999 }, 2025),
    countryOwnsAbroadIn: estimatedBy(method.currencySharesFilled),
    countryOwesAbroadIn: estimatedBy(method.currencySharesFilled),
  },

  links: {
    sellsTo: estimatedBy(method.tradeScaled),
    ownsCompaniesIn: joined(
      by.links.ownsCompaniesIn.imfDip.of({ other: 1_292_000 }, 2023, {
        note: 'All pairs come to 0 billion dollars, and the total of direct investment abroad in the record by kind to 0 billion dollars (2024), a difference of -0 billion dollars. Two things make that total larger: it leaves in the loans that companies abroad gave to their owners here, which this table takes off, and some countries value companies there at market prices and here by the books, as the USA does.',
      }),
      by.links.ownsCompaniesIn.imfDipMeasured.of({ CIV: 3_769_000 }, 2023, {
        at: 'IMF DIP, GNB, reported, OTWD_D_NETAL_FALL_ALL, counterpart CIV, 2023',
        note: '',
      }),
    ),
  },

  // What the country makes

  economy: {
    gdp: by.economy.gdp.worldBank.of(2_525_431_818, 2025),
    gdpAtHomePrices: by.economy.gdpAtHomePrices.of(7_383_278_995, 2025),
    growth: by.economy.growth.of(0.05738925868, 2025),
    usualGrowth: by.economy.usualGrowth.of(0.0421, 2031, {
      note: 'Middle of the last three years of the forecast: 4.5, 4.2, 4.2%',
    }),
    usualRiseOfPrices: by.economy.usualRiseOfPrices.of(0.028, 2031, {
      note: 'Middle of the last three years of the forecast: 2.8, 3.1, 2.3%',
    }),
    inflation: by.economy.inflation.of(0.00874929691, 2025),
    inflationExpected: by.economy.inflationExpected.of(0.0209984, 2031, {
      note: 'Yearly projections: 2026 2.5%, 2027 2.1%, 2028 2.0%, 2029 2.0%, 2030 2.0%, 2031 2.0%',
    }),
    inflationByYear: joined(
      by.economy.inflationByYear.of({ '2026': 0.025 }, 2026, {
        note: note.inflationExpectedByYear,
      }),
      by.economy.inflationByYear.of({ '2027': 0.021 }, 2027),
      by.economy.inflationByYear.of({ '2028': 0.02 }, 2028),
      by.economy.inflationByYear.of({ '2029': 0.02 }, 2029),
      by.economy.inflationByYear.of({ '2030': 0.02 }, 2030),
      by.economy.inflationByYear.of({ '2031': 0.02 }, 2031),
    ),
    householdsBuy: by.economy.householdsBuy.worldBank.of(0.718687721, 2025),
    investment: by.economy.investment.worldBank.of(0.2229375786, 2025),
    stateBuys: by.economy.stateBuys.worldBank.of(0.1550213023, 2025),
    exports: by.economy.exports.worldBank.of(0.1388034895, 2025),
    imports: by.economy.imports.worldBank.of(0.2703941816, 2025),
    goesToWorkers: by.economy.goesToWorkers.of(0.37283, 2025),
    capitalPerGdp: by.economy.capitalPerGdp.of(1.4547, 2023),
    wearOfCapital: by.economy.wearOfCapital.of(0.0297, 2023),
    wearsOutWithoutHomes: estimatedBy(method.wearWithoutHomes),
    homes: estimatedBy(method.banksFill),
    wearOfHomes: estimatedBy(method.banksFill),
    resourceRents: by.economy.resourceRents.of(0.1043, 2021),
    slumpsLast: estimatedBy(method.slumpMonths),
    miningIsFuel: estimatedBy(method.miningFuelShareRents),
    miningIsTheStates: estimatedBy(method.miningStateShareFill),
  },

  industries: {
    valueAdded: withRest(
      by.industries.valueAdded.unAmaBranches.of({ agri: 0.48295, construction: 0.025144 }, 2024),
      estimatedBy(method.sectorUn, method.foodFactories),
    ),
    paysEmployees: estimatedBy(method.fillMedian),
    workForThemselves: withRest(
      table.industries.workForThemselves.GNB,
      estimatedBy(method.kindPayGroup),
    ),
    workers: estimatedBy(method.sectorSplitOwn, method.missingIndustryWorkers),
    soldToHouseholds: estimatedBy(method.fillMedian),
    soldAbroad: estimatedBy(method.fillMedian),
    groups: estimatedBy(method.groupBySector, method.groupBySectorCluster),
    buildsFor: estimatedBy(method.constructionShareFill),
    capital: estimatedBy(method.capitalFill),
    /** Nobody publishes what its industries buy from each other, so it has the table of the world. */
    buysFrom: worldSupply,
  },

  companies: {
    debt: estimatedBy(method.companyDebtFill),
    bankLoans: estimatedBy(method.bankLoansCompaniesCredit),
    loanRate: estimatedBy(method.loanRateOwnGap),
    cash: estimatedBy(method.banksFill),
    profitsOwnedAbroad: by.companies.profitsOwnedAbroad.of(0.018, 2023, {
      at: 'IMF BOP, debit: D_F5_D4S (direct investment income on equity, with reinvested earnings) + P_F5_D4S (portfolio equity income) when reported for every year, 2021, 2022, 2023, 0.0113 of GDP (World Bank NY.GDP.MKTP.CD); over GDP times one minus the labour share (0.6272 of GDP)',
    }),
    profitsFromAbroad: by.companies.profitsFromAbroad.of(0.0003, 2023),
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
      { alone: 0.7944, employees: 0.08665, employers: 0.003373, helping: 0.1156 },
      2018,
      {
        at: 'EMP_TEMP_SEX_STE_ECO_NB, BA:15635, ECO_AGGREGATE_AGR, 2018',
        note: note.farmWorkersByStatus3,
      },
    ),
    eatenAtHome: by.farms.eatenAtHome.of(0.291, 2019),
  },

  // Households and homes

  households: {
    /** The survey asked what people spend. */
    surveyCounts: 'spending',
    income: by.households.income.of(
      {
        d1: 0.0339,
        d2: 0.0454,
        d3: 0.0546,
        d4: 0.0646,
        d5: 0.0747,
        d6: 0.0868,
        d7: 0.1022,
        d8: 0.1214,
        d9: 0.155,
        d10: 0.2613,
      },
      2021,
      {
        at: words('PIP pip endpoint, survey EHCVM 2021.75, welfare_type=consumption; ', {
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
    inequality: by.households.inequality.of(0.3344, 2021, {
      at: 'PIP pip endpoint, survey EHCVM 2021.75, welfare_type=consumption; gini',
    }),
    wealth: estimatedBy(method.fillMedian),
    spend: by.households.spend.incomeSurveys.of(
      {
        d1: 0.0339,
        d2: 0.0454,
        d3: 0.0546,
        d4: 0.0646,
        d5: 0.0747,
        d6: 0.0868,
        d7: 0.1022,
        d8: 0.1214,
        d9: 0.155,
        d10: 0.2613,
      },
      2021,
      {
        at: words(
          'PIP pip endpoint, survey EHCVM 2021.75, welfare_type=consumption; ',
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
    povertyLine: by.households.povertyLine.of(518.9, 2025, {
      at: 'PIP pip endpoint, year 2025, fill_gaps, column spl: 3.137 international dollars of 2021 a day',
      note: '3.14 a day in international dollars of 2021. The newest survey is of 2021, and the World Bank carries it on to 2025. What one person lives on, after taxes and help from the state; pay is before tax, and one pay often feeds a family.',
    }),
    belowPovertyLine: by.households.belowPovertyLine.of(0.3876, 2025, {
      note: note.belowPovertyLine6,
    }),
    livesAs: by.households.livesAs.of(
      {
        alone: 0.009517,
        couple_children: 0.1298,
        couple: 0.07094,
        parent_alone: 0.01821,
        wider: 0.7716,
      },
      2018,
      {
        at: words(
          'GED_TWAP_HHT_NB, BA:15635, ',
          {
            alone: 'HHT_AGGREGATE_O,',
            couple_children: 'HHT_AGGREGATE_K,',
            couple: 'HHT_AGGREGATE_C,',
            parent_alone: 'HHT_AGGREGATE_L,',
            wider: 'HHT_AGGREGATE_E,',
          },
          ' 2018',
        ),
      },
    ),
    atWorkByHousehold: by.households.atWorkByHousehold.of(
      {
        men: {
          alone: 0.7904,
          couple_children: 0.7673,
          couple: 0.7545,
          parent_alone: 0.8971,
          wider: 0.7701,
        },
        women: {
          alone: 0.8116,
          couple_children: 0.5323,
          couple: 0.5541,
          parent_alone: 0.7906,
          wider: 0.6105,
        },
      },
      2018,
      {
        at: words(
          'GED_PEPR_SEX_HHT_CHL_RT, BA:15635, ',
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
          ' 2018',
        ),
      },
    ),
    otherEarner: estimatedBy(method.otherEarner),
    online: by.households.online.of(0.2978, 2024),
    electricity: by.households.electricity.of(0.437, 2024),
  },

  homes: {
    tenure: by.homes.tenure.undataCensusHomes.of({ rent_market: 0.212 }, 2009),
  },

  baskets: {
    spending: estimatedBy(method.spendingShareFill),
    byIndustry: estimatedBy(method.spendingRatioFill),
    incomeFrom: estimatedBy(method.fillMedian),
  },

  // Crime

  crime: {
    murders: by.crime.murders.of(1.119, 2017),
    thefts: estimatedBy(method.gapMedianPeers),
  },
});
