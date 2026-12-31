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

export const republicOfTheCongo = countryModel({
  name: 'Republic of the Congo',
  code: 'COG',
  region: 'Africa',
  incomeLevel: 'Lower-middle income',

  // Who lives there

  population: {
    size: by.population.size.of(6_484_437, 2025),
    ages: by.population.ages.of(
      { '0_14': 0.3994304363, '15_64': 0.5699557263, '65_plus': 0.03061383741 },
      2025,
    ),
    yearsOfLife: by.population.yearsOfLife.of(66.001, 2024),
    middleAgeOfAdults: by.population.middleAgeOfAdults.of(35.2, 2026),
    yearsLeftAtMiddleAge: by.population.yearsLeftAtMiddleAge.of(36.1, 2026, {
      note: 'At the age of 35.2, if people of each age go on dying as often as now',
    }),
    deathsOfWorkingAge: estimatedBy(method.workingAgeDeathsFromAdultMortality),
    suicides: by.population.suicides.of(6.71, 2021),
    beliefs: by.population.beliefs.of(
      { other: 0.103, christian: 0.768, muslim: 0.016, unaffiliated: 0.113 },
      2007,
      {
        at: 'The World Factbook, edition of January 2026, africa/cf, People and Society: Religions',
        note: 'The Factbook lists: Roman Catholic 33.1%, Awakening Churches/Christian Revival 22.3%, Protestant 19.9%, Salutiste 2.2%, Muslim 1.6%, Kimbanguist 1.5%, other 8.1%, none 11.3% (2007 est.). We add up the groups it names into seven.',
      },
    ),
    cameFrom: table.population.cameFrom.COG,
    netMigration: by.population.netMigration.of(-0.00128, 2024),
  },

  // Work and pay

  work: {
    force: by.work.force.of(2_725_564, 2025),
    employed: by.work.employed.of(2_189_241, 2025),
    unemployed: by.work.unemployed.of(0.196775, 2025),
    outForAYear: estimatedBy(method.fillClusterMedian),
    findWorkInAMonth: estimatedBy(method.jobFindingFromLongTerm),
    takePart: by.work.takePart.of(0.69988, 2025),
    forTheState: estimatedBy(method.fillClusterMedian),
    selfEmployed: by.work.selfEmployed.of(0.767572, 2025),
    informal: estimatedBy(method.fillClusterMedian),
    informalOutsideFarms: by.work.informalOutsideFarms.of(0.85026, 2009, {
      at: 'SDG_0831_SEX_ECO_RT_A; sex=SEX_T; classif1=ECO_SECTOR_NAG; survey BA:2624',
    }),
    averagePay: estimatedBy(method.averagePayFromCostRatio),
    readyForAi: by.work.readyForAi.of(0.277, 2023),
    groups: estimatedBy(method.groupSplitCluster),
    payOfGroups: estimatedBy(method.payByGroupCluster),
    payMedian: by.work.payMedian.of(0.7913, 2009, {
      at: 'EAR_EMTM_SEX_NB_A / EAR_EMTA_SEX_NB_A; SEX_T; survey BA:2624',
    }),
    bestPaidTenthFrom: estimatedBy(method.payTopTenth),
    paySpreadWithin: estimatedBy(method.paySpreadWithin),
    payOfTenths: by.work.payOfTenths.of(
      {
        d1: 0.01076,
        d2: 0.01974,
        d3: 0.02932,
        d4: 0.04506,
        d5: 0.06465,
        d6: 0.08447,
        d7: 0.1079,
        d8: 0.1285,
        d9: 0.1664,
        d10: 0.3432,
      },
      2025,
    ),
    bornAbroad: estimatedBy(method.migrantsFill),
    withoutCitizenship: estimatedBy(method.migrantsFill),
    bornAbroadByGroup: estimatedBy(method.migrantsFill),
    withoutCitizenshipByGroup: estimatedBy(method.migrantsFill),
    fullTimeHours: estimatedBy(method.hoursFill),
    payWhereTheyCameFrom: estimatedBy(method.migrantsHome),
    workWhereTheyCameFrom: estimatedBy(method.migrantsHome),
  },

  jobs: {
    workers: withRest(
      by.jobs.workers.of({ doctors: 0.000477 }, 2022),
      estimatedBy(
        method.occupationSplitCluster,
        method.detailPublishedNurses,
        method.detailSplitUs,
      ),
    ),
    pay: estimatedBy(method.payByOccupationUsSpread, method.healthPayRelation),
    hours: estimatedBy(method.hoursFill),
    byIsco: by.jobs.byIsco.of(
      {
        '1': 1797,
        '2': 141_327,
        '3': 176_301,
        '4': 69_892,
        '5': 763_968,
        '7': 297_426,
        '8': 20_987,
        '96': 717_543,
      },
      2025,
    ),
    byIsic: table.jobs.byIsic.COG,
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
    notice: by.jobLoss.notice.of({ y1: 2, y5: 2, y10: 2 }, 2019, {
      at: words(
        'Panel 2003-2019, EW2020, Congo, Rep., Notice period for redundancy dismissal, ',
        { y1: '1 year', y5: '5 years', y10: '10 years' },
        ' of tenure: 8.67 weeks',
      ),
    }),
    severance: by.jobLoss.severance.of({ y1: 0, y5: 1.5, y10: 3.3 }, 2019, {
      at: words(
        'Panel 2003-2019, EW2020, Congo, Rep., Severance pay for redundancy dismissal, ',
        {
          y1: '1 year of tenure: 0',
          y5: '5 years of tenure: 6.5',
          y10: '10 years of tenure: 14.3',
        },
        ' weeks',
      ),
    }),
    temporary: estimatedBy(method.fillMedian),
    temporaryLasts: estimatedBy(method.fillMedian),
    shortTimeMonths: estimatedBy(method.lawNotRead),
  },

  leavingWork: {
    pension: estimatedBy(method.fillMedian),
    pensionReaches: by.leavingWork.pensionReaches.of(0.221, 2011),
    disabilityReaches: estimatedBy(method.fillMedian),
    retireEarly: estimatedBy(method.fillMedian),
    retireEarlyYears: estimatedBy(method.fillMedian),
    leaveIll: estimatedBy(method.fillMedian),
    leaveIllYears: estimatedBy(method.fillMedian),
  },

  // The state

  state: {
    income: by.state.income.oecdTaxes.of(0.106549, 2025, {
      at: 'OECD Global Revenue Statistics (DF_RSGLOBAL), sector S1311, 2024, 11.04% of GDP; over IMF WoRLD revenue G1 2024 (25.61% of GDP): 43.1% of the state income; times the state income of the WEO, 24.72% of GDP (2025)',
      note: note.taxRevenue2,
    }),
    spends: by.state.spends.imfOutlook.of(0.23988647, 2025),
    onWelfare: estimatedBy(method.fillMedian),
    onUnemployment: estimatedBy(method.unemploymentSpending),
    onHealth: by.state.onHealth.of(0.0112095106, 2023),
    onPolice: estimatedBy(method.fillMedian),
    onPrisons: estimatedBy(method.fillMedian),
    balance: by.state.balance.imfOutlook.of(0.00729019, 2025),
    debt: by.state.debt.imfOutlook.of(1.0042193, 2025),
    interestPaid: by.state.interestPaid.imfOutlook.of(0.034523, 2025, {
      note: "Interest bill 3.5% of GDP over gross debt, general government, after the interest the state receives. The World Bank's interest payments of the central government give less (2.10% in 2021)",
    }),
    yearsUntilRepaid: estimatedBy(method.fillMedian),
    trusted: estimatedBy(method.gapMedianPeers),
    fund: by.state.fund.usIcs2025Measured.of(0, 2025, {
      at: 'section 6, Sovereign Wealth Funds, COG: "ROC does not have a sovereign wealth fund (SWF)."',
    }),
    stateOwesTo: estimatedBy(method.debtHoldersBooks),
    invests: by.state.invests.wbInvestmentByOwner.of(0.0555, 2020),
    budgetRule: by.state.budgetRule.cemac2024.of({ number: 1 }, 2025),
    ruleLimits: by.state.ruleLimits.cemac2024.of({ union: { debt: 0.7, deficit: 0.015 } }, 2025),
  },

  taxation: normalTaxation.adjusted({
    brings: by.taxation.brings.oecdTaxes.of(
      {
        other: 0.00147121,
        consumption: 0.0466344,
        income: 0.0228311,
        profit: 0.0119338,
        property: 0.00287956,
        social: 0,
        trade: 0.0207987,
      },
      2025,
      {
        at: words(
          'OECD Global Revenue Statistics (DF_RSGLOBAL), sector S1311, 2024, 11.04% of GDP; this kind is ',
          {
            other: '1.4%',
            consumption: '43.8%',
            income: '21.4%',
            profit: '11.2%',
            property: '2.7%',
            social: '0.0%',
            trade: '19.5%',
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
      at: 'Appendix II.9, pp. 19-23: Rep. of Congo, row "Conventional peg", column "Exchange rate anchor, euro", CEMAC',
    }),
    inflationThisYear: by.money.inflationThisYear.of(0.04, 2026, {
      note: 'From December to December: 4.3%',
    }),
  },

  banks: {
    capital: by.banks.capital.of(0.0886, 2023),
    capitalForRisk: by.banks.capitalForRisk.of(0.2492, 2020),
    badLoans: by.banks.badLoans.of(0.1522150597, 2023),
    officeLoans: estimatedBy(method.officeLoansFromBankCredit),
    officesEmpty: estimatedBy(method.officeVacancyNatural),
    countryOwesBanksAbroad: by.banks.countryOwesBanksAbroad.of(3_717_000_000, 2025, {
      at: 'WS_LBS_D_PUB, 2025-Q4, stocks, claims, loans and deposits (G), all reporting countries (5A), counterparty CG',
    }),
    countryOwesAbroadWithinAYear: by.banks.countryOwesAbroadWithinAYear.wbIdsShort.of(
      0.03167,
      2025,
    ),
  },

  // Trade, and what is owned abroad

  abroad: {
    inWhatHouseholdsBuy: estimatedBy(method.fillMedian),
    fuel: by.abroad.fuel.of(0.4541, 2024, {
      note: 'Exports of fuel 46.5% of GDP, imports 1.1%. Positive: the country loses when the price falls.',
    }),
    metals: by.abroad.metals.of(0.0017, 2024, {
      note: 'Exports of ores and metals 0.5% of GDP, imports 0.3%. Positive: the country loses when the price falls.',
    }),
    food: by.abroad.food.of(-0.0455, 2024, {
      note: 'Exports of food 0.2% of GDP, imports 4.7%. Positive: the country loses when the price falls.',
    }),
    visitorsSpend: by.abroad.visitorsSpend.of(0.0005088, 2021, {
      note: 'Newest year is 2021, when travel had collapsed: not a normal year.',
    }),
    travellersSpend: by.abroad.travellersSpend.of(0.00315716, 2021, {
      note: 'Newest year is 2021, when travel had collapsed: not a normal year.',
    }),
    sentHome: by.abroad.sentHome.of(0.0029651, 2021),
    sentAway: by.abroad.sentAway.of(0.00528298, 2021),
    exportsBilledIn: by.abroad.exportsBilledIn.of(
      { other: 0.0001, EUR: 0.005, own: 0.7435, USD: 0.2514 },
      2023,
    ),
    importsBilledIn: by.abroad.importsBilledIn.of(
      { other: 0.0042, EUR: 0.3304, own: 0.105, USD: 0.5604 },
      2023,
    ),
    soldAtWorldPrice: by.abroad.soldAtWorldPrice.of(
      { food: 0.0048, fuel: 0.627, metals: 0.0215 },
      2021,
      {
        at: words(
          'World Bank ',
          { food: 'TX.VAL.FOOD.ZS.UN', fuel: 'TX.VAL.FUEL.ZS.UN', metals: 'TX.VAL.MMTL.ZS.UN' },
          ' x TX.VAL.MRCH.CD.WT / BX.GSR.GNFS.CD, mean of 2019, 2020, 2021',
        ),
      },
    ),
    boughtAtWorldPrice: by.abroad.boughtAtWorldPrice.of(
      { food: 0.154, fuel: 0.02, metals: 0.0055 },
      2021,
      {
        at: words(
          'World Bank ',
          { food: 'TM.VAL.FOOD.ZS.UN', fuel: 'TM.VAL.FUEL.ZS.UN', metals: 'TM.VAL.MMTL.ZS.UN' },
          ' x TM.VAL.MRCH.CD.WT / BM.GSR.GNFS.CD, mean of 2019, 2020, 2021',
        ),
      },
    ),
    countryOwnsAbroad: by.abroad.countryOwnsAbroad.wbReserves.of({ reserves: 0.04825 }, 2024),
    rateOfOtherBanks: estimatedBy(method.policyRateAbroad),
    stateDebtAbroadIn: by.abroad.stateDebtAbroadIn.of(
      { other: 0.1481, EUR: 0.05727, USD: 0.7947 },
      2025,
    ),
    agreements: by.abroad.agreements.wtoRta.of(
      { afcfta: 2019, cemac: 1999, china_congo: 2026 },
      2026,
      {
        at: words(
          'Export of all agreements, sheet 1, RTA ID ',
          { afcfta: '1086,', cemac: '95,', china_congo: '1365,' },
          ' columns Current signatories, Type and Entry into Force',
        ),
        note: {
          afcfta: 'African Continental Free Trade Area (AfCFTA): free trade in goods.',
          cemac: 'Economic and Monetary Community of Central Africa (CEMAC): a customs union.',
          china_congo: 'China - Congo: free trade in goods.',
        },
      },
    ),
  },

  links: {
    sellsTo: estimatedBy(method.tradeScaled),
  },

  // What the country makes

  economy: {
    gdp: by.economy.gdp.worldBank.of(16_306_633_780, 2025),
    gdpAtHomePrices: by.economy.gdpAtHomePrices.of(47_002_081_000, 2025),
    growth: by.economy.growth.of(0.03082927281, 2025),
    usualGrowth: by.economy.usualGrowth.of(0.03975, 2031, {
      note: 'Middle of the last three years of the forecast: 3.9, 4.0, 4.0%',
    }),
    usualRiseOfPrices: by.economy.usualRiseOfPrices.of(0.00382, 2031, {
      note: 'Middle of the last three years of the forecast: -0.4, 0.4, 0.7%',
    }),
    inflation: by.economy.inflation.of(0.02400695594, 2025),
    inflationExpected: by.economy.inflationExpected.of(0.0323266, 2031, {
      note: 'Yearly projections: 2026 4.0%, 2027 3.4%, 2028 3.0%, 2029 3.0%, 2030 3.0%, 2031 3.0%',
    }),
    inflationByYear: joined(
      by.economy.inflationByYear.of({ '2026': 0.04 }, 2026, { note: note.inflationExpectedByYear }),
      by.economy.inflationByYear.of({ '2027': 0.034 }, 2027),
      by.economy.inflationByYear.of({ '2028': 0.03 }, 2028),
      by.economy.inflationByYear.of({ '2029': 0.03 }, 2029),
      by.economy.inflationByYear.of({ '2030': 0.03 }, 2030),
      by.economy.inflationByYear.of({ '2031': 0.03 }, 2031),
    ),
    householdsBuy: by.economy.householdsBuy.worldBank.of(0.5125395047, 2025),
    investment: by.economy.investment.worldBank.of(0.2908126185, 2025),
    stateBuys: by.economy.stateBuys.worldBank.of(0.1487815832, 2025),
    exports: by.economy.exports.worldBank.of(0.480226133, 2025),
    imports: by.economy.imports.worldBank.of(0.4364640393, 2025),
    goesToWorkers: by.economy.goesToWorkers.of(0.44064, 2025),
    capitalPerGdp: by.economy.capitalPerGdp.of(7.9148, 2023),
    wearOfCapital: by.economy.wearOfCapital.of(0.0371, 2023),
    wearsOutWithoutHomes: estimatedBy(method.wearWithoutHomes),
    homes: estimatedBy(method.banksFill),
    wearOfHomes: estimatedBy(method.banksFill),
    resourceRents: by.economy.resourceRents.of(0.3771, 2021),
    slumpsLast: estimatedBy(method.slumpMonths),
    miningIsFuel: estimatedBy(method.miningFuelShareRents),
    miningIsTheStates: estimatedBy(method.miningStateShare),
  },

  industries: {
    valueAdded: withRest(
      by.industries.valueAdded.unAmaBranches.of({ agri: 0.094403, construction: 0.018982 }, 2024),
      estimatedBy(method.sectorUn),
    ),
    paysEmployees: estimatedBy(method.fillMedian),
    workForThemselves: estimatedBy(method.fillMedian),
    workers: estimatedBy(method.sectorSplitCluster),
    soldToHouseholds: estimatedBy(method.fillMedian),
    soldAbroad: estimatedBy(method.fillMedian, method.miningExportShare),
    groups: estimatedBy(method.groupBySectorCluster),
    buildsFor: estimatedBy(method.constructionShareFill),
    capital: estimatedBy(method.capitalFill),
    /** Nobody publishes what its industries buy from each other, so it has the table of the world. */
    buysFrom: worldSupply,
  },

  companies: {
    debt: by.companies.debt.of(0.0981, 2023),
    bankLoans: estimatedBy(method.bankLoansCompaniesCredit),
    loanRate: estimatedBy(method.banksFill),
    cash: estimatedBy(method.banksFill),
    profitsOwnedAbroad: estimatedBy(method.profitOwnedAbroadFill),
    profitsFromAbroad: estimatedBy(method.profitReceivedAbroadFill),
    machinesFromAbroad: estimatedBy(method.machineImportFill),
    pricePerProfit: estimatedBy(method.fillMedian),
    safeReturn: estimatedBy(method.safeReturn),
    ownersAskForRisk: by.companies.ownersAskForRisk.of(0.159, 2026, {
      at: 'Damodaran, Country Default Spreads and Risk Premiums, January 5, 2026, column Equity Risk Premium, row Congo (Republic of)',
    }),
    lendersAskForRisk: estimatedBy(method.lendersAskRisk),
    lostToCrime: estimatedBy(method.gapMedianPeers),
    theftInsured: estimatedBy(method.gapMedianPeers),
    capital: estimatedBy(method.capitalFill),
    borrowed: estimatedBy(method.fillMedian),
    profitTax: by.companies.profitTax.of(0.28, 2026),
    newCapitalTax: estimatedBy(method.newCapitalTaxFill),
    employersCloseBySize: estimatedBy(method.largeClosingElsewhere),
    staffInClosingBySize: estimatedBy(method.largeClosingElsewhere),
  },

  farms: {
    capitalPerWorker: estimatedBy(method.farmCapital),
  },

  // Households and homes

  households: {
    /** The survey asked what people spend. */
    surveyCounts: 'spending',
    income: by.households.income.of(
      {
        d1: 0.0156,
        d2: 0.0264,
        d3: 0.0357,
        d4: 0.0466,
        d5: 0.059,
        d6: 0.0727,
        d7: 0.0902,
        d8: 0.1166,
        d9: 0.1581,
        d10: 0.3792,
      },
      2011,
      {
        at: words('PIP pip endpoint, survey ECOM 2011.67, welfare_type=consumption; ', {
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
        note: 'Survey measures consumption, not income: poor people spend almost all they get, so shares are more equal than income shares would be. The newest survey with tenths of the population is from 2011, 15 years old: it may no longer show how income is shared today',
      },
    ),
    inequality: by.households.inequality.of(0.4894, 2011, {
      at: 'PIP pip endpoint, survey ECOM 2011.67, welfare_type=consumption; gini',
      note: 'Survey measures consumption, not income: poor people spend almost all they get, so shares are more equal than income shares would be. The newest survey with tenths of the population is from 2011, 15 years old: it may no longer show how income is shared today',
    }),
    wealth: estimatedBy(method.fillMedian),
    spend: by.households.spend.incomeSurveys.of(
      {
        d1: 0.0156,
        d2: 0.0264,
        d3: 0.0357,
        d4: 0.0466,
        d5: 0.059,
        d6: 0.0727,
        d7: 0.0902,
        d8: 0.1166,
        d9: 0.1581,
        d10: 0.3792,
      },
      2011,
      {
        at: words(
          'PIP pip endpoint, survey ECOM 2011.67, welfare_type=consumption; ',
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
        note: 'The survey measures consumption, so this is the share of household spending of each tenth, ranked by spending. The newest survey with tenths of the population is from 2011, 15 years old: it may no longer show how income is shared today',
      },
    ),
    save: estimatedBy(method.fillMedian),
    payTaxes: estimatedBy(method.taxProgressivity),
    savingsLast: estimatedBy(method.savingsMonthsFindex),
    mortgages: estimatedBy(method.householdSplit),
    otherDebt: estimatedBy(method.householdSplit),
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
    povertyLine: by.households.povertyLine.of(518.5, 2025, {
      note: '3.00 a day in international dollars of 2021, the lowest line used anywhere. The newest survey is of 2011, and the World Bank carries it on to 2025. What one person lives on, after taxes and help from the state; pay is before tax, and one pay often feeds a family.',
    }),
    belowPovertyLine: by.households.belowPovertyLine.of(0.5103, 2025, {
      note: 'Share of all people whose household has less than the line for each of its members. The newest survey is of 2011, and the World Bank carries it on to 2025.',
    }),
    otherEarner: estimatedBy(method.otherEarnerFilled),
    online: by.households.online.of(0.4725, 2024),
    electricity: by.households.electricity.of(0.53, 2024),
  },

  homes: {
    tenure: estimatedBy(method.tenantsFilled),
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
