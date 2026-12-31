import { countryModel } from '../kit/country';
import { estimatedBy, withRest } from '../kit/estimate';
import { calendarYear, joined, measured, share, words } from '../kit/number';
import * as method from '../methods';
import { floatingCurrency } from '../money/currency';
import * as note from '../notes';
import * as by from '../series';
import * as from from '../sources';
import * as table from '../tables';
import { normalTaxation } from '../taxation/normal';
import { worldSupply } from '../work/supply';

export const dominicanRepublic = countryModel({
  name: 'Dominican Republic',
  code: 'DOM',
  region: 'Americas',
  incomeLevel: 'Upper-middle income',

  // Who lives there

  population: {
    size: by.population.size.of(11_520_487, 2025),
    ages: by.population.ages.of(
      { '0_14': 0.2619908776, '15_64': 0.6561305959, '65_plus': 0.08187852649 },
      2025,
    ),
    births: by.population.births.of(0.01762, 2024),
    boysPerGirl: by.population.boysPerGirl.of(1.044, 2024),
    girlsLostInFirstYear: by.population.girlsLostInFirstYear.of(0.0252, 2024),
    boysLostInFirstYear: by.population.boysLostInFirstYear.of(0.0301, 2024),
    yearsOfLife: by.population.yearsOfLife.of(73.868, 2024),
    middleAgeOfAdults: by.population.middleAgeOfAdults.of(40, 2026),
    yearsLeftAtMiddleAge: by.population.yearsLeftAtMiddleAge.of(38.4, 2026, {
      note: 'At the age of 40.0, if people of each age go on dying as often as now',
    }),
    deathsOfWorkingAge: estimatedBy(method.workingAgeDeathsFromAdultMortality),
    suicides: by.population.suicides.of(4.2, 2021),
    beliefs: by.population.beliefs.of(
      { other: 0.012, christian: 0.803, unaffiliated: 0.185 },
      2023,
      {
        at: 'The World Factbook, edition of January 2026, central-america-n-caribbean/dr, People and Society: Religions',
        note: 'The Factbook lists: Evangelical 50.2%, Roman Catholic 30.1%, none 18.5%, unspecified 1.2% (2023 est.). We add up the groups it names into seven.',
      },
    ),
    cameFrom: table.population.cameFrom.DOM,
    netMigration: by.population.netMigration.of(-0.00293, 2024),
  },

  // Work and pay

  work: {
    force: by.work.force.of(5_793_282, 2025),
    employed: by.work.employed.of(5_494_001, 2025),
    unemployed: by.work.unemployed.of(0.05166, 2025),
    outForAYear: by.work.outForAYear.of(0.157018, 2025, {
      at: 'UNE_TUNE_SEX_AGE_DUR_NB_A; sex=SEX_T; DUR_AGGREGATE_MGE12 / the sum of all durations given; survey BA:13413',
      note: note.longTermUnemployedShare6,
    }),
    findWorkInAMonth: estimatedBy(method.jobFindingFromLongTerm),
    takePart: by.work.takePart.of(0.68138, 2025),
    forTheState: by.work.forTheState.workSurveys.of(0.142258, 2025, {
      at: 'EMP_TEMP_SEX_AGE_INS_NB_A; sex=SEX_T; survey BA:13413',
    }),
    selfEmployed: by.work.selfEmployed.of(0.407625, 2025),
    informal: by.work.informal.of(0.53504, 2025, {
      at: 'EMP_NIFL_SEX_RT_A; sex=SEX_T; survey BA:13413',
    }),
    informalOutsideFarms: by.work.informalOutsideFarms.of(0.50917, 2025, {
      at: 'SDG_0831_SEX_ECO_RT_A; sex=SEX_T; classif1=ECO_SECTOR_NAG; survey BA:13413',
    }),
    averagePay: by.work.averagePay.of(5821.68, 2025, {
      at: 'EAR_EMTA_SEX_ECO_CUR_NB_A; ECO_SECTOR_TOTAL; CUR_TYPE_USD; survey BA:13413 (monthly average of employees times 12)',
    }),
    readyForAi: by.work.readyForAi.of(0.469, 2023),
    groups: estimatedBy(method.groupSplitOwn),
    payOfGroups: estimatedBy(method.payByGroup),
    payMedian: by.work.payMedian.of(0.7977, 2025, {
      at: 'EAR_EMTM_SEX_NB_A / EAR_EMTA_SEX_NB_A; SEX_T; survey BA:13413',
    }),
    bestPaidTenthFrom: estimatedBy(method.payTopTenth),
    paySpreadWithin: estimatedBy(method.paySpreadWithin),
    payOfTenths: by.work.payOfTenths.of(
      {
        d1: 0.01665,
        d2: 0.03203,
        d3: 0.04338,
        d4: 0.05372,
        d5: 0.06625,
        d6: 0.07974,
        d7: 0.09759,
        d8: 0.1227,
        d9: 0.1673,
        d10: 0.3206,
      },
      2025,
    ),
    bornAbroad: by.work.bornAbroad.of(0.0752, 2025, {
      at: 'ILOSTAT EMP_TEMP_SEX_OCU_CBR_NB_A, 2025, survey BA:13413, OCU_ISCO08_TOTAL, CBR_BIR_FOREIGN / CBR_BIR_TOTAL',
    }),
    withoutCitizenship: estimatedBy(method.migrantsFill),
    bornAbroadByGroup: estimatedBy(method.migrantsByGroup),
    withoutCitizenshipByGroup: estimatedBy(method.migrantsFill),
    ageWithoutCitizenship: estimatedBy(method.noncitizenAge),
    lowestPay: estimatedBy(method.minimumToMiddle),
    fullTimeHours: estimatedBy(method.fullTimeHoursByBands),
    workplaces: by.work.workplaces.iloWorkplaceSize.of(
      { large: 0.2037, middle: 0.1488, small: 0.6475 },
      2025,
      {
        at: 'EMP_TEMP_SEX_ECO_EST_NB, BA:13413, making, building, mines and power, and market services, 2025',
        note: 'Everyone at work, by the size of the place where they work, so a branch of a large company can count as small. Without farms and the state. 7% did not know the size and are left out',
      },
    ),
    payWhereTheyCameFrom: estimatedBy(method.migrantsHome),
    workWhereTheyCameFrom: estimatedBy(method.migrantsHome),
  },

  jobs: {
    workers: withRest(
      joined(
        by.jobs.workers.of({ doctors: 0.005004 }, 2023),
        by.jobs.workers.of({ primary_teach: 0.017809 }, 2024, {
          at: 'SE.PRM.TCHR 2024 + SE.PRE.TCHR 2019 Teachers in primary and pre-primary education (number, World Bank WDI from UNESCO)',
          note: 'The newest count of each, from two different years: 80,321 primary teachers in 2024 and 17,522 pre-primary teachers in 2019, divided by all workers. The year of this record is the newer one. Teaching assistants and private-school teachers are counted differently between countries.',
        }),
      ),
      estimatedBy(method.occupationSplitOwn, method.detailPublishedNurses, method.detailSplitUs),
    ),
    pay: estimatedBy(method.payByOccupationUsSpread, method.healthPayRelation),
    hours: withRest(table.jobs.hours.DOM, estimatedBy(method.hoursOfGroup)),
    byIsco: by.jobs.byIsco.of(
      {
        '1': 153_938,
        '2': 496_427,
        '3': 372_519,
        '4': 479_425,
        '5': 1_401_315,
        '7': 837_367,
        '8': 544_289,
        '96': 1_208_722,
      },
      2025,
    ),
    informalByIsco: by.jobs.informalByIsco.of(
      {
        '1': 0.0692,
        '2': 0.0366,
        '3': 0.105,
        '4': 0.1511,
        '5': 0.3308,
        '6': 0.575,
        '7': 0.3831,
        '8': 0.2095,
        '9': 0.518,
      },
      2025,
      {
        at: 'EES_TEES_SEX_IFL_OCU_NB_A, DOM, BA:13413, both sexes, informal over all, ISCO-08 major groups',
      },
    ),
    stateByIsic: table.jobs.stateByIsic.DOM,
    byIsic: table.jobs.byIsic.DOM,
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
    notice: by.jobLoss.notice.of({ y1: 0.923, y5: 0.923, y10: 0.923 }, 2019, {
      at: words(
        'Panel 2003-2019, EW2020, Dominican Republic, Notice period for redundancy dismissal, ',
        { y1: '1 year', y5: '5 years', y10: '10 years' },
        ' of tenure: 4 weeks',
      ),
    }),
    severance: by.jobLoss.severance.of({ y1: 0.881, y5: 4.825, y10: 9.65 }, 2019, {
      at: words(
        'Panel 2003-2019, EW2020, Dominican Republic, Severance pay for redundancy dismissal, ',
        {
          y1: '1 year of tenure: 3.82',
          y5: '5 years of tenure: 20.91',
          y10: '10 years of tenure: 41.82',
        },
        ' weeks',
      ),
    }),
    temporary: by.jobLoss.temporary.ilostatContracts.of(0.0102, 2025, {
      at: 'EES_TEES_SEX_IND_JBC_NB_A, survey BA:13413, 2025: 30.896 with an end date, 2993.365 without, thousand',
    }),
    temporaryByGroup: estimatedBy(method.temporaryByBranch),
    temporaryLasts: estimatedBy(method.fillMedian),
    shortTimeMonths: estimatedBy(method.lawNotRead),
  },

  leavingWork: {
    pensionAge: estimatedBy(method.pensionAgeFill),
    pension: estimatedBy(method.fillMedian),
    pensionReaches: by.leavingWork.pensionReaches.of(0.076, 2021),
    disabilityReaches: by.leavingWork.disabilityReaches.of(0.104, 2019),
    retireEarly: estimatedBy(method.earlyExitAgeMix),
    retireEarlyYears: estimatedBy(method.earlyExitYears),
    leaveIll: estimatedBy(method.earlyExitAgeMix),
    leaveIllYears: estimatedBy(method.earlyExitYears),
  },

  // The state

  state: {
    income: by.state.income.oecdTaxes.of(0.140359, 2025, {
      at: 'OECD Global Revenue Statistics (DF_RSGLOBAL), sector S1311, 2024, 14.59% of GDP; over IMF WoRLD revenue G1 2024 (16.38% of GDP): 89.1% of the state income; times the state income of the WEO, 15.76% of GDP (2025)',
      note: note.taxRevenue2,
    }),
    spends: by.state.spends.imfOutlook.of(0.19316142, 2025),
    onWelfare: by.state.onWelfare.of(0.0316827, 2025),
    onUnemployment: by.state.onUnemployment.imfStateBooks.of(0.0000560406, 2025),
    onHealth: by.state.onHealth.of(0.0294757152, 2023),
    onPolice: by.state.onPolice.of(0.00481942, 2025),
    onPrisons: by.state.onPrisons.of(0.000425657, 2025),
    balance: by.state.balance.imfOutlook.of(-0.03558699, 2025),
    debt: by.state.debt.imfOutlook.of(0.59003726, 2025),
    debtHeldAbroad: by.state.debtHeldAbroad.wbQpsd.of(0.712829, 2026),
    interestPaid: by.state.interestPaid.worldBank.of(0.058635, 2025, {
      note: "Interest paid by the central government, 3.5% of GDP over all gross debt. Taken because it is higher than the IMF's bill after interest received (5.85% in 2025), which hides what debt costs where the state earns interest itself. What regions and towns pay is not in it",
    }),
    yearsUntilRepaid: by.state.yearsUntilRepaid.of(8.7, 2026),
    trusted: estimatedBy(method.gapMedianPeers),
    fund: by.state.fund.usIcs2025Measured.of(0, 2025, {
      at: 'section 6, Sovereign Wealth Funds, DOM: "The Dominican government does not maintain a sovereign wealth fund."',
    }),
    assetsAbroad: by.state.assetsAbroad.of(0, 2025),
    stateOwesTo: estimatedBy(method.debtHoldersFill),
    invests: by.state.invests.wbInvestmentByOwner.of(0.03334, 2023),
    stateOwesIn: by.state.stateOwesIn.wbPublicDebtCurrency.of(
      { other: 0.64422, own: 0.35578 },
      2026,
    ),
  },

  taxation: normalTaxation.adjusted({
    brings: by.taxation.brings.oecdTaxes.of(
      {
        other: 0.00979887,
        consumption: 0.0755778,
        income: 0.0152382,
        profit: 0.0250935,
        property: 0.00683839,
        social: 0,
        trade: 0.00781203,
      },
      2025,
      {
        at: words(
          'OECD Global Revenue Statistics (DF_RSGLOBAL), sector S1311, 2024, 14.59% of GDP; this kind is ',
          {
            other: '7.0%',
            consumption: '53.8%',
            income: '10.9%',
            profit: '17.9%',
            property: '4.9%',
            social: '0.0%',
            trade: '5.6%',
          },
          ' of the taxes, applied to tax_revenue',
        ),
      },
    ),
  }),

  // Money and banks

  currency: floatingCurrency({
    name: 'Dominican peso',
    bank: {
      rate: by.currency.rate.imfMfsIrMonthly.of(0.055, 2025, {
        at: 'IMF MFS_IR, MFS166_RT_PT_A_PT (monetary policy-related interest rate), monthly, 2025-M10',
      }),
      target: measured(
        share(0.04),
        from.cbTargetDom.at(
          'Central bank page: "se ha establecido una meta de 4.0 %, con un rango de tolerancia de ± 1.0 %"',
          2026,
          'Band 3% to 5%. Year-on-year CPI, since 2015. Spanish PDF, September 2026 report.',
        ),
      ),
    },
    seen: from.imfAr2026.at(
      'Appendix II.9, pp. 19-23: Dominican Republic, row "Crawl-like arrangement", column "Inflation-targeting framework"',
      2026,
      note.monetaryRegime,
    ),
  }),

  money: {
    arrangement: by.money.arrangement.of({ crawl_like: 1 }, 2026, {
      at: 'Appendix II.9, pp. 19-23: Dominican Republic, row "Crawl-like arrangement", column "Inflation-targeting framework"',
    }),
    steeredAgainst: by.money.steeredAgainst.of({ USD: 1 }, 2026),
    loansFollowTheRate: estimatedBy(method.loanRateFollows),
    inflationThisYear: by.money.inflationThisYear.of(0.05122, 2026, {
      note: 'From December to December: 4.9%',
    }),
    targetSince: measured(
      calendarYear(2012),
      from.aimDominican.at('"La adopción formal del Esquema de Metas de Inflación en 2012"', 2012),
    ),
  },

  banks: {
    paysTimeSavers: by.banks.paysTimeSavers.wbDepositRate.of(0.0977, 2024),
    capital: by.banks.capital.of(0.0978, 2025),
    capitalForRisk: by.banks.capitalForRisk.of(0.1773, 2019),
    badLoans: by.banks.badLoans.of(0.01722323478, 2025),
    officeLoans: estimatedBy(method.officeLoansFromBankCredit),
    officesEmpty: estimatedBy(method.officeVacancyNatural),
    countryOwesBanksAbroad: by.banks.countryOwesBanksAbroad.of(9_474_000_000, 2025, {
      at: 'WS_LBS_D_PUB, 2025-Q4, stocks, claims, loans and deposits (G), all reporting countries (5A), counterparty DO',
    }),
    countryOwesAbroadWithinAYear: by.banks.countryOwesAbroadWithinAYear.wbIdsShort.of(
      0.02033,
      2025,
    ),
  },

  // Trade, and what is owned abroad

  abroad: {
    inWhatHouseholdsBuy: estimatedBy(method.fillMedian),
    fuel: by.abroad.fuel.of(-0.0403, 2025, {
      note: 'Exports of fuel 0.1% of GDP, imports 4.1%. Positive: the country loses when the price falls.',
    }),
    metals: by.abroad.metals.of(0.0006, 2025, {
      note: 'Exports of ores and metals 0.3% of GDP, imports 0.3%. Positive: the country loses when the price falls.',
    }),
    food: by.abroad.food.of(-0.0125, 2025, {
      note: 'Exports of food 3.1% of GDP, imports 4.3%. Positive: the country loses when the price falls.',
    }),
    visitorsSpend: by.abroad.visitorsSpend.of(0.0888598, 2025),
    travellersSpend: by.abroad.travellersSpend.of(0.00908346, 2025),
    sentHome: by.abroad.sentHome.of(0.097415, 2025),
    sentAway: by.abroad.sentAway.of(0.00921296, 2025),
    exportsBilledIn: estimatedBy(method.billedFill),
    importsBilledIn: estimatedBy(method.billedFill),
    soldAtWorldPrice: by.abroad.soldAtWorldPrice.of(
      { food: 0.1229, fuel: 0.0023, metals: 0.0143 },
      2025,
    ),
    boughtAtWorldPrice: by.abroad.boughtAtWorldPrice.of(
      { food: 0.1474, fuel: 0.1459, metals: 0.0096 },
      2025,
    ),
    countryOwnsAbroad: by.abroad.countryOwnsAbroad.imfIipKinds.of(
      {
        all: 0.3435,
        bonds: 0.004773,
        derivatives: 0,
        direct: 0.008724,
        loans: 0.215,
        reserves: 0.1149,
        shares: 0.00001564,
      },
      2025,
    ),
    countryOwesAbroad: by.abroad.countryOwesAbroad.of(
      { all: 0.9608, bonds: 0.3019, derivatives: 0, direct: 0.524, loans: 0.1349, shares: 0 },
      2025,
    ),
    earns: by.abroad.earns.of(
      {
        all: 0.007162,
        bonds: 0,
        direct: 0.0002416,
        loans: 0.002077,
        reserves: 0.004844,
        shares: 0,
      },
      2025,
    ),
    pays: by.abroad.pays.of(
      { all: 0.07019, bonds: 0.02191, direct: 0.04255, loans: 0.005733, shares: 0 },
      2025,
    ),
    rateOfOtherBanks: estimatedBy(method.policyRateAbroad),
    stateDebtAbroadIn: by.abroad.stateDebtAbroadIn.of(
      { other: 0.1323, EUR: 0.01795, USD: 0.8497 },
      2025,
    ),
    countryOwnsAbroadIn: estimatedBy(method.currencySharesFilled),
    countryOwesAbroadIn: estimatedBy(method.currencySharesFilled),
    agreements: joined(
      by.abroad.agreements.usaTradeAgreements.of({ cafta_dr: 2007 }, 2026, {
        note: note.inTradeAgreement15,
      }),
      by.abroad.agreements.wtoRta.of(
        { dominican_republic_central_america: 2001, panama_dominican_republic: 2003 },
        2026,
        {
          at: words(
            'Export of all agreements, sheet 1, RTA ID ',
            { dominican_republic_central_america: '764,', panama_dominican_republic: '385,' },
            ' columns Current signatories, Type and Entry into Force',
          ),
          note: {
            dominican_republic_central_america:
              'Dominican Republic - Central America: free trade in goods.',
            panama_dominican_republic: 'Panama - Dominican Republic: lower customs on some goods.',
          },
        },
      ),
      by.abroad.agreements.ecTradeAgreements.of({ eu_cariforum_states: 2008 }, 2026, {
        note: note.inTradeAgreement56,
      }),
      by.abroad.agreements.ukPreferentialTariffs.of({ uk_cariforum_states: 2021 }, 2026, {
        note: note.inTradeAgreement125,
      }),
    ),
  },

  links: {
    sellsTo: table.links.sellsTo.DOM,
    ownsCompaniesIn: joined(
      by.links.ownsCompaniesIn.imfDip.of({ other: 305_600_000 }, 2025, {
        at: 'IMF DIP, reported by partners, INWD_D_NETLA_FALL_ALL, counterpart DOM, sum of 61 small pairs',
        note: 'All pairs come to 2.4 billion dollars, and the total of direct investment abroad in the record by kind to 1.1 billion dollars (2025), a difference of 1.3 billion dollars. Two things make that total larger: it leaves in the loans that companies abroad gave to their owners here, which this table takes off, and some countries value companies there at market prices and here by the books, as the USA does.',
      }),
      by.links.ownsCompaniesIn.imfDipMeasured.of({ LUX: 521_100_000 }, 2023, {
        at: 'IMF DIP, LUX, reported, INWD_D_NETLA_FALL_ALL, counterpart DOM, 2023',
        note: 'DOM does not report, so this is what LUX reports. Many companies there only pass the money on to other countries.',
      }),
      by.links.ownsCompaniesIn.imfDipMeasured.of(
        { NLD: 629_800_000, PAN: 678_300_000, USA: 293_000_000 },
        2025,
        {
          note: words('DOM does not report, so this is what ', {
            NLD: 'NLD reports. Many companies there only pass the money on to other countries.',
            PAN: 'PAN reports. Many companies there only pass the money on to other countries.',
            USA: 'USA reports.',
          }),
        },
      ),
    ),
  },

  // What the country makes

  economy: {
    gdp: by.economy.gdp.worldBank.of(127_407_463_800, 2025),
    gdpAtHomePrices: by.economy.gdpAtHomePrices.of(330_881_018_400, 2025),
    growth: by.economy.growth.of(0.02117391135, 2025),
    usualGrowth: by.economy.usualGrowth.of(0.04818, 2031, {
      note: 'Middle of the last three years of the forecast: 4.7, 4.8, 5.0%',
    }),
    usualRiseOfPrices: by.economy.usualRiseOfPrices.of(0.04026, 2031, {
      note: 'Middle of the last three years of the forecast: 4.0, 4.0, 4.0%',
    }),
    inflation: by.economy.inflation.of(0.0387311768, 2025),
    inflationExpected: by.economy.inflationExpected.of(0.0447079, 2031, {
      note: 'Yearly projections: 2026 5.1%, 2027 5.3%, 2028 4.4%, 2029 4.0%, 2030 4.0%, 2031 4.0%',
    }),
    inflationByYear: joined(
      by.economy.inflationByYear.of({ '2026': 0.051224 }, 2026, {
        note: note.inflationExpectedByYear,
      }),
      by.economy.inflationByYear.of({ '2027': 0.052816 }, 2027),
      by.economy.inflationByYear.of({ '2028': 0.044123 }, 2028),
      by.economy.inflationByYear.of({ '2029': 0.039501 }, 2029),
      by.economy.inflationByYear.of({ '2030': 0.040261 }, 2030),
      by.economy.inflationByYear.of({ '2031': 0.040406 }, 2031),
    ),
    householdsBuy: by.economy.householdsBuy.worldBank.of(0.6784571619, 2025),
    investment: by.economy.investment.worldBank.of(0.2486974052, 2025),
    stateBuys: by.economy.stateBuys.worldBank.of(0.1166557979, 2025),
    exports: by.economy.exports.worldBank.of(0.2363992101, 2025),
    imports: by.economy.imports.worldBank.of(0.278549847, 2025),
    goesToWorkers: by.economy.goesToWorkers.of(0.48396, 2025, { note: note.labourShare }),
    capitalPerGdp: by.economy.capitalPerGdp.of(5.1086, 2023),
    wearOfCapital: by.economy.wearOfCapital.of(0.0353, 2023),
    wearsOutWithoutHomes: estimatedBy(method.wearWithoutHomes),
    homes: estimatedBy(method.banksFill),
    wearOfHomes: estimatedBy(method.banksFill),
    resourceRents: by.economy.resourceRents.of(0.0208, 2021),
    slumpsLast: estimatedBy(method.slumpMonths),
    miningIsFuel: estimatedBy(method.miningFuelShareRents),
    miningIsTheStates: estimatedBy(method.miningStateShare),
  },

  industries: {
    valueAdded: withRest(
      by.industries.valueAdded.undataAccounts.of(
        {
          agri: 0.046027,
          mining: 0.019311,
          utilities: 0.016974,
          construction: 0.12524,
          info_comms: 0.0092211,
          real_estate: 0.075467,
          public_admin: 0.0514,
          education: 0.043326,
        },
        2025,
        {
          at: words(
            'UNdata, National Accounts Official Country Data, Table 2.4, series 1100, ISIC rev. 4 ',
            {
              agri: 'A',
              mining: 'B',
              utilities: 'D+E',
              construction: 'F',
              info_comms: 'J',
              real_estate: 'L',
              public_admin: 'O',
              education: 'P',
            },
            ' over B.1*g, 2025',
          ),
        },
      ),
      estimatedBy(method.sectorAccounts),
    ),
    paysEmployees: withRest(
      by.industries.paysEmployees.of(
        {
          agri: 0.3157,
          mining: 0.1014,
          construction: 0.1388,
          info_comms: 0.1868,
          real_estate: 0.01262,
          public_admin: 0.8637,
          education: 0.7543,
          personal_household: 0.2341,
        },
        2020,
        {
          at: words(
            'UNdata, National Accounts Official Country Data, Table 2.6, D.1 over B.1g, ISIC rev. 4 ',
            {
              agri: 'A,',
              mining: 'B,',
              construction: 'F,',
              info_comms: 'J,',
              real_estate: 'L,',
              public_admin: 'O,',
              education: 'P,',
              personal_household: 'S,',
            },
            ' 2020',
          ),
        },
      ),
      estimatedBy(method.kindPayGroup),
    ),
    workForThemselves: table.industries.workForThemselves.DOM,
    workers: estimatedBy(method.sectorSplitOwn),
    soldToHouseholds: estimatedBy(method.fillMedian),
    soldAbroad: estimatedBy(method.fillMedian, method.miningExportShareFill),
    groups: estimatedBy(method.groupBySector),
    buildsFor: estimatedBy(method.constructionShareFill),
    capital: estimatedBy(method.capitalFill),
    /** Nobody publishes what its industries buy from each other, so it has the table of the world. */
    buysFrom: worldSupply,
  },

  companies: {
    debt: estimatedBy(method.companyDebtFill),
    bankLoans: estimatedBy(method.bankLoansCompaniesCredit),
    loanRate: by.companies.loanRate.wbLendingRate.of(0.1525, 2024),
    cash: estimatedBy(method.banksFill),
    profitsOwnedAbroad: by.companies.profitsOwnedAbroad.of(0.0561, 2023, {
      at: 'IMF BOP, debit: D_F5_D4S (direct investment income on equity, with reinvested earnings) + P_F5_D4S (portfolio equity income), 2021, 2022, 2023, 0.029 of GDP (World Bank NY.GDP.MKTP.CD); over GDP times one minus the labour share (0.516 of GDP)',
    }),
    profitsFromAbroad: by.companies.profitsFromAbroad.of(0, 2023),
    machinesFromAbroad: estimatedBy(method.machineImportFill),
    pricePerProfit: estimatedBy(method.fillMedian),
    safeReturn: estimatedBy(method.safeReturn),
    ownersAskForRisk: by.companies.ownersAskForRisk.of(0.0813, 2026),
    lendersAskForRisk: estimatedBy(method.lendersAskRisk),
    lostToCrime: estimatedBy(method.gapMedianPeers),
    theftInsured: estimatedBy(method.gapMedianPeers),
    capital: estimatedBy(method.capitalFill),
    borrowed: estimatedBy(method.fillMedian),
    profitTax: by.companies.profitTax.of(0.27, 2026),
    newCapitalTax: by.companies.newCapitalTax.of(0.24153, 2025),
    employersCloseBySize: estimatedBy(method.largeClosingElsewhere),
    staffInClosingBySize: estimatedBy(method.largeClosingElsewhere),
  },

  farms: {
    capitalPerWorker: estimatedBy(method.farmCapital),
    workers: by.farms.workers.of(
      { alone: 0.6981, employees: 0.2011, employers: 0.08661, helping: 0.01425 },
      2025,
      { at: 'EMP_TEMP_SEX_STE_ECO_NB, BA:13413, ECO_AGGREGATE_AGR, 2025' },
    ),
  },

  // Households and homes

  households: {
    income: by.households.income.of(
      {
        d1: 0.0233,
        d2: 0.0378,
        d3: 0.0489,
        d4: 0.0584,
        d5: 0.0705,
        d6: 0.0836,
        d7: 0.1003,
        d8: 0.123,
        d9: 0.1589,
        d10: 0.2952,
      },
      2024,
      {
        at: words('PIP pip endpoint, survey ECNFT-Q03 2024, welfare_type=income; ', {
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
        note: note.incomeShareByBand3,
      },
    ),
    inequality: by.households.inequality.of(0.3897, 2024, {
      at: 'PIP pip endpoint, survey ECNFT-Q03 2024, welfare_type=income; gini',
      note: note.gini3,
    }),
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
    mortgagesUnpaid: estimatedBy(method.mortgageNplFromBankNpl),
    eatOutCheaply: estimatedBy(method.eatingOutCheapFill),
    rent: estimatedBy(method.actualRentTotal),
    rentByIncome: estimatedBy(method.actualRentFilled),
    homes: estimatedBy(method.tenantsFilled),
    tenantsMove: estimatedBy(method.tenantsMovedFilled),
    runningRents: estimatedBy(method.rentRuleFilled),
    povertyLine: by.households.povertyLine.of(1704, 2025, {
      at: 'PIP pip endpoint, year 2025, fill_gaps, column spl: 10.224 international dollars of 2021 a day',
      note: '10.22 a day in international dollars of 2021. The newest survey is of 2024, and the World Bank carries it on to 2025. What one person lives on, after taxes and help from the state; pay is before tax, and one pay often feeds a family.',
    }),
    belowPovertyLine: by.households.belowPovertyLine.of(0.2011, 2025, {
      note: note.belowPovertyLine9,
    }),
    livesAs: by.households.livesAs.of(
      {
        alone: 0.1065,
        couple_children: 0.4216,
        couple: 0.09525,
        parent_alone: 0.1284,
        wider: 0.2483,
      },
      2025,
      {
        at: words(
          'GED_TWAP_HHT_NB, BA:13413, ',
          {
            alone: 'HHT_AGGREGATE_O,',
            couple_children: 'HHT_AGGREGATE_K,',
            couple: 'HHT_AGGREGATE_C,',
            parent_alone: 'HHT_AGGREGATE_L,',
            wider: 'HHT_AGGREGATE_E,',
          },
          ' 2025',
        ),
      },
    ),
    atWorkByHousehold: by.households.atWorkByHousehold.of(
      {
        men: {
          alone: 0.9578,
          couple_children: 0.9689,
          couple: 0.941,
          parent_alone: 0.9661,
          wider: 0.8717,
        },
        women: {
          alone: 0.7973,
          couple_children: 0.6757,
          couple: 0.6366,
          parent_alone: 0.7863,
          wider: 0.6753,
        },
      },
      2025,
      {
        at: words(
          'GED_PEPR_SEX_HHT_CHL_RT, BA:13413, ',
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
          ' 2025',
        ),
      },
    ),
    otherEarner: estimatedBy(method.otherEarner),
    online: by.households.online.of(0.91, 2024),
    electricity: by.households.electricity.of(0.995, 2024),
  },

  homes: {
    tenure: by.homes.tenure.undataCensusHomes.of({ rent_market: 0.3843 }, 2022),
    taxOfGdp: by.homes.taxOfGdp.of(0.0007225, 2024),
  },

  baskets: {
    spending: estimatedBy(method.spendingShareFill),
    byIndustry: estimatedBy(method.spendingRatioFill),
    incomeFrom: estimatedBy(method.fillMedian),
  },

  // Crime

  crime: {
    murders: by.crime.murders.of(10.917, 2023),
    thefts: estimatedBy(method.gapMedianPeers),
  },
});
