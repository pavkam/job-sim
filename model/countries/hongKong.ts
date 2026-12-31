import { countryModel } from '../kit/country';
import { estimatedBy, withRest } from '../kit/estimate';
import { joined, measured, share, words } from '../kit/number';
import * as method from '../methods';
import * as note from '../notes';
import * as by from '../series';
import * as from from '../sources';
import * as table from '../tables';
import { normalTaxation } from '../taxation/normal';
import { worldSupply } from '../work/supply';
import { hongKongDollar } from '../money/hongKongDollar';

export const hongKong = countryModel({
  name: 'Hong Kong',
  code: 'HKG',
  region: 'Asia and the Pacific',
  incomeLevel: 'High income',

  // Who lives there

  population: {
    size: by.population.size.of(7_498_900, 2025),
    ages: by.population.ages.of(
      { '0_14': 0.1031136646, '15_64': 0.6602131319, '65_plus': 0.2366732035 },
      2025,
    ),
    yearsOfLife: by.population.yearsOfLife.of(85.393, 2024),
    middleAgeOfAdults: by.population.middleAgeOfAdults.of(52.9, 2026),
    yearsLeftAtMiddleAge: by.population.yearsLeftAtMiddleAge.of(34.2, 2026, {
      note: 'At the age of 52.9, if people of each age go on dying as often as now',
    }),
    deathsOfWorkingAge: estimatedBy(method.workingAgeDeathsFromAdultMortality),
    suicides: estimatedBy(method.gapMedianPeers),
    beliefs: by.population.beliefs.of(
      { other: 0.545, buddhist: 0.279, christian: 0.12, hindu: 0.014, muslim: 0.042 },
      2016,
      {
        at: 'The World Factbook, edition of January 2026, east-n-southeast-asia/hk, People and Society: Religions',
        note: 'The Factbook lists: Buddhist or Taoist 27.9%, Protestant 6.7%, Roman Catholic 5.3%, Muslim 4.2%, Hindu 1.4%, Sikh 0.2%, other or none 54.3% (2016 est.). We add up the groups it names into seven.',
      },
    ),
    cameFrom: table.population.cameFrom.HKG,
    netMigration: by.population.netMigration.of(-0.00015, 2024),
  },

  // Work and pay

  work: {
    force: by.work.force.of(3_757_954, 2025),
    employed: by.work.employed.of(3_620_714, 2025),
    unemployed: by.work.unemployed.of(0.03652, 2025),
    outForAYear: by.work.outForAYear.of(0.152104, 2025, {
      at: 'UNE_TUNE_SEX_AGE_DUR_NB_A; sex=SEX_T; DUR_AGGREGATE_MGE12 / the sum of all durations given; survey BA:231',
    }),
    findWorkInAMonth: estimatedBy(method.jobFindingFromLongTerm),
    takePart: by.work.takePart.of(0.56652, 2025),
    forTheState: estimatedBy(method.fillClusterMedian),
    selfEmployed: by.work.selfEmployed.of(0.075566, 2025),
    informal: estimatedBy(method.fillClusterMedian),
    averagePay: estimatedBy(method.averagePayFromCostRatio),
    readyForAi: by.work.readyForAi.of(0.701, 2023),
    groups: estimatedBy(method.groupSplitCluster),
    payOfGroups: estimatedBy(method.payByGroup),
    payMedian: estimatedBy(method.payFromTenths),
    bestPaidTenthFrom: estimatedBy(method.payFromTenths),
    paySpreadWithin: estimatedBy(method.paySpreadFill),
    payOfTenths: by.work.payOfTenths.of(
      {
        d1: 0.01242,
        d2: 0.03132,
        d3: 0.04681,
        d4: 0.06331,
        d5: 0.07835,
        d6: 0.0932,
        d7: 0.112,
        d8: 0.1419,
        d9: 0.1787,
        d10: 0.2421,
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
      by.jobs.workers.of({ primary_teach: 0.011718 }, 2024, {
        at: 'SE.PRM.TCHR 2024 + SE.PRE.TCHR 2019 Teachers in primary and pre-primary education (number, World Bank WDI from UNESCO)',
        note: 'The newest count of each, from two different years: 28,284 primary teachers in 2024 and 14,145 pre-primary teachers in 2019, divided by all workers. The year of this record is the newer one. Teaching assistants and private-school teachers are counted differently between countries.',
      }),
      estimatedBy(
        method.occupationSplitCluster,
        method.detailSplitUs,
        method.detailPublishedNurses,
      ),
    ),
    pay: estimatedBy(method.payByOccupationUsSpread, method.healthPayRelation),
    hours: estimatedBy(method.hoursOfGroup, method.hoursFill),
    byIsco: by.jobs.byIsco.of(
      {
        '1': 420_425,
        '2': 456_165,
        '3': 596_382,
        '4': 437_492,
        '5': 713_522,
        '7': 231_134,
        '8': 144_913,
        '96': 620_681,
      },
      2025,
    ),
    byIsic: table.jobs.byIsic.HKG,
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
    benefitReaches: by.jobLoss.benefitReaches.of(0.096, 2023, { note: '' }),
    assistance: estimatedBy(method.assistancePoorestPeers),
    assistanceReaches: estimatedBy(method.assistanceCoverage),
    haveARight: estimatedBy(method.benefitRightAfterJobLoss),
    notice: by.jobLoss.notice.of({ y1: 1, y5: 1, y10: 1 }, 2019, {
      at: words(
        'Panel 2003-2019, EW2020, Hong Kong SAR, China, Notice period for redundancy dismissal, ',
        { y1: '1 year', y5: '5 years', y10: '10 years' },
        ' of tenure: 4.33 weeks',
      ),
    }),
    severance: by.jobLoss.severance.of({ y1: 0, y5: 0.323, y10: 0.669 }, 2019, {
      at: words(
        'Panel 2003-2019, EW2020, Hong Kong SAR, China, Severance pay for redundancy dismissal, ',
        { y1: '1 year of tenure: 0', y5: '5 years of tenure: 1.4', y10: '10 years of tenure: 2.9' },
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
    pensionReaches: by.leavingWork.pensionReaches.of(0.825, 2023),
    disabilityReaches: by.leavingWork.disabilityReaches.of(0.774, 2023),
    retireEarly: estimatedBy(method.earlyExitAgeMix),
    retireEarlyYears: estimatedBy(method.earlyExitYears),
    leaveIll: estimatedBy(method.earlyExitAgeMix),
    leaveIllYears: estimatedBy(method.earlyExitYears),
  },

  // The state

  state: {
    income: by.state.income.oecdTaxes.of(0.140405, 2025, {
      at: 'OECD Global Revenue Statistics (DF_RSGLOBAL), sector S1311, 2024, 13.28% of GDP; over IMF WoRLD revenue G1 2024 (17.71% of GDP): 75.0% of the state income; times the state income of the WEO, 18.73% of GDP (2025)',
      note: note.taxRevenue2,
    }),
    spends: by.state.spends.imfOutlook.of(0.23274172, 2025),
    onWelfare: by.state.onWelfare.of(0.052824, 2023),
    onUnemployment: by.state.onUnemployment.imfStateBooks.of(0, 2023, {
      note: 'The country itself reports 0 to the IMF, although 10% of the unemployed get benefits there. The money is probably booked under another heading, so read this as not shown separately',
    }),
    onHealth: estimatedBy(method.fillMedian),
    onPolice: by.state.onPolice.of(0.0120741, 2023),
    onPrisons: by.state.onPrisons.of(0.00251543, 2023),
    balance: by.state.balance.imfOutlook.of(-0.04545747, 2025),
    debt: by.state.debt.imfOutlook.of(0.12069006, 2025),
    interestPaid: estimatedBy(method.fillMedian),
    yearsUntilRepaid: estimatedBy(method.fillMedian),
    trusted: estimatedBy(method.gapMedianPeers),
    stateOwesTo: estimatedBy(method.debtHoldersFill),
    invests: by.state.invests.wbInvestmentByOwner.of(0.05962, 2025),
    budgetRule: by.state.budgetRule.imfFiscalRulesWb.of({ unread: 1 }, 2021, {
      at: 'LU_Fiscal_Rules_Thru_2022.dta, Hong Kong SAR, 2021',
      note: note.budgetRuleState2,
    }),
  },

  taxation: normalTaxation.adjusted({
    brings: by.taxation.brings.oecdTaxes.of(
      {
        other: 0.0042959,
        consumption: 0.0139499,
        income: 0.0315992,
        profit: 0.0578237,
        property: 0.0327365,
        social: 0,
        trade: 0,
      },
      2025,
      {
        at: words(
          'OECD Global Revenue Statistics (DF_RSGLOBAL), sector S1311, 2024, 13.28% of GDP; this kind is ',
          {
            other: '3.1%',
            consumption: '9.9%',
            income: '22.5%',
            profit: '41.2%',
            property: '23.3%',
            rest: '0.0%',
          },
          ' of the taxes, applied to tax_revenue',
        ),
      },
    ),
  }),

  // Money and banks

  currency: hongKongDollar,

  money: {
    arrangement: by.money.arrangement.of({ board: 1 }, 2026, {
      at: 'Appendix II.9, pp. 19-23: Hong Kong SAR, row "Currency board", column "Exchange rate anchor, US dollar"',
    }),
    loansFollowTheRate: estimatedBy(method.loanRateFollows),
    inflationThisYear: by.money.inflationThisYear.of(0.019, 2026, {
      note: 'From December to December: 1.5%',
    }),
  },

  banks: {
    paysTimeSavers: by.banks.paysTimeSavers.wbDepositRate.of(0.00201, 2025),
    paysTimeSaversFollowsTheRate: estimatedBy(method.bankSavingsFollow),
    capital: by.banks.capital.of(0.0793, 2025),
    capitalForRisk: by.banks.capitalForRisk.of(0.2069, 2020),
    badLoans: by.banks.badLoans.of(0.01555783653, 2025),
    officeLoans: estimatedBy(method.officeLoansFromBankCredit),
    officesEmpty: measured(
      share(0.1761),
      from.hkRvdOffices.at(
        'Private offices, vacancy at year end by grade and stock at year end by grade, 2025: 2,385,700 of 13,545,400 square metres',
        2025,
        'Private offices of all grades',
      ),
    ),
    countryOwesBanksAbroad: by.banks.countryOwesBanksAbroad.of(750_700_000_000, 2025, {
      at: 'WS_LBS_D_PUB, 2025-Q4, stocks, claims, loans and deposits (G), all reporting countries (5A), counterparty HK',
    }),
    countryOwesAbroadWithinAYear: by.banks.countryOwesAbroadWithinAYear.wbQeds.of(2.898, 2025),
  },

  // Trade, and what is owned abroad

  abroad: {
    inWhatHouseholdsBuy: by.abroad.inWhatHouseholdsBuy.oecdTiva2026.of(0.308, 2022),
    fuel: by.abroad.fuel.of(-0.0301, 2025, {
      note: 'Exports of fuel 0.1% of GDP, imports 3.2%. Positive: the country loses when the price falls.',
    }),
    metals: by.abroad.metals.of(-0.0014, 2025, {
      note: 'Exports of ores and metals 3.6% of GDP, imports 3.7%. Positive: the country loses when the price falls.',
    }),
    food: by.abroad.food.of(-0.0306, 2025, {
      note: 'Exports of food 2.4% of GDP, imports 5.4%. Positive: the country loses when the price falls.',
    }),
    visitorsSpend: by.abroad.visitorsSpend.of(0.0581212, 2025),
    travellersSpend: by.abroad.travellersSpend.of(0.0710435, 2025),
    sentHome: by.abroad.sentHome.of(0.00112055, 2025),
    sentAway: by.abroad.sentAway.of(0.00269054, 2025),
    exportsBilledIn: estimatedBy(method.billedFill),
    importsBilledIn: estimatedBy(method.billedFill),
    soldAtWorldPrice: by.abroad.soldAtWorldPrice.of(
      { food: 0.0128, fuel: 0.0009, metals: 0.0174 },
      2025,
    ),
    boughtAtWorldPrice: by.abroad.boughtAtWorldPrice.of(
      { food: 0.0314, fuel: 0.0193, metals: 0.0163 },
      2025,
    ),
    countryOwnsAbroad: by.abroad.countryOwnsAbroad.imfIipKinds.of(
      {
        all: 18.09,
        bonds: 2.493,
        derivatives: 0.2746,
        direct: 6.279,
        loans: 4.043,
        reserves: 1.002,
        shares: 3.995,
      },
      2025,
      {
        note: {
          all: 'A financial centre: much of this belongs to companies and funds that only pass money through.',
          rest: '',
        },
      },
    ),
    countryOwesAbroad: by.abroad.countryOwesAbroad.of(
      {
        all: 12.22,
        bonds: 0.3503,
        derivatives: 0.3203,
        direct: 6.628,
        loans: 3.724,
        shares: 1.194,
      },
      2025,
      {
        note: {
          all: 'A financial centre: much of this belongs to companies and funds that only pass money through.',
          rest: '',
        },
      },
    ),
    earns: by.abroad.earns.of(
      {
        all: 0.6731,
        bonds: 0.0806,
        direct: 0.3918,
        loans: 0.07679,
        reserves: 0.03319,
        shares: 0.09079,
      },
      2025,
      {
        note: {
          all: 'A financial centre: much of this belongs to companies and funds that only pass money through.',
          rest: '',
        },
      },
    ),
    pays: by.abroad.pays.of(
      { all: 0.5711, bonds: 0.01054, direct: 0.4397, loans: 0.07438, shares: 0.04652 },
      2025,
      {
        note: {
          all: 'A financial centre: much of this belongs to companies and funds that only pass money through.',
          rest: '',
        },
      },
    ),
    rateOfOtherBanks: estimatedBy(method.policyRateAbroad),
    sellsMachines: estimatedBy(method.machineExportSplit),
    countryOwnsAbroadIn: estimatedBy(method.currencySharesFilled),
    countryOwesAbroadIn: estimatedBy(method.currencySharesFilled),
    agreements: joined(
      by.abroad.agreements.wtoRta.of(
        {
          asean_hong_kong: 2019,
          china_hong_kong: 2003,
          efta_hong_kong: 2012,
          hong_kong_australia: 2020,
          hong_kong_chile: 2014,
          hong_kong_georgia: 2019,
          hong_kong_macao: 2017,
          hong_kong_peru: 2026,
        },
        2026,
        {
          at: words(
            'Export of all agreements, sheet 1, RTA ID ',
            {
              asean_hong_kong: '994,',
              china_hong_kong: '57,',
              efta_hong_kong: '689,',
              hong_kong_australia: '1030,',
              hong_kong_chile: '746,',
              hong_kong_georgia: '992,',
              hong_kong_macao: '1029,',
              hong_kong_peru: '1216,',
            },
            ' columns Current signatories, Type and Entry into Force',
          ),
          note: words(
            '',
            {
              asean_hong_kong: 'ASEAN - Hong Kong, China:',
              china_hong_kong: 'China - Hong Kong, China:',
              efta_hong_kong: 'EFTA - Hong Kong, China:',
              hong_kong_australia: 'Hong Kong, China - Australia:',
              hong_kong_chile: 'Hong Kong, China - Chile:',
              hong_kong_georgia: 'Hong Kong, China - Georgia:',
              hong_kong_macao: 'Hong Kong, China - Macao, China:',
              hong_kong_peru: 'Hong Kong, China - Peru:',
            },
            ' free trade in goods.',
          ),
        },
      ),
      by.abroad.agreements.nzTradeAgreements.of({ hong_kong_new_zealand: 2011 }, 2026, {
        at: 'www.mfat.govt.nz/en/trade/free-trade-agreements/free-trade-agreements-in-force/nz-hong-kong-china-closer-economic-partnership/overview, "entered into force on 1 January 2011"',
        note: 'Hong Kong, China - New Zealand: free trade in goods.',
      }),
    ),
  },

  links: {
    sellsTo: table.links.sellsTo.HKG,
    holdsStateBondsOf: by.links.holdsStateBondsOf.usTicHolders.of({ USA: 268_400_000_000 }, 2025, {
      at: 'US Treasury TIC, table 3, column for_treas_pos, Hong Kong, 2025-12: 268400 million dollars',
      note: 'US Treasury securities held in Hong Kong, by households, companies, banks, funds and the central bank, end of 2025. Counted for all countries by where they are kept, not by who owns them. Much of it is held there for owners elsewhere (custody, funds, companies that pass money through), so the real owners may be in other countries.',
    }),
    holdsBondsOf: table.links.holdsBondsOf.HKG,
    holdsSharesOf: table.links.holdsSharesOf.HKG,
    ownsCompaniesIn: table.links.ownsCompaniesIn.HKG,
    banksLendTo: table.links.banksLendTo.HKG,
  },

  // What the country makes

  economy: {
    gdp: by.economy.gdp.worldBank.of(427_062_659_200, 2025),
    gdpAtHomePrices: by.economy.gdpAtHomePrices.of(603_837_671_900, 2025),
    growth: by.economy.growth.of(0.03607314047, 2025),
    usualGrowth: by.economy.usualGrowth.of(0.02194, 2031, {
      note: 'Middle of the last three years of the forecast: 1.9, 2.2, 2.2%',
    }),
    usualRiseOfPrices: by.economy.usualRiseOfPrices.of(0.02665, 2031, {
      note: 'Middle of the last three years of the forecast: 2.7, 2.5, 2.7%',
    }),
    inflation: by.economy.inflation.of(0.01436335404, 2025),
    inflationExpected: by.economy.inflationExpected.of(0.0211643, 2031, {
      note: 'Yearly projections: 2026 1.9%, 2027 1.9%, 2028 2.0%, 2029 2.1%, 2030 2.3%, 2031 2.5%',
    }),
    inflationByYear: joined(
      by.economy.inflationByYear.of({ '2026': 0.019 }, 2026, {
        note: note.inflationExpectedByYear,
      }),
      by.economy.inflationByYear.of({ '2027': 0.019 }, 2027),
      by.economy.inflationByYear.of({ '2028': 0.02 }, 2028),
      by.economy.inflationByYear.of({ '2029': 0.021 }, 2029),
      by.economy.inflationByYear.of({ '2030': 0.023 }, 2030),
      by.economy.inflationByYear.of({ '2031': 0.025 }, 2031),
    ),
    householdsBuy: by.economy.householdsBuy.worldBank.of(0.6624273277, 2025),
    investment: by.economy.investment.worldBank.of(0.169362039, 2025),
    stateBuys: by.economy.stateBuys.worldBank.of(0.1257620855, 2025),
    exports: by.economy.exports.worldBank.of(1.999251016, 2025),
    imports: by.economy.imports.worldBank.of(1.970137331, 2025),
    goesToWorkers: by.economy.goesToWorkers.of(0.53363, 2025),
    capitalPerGdp: by.economy.capitalPerGdp.of(5.7718, 2023),
    wearOfCapital: by.economy.wearOfCapital.of(0.0337, 2023),
    wearsOutWithoutHomes: estimatedBy(method.wearWithoutHomes),
    homes: estimatedBy(method.banksFill),
    wearOfHomes: estimatedBy(method.banksFill),
    resourceRents: by.economy.resourceRents.of(0, 2021),
    slumpsLast: estimatedBy(method.slumpMonths),
    miningIsFuel: estimatedBy(method.miningFuelShareRents),
    miningIsTheStates: estimatedBy(method.miningStateShareFill),
  },

  industries: {
    valueAdded: withRest(table.industries.valueAdded.HKG, estimatedBy(method.tivaSplit)),
    paysEmployees: withRest(
      by.industries.paysEmployees.of(
        {
          agri: 0.4298,
          construction: 0.818,
          info_comms: 0.4827,
          real_estate: 0.4696,
          public_admin: 0.7529,
          education: 0.8292,
        },
        2024,
        {
          at: words(
            'UNdata, National Accounts Official Country Data, Table 2.6, D.1 over B.1g, ISIC rev. 4 ',
            {
              agri: 'A,',
              construction: 'F,',
              info_comms: 'J,',
              real_estate: 'L,',
              public_admin: 'O,',
              education: 'P,',
            },
            ' 2024',
          ),
        },
      ),
      estimatedBy(method.kindPayGroup, method.fillMedian),
    ),
    workForThemselves: estimatedBy(method.fillMedian),
    workers: estimatedBy(method.sectorSplitCluster),
    soldToHouseholds: estimatedBy(method.fillMedian),
    soldAbroad: table.industries.soldAbroad.HKG,
    groups: estimatedBy(method.groupBySectorCluster),
    buildsFor: estimatedBy(method.constructionShareFill),
    capital: estimatedBy(method.capitalFill),
    /** Nobody publishes what its industries buy from each other, so it has the table of the world. */
    buysFrom: worldSupply,
  },

  companies: {
    debt: by.companies.debt.of(2.4003, 2024),
    bankLoans: estimatedBy(method.bankLoansCompaniesCredit),
    loanRate: by.companies.loanRate.wbLendingRate.of(0.0518, 2025),
    cash: estimatedBy(method.banksFill),
    profitsOwnedAbroad: by.companies.profitsOwnedAbroad.of(1, 2023, {
      at: 'IMF BOP, debit: D_F5_D4S (direct investment income on equity, with reinvested earnings) + P_F5_D4S (portfolio equity income), 2021, 2022, 2023, 0.4983 of GDP (World Bank NY.GDP.MKTP.CD); over GDP times one minus the labour share (0.4664 of GDP)',
      note: 'Capped at 1. A financial centre: much of this income only passes through holding companies on its way to owners elsewhere, so it is larger than the profit of the firms that work there. All income above pay, as the engine counts profits, includes the self-employed and owner-occupied homes.',
    }),
    profitsFromAbroad: by.companies.profitsFromAbroad.of(0.5009, 2023),
    machinesFromAbroad: estimatedBy(method.machineImportFill),
    marketValue: by.companies.marketValue.of(14.2584, 2025, {
      note: 'Includes many companies from mainland China listed in Hong Kong',
    }),
    pricePerProfit: by.companies.pricePerProfit.of(11.04, 2026, {
      note: 'Median of the trailing price-to-earnings ratios of 1305 listed companies; a median of companies, not the price of the whole market over its profits',
    }),
    safeReturn: estimatedBy(method.safeReturn),
    ownersAskForRisk: by.companies.ownersAskForRisk.of(0.0501, 2026),
    lendersAskForRisk: estimatedBy(method.lendersAskRisk),
    lostToCrime: estimatedBy(method.gapMedianPeers),
    theftInsured: estimatedBy(method.gapMedianPeers),
    capital: estimatedBy(method.capitalFill),
    borrowed: estimatedBy(method.fillMedian),
    profitTax: by.companies.profitTax.of(0.165, 2026),
    newCapitalTax: by.companies.newCapitalTax.of(0.0201, 2025),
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
    povertyLine: by.households.povertyLine.of(12_700, 2025, {
      at: 'PIP pip endpoint, year 2025, fill_gaps, column spl: 39.578 international dollars of 2021 a day',
      note: '39.58 a day in international dollars of 2021. There is no household survey of this country: the World Bank predicts how its people live from GDP per person, child mortality, life expectancy and how many live in the countryside, so this is rough. What one person lives on, after taxes and help from the state; pay is before tax, and one pay often feeds a family.',
    }),
    belowPovertyLine: by.households.belowPovertyLine.of(0.1296, 2025, {
      note: note.belowPovertyLine10,
    }),
    otherEarner: estimatedBy(method.otherEarnerFilled),
    online: by.households.online.of(0.9576, 2024),
    electricity: by.households.electricity.of(1, 2024),
  },

  homes: {
    tenure: by.homes.tenure.undataCensusHomes.of({ rent_market: 0.476 }, 2021),
    taxOfGdp: estimatedBy(method.homeTaxGdp),
  },

  baskets: {
    spending: estimatedBy(method.spendingShareFill),
    byIndustry: estimatedBy(method.spendingRatioFill),
    incomeFrom: estimatedBy(method.fillMedian),
  },

  // Crime

  crime: {
    murders: by.crime.murders.of(0.376, 2023),
    thefts: estimatedBy(method.gapMedianPeers),
  },
});
