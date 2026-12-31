import { countryModel } from '../kit/country';
import { estimatedBy, withRest } from '../kit/estimate';
import { joined, words } from '../kit/number';
import * as method from '../methods';
import { peggedCurrency } from '../money/currency';
import * as note from '../notes';
import * as by from '../series';
import * as from from '../sources';
import * as table from '../tables';
import { normalTaxation } from '../taxation/normal';
import { worldSupply } from '../work/supply';
import { hongKongDollar } from '../money/hongKongDollar';

export const macao = countryModel({
  name: 'Macao',
  code: 'MAC',
  region: 'Asia and the Pacific',
  incomeLevel: 'High income',

  // Who lives there

  population: {
    size: by.population.size.of(685_900, 2025),
    ages: by.population.ages.of(
      { '0_14': 0.1370893911, '15_64': 0.7119626264, '65_plus': 0.1509479825 },
      2025,
    ),
    yearsOfLife: by.population.yearsOfLife.of(83.332, 2024),
    middleAgeOfAdults: by.population.middleAgeOfAdults.of(46, 2026),
    yearsLeftAtMiddleAge: by.population.yearsLeftAtMiddleAge.of(38.4, 2026, {
      note: 'At the age of 46.0, if people of each age go on dying as often as now',
    }),
    deathsOfWorkingAge: estimatedBy(method.workingAgeDeathsFromAdultMortality),
    suicides: estimatedBy(method.gapMedianPeers),
    beliefs: by.population.beliefs.of(
      { other: 0.601, buddhist: 0.173, christian: 0.072, unaffiliated: 0.154 },
      2020,
      {
        at: 'The World Factbook, edition of January 2026, east-n-southeast-asia/mc, People and Society: Religions',
        note: 'The Factbook lists: folk religion 58.9%, Buddhist 17.3%, Christian 7.2%, other 1.2%, none 15.4% (2020 est.). We add up the groups it names into seven.',
      },
    ),
    cameFrom: by.population.cameFrom.of(
      { CHN: 0.7449, HKG: 0.0558, PHL: 0.0748, PRT: 0.0052, THA: 0.004 },
      2024,
    ),
    netMigration: by.population.netMigration.of(0.01168, 2024),
  },

  // Work and pay

  work: {
    force: by.work.force.of(425_501, 2025),
    employed: by.work.employed.of(416_226, 2025),
    unemployed: by.work.unemployed.of(0.021798, 2025),
    outForAYear: by.work.outForAYear.of(0.029412, 2013, {
      at: 'UNE_TUNE_SEX_AGE_DUR_NB_A; sex=SEX_T; DUR_AGGREGATE_MGE12 / the sum of all durations given; survey BA:241',
      note: 'Unemployed for 12 months or more, divided by all unemployed whose duration is known, national labour-force survey. The newer surveys of 2014 to 2016 were passed over. In the newest, the number for 12 months or more is missing.',
    }),
    findWorkInAMonth: estimatedBy(method.jobFindingFromLongTerm),
    takePart: by.work.takePart.of(0.68296, 2025),
    forTheState: estimatedBy(method.fillClusterMedian),
    selfEmployed: by.work.selfEmployed.of(0.067281, 2025),
    informal: estimatedBy(method.fillClusterMedian),
    averagePay: by.work.averagePay.of(23487.132, 2018, {
      at: 'EAR_EMTA_SEX_ECO_CUR_NB_A; ECO_SECTOR_TOTAL; CUR_TYPE_USD; survey BA:241 (monthly average of employees times 12)',
    }),
    readyForAi: estimatedBy(method.aiPreparednessFill),
    groups: estimatedBy(method.groupSplitCluster),
    payOfGroups: estimatedBy(method.payByGroupRich),
    payMedian: estimatedBy(method.payFromTenths),
    bestPaidTenthFrom: estimatedBy(method.payFromTenths),
    paySpreadWithin: estimatedBy(method.paySpreadWithin),
    payOfTenths: by.work.payOfTenths.of(
      {
        d1: 0.01306,
        d2: 0.03338,
        d3: 0.04976,
        d4: 0.06674,
        d5: 0.08169,
        d6: 0.09561,
        d7: 0.1127,
        d8: 0.1416,
        d9: 0.176,
        d10: 0.2294,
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
    withoutCitizenship: estimatedBy(method.migrantsFill),
    bornAbroadByGroup: estimatedBy(method.migrantsFill),
    withoutCitizenshipByGroup: estimatedBy(method.migrantsFill),
    ageWithoutCitizenship: estimatedBy(method.noncitizenAge),
    fullTimeHours: estimatedBy(method.fullTimeHoursByBands),
    payWhereTheyCameFrom: estimatedBy(method.migrantsHome),
    workWhereTheyCameFrom: estimatedBy(method.migrantsHome),
  },

  jobs: {
    workers: withRest(
      by.jobs.workers.of({ primary_teach: 0.010129 }, 2024, {
        at: 'SE.PRM.TCHR 2024 + SE.PRE.TCHR 2019 Teachers in primary and pre-primary education (number, World Bank WDI from UNESCO)',
        note: 'The newest count of each, from two different years: 2,896 primary teachers in 2024 and 1,320 pre-primary teachers in 2019, divided by all workers. The year of this record is the newer one. Teaching assistants and private-school teachers are counted differently between countries.',
      }),
      estimatedBy(
        method.occupationSplitCluster,
        method.detailSplitUs,
        method.detailPublishedNurses,
      ),
    ),
    pay: estimatedBy(method.payByOccupationUsSpread, method.healthPayRelation),
    hours: estimatedBy(method.hoursFill),
    byIsco: by.jobs.byIsco.of(
      {
        '1': 47_275,
        '2': 23_468,
        '3': 51_834,
        '4': 115_853,
        '5': 81_758,
        '7': 26_326,
        '8': 11_784,
        '96': 57_928,
      },
      2025,
    ),
    byIsic: table.jobs.byIsic.MAC,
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
    benefitReaches: by.jobLoss.benefitReaches.of(0.068, 2022, { note: '' }),
    assistance: estimatedBy(method.assistancePoorestPeers),
    assistanceReaches: estimatedBy(method.assistanceCoverage),
    notice: estimatedBy(method.fillMedian),
    severance: estimatedBy(method.fillMedian),
    temporary: estimatedBy(method.fillMedian),
    temporaryLasts: estimatedBy(method.fillMedian),
    shortTimeMonths: estimatedBy(method.lawNotRead),
  },

  leavingWork: {
    pensionAge: estimatedBy(method.pensionAgeFill),
    pension: estimatedBy(method.fillMedian),
    pensionReaches: by.leavingWork.pensionReaches.of(1, 2023),
    disabilityReaches: by.leavingWork.disabilityReaches.of(1, 2022),
    retireEarly: estimatedBy(method.earlyExitAgeMix),
    retireEarlyYears: estimatedBy(method.earlyExitYears),
    leaveIll: estimatedBy(method.earlyExitAgeMix),
    leaveIllYears: estimatedBy(method.earlyExitYears),
  },

  // The state

  state: {
    income: by.state.income.imfWorld.of(0.267519, 2025, {
      at: 'IMF WoRLD, sector S13, 2024: taxes G11 + social security contributions G121, 26.02% of GDP; over IMF WoRLD revenue G1 2024 (31.34% of GDP): 83.0% of the state income; times the state income of the WEO, 32.22% of GDP (2025)',
      note: note.taxRevenue3,
    }),
    spends: by.state.spends.imfOutlookModelled.of(0.2392355, 2025),
    onWelfare: by.state.onWelfare.of(0.0562354, 2025),
    onUnemployment: estimatedBy(method.unemploymentSpending),
    onHealth: estimatedBy(method.fillMedian),
    onPolice: estimatedBy(method.fillMedian),
    onPrisons: estimatedBy(method.fillMedian),
    balance: by.state.balance.imfOutlookModelled.of(0.0829792, 2025),
    debt: estimatedBy(method.fillMedian),
    interestPaid: estimatedBy(method.fillMedian),
    yearsUntilRepaid: estimatedBy(method.fillMedian),
    trusted: estimatedBy(method.gapMedianPeers),
    stateOwesTo: estimatedBy(method.debtHoldersFill),
    invests: by.state.invests.wbInvestmentByOwner.of(0.04539, 2025),
  },

  taxation: normalTaxation.adjusted({
    brings: by.taxation.brings.imfWorld.of(
      {
        other: 0.00139301,
        consumption: 0.234303,
        income: 0.00732864,
        profit: 0.0202325,
        property: 0.00329398,
        social: 0.00096758,
        trade: 0,
      },
      2025,
      {
        at: words(
          'IMF WoRLD, sector S13, 2024: taxes G11 + social security contributions G121, 26.02% of GDP; this kind is ',
          {
            other: '0.5%',
            consumption: '87.6%',
            income: '2.7%',
            profit: '7.6%',
            property: '1.2%',
            social: '0.4%',
            trade: '0.0%',
          },
          ' of the taxes, applied to tax_revenue',
        ),
      },
    ),
  }),

  // Money and banks

  currency: peggedCurrency({
    name: 'Macanese pataca',
    to: hongKongDollar,
    bank: {
      rate: by.currency.rate.policyRatesPolicyRateAnchor.of(0.0425, 2026, {
        at: 'BIS WS_CBPOL, monthly, end of period, 2026-11, HK Hong Kong SAR',
        note: 'The money is held to the Hong Kong dollar and we found no published rate of its own bank, so we took the rate of the anchor.',
      }),
    },
    seen: from.imfAr2026.at(
      'Appendix II.9, pp. 19-23: Macao SAR, row "Currency board", column "Exchange rate anchor, other"',
      2026,
      note.monetaryRegime,
    ),
    price: from.imfErAnchor.at(
      'IMF ER, XDC_USD, PA_RT, monthly, MAC over HKG, 2024-M01 to 2026-M09',
      2026,
      'In 33 months one unit of the anchor cost 1.03 of its own money, never more than 0.04% away from that.',
    ),
  }),

  money: {
    arrangement: by.money.arrangement.of({ board: 1 }, 2026, {
      at: 'Appendix II.9, pp. 19-23: Macao SAR, row "Currency board", column "Exchange rate anchor, other"',
    }),
    inflationThisYear: by.money.inflationThisYear.of(0.01831, 2026, {
      note: 'From December to December: 1.8%',
    }),
  },

  banks: {
    paysTimeSavers: by.banks.paysTimeSavers.wbDepositRate.of(0.00322, 2025),
    capital: by.banks.capital.of(0.0374, 2025),
    capitalForRisk: by.banks.capitalForRisk.of(0.1455, 2020),
    badLoans: by.banks.badLoans.of(0.04434469591, 2025),
    officeLoans: estimatedBy(method.officeLoansFromBankCredit),
    officesEmpty: estimatedBy(method.officeVacancyNatural),
    countryOwesBanksAbroad: by.banks.countryOwesBanksAbroad.of(83_860_000_000, 2025, {
      at: 'WS_LBS_D_PUB, 2025-Q4, stocks, claims, loans and deposits (G), all reporting countries (5A), counterparty MO',
    }),
  },

  // Trade, and what is owned abroad

  abroad: {
    inWhatHouseholdsBuy: estimatedBy(method.fillMedian),
    fuel: by.abroad.fuel.of(-0.0194, 2023, {
      note: 'Exports of fuel 0.0% of GDP, imports 1.9%. Positive: the country loses when the price falls.',
    }),
    metals: by.abroad.metals.of(0.0147, 2025, {
      note: 'Exports of ores and metals 1.5% of GDP, imports 0.1%. Positive: the country loses when the price falls.',
    }),
    food: by.abroad.food.of(-0.0426, 2025, {
      note: 'Exports of food 1.2% of GDP, imports 5.5%. Positive: the country loses when the price falls.',
    }),
    visitorsSpend: by.abroad.visitorsSpend.of(0.762366, 2025),
    travellersSpend: by.abroad.travellersSpend.of(0.0543064, 2025),
    sentHome: by.abroad.sentHome.of(0.00336598, 2025),
    sentAway: by.abroad.sentAway.of(0.0493639, 2025),
    exportsBilledIn: by.abroad.exportsBilledIn.of(
      { other: 0.3476, EUR: 0.00569, own: 0.3755, USD: 0.2712 },
      2023,
      { note: note.exportsBilledIn5 },
    ),
    importsBilledIn: by.abroad.importsBilledIn.of(
      { other: 0.514, EUR: 0.04552, own: 0.2896, USD: 0.1508 },
      2023,
      { note: note.importsBilledIn5 },
    ),
    soldAtWorldPrice: by.abroad.soldAtWorldPrice.of(
      { food: 0.0108, fuel: 0, metals: 0.0135 },
      2023,
      {
        at: words(
          'World Bank ',
          { food: 'TX.VAL.FOOD.ZS.UN', fuel: 'TX.VAL.FUEL.ZS.UN', metals: 'TX.VAL.MMTL.ZS.UN' },
          ' x TX.VAL.MRCH.CD.WT / BX.GSR.GNFS.CD, mean of 2020, 2022, 2023',
        ),
      },
    ),
    boughtAtWorldPrice: by.abroad.boughtAtWorldPrice.of(
      { food: 0.1225, fuel: 0.0285, metals: 0.0018 },
      2025,
    ),
    countryOwnsAbroad: by.abroad.countryOwnsAbroad.wbReserves.of({ reserves: 0.5933 }, 2025),
    earns: by.abroad.earns.of(
      {
        all: 0.242,
        bonds: 0.074,
        direct: -0.001109,
        loans: 0.1337,
        reserves: 0.02091,
        shares: 0.0145,
      },
      2025,
      {
        note: {
          direct: 'Below zero, as losses or loans the other way round are taken off.',
          rest: '',
        },
      },
    ),
    pays: by.abroad.pays.of(
      { all: 0.1965, bonds: 0.01708, direct: 0.09862, loans: 0.07967, shares: 0.001151 },
      2025,
    ),
    rateOfOtherBanks: estimatedBy(method.policyRateAbroad),
    agreements: by.abroad.agreements.wtoRta.of({ china_macao: 2003, hong_kong_macao: 2017 }, 2026, {
      at: words(
        'Export of all agreements, sheet 1, RTA ID ',
        { china_macao: '56,', hong_kong_macao: '1029,' },
        ' columns Current signatories, Type and Entry into Force',
      ),
      note: words(
        '',
        { china_macao: 'China', hong_kong_macao: 'Hong Kong, China' },
        ' - Macao, China: free trade in goods.',
      ),
    }),
  },

  links: {
    sellsTo: table.links.sellsTo.MAC,
    holdsBondsOf: table.links.holdsBondsOf.MAC,
    holdsSharesOf: table.links.holdsSharesOf.MAC,
    ownsCompaniesIn: joined(
      by.links.ownsCompaniesIn.imfDip.of({ other: 2_650_000_000 }, 2025),
      by.links.ownsCompaniesIn.imfDipMeasured.of(
        {
          CHN: 9_804_000_000,
          HKG: 865_900_000,
          PRT: -246000000,
          VGB: 124_000_000,
          VNM: 58_940_000,
        },
        2025,
        {
          at: 'IMF DIP, MAC, reported, OTWD_D_NETAL_FALL_ALL, counterpart {cell}, 2025',
          note: words('', {
            'HKG VGB': 'Many companies there only pass the money on to other countries.',
            PRT: 'Below zero: the companies there lent more to their owners than the stake is worth.',
            rest: '',
          }),
        },
      ),
    ),
    banksLendTo: table.links.banksLendTo.MAC,
  },

  // What the country makes

  economy: {
    gdp: by.economy.gdp.worldBank.of(51_640_823_380, 2025),
    gdpAtHomePrices: by.economy.gdpAtHomePrices.of(93_178_122_440, 2025),
    growth: by.economy.growth.of(0.03915513181, 2025),
    usualGrowth: by.economy.usualGrowth.of(0.0301, 2031, { note: note.trendGrowthReal3 }),
    usualRiseOfPrices: by.economy.usualRiseOfPrices.of(0.01367, 2031, {
      note: 'Middle of the last three years of the forecast: 0.9, 1.4, 1.4%',
    }),
    inflation: by.economy.inflation.of(0.003333116773, 2025),
    inflationExpected: by.economy.inflationExpected.of(0.020546, 2031, {
      note: 'Yearly projections: 2026 1.8%, 2027 1.9%, 2028 2.1%, 2029 2.1%, 2030 2.2%, 2031 2.2%',
    }),
    inflationByYear: joined(
      by.economy.inflationByYear.of({ '2026': 0.01831 }, 2026, {
        note: note.inflationExpectedByYear,
      }),
      by.economy.inflationByYear.of({ '2027': 0.018747 }, 2027),
      by.economy.inflationByYear.of({ '2028': 0.021236 }, 2028),
      by.economy.inflationByYear.of({ '2029': 0.02081 }, 2029),
      by.economy.inflationByYear.of({ '2030': 0.022179 }, 2030),
      by.economy.inflationByYear.of({ '2031': 0.022 }, 2031),
    ),
    householdsBuy: by.economy.householdsBuy.worldBank.of(0.3047030622, 2025),
    investment: by.economy.investment.worldBank.of(0.113566099, 2025),
    stateBuys: by.economy.stateBuys.worldBank.of(0.1247895897, 2025),
    exports: by.economy.exports.worldBank.of(0.9268326798, 2025),
    imports: by.economy.imports.worldBank.of(0.4732700535, 2025),
    goesToWorkers: by.economy.goesToWorkers.of(0.30068, 2025),
    capitalPerGdp: by.economy.capitalPerGdp.of(5.9243, 2023),
    wearOfCapital: by.economy.wearOfCapital.of(0.0326, 2023),
    wearsOutWithoutHomes: estimatedBy(method.wearWithoutHomes),
    homes: estimatedBy(method.banksFill),
    wearOfHomes: estimatedBy(method.banksFill),
    resourceRents: by.economy.resourceRents.of(0, 2021),
    slumpsLast: estimatedBy(method.slumpMonths),
    miningIsFuel: estimatedBy(method.miningFuelShareRents),
    miningIsTheStates: estimatedBy(method.miningStateShareFill),
  },

  industries: {
    valueAdded: withRest(
      by.industries.valueAdded.unAmaBranches.of({ agri: 0, construction: 0.032277 }, 2024),
      estimatedBy(method.sectorUn, method.foodFactories),
    ),
    paysEmployees: estimatedBy(method.fillMedian),
    workForThemselves: estimatedBy(method.fillMedian),
    workers: estimatedBy(method.sectorSplitCluster),
    soldToHouseholds: estimatedBy(method.fillMedian),
    soldAbroad: estimatedBy(method.fillMedian),
    groups: estimatedBy(method.groupBySectorCluster),
    buildsFor: estimatedBy(method.constructionShareFill),
    capital: estimatedBy(method.capitalFill),
    /** Nobody publishes what its industries buy from each other, so it has the table of the world. */
    buysFrom: worldSupply,
  },

  companies: {
    debt: estimatedBy(method.companyDebtFill),
    bankLoans: estimatedBy(method.bankLoansCompaniesCredit),
    loanRate: by.companies.loanRate.wbLendingRate.of(0.0545, 2025),
    cash: estimatedBy(method.banksFill),
    profitsOwnedAbroad: by.companies.profitsOwnedAbroad.of(0.0855, 2023, {
      at: 'IMF BOP, debit: D_F5_D4S (direct investment income on equity, with reinvested earnings) + P_F5_D4S (portfolio equity income), 2021, 2022, 2023, 0.0598 of GDP (World Bank NY.GDP.MKTP.CD); over GDP times one minus the labour share (0.6993 of GDP)',
    }),
    profitsFromAbroad: by.companies.profitsFromAbroad.of(0.0268, 2023),
    machinesFromAbroad: estimatedBy(method.machineImportFill),
    pricePerProfit: by.companies.pricePerProfit.of(14.34, 2026, {
      at: 'Damodaran, Country Averages (data as of January 2026), column median(Trailing PE), row Macau',
      note: 'Median of the trailing price-to-earnings ratios of 18 listed companies; a median of companies, not the price of the whole market over its profits',
    }),
    safeReturn: estimatedBy(method.safeReturn),
    ownersAskForRisk: by.companies.ownersAskForRisk.of(0.0501, 2026),
    lendersAskForRisk: estimatedBy(method.lendersAskRisk),
    lostToCrime: estimatedBy(method.gapMedianPeers),
    theftInsured: estimatedBy(method.gapMedianPeers),
    capital: estimatedBy(method.capitalFill),
    borrowed: estimatedBy(method.fillMedian),
    profitTax: by.companies.profitTax.of(0.12, 2026),
    newCapitalTax: by.companies.newCapitalTax.of(0.07197, 2025),
    employersCloseBySize: estimatedBy(method.largeClosingElsewhere),
    staffInClosingBySize: estimatedBy(method.largeClosingElsewhere),
  },

  // Households and homes

  households: {
    income: estimatedBy(method.fillMedian),
    inequality: estimatedBy(method.fillMedian),
    wealth: estimatedBy(method.fillMedian),
    spend: estimatedBy(method.fillMedian),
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
    mortgagesUnpaid: estimatedBy(method.mortgageNplFromBankNpl),
    eatOutCheaply: estimatedBy(method.eatingOutCheapFill),
    rent: estimatedBy(method.actualRentTotal),
    rentByIncome: estimatedBy(method.actualRentFilled),
    homes: estimatedBy(method.tenantsFilled),
    tenantsMove: estimatedBy(method.tenantsMovedFilled),
    runningRents: estimatedBy(method.rentRuleFilled),
    povertyLine: by.households.povertyLine.of(15_410, 2025, {
      at: 'PIP pip endpoint, year 2025, fill_gaps, column spl: 57.353 international dollars of 2021 a day',
      note: '57.35 a day in international dollars of 2021. There is no household survey of this country: the World Bank predicts how its people live from GDP per person, child mortality, life expectancy and how many live in the countryside, so this is rough. What one person lives on, after taxes and help from the state; pay is before tax, and one pay often feeds a family.',
    }),
    belowPovertyLine: by.households.belowPovertyLine.of(0.1263, 2025, {
      note: note.belowPovertyLine10,
    }),
    online: by.households.online.of(0.8983, 2024),
    electricity: by.households.electricity.of(1, 2024),
  },

  homes: {
    tenure: by.homes.tenure.undataCensusHomes.of({ rent_market: 0.1946 }, 2021),
  },

  baskets: {
    spending: estimatedBy(method.spendingShareFill),
    byIndustry: estimatedBy(method.spendingRatioFill),
    incomeFrom: estimatedBy(method.fillMedian),
  },

  // Crime

  crime: {
    murders: by.crime.murders.of(0.56, 2023),
    thefts: estimatedBy(method.gapMedianPeers),
  },
});
