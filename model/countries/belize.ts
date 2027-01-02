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
import { dollar } from '../money/dollar';

export const belize = countryModel({
  name: 'Belize',
  code: 'BLZ',
  region: 'Americas',
  incomeLevel: 'Upper-middle income',

  // Who lives there

  population: {
    size: by.population.size.of(422_924, 2025),
    ages: by.population.ages.of(
      { '0_14': 0.2627008635, '15_64': 0.6850190578, '65_plus': 0.05228007869 },
      2025,
    ),
    yearsOfLife: by.population.yearsOfLife.of(73.739, 2024),
    middleAgeOfAdults: by.population.middleAgeOfAdults.of(37.2, 2026),
    yearsLeftAtMiddleAge: by.population.yearsLeftAtMiddleAge.of(38.8, 2026, {
      note: 'At the age of 37.2, if people of each age go on dying as often as now',
    }),
    deathsOfWorkingAge: estimatedBy(method.workingAgeDeathsFromAdultMortality),
    suicides: by.population.suicides.of(4.18, 2021),
    beliefs: by.population.beliefs.of(
      { other: 0.111, christian: 0.733, unaffiliated: 0.155 },
      2010,
      {
        at: 'The World Factbook, edition of January 2026, central-america-n-caribbean/bh, People and Society: Religions',
        note: "The Factbook lists: Roman Catholic 40.1%, Protestant 31.5% (includes Pentecostal 8.4%, Seventh Day Adventist 5.4%, Anglican 4.7%, Mennonite 3.7%, Baptist 3.6%, Methodist 2.9%, Nazarene 2.8%), Jehovah's Witness 1.7%, other 10.5% (includes Baha'i, Buddhist, Hindu, Church of Jesus Christ, Muslim, Rastafarian, Salvation Army), unspecified 0.6%, none 15.5% (2010 est.). We add up the groups it names into seven.",
      },
    ),
    cameFrom: by.population.cameFrom.of(
      {
        CAN: 0.0147,
        CHN: 0.0374,
        DEU: 0.0012,
        GBR: 0.0075,
        GTM: 0.4314,
        HKG: 0.0013,
        HND: 0.1577,
        IND: 0.0108,
        JAM: 0.009,
        MEX: 0.0644,
        SLV: 0.1614,
        USA: 0.0749,
      },
      2024,
    ),
    netMigration: by.population.netMigration.of(0.00338, 2024),
  },

  // Work and pay

  work: {
    force: by.work.force.of(184_287, 2025),
    employed: by.work.employed.of(167_783, 2025),
    unemployed: by.work.unemployed.of(0.089556, 2025),
    outForAYear: by.work.outForAYear.of(0.442773, 2025, {
      at: 'UNE_TUNE_SEX_AGE_DUR_NB_A; sex=SEX_T; DUR_AGGREGATE_MGE12 / (DUR_AGGREGATE_TOTAL - DUR_AGGREGATE_X); survey BA:934',
      note: note.longTermUnemployedShare8,
    }),
    findWorkInAMonth: estimatedBy(method.jobFindingFromLongTerm),
    takePart: by.work.takePart.of(0.591, 2025),
    forTheState: by.work.forTheState.workSurveys.of(0.131523, 2025, {
      at: 'EMP_TEMP_SEX_AGE_INS_NB_A; sex=SEX_T; survey BA:934',
    }),
    selfEmployed: by.work.selfEmployed.of(0.358779, 2025),
    informal: estimatedBy(method.fillClusterMedian),
    averagePay: by.work.averagePay.of(6120, 2020, {
      at: 'EAR_EMTA_SEX_ECO_CUR_NB_A; ECO_SECTOR_TOTAL; CUR_TYPE_USD; survey BA:934 (monthly average of employees times 12)',
    }),
    readyForAi: by.work.readyForAi.of(0.423, 2023),
    groups: estimatedBy(method.groupSplitOwn),
    payOfGroups: estimatedBy(method.payByGroup),
    payMedian: by.work.payMedian.of(0.8515, 2019, {
      at: 'EAR_EMTM_SEX_NB_A / EAR_EMTA_SEX_NB_A; SEX_T; survey BA:934',
    }),
    bestPaidTenthFrom: estimatedBy(method.payTopTenth),
    paySpreadWithin: estimatedBy(method.paySpreadWithin),
    payOfTenths: by.work.payOfTenths.of(
      {
        d1: 0.01931,
        d2: 0.03857,
        d3: 0.05475,
        d4: 0.06768,
        d5: 0.0822,
        d6: 0.09566,
        d7: 0.1077,
        d8: 0.1259,
        d9: 0.1598,
        d10: 0.2485,
      },
      2025,
    ),
    bornAbroad: by.work.bornAbroad.of(0.1562, 2024, {
      at: 'ILOSTAT EMP_TEMP_SEX_OCU_CBR_NB_A, 2024, survey BA:934, by skill level (OCU_SKILL_*), OCU_SKILL_TOTAL, CBR_BIR_FOREIGN / CBR_BIR_TOTAL',
    }),
    withoutCitizenship: estimatedBy(method.migrantsFill),
    bornAbroadByGroup: estimatedBy(method.migrantsByGroup),
    withoutCitizenshipByGroup: estimatedBy(method.migrantsFill),
    ageWithoutCitizenship: estimatedBy(method.noncitizenAge),
    lowestPay: estimatedBy(method.minimumToMiddle),
    fullTimeHours: estimatedBy(method.fullTimeHoursByBands),
    agreementsCover: by.work.agreementsCover.ilostatAgreements.of(0.091, 2012, {
      at: 'ILR_CBCT_NOC_RT_A (FX:3509), 2012',
    }),
    payWhereTheyCameFrom: estimatedBy(method.migrantsHome),
    workWhereTheyCameFrom: estimatedBy(method.migrantsHome),
    yearsInTheJob: estimatedBy(method.fillMedian),
  },

  jobs: {
    workers: withRest(
      by.jobs.workers.of({ primary_teach: 0.017457 }, 2024, {
        at: 'SE.PRM.TCHR 2024 + SE.PRE.TCHR 2019 Teachers in primary and pre-primary education (number, World Bank WDI from UNESCO)',
        note: 'The newest count of each, from two different years: 2,497 primary teachers in 2024 and 432 pre-primary teachers in 2019, divided by all workers. The year of this record is the newer one. Teaching assistants and private-school teachers are counted differently between countries.',
      }),
      estimatedBy(
        method.occupationSplitOwn,
        method.detailPublishedLowered,
        method.detailPublishedNurses,
        method.detailSplitUs,
      ),
    ),
    pay: estimatedBy(method.payByOccupationUsSpread, method.healthPayRelation),
    hours: estimatedBy(method.hoursOfGroup),
    byIsco: by.jobs.byIsco.of(
      {
        '1': 7224,
        '2': 13_036,
        '3': 14_312,
        '4': 10_670,
        '5': 48_088,
        '7': 18_382,
        '8': 9486,
        '96': 46_585,
      },
      2025,
    ),
    stateByIsic: table.jobs.stateByIsic.BLZ,
    byIsic: table.jobs.byIsic.BLZ,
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
    notice: by.jobLoss.notice.of({ y1: 0.462, y5: 0.923, y10: 1.846 }, 2019, {
      at: words(
        'Panel 2003-2019, EW2020, Belize, Notice period for redundancy dismissal, ',
        { y1: '1 year of tenure: 2', y5: '5 years of tenure: 4', y10: '10 years of tenure: 8' },
        ' weeks',
      ),
    }),
    severance: by.jobLoss.severance.of({ y1: 0, y5: 1.154, y10: 4.615 }, 2019, {
      at: words(
        'Panel 2003-2019, EW2020, Belize, Severance pay for redundancy dismissal, ',
        { y1: '1 year of tenure: 0', y5: '5 years of tenure: 5', y10: '10 years of tenure: 20' },
        ' weeks',
      ),
    }),
    temporary: estimatedBy(method.fillMedian),
    temporaryLasts: estimatedBy(method.fillMedian),
    shortTimeMonths: estimatedBy(method.lawNotRead),
  },

  leavingWork: {
    pensionAge: estimatedBy(method.pensionAgeFill),
    pension: estimatedBy(method.fillMedian),
    pensionReaches: by.leavingWork.pensionReaches.of(0.375, 2021),
    disabilityReaches: by.leavingWork.disabilityReaches.of(0.107, 2021),
    retireEarly: estimatedBy(method.earlyExitAgeMix),
    retireEarlyYears: estimatedBy(method.earlyExitYears),
    leaveIll: estimatedBy(method.earlyExitAgeMix),
    leaveIllYears: estimatedBy(method.earlyExitYears),
  },

  // The state

  state: {
    income: by.state.income.oecdTaxes.of(0.226715, 2025, {
      at: 'OECD Global Revenue Statistics (DF_RSGLOBAL), sector S1311, 2024, 21.77% of GDP; over IMF WoRLD revenue G1 2024 (23.90% of GDP): 91.1% of the state income; times the state income of the WEO, 24.89% of GDP (2025)',
      note: note.taxRevenue2,
    }),
    spends: by.state.spends.imfOutlook.of(0.25925963, 2025),
    onWelfare: estimatedBy(method.fillMedian),
    onUnemployment: estimatedBy(method.unemploymentSpending),
    onHealth: by.state.onHealth.of(0.0269897199, 2023),
    onPolice: estimatedBy(method.fillMedian),
    onPrisons: estimatedBy(method.fillMedian),
    balance: by.state.balance.imfOutlook.of(-0.01038145, 2025),
    debt: by.state.debt.imfOutlook.of(0.66926238, 2025),
    interestPaid: by.state.interestPaid.imfOutlook.of(0.034898, 2025, {
      note: 'Interest bill 2.3% of GDP over gross debt, general government, after the interest the state receives. The World Bank has no interest payments for this country since 2019 to compare it with',
    }),
    yearsUntilRepaid: estimatedBy(method.fillMedian),
    trusted: estimatedBy(method.gapMedianPeers),
    fund: by.state.fund.usIcs2025Measured.of(0, 2025),
    stateOwesTo: by.state.stateOwesTo.imfMfs.of(
      { abroad: 0.6034, banks: 0.1333, central_bank: 0.1797, funds: 0, others: 0.08361 },
      2025,
      {
        at: 'IMF MFS_CBS, MFS_ODC, MFS_OFC, BLZ, 2025, claims on central (S1311MIXED) and on state and local government (S13M1), over WEO GGXWDG_NGDP x NGDP. Abroad: World Bank external debt statistics DT.DOD.DECT.CD.GG.AR.US over WEO debt, end of 2025',
        note: {
          abroad:
            'What the state owes abroad at the end of 2025, from external debt statistics, over all its debt.',
          funds:
            'Insurers, pension and investment funds do not report to the IMF here. They are among the others.',
          others: 'What is left of the debt. Insurers, pension and investment funds are in it.',
          rest: '',
        },
      },
    ),
    invests: estimatedBy(method.fillMedian),
  },

  taxation: normalTaxation.adjusted({
    brings: by.taxation.brings.oecdTaxes.of(
      {
        other: 0.00226916,
        consumption: 0.124951,
        income: 0.0213185,
        profit: 0.0353993,
        property: 0.0111236,
        social: 0,
        trade: 0.031653,
      },
      2025,
      {
        at: words(
          'OECD Global Revenue Statistics (DF_RSGLOBAL), sector S1311, 2024, 21.77% of GDP; this kind is ',
          {
            other: '1.0%',
            consumption: '55.1%',
            income: '9.4%',
            profit: '15.6%',
            property: '4.9%',
            social: '0.0%',
            trade: '14.0%',
          },
          ' of the taxes, applied to tax_revenue',
        ),
        note: {
          other:
            'Income tax without a known payer: 14.0 million BBD in 2024 for the central government, published by the OECD under heading 1300. That is 1.00% of all taxes, by our calculation. Nobody says whether people or companies paid it, so it stays here',
          rest: '',
        },
      },
    ),
  }),

  // Money and banks

  currency: peggedCurrency({
    name: 'Belize dollar',
    to: dollar,
    bank: { rate: by.currency.rate.imfMfsIrMonthly.of(0.11, 2026) },
    seen: from.imfAr2026.at(
      'Appendix II.9, pp. 19-23: Belize, row "Conventional peg", column "Exchange rate anchor, US dollar"',
      2026,
      note.monetaryRegime,
    ),
  }),

  money: {
    arrangement: by.money.arrangement.of({ peg: 1 }, 2026, {
      at: 'Appendix II.9, pp. 19-23: Belize, row "Conventional peg", column "Exchange rate anchor, US dollar"',
    }),
    inflationThisYear: by.money.inflationThisYear.of(0.03482, 2026, {
      note: 'From December to December: 4.5%',
    }),
  },

  banks: {
    paysTimeSavers: by.banks.paysTimeSavers.wbDepositRate.of(0.0198, 2025),
    capital: by.banks.capital.of(0.0962, 2024),
    capitalForRisk: estimatedBy(method.banksFill),
    badLoans: by.banks.badLoans.of(0.03138793506, 2024),
    officeLoans: estimatedBy(method.officeLoansFromBankCredit),
    officesEmpty: estimatedBy(method.officeVacancyNatural),
    countryOwesBanksAbroad: by.banks.countryOwesBanksAbroad.of(1_441_000_000, 2025, {
      at: 'WS_LBS_D_PUB, 2025-Q4, stocks, claims, loans and deposits (G), all reporting countries (5A), counterparty BZ',
    }),
    countryOwesAbroadWithinAYear: by.banks.countryOwesAbroadWithinAYear.wbIdsShort.of(
      0.003973,
      2025,
    ),
  },

  // Trade, and what is owned abroad

  abroad: {
    inWhatHouseholdsBuy: estimatedBy(method.fillMedian),
    fuel: by.abroad.fuel.of(-0.0601, 2025, {
      note: 'Exports of fuel 0.0% of GDP, imports 6.0%. Positive: the country loses when the price falls.',
    }),
    metals: by.abroad.metals.of(-0.0018, 2025, { note: note.netMetalExportsGdp3 }),
    food: by.abroad.food.of(0.0422, 2025, {
      note: 'Exports of food 12.7% of GDP, imports 8.4%. Positive: the country loses when the price falls.',
    }),
    visitorsSpend: by.abroad.visitorsSpend.of(0.248119, 2025),
    travellersSpend: by.abroad.travellersSpend.of(0.02644, 2025),
    sentHome: by.abroad.sentHome.of(0.037137, 2025),
    sentAway: by.abroad.sentAway.of(0.0137611, 2025),
    exportsBilledIn: by.abroad.exportsBilledIn.of(
      { other: 0.004457, EUR: 0.0001179, own: 0, USD: 0.9954 },
      2023,
    ),
    importsBilledIn: by.abroad.importsBilledIn.of(
      { other: 0.001279, EUR: 0.005241, own: 0, USD: 0.9935 },
      2023,
    ),
    soldAtWorldPrice: by.abroad.soldAtWorldPrice.of(
      { food: 0.2775, fuel: 0.0004, metals: 0.0017 },
      2025,
    ),
    boughtAtWorldPrice: by.abroad.boughtAtWorldPrice.of(
      { food: 0.1595, fuel: 0.1208, metals: 0.0048 },
      2025,
    ),
    countryOwnsAbroad: by.abroad.countryOwnsAbroad.wbReserves.of({ reserves: 0.1678 }, 2025),
    earns: by.abroad.earns.of(
      {
        all: 0.006329,
        bonds: 0.003236,
        direct: 0.0006271,
        loans: 0.002465,
        reserves: 0,
        shares: 0,
      },
      2025,
    ),
    pays: by.abroad.pays.of(
      { all: 0.05493, bonds: 0, direct: 0.03653, loans: 0.01841, shares: 0 },
      2025,
    ),
    rateOfOtherBanks: estimatedBy(method.policyRateAbroad),
    stateDebtAbroadIn: by.abroad.stateDebtAbroadIn.of(
      { other: 0.02105, EUR: 0.001253, USD: 0.9777 },
      2025,
    ),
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
    sellsTo: table.links.sellsTo.BLZ,
    ownsCompaniesIn: table.links.ownsCompaniesIn.BLZ,
  },

  // What the country makes

  economy: {
    gdp: by.economy.gdp.worldBank.of(3_334_451_638, 2025),
    gdpAtHomePrices: by.economy.gdpAtHomePrices.of(6_280_151_222, 2025),
    growth: by.economy.growth.of(0.02917936378, 2025),
    usualGrowth: by.economy.usualGrowth.of(0.02, 2031, {
      note: 'Middle of the last three years of the forecast: 2.0, 2.0, 2.0%',
    }),
    usualRiseOfPrices: by.economy.usualRiseOfPrices.of(0.0063, 2031, {
      note: 'Middle of the last three years of the forecast: 0.6, 0.6, 0.6%',
    }),
    inflation: by.economy.inflation.of(0.0106281548, 2025),
    inflationExpected: by.economy.inflationExpected.of(0.0182522, 2031, {
      note: 'Yearly projections: 2026 3.5%, 2027 2.4%, 2028 1.3%, 2029 1.3%, 2030 1.3%, 2031 1.3%',
    }),
    inflationByYear: joined(
      by.economy.inflationByYear.of({ '2026': 0.034816 }, 2026, {
        note: note.inflationExpectedByYear,
      }),
      by.economy.inflationByYear.of({ '2027': 0.024377 }, 2027),
      by.economy.inflationByYear.of({ '2028': 0.012732 }, 2028),
      by.economy.inflationByYear.of({ '2029': 0.012601 }, 2029),
      by.economy.inflationByYear.of({ '2030': 0.0126 }, 2030),
      by.economy.inflationByYear.of({ '2031': 0.0126 }, 2031),
    ),
    householdsBuy: by.economy.householdsBuy.worldBank.of(0.6409372194, 2025),
    investment: by.economy.investment.worldBank.of(0.2030440152, 2025),
    stateBuys: by.economy.stateBuys.worldBank.of(0.1672731951, 2025),
    exports: by.economy.exports.worldBank.of(0.5252735141, 2025),
    imports: by.economy.imports.worldBank.of(0.5191034192, 2025),
    goesToWorkers: by.economy.goesToWorkers.of(0.46187, 2025),
    capitalPerGdp: by.economy.capitalPerGdp.of(2.9942, 2023),
    wearOfCapital: by.economy.wearOfCapital.of(0.0532, 2023),
    wearsOutWithoutHomes: estimatedBy(method.wearWithoutHomes),
    homes: estimatedBy(method.banksFill),
    wearOfHomes: estimatedBy(method.banksFill),
    resourceRents: by.economy.resourceRents.of(0.0052, 2021),
    slumpsLast: estimatedBy(method.slumpMonths),
    miningIsFuel: estimatedBy(method.miningFuelShareRents),
    miningIsTheStates: estimatedBy(method.miningStateShareFill),
  },

  industries: {
    valueAdded: withRest(
      by.industries.valueAdded.undataAccounts.of(
        {
          agri: 0.079479,
          mining: 0.0094901,
          utilities: 0.020329,
          construction: 0.049956,
          info_comms: 0.028447,
          real_estate: 0.043559,
          admin_support: 0.044846,
          public_admin: 0.069149,
          education: 0.045802,
        },
        2024,
      ),
      estimatedBy(method.sectorAccounts),
    ),
    paysEmployees: estimatedBy(method.fillMedian),
    workForThemselves: withRest(
      joined(
        by.industries.workForThemselves.ilostatStatusKind.of(
          {
            agri: 0.5578,
            construction: 0.4598,
            real_estate: 0.2219,
            admin_support: 0.3696,
            public_admin: 0.01019,
          },
          2019,
          {
            at: words(
              'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 ',
              {
                agri: 'A,',
                construction: 'F,',
                real_estate: 'L,',
                admin_support: 'N,',
                public_admin: 'O,',
              },
              ' 2019',
            ),
          },
        ),
        by.industries.workForThemselves.ilostatStatusKindStatusByRest.of(
          { mining: 0.05469 },
          2019,
          {
            at: 'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 B, 2019',
          },
        ),
      ),
      estimatedBy(method.kindPayGroup, method.fillMedian),
    ),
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
    loanRate: by.companies.loanRate.wbLendingRate.of(0.0848, 2025),
    cash: estimatedBy(method.banksFill),
    profitsOwnedAbroad: by.companies.profitsOwnedAbroad.of(0.0485, 2023, {
      at: 'IMF BOP, debit: D_F5_D4S (direct investment income on equity, with reinvested earnings) + P_F5_D4S (portfolio equity income) when reported for every year, 2021, 2022, 2023, 0.0261 of GDP (World Bank NY.GDP.MKTP.CD); over GDP times one minus the labour share (0.5381 of GDP)',
    }),
    profitsFromAbroad: by.companies.profitsFromAbroad.of(0.0008, 2023),
    machinesFromAbroad: estimatedBy(method.machineImportFill),
    pricePerProfit: estimatedBy(method.fillMedian),
    safeReturn: estimatedBy(method.safeReturn),
    ownersAskForRisk: by.companies.ownersAskForRisk.of(0.139, 2026),
    lendersAskForRisk: estimatedBy(method.lendersAskRisk),
    lostToCrime: estimatedBy(method.gapMedianPeers),
    theftInsured: estimatedBy(method.gapMedianPeers),
    capital: estimatedBy(method.capitalFill),
    borrowed: estimatedBy(method.fillMedian),
    profitTax: by.companies.profitTax.of(0, 2026),
    newCapitalTax: estimatedBy(method.newCapitalTaxFill),
    employersCloseBySize: estimatedBy(method.largeClosingElsewhere),
    staffInClosingBySize: estimatedBy(method.largeClosingElsewhere),
  },

  farms: {
    capitalPerWorker: estimatedBy(method.farmCapital),
    workers: by.farms.workers.of(
      { alone: 0.3769, employees: 0.4422, employers: 0.08116, helping: 0.09971 },
      2019,
      {
        at: 'EMP_TEMP_SEX_STE_ECO_NB, BA:934, ECO_AGGREGATE_AGR, 2019',
        note: note.farmWorkersByStatus5,
      },
    ),
  },

  // Households and homes

  households: {
    /** The survey asked what people spend. */
    surveyCounts: 'spending',
    income: by.households.income.of(
      {
        d1: 0.0223,
        d2: 0.0362,
        d3: 0.0472,
        d4: 0.0575,
        d5: 0.0685,
        d6: 0.0832,
        d7: 0.1001,
        d8: 0.1224,
        d9: 0.1628,
        d10: 0.3,
      },
      2018,
      {
        at: words('PIP pip endpoint, survey HBS 2018.2, welfare_type=consumption; ', {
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
    inequality: by.households.inequality.of(0.3995, 2018, {
      at: 'PIP pip endpoint, survey HBS 2018.2, welfare_type=consumption; gini',
    }),
    wealth: estimatedBy(method.fillMedian),
    spend: by.households.spend.incomeSurveys.of(
      {
        d1: 0.0223,
        d2: 0.0362,
        d3: 0.0472,
        d4: 0.0575,
        d5: 0.0685,
        d6: 0.0832,
        d7: 0.1001,
        d8: 0.1224,
        d9: 0.1628,
        d10: 0.3,
      },
      2018,
      {
        at: words(
          'PIP pip endpoint, survey HBS 2018.2, welfare_type=consumption; ',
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
    povertyLine: by.households.povertyLine.of(2205, 2025, {
      at: 'PIP pip endpoint, year 2025, fill_gaps, column spl: 9.344 international dollars of 2021 a day',
      note: '9.34 a day in international dollars of 2021. The newest survey is of 2018, and the World Bank carries it on to 2025. What one person lives on, after taxes and help from the state; pay is before tax, and one pay often feeds a family.',
    }),
    belowPovertyLine: by.households.belowPovertyLine.of(0.2151, 2025, {
      note: note.belowPovertyLine3,
    }),
    livesAs: by.households.livesAs.of(
      {
        alone: 0.1152,
        couple_children: 0.4569,
        couple: 0.1037,
        parent_alone: 0.09449,
        wider: 0.2297,
      },
      2026,
      {
        at: words(
          'GED_TWAP_HHT_NB, BA:934, ',
          {
            alone: 'HHT_AGGREGATE_O,',
            couple_children: 'HHT_AGGREGATE_K,',
            couple: 'HHT_AGGREGATE_C,',
            parent_alone: 'HHT_AGGREGATE_L,',
            wider: 'HHT_AGGREGATE_E,',
          },
          ' 2026',
        ),
      },
    ),
    atWorkByHousehold: by.households.atWorkByHousehold.of(
      {
        men: {
          alone: 0.9032,
          couple_children: 0.9364,
          couple: 0.9196,
          parent_alone: 0.9845,
          wider: 0.8226,
        },
        women: {
          alone: 0.6981,
          couple_children: 0.4034,
          couple: 0.4354,
          parent_alone: 0.6739,
          wider: 0.5999,
        },
      },
      2026,
      {
        at: words(
          'GED_PEPR_SEX_HHT_CHL_RT, BA:934, ',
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
          ' 2026',
        ),
      },
    ),
    otherEarner: estimatedBy(method.otherEarner),
    online: by.households.online.of(0.8001, 2024),
    electricity: by.households.electricity.of(0.996, 2024),
  },

  homes: {
    tenure: by.homes.tenure.undataCensusHomes.of({ rent_market: 0.2004 }, 2022),
    taxOfGdp: by.homes.taxOfGdp.of(0.001116, 2024),
  },

  baskets: {
    spending: estimatedBy(method.spendingShareFill),
    byIndustry: estimatedBy(method.spendingRatioFill),
    incomeFrom: estimatedBy(method.fillMedian),
  },

  // Crime

  crime: {
    murders: by.crime.murders.of(28.058, 2022),
    thefts: estimatedBy(method.gapMedianPeers),
  },
});
