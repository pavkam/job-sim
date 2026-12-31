import { countryModel } from '../kit/country';
import { estimatedBy, withRest } from '../kit/estimate';
import { joined, measured, share, words } from '../kit/number';
import * as method from '../methods';
import { peggedCurrency } from '../money/currency';
import * as note from '../notes';
import * as by from '../series';
import * as from from '../sources';
import * as table from '../tables';
import { normalTaxation } from '../taxation/normal';
import { worldSupply } from '../work/supply';

export const libya = countryModel({
  name: 'Libya',
  code: 'LBY',
  region: 'Africa',
  incomeLevel: 'Upper-middle income',

  // Who lives there

  population: {
    size: by.population.size.of(7_458_555, 2025),
    ages: by.population.ages.of(
      { '0_14': 0.2684720612, '15_64': 0.6796122493, '65_plus': 0.05191568956 },
      2025,
    ),
    yearsOfLife: by.population.yearsOfLife.of(71.121, 2024),
    middleAgeOfAdults: by.population.middleAgeOfAdults.of(40.4, 2026),
    yearsLeftAtMiddleAge: by.population.yearsLeftAtMiddleAge.of(37.1, 2026, {
      note: 'At the age of 40.4, if people of each age go on dying as often as now',
    }),
    deathsOfWorkingAge: estimatedBy(method.workingAgeDeathsFromAdultMortality),
    suicides: by.population.suicides.of(5, 2021),
    beliefs: by.population.beliefs.of(
      {
        other: 0.01,
        buddhist: 0.005,
        christian: 0.027,
        hindu: 0.005,
        jewish: 0.005,
        muslim: 0.966,
        unaffiliated: 0.005,
      },
      2020,
      {
        at: 'The World Factbook, edition of January 2026, africa/ly, People and Society: Religions',
        note: 'The Factbook lists: Muslim (official; virtually all Sunni) 96.6%, Christian 2.7%, Buddhist <1%, Hindu <1%, Jewish <1%, folk religion <1%, other <1%, unaffiliated <1% (2020 est.). We add up the groups it names into seven.',
      },
    ),
    cameFrom: table.population.cameFrom.LBY,
    netMigration: by.population.netMigration.of(-0.00001, 2024),
  },

  // Work and pay

  work: {
    force: by.work.force.of(2_635_999, 2025),
    employed: by.work.employed.of(2_155_803, 2025),
    unemployed: by.work.unemployed.of(0.182169, 2025),
    outForAYear: estimatedBy(method.fillClusterMedian),
    findWorkInAMonth: estimatedBy(method.jobFindingFromLongTerm),
    takePart: by.work.takePart.of(0.48313, 2025),
    forTheState: estimatedBy(method.fillClusterMedian),
    selfEmployed: by.work.selfEmployed.of(0.272376, 2025),
    informal: estimatedBy(method.fillClusterMedian),
    averagePay: estimatedBy(method.averagePayFromCostRatio),
    readyForAi: by.work.readyForAi.of(0.245, 2023),
    groups: estimatedBy(method.groupSplitCluster),
    payOfGroups: estimatedBy(method.payByGroupCluster),
    payMedian: estimatedBy(method.payFromTenths),
    bestPaidTenthFrom: estimatedBy(method.payFromTenths),
    paySpreadWithin: estimatedBy(method.paySpreadWithin),
    payOfTenths: by.work.payOfTenths.of(
      {
        d1: 0.00802,
        d2: 0.02195,
        d3: 0.03367,
        d4: 0.04481,
        d5: 0.05583,
        d6: 0.06629,
        d7: 0.08023,
        d8: 0.11,
        d9: 0.1681,
        d10: 0.4111,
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
    fullTimeHours: estimatedBy(method.hoursFill),
    payWhereTheyCameFrom: estimatedBy(method.migrantsHome),
    workWhereTheyCameFrom: estimatedBy(method.migrantsHome),
  },

  jobs: {
    workers: estimatedBy(
      method.occupationSplitCluster,
      method.detailPublishedLowered,
      method.detailPublishedNurses,
      method.detailSplitUs,
    ),
    pay: estimatedBy(method.payByOccupationUsSpread, method.healthPayRelation),
    hours: estimatedBy(method.hoursFill),
    byIsco: by.jobs.byIsco.of(
      {
        '1': 129_759,
        '2': 227_689,
        '3': 175_195,
        '4': 162_194,
        '5': 350_164,
        '7': 367_689,
        '8': 263_594,
        '96': 479_519,
      },
      2025,
    ),
    byIsic: table.jobs.byIsic.LBY,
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
    notice: by.jobLoss.notice.of({ y1: 1, y5: 1, y10: 1 }, 2019),
    severance: by.jobLoss.severance.of({ y1: 0.5, y5: 2.5, y10: 7.5 }, 2019, {
      at: words(
        'Panel 2003-2019, EW2020, Libya, Severance pay for redundancy dismissal, ',
        {
          y1: '1 year of tenure: 2.17',
          y5: '5 years of tenure: 10.83',
          y10: '10 years of tenure: 32.5',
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
    pensionReaches: by.leavingWork.pensionReaches.of(0.794, 2020),
    disabilityReaches: by.leavingWork.disabilityReaches.of(0.843, 2020),
    retireEarly: estimatedBy(method.fillMedian),
    retireEarlyYears: estimatedBy(method.fillMedian),
    leaveIll: estimatedBy(method.fillMedian),
    leaveIllYears: estimatedBy(method.fillMedian),
  },

  // The state

  state: {
    income: by.state.income.imfWorld.of(0.0124271, 2025, {
      at: 'IMF WoRLD, sector S1311MIXED, 2024: taxes G11 + social security contributions G121, 1.22% of GDP; over IMF WoRLD revenue G1 2024 (69.79% of GDP): 1.7% of the state income; times the state income of the WEO, 71.22% of GDP (2025)',
    }),
    spends: by.state.spends.imfOutlook.of(1.0171195, 2025),
    onWelfare: estimatedBy(method.fillMedian),
    onUnemployment: estimatedBy(method.unemploymentSpending),
    onHealth: by.state.onHealth.of(0.0625568771, 2023),
    onPolice: estimatedBy(method.fillMedian),
    onPrisons: estimatedBy(method.fillMedian),
    balance: by.state.balance.imfOutlook.of(-0.30489978, 2025),
    debt: by.state.debt.imfOutlook.of(1.5379642, 2025),
    interestPaid: by.state.interestPaid.imfOutlook.of(0, 2025, {
      note: 'Interest bill 0.0% of GDP over gross debt, general government, after the interest the state receives. The World Bank has no interest payments for this country since 2019 to compare it with',
    }),
    yearsUntilRepaid: estimatedBy(method.fillMedian),
    trusted: estimatedBy(method.gapMedianPeers),
    fund: estimatedBy(method.swfOutsideEstimate),
    stateOwesTo: estimatedBy(method.debtHoldersFill),
    invests: by.state.invests.wbInvestmentByOwner.of(0.08462, 2025),
    fundTakesIn: measured(
      share({ surplus: 1 }),
      from.ifswfLby.at(
        'Principle 4: "surpluses from the general budget"',
        2025,
        'Much of the fund is frozen by the United Nations. We found no rule for taking money out.',
      ),
      method.fundRule,
    ),
  },

  taxation: normalTaxation.adjusted({
    brings: by.taxation.brings.imfWorld.of(
      {
        other: 0.0108895,
        consumption: 0,
        income: 0,
        profit: 0,
        property: 0,
        social: 0,
        trade: 0.0015376,
      },
      2025,
      {
        at: words(
          'IMF WoRLD, sector S1311MIXED, 2024: taxes G11 + social security contributions G121, 1.22% of GDP; this kind is ',
          { other: '87.6%', trade: '12.4%', rest: '0.0%' },
          ' of the taxes, applied to tax_revenue',
        ),
        note: {
          other:
            'The IMF does not split income taxes between people and companies for this country: they are here',
          rest: '',
        },
      },
    ),
  }),

  // Money and banks

  currency: peggedCurrency({
    name: 'Libyan dinar',
    to: 'a basket',
    bank: {},
    seen: from.imfAr2026.at(
      'Appendix II.9, pp. 19-23: Libya, row "Conventional peg", column "Exchange rate anchor, composite"',
      2026,
      note.monetaryRegime,
    ),
  }),

  money: {
    arrangement: by.money.arrangement.of({ peg: 1 }, 2026, {
      at: 'Appendix II.9, pp. 19-23: Libya, row "Conventional peg", column "Exchange rate anchor, composite"',
    }),
    inflationThisYear: by.money.inflationThisYear.of(0.14082, 2026, {
      note: 'From December to December: 21.1%',
    }),
  },

  banks: {
    capital: estimatedBy(method.banksFill),
    capitalForRisk: estimatedBy(method.banksFill),
    badLoans: estimatedBy(method.fillMedian),
    officeLoans: estimatedBy(method.officeLoansFromBankCredit),
    officesEmpty: estimatedBy(method.officeVacancyNatural),
    countryOwesBanksAbroad: by.banks.countryOwesBanksAbroad.of(1_340_000_000, 2025, {
      at: 'WS_LBS_D_PUB, 2025-Q4, stocks, claims, loans and deposits (G), all reporting countries (5A), counterparty LY',
    }),
  },

  // Trade, and what is owned abroad

  abroad: {
    inWhatHouseholdsBuy: estimatedBy(method.fillMedian),
    fuel: by.abroad.fuel.of(0.3701, 2019, {
      note: 'Exports of fuel 39.9% of GDP, imports 2.9%. Positive: the country loses when the price falls.',
    }),
    metals: by.abroad.metals.of(-0.0008, 2019, {
      note: 'Exports of ores and metals 0.3% of GDP, imports 0.4%. Positive: the country loses when the price falls.',
    }),
    food: by.abroad.food.of(-0.0467, 2019, {
      note: 'Exports of food 0.0% of GDP, imports 4.7%. Positive: the country loses when the price falls.',
    }),
    visitorsSpend: by.abroad.visitorsSpend.of(0, 2023),
    travellersSpend: by.abroad.travellersSpend.of(0.0608677, 2023),
    sentAway: by.abroad.sentAway.of(0.109457, 2023),
    exportsBilledIn: estimatedBy(method.billedFill),
    importsBilledIn: estimatedBy(method.billedFill),
    soldAtWorldPrice: by.abroad.soldAtWorldPrice.of(
      { food: 0.0017, fuel: 0.9287, metals: 0.0088 },
      2019,
      {
        at: words(
          'World Bank ',
          { food: 'TX.VAL.FOOD.ZS.UN', fuel: 'TX.VAL.FUEL.ZS.UN', metals: 'TX.VAL.MMTL.ZS.UN' },
          ' x TX.VAL.MRCH.CD.WT / BX.GSR.GNFS.CD, mean of 2017, 2018, 2019',
        ),
        note: 'Old: the country has not reported its trade since 2019.',
      },
    ),
    boughtAtWorldPrice: by.abroad.boughtAtWorldPrice.of(
      { food: 0.17, fuel: 0.0999, metals: 0.0092 },
      2019,
      {
        at: words(
          'World Bank ',
          { food: 'TM.VAL.FOOD.ZS.UN', fuel: 'TM.VAL.FUEL.ZS.UN', metals: 'TM.VAL.MMTL.ZS.UN' },
          ' x TM.VAL.MRCH.CD.WT / BM.GSR.GNFS.CD, mean of 2017, 2018, 2019',
        ),
        note: 'Old: the country has not reported its trade since 2019.',
      },
    ),
    countryOwnsAbroad: by.abroad.countryOwnsAbroad.wbReserves.of({ reserves: 2.349 }, 2025),
    earns: by.abroad.earns.of(
      { all: 0.09178, bonds: 0, direct: 0.01274, loans: 0.06438, reserves: 0, shares: 0.01466 },
      2023,
    ),
    pays: by.abroad.pays.of({ all: 0.04161, bonds: 0, direct: 0.04161, loans: 0, shares: 0 }, 2023),
    rateOfOtherBanks: estimatedBy(method.policyRateAbroad),
    agreements: by.abroad.agreements.wtoRta.of({ gstp: 1989, pafta: 1998 }, 2026, {
      at: words(
        'Export of all agreements, sheet 1, RTA ID ',
        { gstp: '146,', pafta: '16,' },
        ' columns Current signatories, Type and Entry into Force',
      ),
      note: {
        gstp: 'Global System of Trade Preferences among Developing Countries (GSTP): lower customs on some goods.',
        pafta: 'Pan-Arab Free Trade Area (PAFTA): free trade in goods.',
      },
    }),
  },

  links: {
    sellsTo: estimatedBy(method.tradeScaled),
    ownsCompaniesIn: joined(
      by.links.ownsCompaniesIn.imfDip.of({ other: 231_300_000 }, 2025, {
        at: 'IMF DIP, reported by partners, INWD_D_NETLA_FALL_ALL, counterpart LBY, sum of 67 small pairs',
      }),
      by.links.ownsCompaniesIn.imfDipMeasured.of(
        {
          BHR: 3_609_000_000,
          CHN: 46_170_000,
          ESP: 412_400_000,
          FRA: 182_600_000,
          ITA: 233_600_000,
          LBN: 184_600_000,
          MLI: 67_010_000,
          RWA: 68_370_000,
          TUR: 76_000_000,
          ZAF: 209_200_000,
        },
        2025,
      ),
    ),
  },

  // What the country makes

  economy: {
    gdp: by.economy.gdp.worldBank.of(44_553_798_500, 2025),
    gdpAtHomePrices: by.economy.gdpAtHomePrices.of(128_634_660_700, 2025),
    growth: by.economy.growth.of(0.1587156494, 2025),
    usualGrowth: by.economy.usualGrowth.of(0.02303, 2031, {
      note: 'Middle of the last three years of the forecast: 2.5, 2.3, 2.1%',
    }),
    usualRiseOfPrices: by.economy.usualRiseOfPrices.of(0.11377, 2031, {
      note: 'Middle of the last three years of the forecast: 10.9, 11.6, 11.4%',
    }),
    inflation: by.economy.inflation.of(0.02126157669, 2024),
    inflationExpected: by.economy.inflationExpected.of(0.128994, 2031, {
      note: 'Yearly projections: 2026 14.1%, 2027 16.1%, 2028 13.3%, 2029 12.8%, 2030 11.1%, 2031 10.2%',
    }),
    inflationByYear: joined(
      by.economy.inflationByYear.of({ '2026': 0.14082 }, 2026, {
        note: note.inflationExpectedByYear,
      }),
      by.economy.inflationByYear.of({ '2027': 0.16059 }, 2027),
      by.economy.inflationByYear.of({ '2028': 0.13286 }, 2028),
      by.economy.inflationByYear.of({ '2029': 0.12816 }, 2029),
      by.economy.inflationByYear.of({ '2030': 0.11086 }, 2030),
      by.economy.inflationByYear.of({ '2031': 0.10165 }, 2031),
    ),
    householdsBuy: by.economy.householdsBuy.unSnaMainAggregates.of(0.370811, 2024, {
      at: 'UNdata, National Accounts Estimates of Main Aggregates, GDP by type of expenditure, US dollars: share of GDP, year 2024',
      note: 'Taken from the UN because its parts add up to GDP and the World Bank series does not (found by the review)',
    }),
    investment: by.economy.investment.worldBank.of(0.1786440883, 2025),
    stateBuys: by.economy.stateBuys.unSnaMainAggregates.of(0.383254, 2024, {
      at: 'UNdata, National Accounts Estimates of Main Aggregates, GDP by type of expenditure, US dollars: share of GDP, year 2024',
      note: 'Taken from the UN because its parts add up to GDP and the World Bank series does not (found by the review)',
    }),
    exports: by.economy.exports.unSnaMainAggregates.of(0.393271, 2024, {
      at: 'UNdata, National Accounts Estimates of Main Aggregates, GDP by type of expenditure, US dollars: share of GDP, year 2024',
      note: 'Taken from the UN because its parts add up to GDP and the World Bank series does not (found by the review)',
    }),
    imports: by.economy.imports.unSnaMainAggregates.of(0.291667, 2024, {
      at: 'UNdata, National Accounts Estimates of Main Aggregates, GDP by type of expenditure, US dollars: share of GDP, year 2024',
      note: note.imports2,
    }),
    goesToWorkers: by.economy.goesToWorkers.of(0.4428, 2025),
    wearsOutWithoutHomes: estimatedBy(method.wearWithoutHomes),
    homes: estimatedBy(method.banksFill),
    wearOfHomes: estimatedBy(method.banksFill),
    resourceRents: by.economy.resourceRents.of(0.6103, 2021),
    slumpsLast: estimatedBy(method.slumpMonths),
    miningIsFuel: estimatedBy(method.miningFuelShareRents),
    miningIsTheStates: estimatedBy(method.miningStateShareImf),
  },

  industries: {
    valueAdded: withRest(
      by.industries.valueAdded.unAmaBranches.of({ agri: 0.036219, construction: 0.0312 }, 2024),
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
    debt: estimatedBy(method.companyDebtFill),
    bankLoans: estimatedBy(method.bankLoansCompaniesCredit),
    loanRate: estimatedBy(method.banksFill),
    cash: estimatedBy(method.banksFill),
    profitsOwnedAbroad: by.companies.profitsOwnedAbroad.of(0.0721, 2023, {
      at: 'IMF BOP, debit: D_F5_D4S (direct investment income on equity, with reinvested earnings) + P_F5_D4S (portfolio equity income), 2021, 2022, 2023, 0.0402 of GDP (World Bank NY.GDP.MKTP.CD); over GDP times one minus the labour share (0.5572 of GDP)',
    }),
    profitsFromAbroad: by.companies.profitsFromAbroad.of(0.0212, 2023),
    machinesFromAbroad: estimatedBy(method.machineImportFill),
    pricePerProfit: estimatedBy(method.fillMedian),
    safeReturn: estimatedBy(method.safeReturn),
    ownersAskForRisk: by.companies.ownersAskForRisk.of(0.0813, 2026),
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
  },

  // Households and homes

  households: {
    income: estimatedBy(method.fillMedian),
    inequality: estimatedBy(method.fillMedian),
    wealth: estimatedBy(method.fillMedian),
    spend: estimatedBy(method.fillMedian),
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
    povertyLine: by.households.povertyLine.of(1034, 2025, {
      at: 'PIP pip endpoint, year 2025, fill_gaps, column spl: 7.047 international dollars of 2021 a day',
      note: '7.05 a day in international dollars of 2021. There is no household survey of this country: the World Bank predicts how its people live from GDP per person, child mortality, life expectancy and how many live in the countryside, so this is rough. What one person lives on, after taxes and help from the state; pay is before tax, and one pay often feeds a family.',
    }),
    belowPovertyLine: by.households.belowPovertyLine.of(0.1959, 2025, {
      note: note.belowPovertyLine10,
    }),
    otherEarner: estimatedBy(method.otherEarnerFilled),
    online: by.households.online.of(0.8195, 2024),
    electricity: by.households.electricity.of(0.774, 2024),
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
