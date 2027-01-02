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

export const solomonIslands = countryModel({
  name: 'Solomon Islands',
  code: 'SLB',
  region: 'Asia and the Pacific',
  incomeLevel: 'Lower-middle income',

  // Who lives there

  population: {
    size: by.population.size.of(838_645, 2025),
    ages: by.population.ages.of(
      { '0_14': 0.3655758005, '15_64': 0.5977370653, '65_plus': 0.03668713419 },
      2025,
    ),
    yearsOfLife: by.population.yearsOfLife.of(70.694, 2024),
    middleAgeOfAdults: by.population.middleAgeOfAdults.of(35.6, 2026),
    yearsLeftAtMiddleAge: by.population.yearsLeftAtMiddleAge.of(38.3, 2026, {
      note: 'At the age of 35.6, if people of each age go on dying as often as now',
    }),
    deathsOfWorkingAge: estimatedBy(method.workingAgeDeathsFromAdultMortality),
    suicides: by.population.suicides.of(19.6, 2021),
    beliefs: by.population.beliefs.of({ other: 0.041, christian: 0.959 }, 2009, {
      at: 'The World Factbook, edition of January 2026, australia-oceania/bp, People and Society: Religions',
      note: 'The Factbook lists: Protestant 73.4% (Church of Melanesia 31.9%, South Sea Evangelical 17.1%, Seventh Day Adventist 11.7%, United Church 10.1%, Christian Fellowship Church 2.5%), Roman Catholic 19.6%, other Christian 2.9%, other 4%, unspecified 0.1% (2009 est.). We add up the groups it names into seven.',
    }),
    cameFrom: table.population.cameFrom.SLB,
    netMigration: by.population.netMigration.of(0.00423, 2024),
  },

  // Work and pay

  work: {
    force: by.work.force.of(448_387, 2025),
    employed: by.work.employed.of(441_975, 2025),
    unemployed: by.work.unemployed.of(0.0143, 2025),
    outForAYear: estimatedBy(method.fillClusterMedian),
    findWorkInAMonth: estimatedBy(method.jobFindingFromLongTerm),
    takePart: by.work.takePart.of(0.84274, 2025),
    forTheState: by.work.forTheState.workSurveys.of(0.099072, 2013, {
      at: 'EMP_TEMP_SEX_AGE_INS_NB_A; sex=SEX_T; survey BB:14050',
    }),
    selfEmployed: by.work.selfEmployed.of(0.694582, 2025),
    informal: estimatedBy(method.fillClusterMedian),
    averagePay: estimatedBy(method.averagePayFromCostRatio),
    readyForAi: estimatedBy(method.aiPreparednessFill),
    groups: estimatedBy(method.groupSplitCluster),
    payOfGroups: estimatedBy(method.payByGroupCluster),
    payMedian: by.work.payMedian.of(0.6048, 2005, {
      at: 'EAR_EMTM_SEX_NB_A / EAR_EMTA_SEX_NB_A; SEX_T; survey BB:14050',
    }),
    bestPaidTenthFrom: estimatedBy(method.payTopTenth),
    paySpreadWithin: estimatedBy(method.paySpreadWithin),
    payOfTenths: by.work.payOfTenths.of(
      {
        d1: 0.00542,
        d2: 0.01017,
        d3: 0.01662,
        d4: 0.02727,
        d5: 0.04094,
        d6: 0.061,
        d7: 0.0897,
        d8: 0.1257,
        d9: 0.1837,
        d10: 0.4395,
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
    fullTimeHours: estimatedBy(method.fullTimeHoursByBands),
    payWhereTheyCameFrom: estimatedBy(method.migrantsHome),
    workWhereTheyCameFrom: estimatedBy(method.migrantsHome),
    yearsInTheJob: estimatedBy(method.fillMedian),
  },

  jobs: {
    workers: withRest(
      joined(
        by.jobs.workers.of({ doctors: 0.000431 }, 2023),
        by.jobs.workers.of({ primary_teach: 0.016768 }, 2024, {
          at: 'SE.PRM.TCHR 2024 + SE.PRE.TCHR 2018 Teachers in primary and pre-primary education (number, World Bank WDI from UNESCO)',
          note: 'The newest count of each, from two different years: 5,327 primary teachers in 2024 and 2,084 pre-primary teachers in 2018, divided by all workers. The year of this record is the newer one. Teaching assistants and private-school teachers are counted differently between countries.',
        }),
      ),
      estimatedBy(
        method.occupationSplitCluster,
        method.detailPublishedNurses,
        method.detailSplitUs,
      ),
    ),
    pay: estimatedBy(method.payByOccupationUsSpread, method.healthPayRelation),
    hours: withRest(table.jobs.hours.SLB, estimatedBy(method.hoursOfGroup, method.hoursFill)),
    byIsco: by.jobs.byIsco.of(
      {
        '1': 6467,
        '2': 47_612,
        '3': 15_868,
        '4': 7814,
        '5': 119_457,
        '7': 26_461,
        '8': 16_071,
        '96': 202_225,
      },
      2025,
    ),
    stateByIsic: table.jobs.stateByIsic.SLB,
    byIsic: table.jobs.byIsic.SLB,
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
    assistance: estimatedBy(method.assistanceNone),
    assistanceReaches: estimatedBy(method.assistanceCoverage),
    haveARight: estimatedBy(method.benefitRightAfterJobLoss),
    notice: by.jobLoss.notice.of({ y1: 1, y5: 1, y10: 1 }, 2019),
    severance: by.jobLoss.severance.of({ y1: 0.462, y5: 2.308, y10: 4.615 }, 2019, {
      at: words(
        'Panel 2003-2019, EW2020, Solomon Islands, Severance pay for redundancy dismissal, ',
        { y1: '1 year of tenure: 2', y5: '5 years of tenure: 10', y10: '10 years of tenure: 20' },
        ' weeks',
      ),
    }),
    temporary: estimatedBy(method.fillMedian),
    temporaryLasts: estimatedBy(method.fillMedian),
    shortTimeMonths: estimatedBy(method.lawNotRead),
  },

  leavingWork: {
    pension: estimatedBy(method.fillMedian),
    pensionReaches: by.leavingWork.pensionReaches.of(0, 2021),
    disabilityReaches: by.leavingWork.disabilityReaches.of(0.024, 2019),
    retireEarly: estimatedBy(method.fillMedian),
    retireEarlyYears: estimatedBy(method.fillMedian),
    leaveIll: estimatedBy(method.fillMedian),
    leaveIllYears: estimatedBy(method.fillMedian),
  },

  // The state

  state: {
    income: by.state.income.oecdTaxes.of(0.27953, 2025, {
      at: 'OECD Global Revenue Statistics (DF_RSGLOBAL), sector S1311, 2024, 23.97% of GDP; over IMF WoRLD revenue G1 2024 (32.72% of GDP): 73.3% of the state income; times the state income of the WEO, 38.16% of GDP (2025)',
      note: note.taxRevenue2,
    }),
    spends: by.state.spends.imfOutlookModelled.of(0.42064778, 2025),
    onWelfare: estimatedBy(method.fillMedian),
    onUnemployment: estimatedBy(method.unemploymentSpending),
    onHealth: by.state.onHealth.of(0.033744123, 2023),
    onPolice: estimatedBy(method.fillMedian),
    onPrisons: estimatedBy(method.fillMedian),
    balance: by.state.balance.imfOutlookModelled.of(-0.03906552, 2025),
    debt: by.state.debt.imfOutlookModelled.of(0.29627027, 2025),
    debtHeldAbroad: by.state.debtHeldAbroad.wbQpsd.of(0.699241, 2026, {
      at: 'World Bank Quarterly Public Sector Debt, DP.DOD.DECX.CR.CG.CD / (DP.DOD.DECX.CR.CG.CD + DP.DOD.DECD.CR.CG.CD), central government, 2026Q2',
      note: note.publicDebtHeldAbroad2,
    }),
    interestPaid: by.state.interestPaid.imfOutlook.of(0.020484, 2025, {
      note: "Interest bill 0.6% of GDP over gross debt, general government, after the interest the state receives. The World Bank's interest payments of the central government give less (2.05% in 2024)",
    }),
    yearsUntilRepaid: estimatedBy(method.fillMedian),
    trusted: estimatedBy(method.gapMedianPeers),
    assetsAbroad: by.state.assetsAbroad.of(0, 2025),
    stateOwesTo: by.state.stateOwesTo.imfMfs.of(
      { abroad: 0.6992, banks: 0.04384, central_bank: 0.05402, funds: 0.1668, others: 0.03604 },
      2025,
    ),
    invests: estimatedBy(method.fillMedian),
    stateOwesIn: by.state.stateOwesIn.wbPublicDebtCurrency.of(
      { other: 0.69924, own: 0.30076 },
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
        other: 0.0268081,
        consumption: 0.114135,
        income: 0.0476727,
        profit: 0.0303988,
        property: 0.00203146,
        social: 0,
        trade: 0.0584838,
      },
      2025,
      {
        at: words(
          'OECD Global Revenue Statistics (DF_RSGLOBAL), sector S1311, 2024, 23.97% of GDP; this kind is ',
          {
            other: '9.6%',
            consumption: '40.8%',
            income: '17.1%',
            profit: '10.9%',
            property: '0.7%',
            social: '0.0%',
            trade: '20.9%',
          },
          ' of the taxes, applied to tax_revenue',
        ),
        note: {
          other:
            'Income tax without a known payer: 307.9 million SBD in 2024 for the central government, published by the OECD under heading 1300. That is 9.59% of all taxes, by our calculation. Nobody says whether people or companies paid it, so it stays here',
          rest: '',
        },
      },
    ),
  }),

  // Money and banks

  currency: stillCurrency({
    name: 'Solomon islands dollar',
    bank: {
      rate: measured(
        share(0.015),
        from.cbRateSlb.at('"Policy Rate 1.5% September 2026"', 2026, 'Rate of September 2026'),
      ),
    },
    seen: from.imfAr2026.at(
      'Appendix II.9, pp. 19-23: Solomon Islands, row "Crawl-like arrangement", column "Other"',
      2026,
      note.monetaryRegime,
    ),
  }),

  money: {
    arrangement: by.money.arrangement.of({ crawl_like: 1 }, 2026, {
      at: 'Appendix II.9, pp. 19-23: Solomon Islands, row "Crawl-like arrangement", column "Other"',
    }),
    steeredAgainst: by.money.steeredAgainst.of({ USD: 1 }, 2026, {
      at: 'Appendix II.9, pp. 19-23: Solomon Islands, row "Crawl-like arrangement", column "Other"',
    }),
    bankSteers: by.money.bankSteers.of({ indicators: 1 }, 2026, {
      at: 'Appendix II.9, pp. 19-23: Solomon Islands, row "Crawl-like arrangement", column "Other"',
      note: note.policySteers,
    }),
    inflationThisYear: by.money.inflationThisYear.of(0.05149, 2026, {
      note: 'From December to December: 6.1%',
    }),
    lawfulAim: measured(
      share({ prices: 1 }),
      from.solomonStance2026.at(
        '“its key mandate of maintaining price stability”',
        2026,
        'In the words of the governor. We have not read its law',
      ),
      method.bankLaws,
    ),
    bankMoves: measured(
      share({ rate: 1 }),
      from.solomonStance2026.at(
        '“the policy rate will serve as the Bank’s primary monetary policy”',
        2026,
        'New in 2026. It began at 1.5%',
      ),
      method.bankLaws,
    ),
  },

  banks: {
    paysTimeSavers: by.banks.paysTimeSavers.wbDepositRate.of(0.00408, 2023),
    capital: by.banks.capital.of(0.1446, 2024),
    capitalForRisk: by.banks.capitalForRisk.of(0.3263, 2020),
    badLoans: by.banks.badLoans.of(0.1155629771, 2024),
    officeLoans: estimatedBy(method.officeLoansFromBankCredit),
    officesEmpty: estimatedBy(method.officeVacancyNatural),
    countryOwesBanksAbroad: by.banks.countryOwesBanksAbroad.of(94_670_000, 2025, {
      at: 'WS_LBS_D_PUB, 2025-Q4, stocks, claims, loans and deposits (G), all reporting countries (5A), counterparty SB',
    }),
    countryOwesAbroadWithinAYear: by.banks.countryOwesAbroadWithinAYear.wbQeds.of(0.01652, 2025),
  },

  // Trade, and what is owned abroad

  abroad: {
    inWhatHouseholdsBuy: estimatedBy(method.fillMedian),
    metals: by.abroad.metals.of(0.012, 2018, {
      note: 'Exports of ores and metals 1.3% of GDP, imports 0.1%. Positive: the country loses when the price falls.',
    }),
    food: by.abroad.food.of(-0.0116, 2018, {
      note: 'Exports of food 7.1% of GDP, imports 8.3%. Positive: the country loses when the price falls.',
    }),
    visitorsSpend: by.abroad.visitorsSpend.of(0.0159017, 2025),
    travellersSpend: by.abroad.travellersSpend.of(0.0255621, 2025),
    sentHome: by.abroad.sentHome.of(0.0522982, 2025),
    sentAway: by.abroad.sentAway.of(0.0412988, 2025),
    exportsBilledIn: by.abroad.exportsBilledIn.of({ other: 0.327, EUR: 0, USD: 0.673 }, 2023, {
      note: 'Trade in goods. The share of its own money is not reported and sits inside other. The share of the euro is not reported and sits inside other.',
    }),
    importsBilledIn: by.abroad.importsBilledIn.of({ other: 0.34, EUR: 0, USD: 0.66 }, 2023, {
      note: 'Trade in goods. The share of its own money is not reported and sits inside other. The share of the euro is not reported and sits inside other.',
    }),
    soldAtWorldPrice: by.abroad.soldAtWorldPrice.of(
      { food: 0.1655, fuel: 0, metals: 0.0141 },
      2017,
      {
        at: words(
          'World Bank ',
          { food: 'TX.VAL.FOOD.ZS.UN', fuel: 'TX.VAL.FUEL.ZS.UN', metals: 'TX.VAL.MMTL.ZS.UN' },
          ' x TX.VAL.MRCH.CD.WT / BX.GSR.GNFS.CD, mean of 2015, 2016, 2017',
        ),
        note: 'Old: the country has not reported its trade since 2017.',
      },
    ),
    boughtAtWorldPrice: by.abroad.boughtAtWorldPrice.of(
      { food: 0.1867, fuel: 0.123, metals: 0.0029 },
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
        all: 0.7036,
        bonds: 0,
        derivatives: 0,
        direct: 0.09044,
        loans: 0.1058,
        reserves: 0.483,
        shares: 0.02439,
      },
      2025,
    ),
    countryOwesAbroad: by.abroad.countryOwesAbroad.of(
      { all: 0.7602, bonds: 0, derivatives: 0, direct: 0.4888, loans: 0.2714, shares: 0 },
      2025,
    ),
    earns: by.abroad.earns.of(
      {
        all: 0.02115,
        bonds: 0,
        direct: 0.006167,
        loans: 0.0007079,
        reserves: 0.01327,
        shares: 0.001004,
      },
      2025,
    ),
    pays: by.abroad.pays.of(
      { all: 0.03122, bonds: 0, direct: 0.02808, loans: 0.003136, shares: 0 },
      2025,
    ),
    rateOfOtherBanks: estimatedBy(method.policyRateAbroad),
    stateDebtAbroadIn: by.abroad.stateDebtAbroadIn.of(
      { other: 0.2106, EUR: 0.001096, USD: 0.7883 },
      2025,
      {
        note: words(
          'Long-term debt abroad of the state and public companies, and what the state ',
          {
            other:
              'guarantees. 4% is in yen. Debt in its own money, if any, is in here: the source has no line for it.',
            rest: 'guarantees.',
          },
        ),
      },
    ),
    countryOwnsAbroadIn: estimatedBy(method.currencySharesFilled),
    countryOwesAbroadIn: estimatedBy(method.currencySharesFilled),
    agreements: joined(
      by.abroad.agreements.ecTradeAgreements.of({ eu_pacific_states: 2020 }, 2026, {
        at: 'Table "Agreements in place"; policy.trade.ec.europa.eu/eu-trade-relationships-country-and-region/countries-and-regions/pacific_en, "the entry into force of the agreement with Papua New Guinea in 2009"',
        note: 'EU - Pacific States: free trade in goods.',
      }),
      by.abroad.agreements.ukPreferentialTariffs.of({ uk_pacific_states: 2021 }, 2026, {
        note: note.inTradeAgreement55,
      }),
    ),
  },

  links: {
    sellsTo: table.links.sellsTo.SLB,
    ownsCompaniesIn: joined(
      by.links.ownsCompaniesIn.imfDip.of({ other: 2_345_000 }, 2025, {
        at: 'IMF DIP, reported by partners, INWD_D_NETLA_FALL_ALL, counterpart SLB, sum of 65 small pairs',
        note: 'All pairs come to 0 billion dollars, and the total of direct investment abroad in the record by kind to 0.2 billion dollars (2025), a difference of -0.1 billion dollars. Two things make that total larger: it leaves in the loans that companies abroad gave to their owners here, which this table takes off, and some countries value companies there at market prices and here by the books, as the USA does.',
      }),
      by.links.ownsCompaniesIn.imfDipMeasured.of(
        { CZE: 10_370_000, NLD: 16_450_000, SGP: 2_570_000 },
        2025,
        {
          note: words('SLB does not report, so this is what ', {
            CZE: 'CZE reports.',
            NLD: 'NLD reports. Many companies there only pass the money on to other countries.',
            SGP: 'SGP reports. Many companies there only pass the money on to other countries.',
          }),
        },
      ),
    ),
  },

  // What the country makes

  economy: {
    gdp: by.economy.gdp.worldBank.of(1_749_572_443, 2025),
    gdpAtHomePrices: by.economy.gdpAtHomePrices.of(2_337_820_693, 2025),
    growth: by.economy.growth.of(0.03617150881, 2025),
    usualGrowth: by.economy.usualGrowth.of(0.02954, 2031, {
      note: 'Middle of the last three years of the forecast: 2.9, 3.0, 3.0%',
    }),
    usualRiseOfPrices: by.economy.usualRiseOfPrices.of(0.03048, 2031, {
      note: 'Middle of the last three years of the forecast: 3.0, 3.1, 3.0%',
    }),
    inflation: by.economy.inflation.of(0.03364621893, 2025),
    inflationExpected: by.economy.inflationExpected.of(0.0418055, 2031, {
      note: 'Yearly projections: 2026 5.1%, 2027 5.0%, 2028 4.4%, 2029 4.1%, 2030 3.5%, 2031 3.0%',
    }),
    inflationByYear: joined(
      by.economy.inflationByYear.of({ '2026': 0.05149 }, 2026, {
        note: note.inflationExpectedByYear,
      }),
      by.economy.inflationByYear.of({ '2027': 0.050473 }, 2027),
      by.economy.inflationByYear.of({ '2028': 0.0438 }, 2028),
      by.economy.inflationByYear.of({ '2029': 0.040616 }, 2029),
      by.economy.inflationByYear.of({ '2030': 0.034629 }, 2030),
      by.economy.inflationByYear.of({ '2031': 0.03 }, 2031),
    ),
    householdsBuy: by.economy.householdsBuy.worldBank.of(0.8191689112, 2024),
    investment: by.economy.investment.worldBank.of(0.1946064227, 2024),
    stateBuys: by.economy.stateBuys.worldBank.of(0.2618807891, 2024),
    exports: by.economy.exports.worldBank.of(0.4056850627, 2024),
    imports: by.economy.imports.worldBank.of(0.7078446588, 2024),
    goesToWorkers: by.economy.goesToWorkers.of(0.46935, 2025),
    wearsOutWithoutHomes: estimatedBy(method.wearWithoutHomes),
    homes: estimatedBy(method.banksFill),
    wearOfHomes: estimatedBy(method.banksFill),
    resourceRents: by.economy.resourceRents.of(0.184, 2021),
    slumpsLast: estimatedBy(method.slumpMonths),
    miningIsFuel: estimatedBy(method.miningFuelShareRents),
    miningIsTheStates: estimatedBy(method.miningStateShare),
  },

  industries: {
    valueAdded: withRest(
      by.industries.valueAdded.unAmaBranches.of({ agri: 0.2972, construction: 0.060156 }, 2024),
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
    debt: by.companies.debt.of(0.1069, 2024),
    bankLoans: estimatedBy(method.bankLoansCompaniesCredit),
    loanRate: estimatedBy(method.loanRateUsualGap),
    cash: estimatedBy(method.banksFill),
    profitsOwnedAbroad: by.companies.profitsOwnedAbroad.of(0.0363, 2023, {
      at: 'IMF BOP, debit: D_F5_D4S (direct investment income on equity, with reinvested earnings) + P_F5_D4S (portfolio equity income) when reported for every year, 2021, 2022, 2023, 0.0193 of GDP (World Bank NY.GDP.MKTP.CD); over GDP times one minus the labour share (0.5307 of GDP)',
    }),
    profitsFromAbroad: by.companies.profitsFromAbroad.of(0.005, 2023),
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
      { alone: 0.1195, employees: 0.04606, employers: 0.001707, helping: 0.8327 },
      2013,
      { at: 'EMP_TEMP_SEX_STE_ECO_NB, BB:14050, ECO_AGGREGATE_AGR, 2013' },
    ),
  },

  // Households and homes

  households: {
    /** The survey asked what people spend. */
    surveyCounts: 'spending',
    income: by.households.income.of(
      {
        d1: 0.0276,
        d2: 0.0422,
        d3: 0.052,
        d4: 0.0617,
        d5: 0.0722,
        d6: 0.0828,
        d7: 0.0974,
        d8: 0.118,
        d9: 0.1536,
        d10: 0.2924,
      },
      2012,
      {
        at: words('PIP pip endpoint, survey HIES 2012.79, welfare_type=consumption; ', {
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
        note: 'Survey measures consumption, not income: poor people spend almost all they get, so shares are more equal than income shares would be. The newest survey with tenths of the population is from 2012, 14 years old: it may no longer show how income is shared today',
      },
    ),
    inequality: by.households.inequality.of(0.3705, 2012, {
      at: 'PIP pip endpoint, survey HIES 2012.79, welfare_type=consumption; gini',
      note: 'Survey measures consumption, not income: poor people spend almost all they get, so shares are more equal than income shares would be. The newest survey with tenths of the population is from 2012, 14 years old: it may no longer show how income is shared today',
    }),
    wealth: estimatedBy(method.fillMedian),
    spend: by.households.spend.incomeSurveys.of(
      {
        d1: 0.0276,
        d2: 0.0422,
        d3: 0.052,
        d4: 0.0617,
        d5: 0.0722,
        d6: 0.0828,
        d7: 0.0974,
        d8: 0.118,
        d9: 0.1536,
        d10: 0.2924,
      },
      2012,
      {
        at: words(
          'PIP pip endpoint, survey HIES 2012.79, welfare_type=consumption; ',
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
        note: 'The survey measures consumption, so this is the share of household spending of each tenth, ranked by spending. The newest survey with tenths of the population is from 2012, 14 years old: it may no longer show how income is shared today',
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
    mortgagesUnpaid: estimatedBy(method.mortgageNplFromBankNpl),
    eatOutCheaply: estimatedBy(method.eatingOutCheapFill),
    rent: estimatedBy(method.actualRentTotal),
    rentByIncome: estimatedBy(method.actualRentFilled),
    homes: estimatedBy(method.tenantsFilled),
    tenantsMove: estimatedBy(method.tenantsMovedFilled),
    runningRents: estimatedBy(method.rentRuleFilled),
    povertyLine: by.households.povertyLine.of(1176, 2025, {
      note: '3.00 a day in international dollars of 2021, the lowest line used anywhere. The newest survey is of 2012, and the World Bank carries it on to 2025. What one person lives on, after taxes and help from the state; pay is before tax, and one pay often feeds a family.',
    }),
    belowPovertyLine: by.households.belowPovertyLine.of(0.4813, 2025, {
      note: 'Share of all people whose household has less than the line for each of its members. The newest survey is of 2012, and the World Bank carries it on to 2025.',
    }),
    livesAs: by.households.livesAs.of(
      {
        alone: 0.007403,
        couple_children: 0.5102,
        couple: 0.03036,
        parent_alone: 0.01856,
        wider: 0.4335,
      },
      2013,
      {
        at: words(
          'GED_TWAP_HHT_NB, BB:14050, ',
          {
            alone: 'HHT_AGGREGATE_O,',
            couple_children: 'HHT_AGGREGATE_K,',
            couple: 'HHT_AGGREGATE_C,',
            parent_alone: 'HHT_AGGREGATE_L,',
            wider: 'HHT_AGGREGATE_E,',
          },
          ' 2013',
        ),
      },
    ),
    atWorkByHousehold: by.households.atWorkByHousehold.of(
      {
        men: {
          alone: 0.9812,
          couple_children: 0.9864,
          couple: 0.9939,
          parent_alone: 0.9691,
          wider: 0.9442,
        },
        women: {
          alone: 1,
          couple_children: 0.9108,
          couple: 0.9365,
          parent_alone: 0.9896,
          wider: 0.913,
        },
      },
      2013,
      {
        at: words(
          'GED_PEPR_SEX_HHT_CHL_RT, BB:14050, ',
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
          ' 2013',
        ),
      },
    ),
    otherEarner: estimatedBy(method.otherEarner),
    online: by.households.online.of(0.2904, 2024),
    electricity: by.households.electricity.of(0.815, 2024),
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
    murders: by.crime.murders.of(3.734, 2008),
    thefts: estimatedBy(method.gapMedianPeers),
  },
});
