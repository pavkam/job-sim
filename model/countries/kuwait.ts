import { countryModel } from '../kit/country';
import { estimatedBy, withRest } from '../kit/estimate';
import { joined, measured, share, words } from '../kit/number';
import * as method from '../methods';
import { basketCurrency } from '../money/currency';
import * as note from '../notes';
import * as by from '../series';
import * as from from '../sources';
import * as table from '../tables';
import { normalTaxation } from '../taxation/normal';
import { worldSupply } from '../work/supply';

export const kuwait = countryModel({
  name: 'Kuwait',
  code: 'KWT',
  region: 'Arab States',
  incomeLevel: 'High income',

  // Who lives there

  population: {
    size: by.population.size.of(4_865_298, 2025),
    ages: by.population.ages.of(
      { '0_14': 0.1797307145, '15_64': 0.7885202725, '65_plus': 0.03174901302 },
      2025,
    ),
    yearsOfLife: by.population.yearsOfLife.of(84.58, 2024),
    middleAgeOfAdults: by.population.middleAgeOfAdults.of(40.1, 2026),
    yearsLeftAtMiddleAge: by.population.yearsLeftAtMiddleAge.of(42.4, 2026, {
      note: 'At the age of 40.1, if people of each age go on dying as often as now',
    }),
    deathsOfWorkingAge: estimatedBy(method.workingAgeDeathsFromAdultMortality),
    suicides: by.population.suicides.of(2.31, 2021),
    beliefs: by.population.beliefs.of({ other: 0.072, christian: 0.182, muslim: 0.746 }, 2013, {
      at: 'The World Factbook, edition of January 2026, middle-east/ku, People and Society: Religions',
      note: 'The Factbook lists: Muslim (official) 74.6%, Christian 18.2%, other and unspecified 7.2% (2013 est.). We add up the groups it names into seven.',
    }),
    cameFrom: table.population.cameFrom.KWT,
    netMigration: by.population.netMigration.of(0.01837, 2024),
  },

  // Work and pay

  work: {
    force: by.work.force.of(2_992_528, 2025),
    employed: by.work.employed.of(2_926_874, 2025),
    unemployed: by.work.unemployed.of(0.021939, 2025),
    outForAYear: estimatedBy(method.fillClusterMedian),
    findWorkInAMonth: estimatedBy(method.jobFindingFromLongTerm),
    takePart: by.work.takePart.of(0.72586, 2025),
    forTheState: estimatedBy(method.fillClusterMedian),
    selfEmployed: by.work.selfEmployed.of(0.026473, 2025),
    informal: estimatedBy(method.fillClusterMedian),
    averagePay: by.work.averagePay.of(14020.104, 2016, {
      at: 'EAR_EMTA_SEX_ECO_CUR_NB_A; ECO_SECTOR_TOTAL; CUR_TYPE_USD; survey DA:1335 (monthly average of employees times 12)',
    }),
    readyForAi: by.work.readyForAi.of(0.461, 2023),
    groups: estimatedBy(method.groupSplitCluster),
    payOfGroups: estimatedBy(method.payByGroupGulf),
    payMedian: estimatedBy(method.payFromTenths),
    bestPaidTenthFrom: estimatedBy(method.payFromTenths),
    paySpreadWithin: estimatedBy(method.paySpreadFill),
    payOfTenths: by.work.payOfTenths.of(
      {
        d1: 0.01394,
        d2: 0.0329,
        d3: 0.05063,
        d4: 0.06844,
        d5: 0.08366,
        d6: 0.09838,
        d7: 0.1128,
        d8: 0.1316,
        d9: 0.1677,
        d10: 0.2399,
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
    withoutCitizenship: measured(
      share(0.8579),
      from.csbKwtLabourMarket.at(
        'Labour market site, 31-03-2026: non-Kuwaitis in the state, companies and homes 2629716 (homes 783905), Kuwaitis 435572',
        2026,
        'Share of all people at work who are without citizenship. State, companies and homes',
      ),
    ),
    bornAbroadByGroup: estimatedBy(method.migrantsFill),
    withoutCitizenshipByGroup: estimatedBy(method.migrantsFill),
    tiedToTheirJob: estimatedBy(method.jobTiedStay),
    mustLeaveWithin: estimatedBy(method.mustLeave),
    fullTimeHours: estimatedBy(method.hoursFill),
    payWhereTheyCameFrom: estimatedBy(method.migrantsHome),
    workWhereTheyCameFrom: estimatedBy(method.migrantsHome),
  },

  jobs: {
    workers: withRest(
      joined(
        by.jobs.workers.of({ doctors: 0.003417 }, 2020),
        by.jobs.workers.of({ primary_teach: 0.015375 }, 2024, {
          at: 'SE.PRM.TCHR 2024 + SE.PRE.TCHR 2019 Teachers in primary and pre-primary education (number, World Bank WDI from UNESCO)',
          note: 'The newest count of each, from two different years: 35,594 primary teachers in 2024 and 9,408 pre-primary teachers in 2019, divided by all workers. The year of this record is the newer one. Teaching assistants and private-school teachers are counted differently between countries.',
        }),
      ),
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
        '1': 145_058,
        '2': 399_024,
        '3': 240_976,
        '4': 91_349,
        '5': 246_767,
        '7': 647_783,
        '8': 297_765,
        '96': 858_151,
      },
      2025,
    ),
    byIsic: table.jobs.byIsic.KWT,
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
    benefitReaches: by.jobLoss.benefitReaches.of(0.044, 2019, {
      note: 'ILO also has 2021 (2.8%), a pandemic year, not used',
    }),
    assistance: estimatedBy(method.assistanceNone),
    assistanceReaches: estimatedBy(method.assistanceCoverage),
    notice: by.jobLoss.notice.of({ y1: 3, y5: 3, y10: 3 }, 2019, {
      at: words(
        'Panel 2003-2019, EW2020, Kuwait, Notice period for redundancy dismissal, ',
        { y1: '1 year', y5: '5 years', y10: '10 years' },
        ' of tenure: 13 weeks',
      ),
    }),
    severance: by.jobLoss.severance.of({ y1: 0.495, y5: 2.473, y10: 7.5 }, 2019, {
      at: words(
        'Panel 2003-2019, EW2020, Kuwait, Severance pay for redundancy dismissal, ',
        {
          y1: '1 year of tenure: 2.14',
          y5: '5 years of tenure: 10.71',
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
    pensionReaches: by.leavingWork.pensionReaches.of(0.254, 2022),
    disabilityReaches: by.leavingWork.disabilityReaches.of(0.099, 2022),
    retireEarly: estimatedBy(method.fillMedian),
    retireEarlyYears: estimatedBy(method.fillMedian),
    leaveIll: estimatedBy(method.fillMedian),
    leaveIllYears: estimatedBy(method.fillMedian),
  },

  // The state

  state: {
    income: by.state.income.imfWorld.of(0.0284981, 2025, {
      at: 'IMF WoRLD, sector S1311MIXED, 2024: taxes G11 + social security contributions G121, 1.71% of GDP; over IMF WoRLD revenue G1 2024 (43.99% of GDP): 3.9% of the state income; times the state income of the WEO, 73.32% of GDP (2025)',
    }),
    spends: by.state.spends.imfOutlookModelled.of(0.48849374, 2025),
    onWelfare: estimatedBy(method.fillMedian),
    onUnemployment: estimatedBy(method.unemploymentSpending),
    onHealth: by.state.onHealth.of(0.0439482975, 2023),
    onPolice: estimatedBy(method.fillMedian),
    onPrisons: estimatedBy(method.fillMedian),
    balance: by.state.balance.imfOutlookModelled.of(0.24469867, 2025),
    debt: by.state.debt.imfOutlookModelled.of(0.14647709, 2025),
    interestPaid: estimatedBy(method.fillMedian),
    yearsUntilRepaid: by.state.yearsUntilRepaid.of(4.2, 2026),
    trusted: estimatedBy(method.gapMedianPeers),
    fund: estimatedBy(method.swfOutsideEstimate),
    fundAbroad: estimatedBy(method.fundAbroadRead),
    assetsAbroad: by.state.assetsAbroad.of(0.0796, 2025, {
      at: 'IMF IIP, assets, KWT, 2025: O_FL1_S13 + P_F3_S13_MV',
      note: 'End of 2025. loans and deposits 12.5, bonds 0.0 billion dollars. Not reported: shares, so the whole may be larger. A fund that the country counts outside the state is not in it, nor are the reserves of the central bank.',
    }),
    stateOwesTo: estimatedBy(method.debtHoldersFill),
    invests: estimatedBy(method.fillMedian),
    fundTakesIn: measured(
      share({ surplus: 1 }),
      from.ifswfKwt.at(
        'Principle 4: "so as to become a transfer only when there is a surplus in the budget"',
        2022,
        'Until 2020 a tenth of all income of the state went in every year, by the law of 1976.',
      ),
      method.fundRule,
    ),
    fundGivesOut: measured(
      share({ loan: 1 }),
      from.kwtDecree2026.at(
        'Text: "any loan taken from the fund must be repaid once the state budget posts a surplus"',
        2026,
        'Future Generations Fund. Before September 2026 nothing could be taken out without a law for it. Loans in a year may not be more than the usual return of a year.',
      ),
      method.fundRule,
    ),
    fundLendsUpTo: measured(
      share(0.1),
      from.kwtDecree2026.at(
        'Borrowing limits: "the outstanding balance of accumulated loans cannot exceed 10 percent of the reserve\'s net asset value"',
        2026,
        'Future Generations Fund: all loans together.',
      ),
      method.fundRule,
    ),
  },

  taxation: normalTaxation.adjusted({
    brings: by.taxation.brings.imfWorld.of(
      {
        other: 0.0236973,
        consumption: 0,
        income: 0,
        profit: 0,
        property: 0,
        social: 0.00480084,
        trade: 0,
      },
      2025,
      {
        at: words(
          'IMF WoRLD, sector S1311MIXED, 2024: taxes G11 + social security contributions G121, 1.71% of GDP; this kind is ',
          { other: '83.2%', social: '16.8%', rest: '0.0%' },
          ' of the taxes, applied to tax_revenue',
        ),
      },
    ),
  }),

  // Money and banks

  currency: basketCurrency({
    name: 'Kuwaiti dinar',
    bank: {
      rate: by.currency.rate.policyRates.of(0.035, 2026, {
        at: 'BIS WS_CBPOL, monthly, end of period, 2026-11, KW Kuwait',
      }),
    },
    seen: from.imfAr2026.at(
      'Appendix II.9, pp. 19-23: Kuwait, row "Other managed arrangement", column "Exchange rate anchor, composite"',
      2026,
      note.monetaryRegime,
    ),
  }),

  money: {
    arrangement: by.money.arrangement.of({ managed: 1 }, 2026, {
      at: 'Appendix II.9, pp. 19-23: Kuwait, row "Other managed arrangement", column "Exchange rate anchor, composite"',
    }),
    loansFollowTheRate: estimatedBy(method.loanRateFollows),
    inflationThisYear: by.money.inflationThisYear.of(0.02226, 2026, {
      note: 'From December to December: 2.3%',
    }),
  },

  banks: {
    paysTimeSavers: by.banks.paysTimeSavers.wbDepositRate.of(0.0262, 2025),
    paysTimeSaversFollowsTheRate: estimatedBy(method.bankSavingsFollow),
    capital: by.banks.capital.of(0.1141, 2025),
    capitalForRisk: by.banks.capitalForRisk.of(0.169, 2015),
    badLoans: by.banks.badLoans.of(0.01398099919, 2025),
    officeLoans: estimatedBy(method.officeLoansFromBankCredit),
    officesEmpty: estimatedBy(method.officeVacancyNatural),
    countryOwesBanksAbroad: by.banks.countryOwesBanksAbroad.of(34_520_000_000, 2025, {
      at: 'WS_LBS_D_PUB, 2025-Q4, stocks, claims, loans and deposits (G), all reporting countries (5A), counterparty KW',
    }),
  },

  // Trade, and what is owned abroad

  abroad: {
    inWhatHouseholdsBuy: estimatedBy(method.fillMedian),
    fuel: by.abroad.fuel.of(0.4111, 2025, {
      note: 'Exports of fuel 41.3% of GDP, imports 0.2%. Positive: the country loses when the price falls.',
    }),
    metals: by.abroad.metals.of(-0.0052, 2025, {
      note: 'Exports of ores and metals 0.1% of GDP, imports 0.6%. Positive: the country loses when the price falls.',
    }),
    food: by.abroad.food.of(-0.0409, 2025, {
      note: 'Exports of food 0.3% of GDP, imports 4.3%. Positive: the country loses when the price falls.',
    }),
    visitorsSpend: by.abroad.visitorsSpend.of(0.0134878, 2025),
    travellersSpend: by.abroad.travellersSpend.of(0.0810235, 2025),
    sentHome: by.abroad.sentHome.of(0.000152219, 2025),
    sentAway: by.abroad.sentAway.of(0.10649, 2025),
    exportsBilledIn: estimatedBy(method.billedFill),
    importsBilledIn: by.abroad.importsBilledIn.of(
      { other: 0.107, EUR: 0.04381, USD: 0.8492 },
      2023,
      { note: note.importsBilledIn6 },
    ),
    soldAtWorldPrice: by.abroad.soldAtWorldPrice.of(
      { food: 0.0045, fuel: 0.8056, metals: 0.0013 },
      2025,
    ),
    boughtAtWorldPrice: by.abroad.boughtAtWorldPrice.of(
      { food: 0.1037, fuel: 0.0037, metals: 0.0135 },
      2025,
    ),
    countryOwnsAbroad: withRest(
      by.abroad.countryOwnsAbroad.imfIipKinds.of(
        { derivatives: 0.1293, direct: 0.3875, loans: 0.5901, reserves: 0.2597 },
        2025,
        {
          at: words(
            'IMF IIP, KWT, A_P, ',
            { derivatives: 'F_F7_T,', direct: 'D,', loans: 'O,', reserves: 'R,' },
            ' US dollars, 2025',
          ),
        },
      ),
      estimatedBy(method.foreignReckoned),
    ),
    countryOwesAbroad: by.abroad.countryOwesAbroad.of(
      {
        all: 0.9182,
        bonds: 0.1482,
        derivatives: 0.129,
        direct: 0.1117,
        loans: 0.4896,
        shares: 0.03974,
      },
      2025,
    ),
    earns: by.abroad.earns.of(
      {
        all: 0.2742,
        bonds: 0.0426,
        direct: 0.05255,
        loans: 0.06301,
        reserves: 0.01101,
        shares: 0.105,
      },
      2025,
    ),
    pays: by.abroad.pays.of(
      { all: 0.0425, bonds: 0, direct: 0.0228, loans: 0.01907, shares: 0.0006281 },
      2025,
    ),
    rateOfOtherBanks: estimatedBy(method.policyRateAbroad),
    countryOwnsAbroadIn: estimatedBy(method.currencySharesFilled),
    countryOwesAbroadIn: estimatedBy(method.currencySharesFilled),
    agreements: by.abroad.agreements.wtoRta.of(
      { efta_gcc: 2014, gcc_singapore: 2013, gcc: 2003, pafta: 1998 },
      2026,
      {
        at: words(
          'Export of all agreements, sheet 1, RTA ID ',
          { efta_gcc: '462,', gcc_singapore: '921,', gcc: '17,', pafta: '16,' },
          ' columns Current signatories, Type and Entry into Force',
        ),
        note: {
          efta_gcc: 'EFTA - GCC: free trade in goods.',
          gcc_singapore: 'GCC - Singapore: free trade in goods.',
          gcc: 'Gulf Cooperation Council (GCC): a customs union.',
          pafta: 'Pan-Arab Free Trade Area (PAFTA): free trade in goods.',
        },
      },
    ),
  },

  links: {
    sellsTo: table.links.sellsTo.KWT,
    holdsStateBondsOf: by.links.holdsStateBondsOf.usTicHolders.of({ USA: 66_050_000_000 }, 2025, {
      at: 'US Treasury TIC, table 3, column for_treas_pos, Kuwait, 2025-12: 66052 million dollars',
    }),
    holdsBondsOf: table.links.holdsBondsOf.KWT,
    holdsSharesOf: joined(
      by.links.holdsSharesOf.imfHoldings.of({ other: 794_300_000 }, 2025, {
        at: 'Sum of 34 smaller pairs of the same source',
        note: 'All partners each below 0.1% of the GDP of KWT, 34 of them, added up.',
      }),
      by.links.holdsSharesOf.imfHoldingsMeasured.of(
        {
          ARE: 1_468_000_000,
          BHR: 1_000_000_000,
          CYM: 1_902_000_000,
          GBR: 325_000_000,
          QAT: 245_000_000,
          SAU: 1_042_000_000,
          TUR: 180_000_000,
          USA: 2_450_000_000,
        },
        2025,
        {
          note: words('Shares of companies and funds of ', {
            ARE: 'ARE held by residents of KWT as portfolio (stakes under 10%), end of 2025.',
            BHR: 'BHR held by residents of KWT as portfolio (stakes under 10%), end of 2025.',
            CYM: 'CYM held by residents of KWT as portfolio (stakes under 10%), end of 2025. Many of the companies and funds of CYM only pass the money on to other countries.',
            GBR: 'GBR held by residents of KWT as portfolio (stakes under 10%), end of 2025.',
            QAT: 'QAT held by residents of KWT as portfolio (stakes under 10%), end of 2025.',
            SAU: 'SAU held by residents of KWT as portfolio (stakes under 10%), end of 2025.',
            TUR: 'TUR held by residents of KWT as portfolio (stakes under 10%), end of 2025.',
            USA: 'USA held by residents of KWT as portfolio (stakes under 10%), end of 2025.',
          }),
        },
      ),
    ),
    ownsCompaniesIn: table.links.ownsCompaniesIn.KWT,
  },

  // What the country makes

  economy: {
    gdp: by.economy.gdp.worldBank.of(157_209_026_900, 2025),
    gdpAtHomePrices: by.economy.gdpAtHomePrices.of(274_732_320_200, 2025),
    growth: by.economy.growth.of(0.02731825804, 2025),
    usualGrowth: by.economy.usualGrowth.of(0.02262, 2031, {
      note: 'Middle of the last three years of the forecast: 2.3, 2.3, 2.2%',
    }),
    usualRiseOfPrices: by.economy.usualRiseOfPrices.of(-0.00148, 2031, {
      note: 'Middle of the last three years of the forecast: -0.8, -0.1, 0.1%',
    }),
    inflation: by.economy.inflation.of(0.02361959367, 2025),
    inflationExpected: by.economy.inflationExpected.of(0.0214066, 2031, {
      note: 'Yearly projections: 2026 2.2%, 2027 2.4%, 2028 2.3%, 2029 2.1%, 2030 1.9%, 2031 1.9%',
    }),
    inflationByYear: joined(
      by.economy.inflationByYear.of({ '2026': 0.022265 }, 2026, {
        note: note.inflationExpectedByYear,
      }),
      by.economy.inflationByYear.of({ '2027': 0.023969 }, 2027),
      by.economy.inflationByYear.of({ '2028': 0.022955 }, 2028),
      by.economy.inflationByYear.of({ '2029': 0.020742 }, 2029),
      by.economy.inflationByYear.of({ '2030': 0.019346 }, 2030),
      by.economy.inflationByYear.of({ '2031': 0.019173 }, 2031),
    ),
    householdsBuy: by.economy.householdsBuy.worldBank.of(0.4158327536, 2024),
    investment: by.economy.investment.worldBank.of(0.1674715644, 2024),
    stateBuys: by.economy.stateBuys.worldBank.of(0.2579297931, 2024),
    exports: by.economy.exports.worldBank.of(0.5575597683, 2024),
    imports: by.economy.imports.worldBank.of(0.3823493944, 2024),
    goesToWorkers: by.economy.goesToWorkers.of(0.37739, 2025),
    capitalPerGdp: by.economy.capitalPerGdp.of(3.4724, 2023),
    wearOfCapital: by.economy.wearOfCapital.of(0.0608, 2023),
    wearsOutWithoutHomes: estimatedBy(method.wearWithoutHomes),
    homes: estimatedBy(method.banksFill),
    wearOfHomes: estimatedBy(method.banksFill),
    resourceRents: by.economy.resourceRents.of(0.2928, 2020),
    slumpsLast: estimatedBy(method.slumpMonths),
    miningIsFuel: estimatedBy(method.miningFuelShareRents),
    miningIsTheStates: estimatedBy(method.miningStateShareImf),
  },

  industries: {
    valueAdded: withRest(
      by.industries.valueAdded.unAmaBranches.of({ agri: 0.0043444, construction: 0.029532 }, 2024),
      estimatedBy(method.sectorUn, method.foodFactories),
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
    loanRate: by.companies.loanRate.wbLendingRate.of(0.0503, 2025),
    cash: estimatedBy(method.banksFill),
    profitsOwnedAbroad: by.companies.profitsOwnedAbroad.of(0.0244, 2023, {
      at: 'IMF BOP, debit: D_F5_D4S (direct investment income on equity, with reinvested earnings) + P_F5_D4S (portfolio equity income), 2021, 2022, 2023, 0.0152 of GDP (World Bank NY.GDP.MKTP.CD); over GDP times one minus the labour share (0.6226 of GDP)',
    }),
    profitsFromAbroad: by.companies.profitsFromAbroad.of(0.1418, 2023),
    machinesFromAbroad: estimatedBy(method.machineImportFill),
    marketValue: by.companies.marketValue.of(1.09489, 2025),
    pricePerProfit: by.companies.pricePerProfit.of(16.05, 2026, {
      note: 'Median of the trailing price-to-earnings ratios of 84 listed companies; a median of companies, not the price of the whole market over its profits',
    }),
    safeReturn: estimatedBy(method.safeReturn),
    ownersAskForRisk: by.companies.ownersAskForRisk.of(0.0514, 2026),
    lendersAskForRisk: estimatedBy(method.lendersAskRisk),
    lostToCrime: estimatedBy(method.gapMedianPeers),
    theftInsured: estimatedBy(method.gapMedianPeers),
    capital: estimatedBy(method.capitalFill),
    borrowed: estimatedBy(method.fillMedian),
    profitTax: by.companies.profitTax.of(0.15, 2026),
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
    povertyLine: by.households.povertyLine.of(5482, 2025, {
      at: 'PIP pip endpoint, year 2025, fill_gaps, column spl: 21.134 international dollars of 2021 a day',
      note: '21.13 a day in international dollars of 2021. There is no household survey of this country: the World Bank predicts how its people live from GDP per person, child mortality, life expectancy and how many live in the countryside, so this is rough. What one person lives on, after taxes and help from the state; pay is before tax, and one pay often feeds a family.',
    }),
    belowPovertyLine: by.households.belowPovertyLine.of(0.1397, 2025, {
      note: note.belowPovertyLine10,
    }),
    online: by.households.online.of(1, 2025),
    electricity: by.households.electricity.of(1, 2024),
  },

  homes: {
    tenure: by.homes.tenure.undataCensusHomes.of({ rent_market: 0.5678 }, 2011),
  },

  baskets: {
    spending: estimatedBy(method.spendingShareFill),
    byIndustry: estimatedBy(method.spendingRatioFill),
    incomeFrom: estimatedBy(method.fillMedian),
  },

  // Crime

  crime: {
    murders: by.crime.murders.of(0.25, 2020),
    thefts: estimatedBy(method.gapMedianPeers),
  },
});
