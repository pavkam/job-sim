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
import { dollar } from '../money/dollar';

export const barbados = countryModel({
  name: 'Barbados',
  code: 'BRB',
  region: 'Americas',
  incomeLevel: 'High income',

  // Who lives there

  population: {
    size: by.population.size.of(282_623, 2025),
    ages: by.population.ages.of(
      { '0_14': 0.1706369074, '15_64': 0.6584979664, '65_plus': 0.1708651262 },
      2025,
    ),
    yearsOfLife: by.population.yearsOfLife.of(76.332, 2024),
    middleAgeOfAdults: by.population.middleAgeOfAdults.of(48.5, 2026),
    yearsLeftAtMiddleAge: by.population.yearsLeftAtMiddleAge.of(31.1, 2026, {
      note: 'At the age of 48.5, if people of each age go on dying as often as now',
    }),
    deathsOfWorkingAge: estimatedBy(method.workingAgeDeathsFromAdultMortality),
    suicides: by.population.suicides.of(3.5, 2021),
    beliefs: by.population.beliefs.of(
      { other: 0.037, christian: 0.756, unaffiliated: 0.206 },
      2010,
      {
        at: 'The World Factbook, edition of January 2026, central-america-n-caribbean/bb, People and Society: Religions',
        note: "The Factbook lists: Protestant 66.4% (includes Anglican 23.9%, other Pentecostal 19.5%, Adventist 5.9%, Methodist 4.2%, Wesleyan 3.4%, Nazarene 3.2%, Church of God 2.4%, Baptist 1.8%, Moravian 1.2%, other Protestant 0.9%), Roman Catholic 3.8%, other Christian 5.4% (includes Jehovah's Witness 2.0%, other 3.4%), Rastafarian 1%, other 1.5%, none 20.6%, unspecified 1.2% (2010 est.). We add up the groups it names into seven.",
      },
    ),
    cameFrom: table.population.cameFrom.BRB,
    netMigration: by.population.netMigration.of(-0.00021, 2024),
  },

  // Work and pay

  work: {
    force: by.work.force.of(155_154, 2025),
    employed: by.work.employed.of(145_423, 2025),
    unemployed: by.work.unemployed.of(0.062718, 2025),
    outForAYear: estimatedBy(method.fillClusterMedian),
    findWorkInAMonth: estimatedBy(method.jobFindingFromLongTerm),
    takePart: by.work.takePart.of(0.66193, 2025),
    forTheState: by.work.forTheState.workSurveys.of(0.202396, 2024, {
      at: 'EMP_TEMP_SEX_AGE_INS_NB_A; sex=SEX_T; survey BA:338',
    }),
    selfEmployed: by.work.selfEmployed.of(0.190506, 2025),
    informal: by.work.informal.of(0.61775, 2016, {
      at: 'EMP_NIFL_SEX_RT_A; sex=SEX_T; survey BB:15690',
    }),
    informalOutsideFarms: by.work.informalOutsideFarms.of(0.61644, 2016, {
      at: 'SDG_0831_SEX_ECO_RT_A; sex=SEX_T; classif1=ECO_SECTOR_NAG; survey BB:15690',
    }),
    averagePay: by.work.averagePay.of(16081.44, 2016, {
      at: 'EAR_EMTA_SEX_ECO_CUR_NB_A; ECO_SECTOR_TOTAL; CUR_TYPE_USD; survey BB:15690 (monthly average of employees times 12)',
    }),
    readyForAi: by.work.readyForAi.of(0.505, 2023),
    groups: estimatedBy(method.groupSplitOwn),
    payOfGroups: estimatedBy(method.payByGroup),
    payMedian: by.work.payMedian.of(0.7484, 2016, {
      at: 'EAR_EMTM_SEX_NB_A / EAR_EMTA_SEX_NB_A; SEX_T; survey BB:15690',
    }),
    bestPaidTenthFrom: estimatedBy(method.payTopTenth),
    paySpreadWithin: estimatedBy(method.paySpreadWithin),
    payOfTenths: by.work.payOfTenths.of(
      {
        d1: 0.01022,
        d2: 0.0243,
        d3: 0.03816,
        d4: 0.05222,
        d5: 0.06657,
        d6: 0.08339,
        d7: 0.1046,
        d8: 0.1302,
        d9: 0.1704,
        d10: 0.32,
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
    withoutCitizenship: by.work.withoutCitizenship.of(0.0718, 2024, {
      at: 'ILOSTAT EMP_TEMP_SEX_OCU_CCT_NB_A, 2024, survey BA:338, OCU_ISCO08_TOTAL, CCT_CIT_NONCIT / CCT_CIT_TOTAL',
    }),
    bornAbroadByGroup: estimatedBy(method.migrantsFill),
    withoutCitizenshipByGroup: estimatedBy(method.migrantsByGroup),
    ageWithoutCitizenship: estimatedBy(method.noncitizenAge),
    lowestPay: estimatedBy(method.minimumToMiddle),
    fullTimeHours: estimatedBy(method.fullTimeHoursFill),
    payWhereTheyCameFrom: estimatedBy(method.migrantsHome),
    workWhereTheyCameFrom: estimatedBy(method.migrantsHome),
    yearsInTheJob: estimatedBy(method.fillMedian),
  },

  jobs: {
    workers: withRest(
      joined(
        by.jobs.workers.of({ doctors: 0.005743 }, 2022),
        by.jobs.workers.of({ primary_teach: 0.01334 }, 2024, {
          at: 'SE.PRM.TCHR 2024 + SE.PRE.TCHR 2019 Teachers in primary and pre-primary education (number, World Bank WDI from UNESCO)',
          note: 'The newest count of each, from two different years: 1,592 primary teachers in 2024 and 348 pre-primary teachers in 2019, divided by all workers. The year of this record is the newer one. Teaching assistants and private-school teachers are counted differently between countries.',
        }),
      ),
      estimatedBy(method.occupationSplitOwn, method.detailPublishedNurses, method.detailSplitUs),
    ),
    pay: estimatedBy(method.payByOccupationUsSpread, method.healthPayRelation),
    hours: estimatedBy(method.hoursFill),
    byIsco: by.jobs.byIsco.of(
      {
        '1': 15_437,
        '2': 18_649,
        '3': 14_962,
        '4': 16_608,
        '5': 29_036,
        '7': 15_439,
        '8': 8611,
        '96': 26_681,
      },
      2025,
    ),
    informalByIsco: by.jobs.informalByIsco.of(
      {
        '1': 0.2458,
        '2': 0.5238,
        '3': 0.488,
        '4': 0.4791,
        '5': 0.7484,
        '6': 0.8653,
        '7': 0.7471,
        '8': 0.7935,
        '9': 0.7881,
      },
      2016,
      {
        at: 'EES_TEES_SEX_IFL_OCU_NB_A, BRB, BB:15690, both sexes, informal over all, ISCO-08 major groups',
      },
    ),
    stateByIsic: table.jobs.stateByIsic.BRB,
    byIsic: table.jobs.byIsic.BRB,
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
    benefitReaches: by.jobLoss.benefitReaches.of(0.94, 2019, {
      note: 'ILO also has 2020 (88.0%), a pandemic year, not used',
    }),
    assistance: estimatedBy(method.assistancePoorestPeers),
    assistanceReaches: estimatedBy(method.assistanceCoverage),
    haveARight: estimatedBy(method.benefitRightAfterJobLoss),
    notice: by.jobLoss.notice.of({ y1: 0.231, y5: 0.923, y10: 1.385 }, 2019, {
      at: words('Panel 2003-2019, EW2020, Barbados, Notice period for redundancy dismissal, ', {
        y1: '1 year of tenure: 1 week',
        y5: '5 years of tenure: 4 weeks',
        y10: '10 years of tenure: 6 weeks',
      }),
    }),
    severance: by.jobLoss.severance.of({ y1: 0, y5: 2.885, y10: 5.769 }, 2019, {
      at: words(
        'Panel 2003-2019, EW2020, Barbados, Severance pay for redundancy dismissal, ',
        { y1: '1 year of tenure: 0', y5: '5 years of tenure: 12.5', y10: '10 years of tenure: 25' },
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
    pensionReaches: by.leavingWork.pensionReaches.of(0.984, 2020),
    disabilityReaches: by.leavingWork.disabilityReaches.of(0.656, 2020),
    retireEarly: estimatedBy(method.earlyExitAgeMix),
    retireEarlyYears: estimatedBy(method.earlyExitYears),
    leaveIll: estimatedBy(method.earlyExitAgeMix),
    leaveIllYears: estimatedBy(method.earlyExitYears),
  },

  // The state

  state: {
    income: by.state.income.oecdTaxes.of(0.24529, 2025, {
      at: 'OECD Global Revenue Statistics (DF_RSGLOBAL), sector S1311, 2024, 26.05% of GDP; over IMF WoRLD revenue G1 2024 (28.54% of GDP): 91.3% of the state income; times the state income of the WEO, 26.87% of GDP (2025)',
      note: note.taxRevenue2,
    }),
    spends: by.state.spends.imfOutlook.of(0.27116609, 2025),
    onWelfare: estimatedBy(method.fillMedian),
    onUnemployment: estimatedBy(method.unemploymentSpending),
    onHealth: by.state.onHealth.of(0.0225056767, 2023),
    onPolice: estimatedBy(method.fillMedian),
    onPrisons: estimatedBy(method.fillMedian),
    balance: by.state.balance.imfOutlook.of(-0.00243743, 2025),
    debt: by.state.debt.imfOutlook.of(0.96189415, 2025),
    debtHeldAbroad: by.state.debtHeldAbroad.wbQpsd.of(0.395753, 2026),
    interestPaid: by.state.interestPaid.imfOutlook.of(0.046215, 2025, {
      note: 'Interest bill 4.4% of GDP over gross debt, general government, after the interest the state receives. The World Bank has no interest payments for this country since 2019 to compare it with',
    }),
    yearsUntilRepaid: estimatedBy(method.fillMedian),
    trusted: estimatedBy(method.gapMedianPeers),
    fund: by.state.fund.usIcs2025Measured.of(0, 2025, {
      at: 'section 6, Sovereign Wealth Funds, BRB: "Barbados does not maintain a sovereign wealth fund."',
    }),
    stateOwesTo: by.state.stateOwesTo.imfMfs.of(
      { abroad: 0.3958, banks: 0.2308, central_bank: 0.06245, funds: 0, others: 0.311 },
      2025,
      {
        note: {
          abroad: 'The record public_debt_held_abroad, 2026.',
          funds:
            'Insurers, pension and investment funds do not report to the IMF here. They are among the others.',
          others: 'What is left of the debt. Insurers, pension and investment funds are in it.',
          rest: '',
        },
      },
    ),
    invests: estimatedBy(method.fillMedian),
    stateOwesIn: by.state.stateOwesIn.wbPublicDebtCurrency.of(
      { other: 0.39714, own: 0.60286 },
      2026,
    ),
  },

  taxation: normalTaxation.adjusted({
    brings: by.taxation.brings.oecdTaxes.of(
      {
        other: 0.00583822,
        consumption: 0.101929,
        income: 0.0306096,
        profit: 0.0674251,
        property: 0.0157809,
        social: 0,
        trade: 0.0237075,
      },
      2025,
      {
        at: words(
          'OECD Global Revenue Statistics (DF_RSGLOBAL), sector S1311, 2024, 26.05% of GDP; this kind is ',
          {
            other: '2.4%',
            consumption: '41.6%',
            income: '12.5%',
            profit: '27.5%',
            property: '6.4%',
            social: '0.0%',
            trade: '9.7%',
          },
          ' of the taxes, applied to tax_revenue',
        ),
        note: {
          other:
            'Income tax without a known payer: 88.9 million BOB in 2024 for the central government, published by the OECD under heading 1300. That is 2.38% of all taxes, by our calculation. Nobody says whether people or companies paid it, so it stays here',
          rest: '',
        },
      },
    ),
  }),

  // Money and banks

  currency: peggedCurrency({
    name: 'Barbadian dollar',
    to: dollar,
    bank: { rate: by.currency.rate.policyRatesPolicyRateAnchor.of(0.03875, 2026) },
    seen: from.imfAr2026.at(
      'Appendix II.9, pp. 19-23: Barbados, row "Conventional peg", column "Exchange rate anchor, US dollar"',
      2026,
      note.monetaryRegime,
    ),
  }),

  money: {
    arrangement: by.money.arrangement.of({ peg: 1 }, 2026, {
      at: 'Appendix II.9, pp. 19-23: Barbados, row "Conventional peg", column "Exchange rate anchor, US dollar"',
    }),
    loansFollowTheRate: estimatedBy(method.loanRateFollows),
    inflationThisYear: by.money.inflationThisYear.of(0.02567, 2026, {
      note: 'From December to December: 3.7%',
    }),
    aim: measured(
      share({ promise: 1 }),
      from.cbbarbadosPeg.at(
        '“it’s one US dollar equals two Barbados dollars, every day”',
        2021,
        note.moneyAim4,
      ),
      method.moneyAim,
    ),
  },

  banks: {
    capital: by.banks.capital.of(0.1123, 2022),
    capitalForRisk: estimatedBy(method.banksFill),
    badLoans: by.banks.badLoans.of(0.0584432562, 2022),
    officeLoans: estimatedBy(method.officeLoansFromBankCredit),
    officesEmpty: estimatedBy(method.officeVacancyNatural),
    countryOwesBanksAbroad: by.banks.countryOwesBanksAbroad.of(19_900_000_000, 2025, {
      at: 'WS_LBS_D_PUB, 2025-Q4, stocks, claims, loans and deposits (G), all reporting countries (5A), counterparty BB',
    }),
  },

  // Trade, and what is owned abroad

  abroad: {
    inWhatHouseholdsBuy: estimatedBy(method.fillMedian),
    fuel: by.abroad.fuel.of(-0.0453, 2025, {
      note: 'Exports of fuel 0.3% of GDP, imports 4.8%. Positive: the country loses when the price falls.',
    }),
    metals: by.abroad.metals.of(0.0023, 2025, {
      note: 'Exports of ores and metals 0.4% of GDP, imports 0.2%. Positive: the country loses when the price falls.',
    }),
    food: by.abroad.food.of(-0.0411, 2025, {
      note: 'Exports of food 2.3% of GDP, imports 6.4%. Positive: the country loses when the price falls.',
    }),
    visitorsSpend: by.abroad.visitorsSpend.of(0.184144, 2017),
    travellersSpend: by.abroad.travellersSpend.of(0.00874877, 2017),
    sentHome: by.abroad.sentHome.of(0.0145665, 2017),
    sentAway: by.abroad.sentAway.of(0.00833844, 2017),
    exportsBilledIn: estimatedBy(method.billedFill),
    importsBilledIn: estimatedBy(method.billedFill),
    soldAtWorldPrice: by.abroad.soldAtWorldPrice.of(
      { food: 0.0735, fuel: 0.0101, metals: 0.0017 },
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
      { food: 0.1557, fuel: 0.1295, metals: 0.0057 },
      2017,
      {
        at: words(
          'World Bank ',
          { food: 'TM.VAL.FOOD.ZS.UN', fuel: 'TM.VAL.FUEL.ZS.UN', metals: 'TM.VAL.MMTL.ZS.UN' },
          ' x TM.VAL.MRCH.CD.WT / BM.GSR.GNFS.CD, mean of 2015, 2016, 2017',
        ),
        note: 'Old: the country has not reported its trade since 2017.',
      },
    ),
    countryOwnsAbroad: by.abroad.countryOwnsAbroad.wbReserves.of({ reserves: 0.1949 }, 2025),
    rateOfOtherBanks: estimatedBy(method.policyRateAbroad),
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
    sellsTo: table.links.sellsTo.BRB,
    holdsStateBondsOf: by.links.holdsStateBondsOf.usTicHolders.of({ USA: 2_990_000_000 }, 2025, {
      at: 'US Treasury TIC, table 3, column for_treas_pos, Barbados, 2025-12: 2990 million dollars',
    }),
    ownsCompaniesIn: table.links.ownsCompaniesIn.BRB,
  },

  // What the country makes

  economy: {
    gdp: by.economy.gdp.worldBank.of(8_016_550_000, 2025),
    gdpAtHomePrices: by.economy.gdpAtHomePrices.of(7_321_499_510, 2025),
    growth: by.economy.growth.of(0.02746267847, 2025),
    usualGrowth: by.economy.usualGrowth.of(0.02, 2031, {
      note: 'Middle of the last three years of the forecast: 2.0, 2.0, 2.0%',
    }),
    usualRiseOfPrices: by.economy.usualRiseOfPrices.of(0.02629, 2031, {
      note: 'Middle of the last three years of the forecast: 2.6, 2.6, 2.6%',
    }),
    inflation: by.economy.inflation.of(0.008465765632, 2025),
    inflationExpected: by.economy.inflationExpected.of(0.0246494, 2031, {
      note: 'Yearly projections: 2026 2.6%, 2027 2.8%, 2028 2.3%, 2029 2.4%, 2030 2.4%, 2031 2.4%',
    }),
    inflationByYear: joined(
      by.economy.inflationByYear.of({ '2026': 0.025669 }, 2026, {
        note: note.inflationExpectedByYear,
      }),
      by.economy.inflationByYear.of({ '2027': 0.027978 }, 2027),
      by.economy.inflationByYear.of({ '2028': 0.022609 }, 2028),
      by.economy.inflationByYear.of({ '2029': 0.023697 }, 2029),
      by.economy.inflationByYear.of({ '2030': 0.023896 }, 2030),
      by.economy.inflationByYear.of({ '2031': 0.024057 }, 2031),
    ),
    householdsBuy: by.economy.householdsBuy.unSnaMainAggregates.of(0.741264, 2024, {
      note: 'All five parts from the same table and year. Investment is gross fixed capital formation; the parts leave out changes in inventories, so they add up to 100.2% of GDP. The UN fills years a country has not reported with its own estimates; the table does not say which.',
    }),
    investment: by.economy.investment.unSnaMainAggregates.of(0.17454, 2024, {
      note: 'All five parts from the same table and year. Investment is gross fixed capital formation; the parts leave out changes in inventories, so they add up to 100.2% of GDP. The UN fills years a country has not reported with its own estimates; the table does not say which.',
    }),
    stateBuys: by.economy.stateBuys.unSnaMainAggregates.of(0.116272, 2024, {
      note: 'All five parts from the same table and year. Investment is gross fixed capital formation; the parts leave out changes in inventories, so they add up to 100.2% of GDP. The UN fills years a country has not reported with its own estimates; the table does not say which.',
    }),
    exports: by.economy.exports.unSnaMainAggregates.of(0.381437, 2024, {
      note: 'All five parts from the same table and year. Investment is gross fixed capital formation; the parts leave out changes in inventories, so they add up to 100.2% of GDP. The UN fills years a country has not reported with its own estimates; the table does not say which.',
    }),
    imports: by.economy.imports.unSnaMainAggregates.of(0.411048, 2024, {
      note: 'All five parts from the same table and year. Investment is gross fixed capital formation; the parts leave out changes in inventories, so they add up to 100.2% of GDP. The UN fills years a country has not reported with its own estimates; the table does not say which.',
    }),
    goesToWorkers: by.economy.goesToWorkers.of(0.55581, 2025),
    capitalPerGdp: by.economy.capitalPerGdp.of(8.4013, 2023),
    wearOfCapital: by.economy.wearOfCapital.of(0.0336, 2023),
    wearsOutWithoutHomes: estimatedBy(method.wearWithoutHomes),
    homes: estimatedBy(method.banksFill),
    wearOfHomes: estimatedBy(method.banksFill),
    resourceRents: by.economy.resourceRents.of(0.0033, 2021),
    slumpsLast: estimatedBy(method.slumpMonths),
    miningIsFuel: estimatedBy(method.miningFuelShareRents),
    miningIsTheStates: estimatedBy(method.miningStateShareFill),
  },

  industries: {
    valueAdded: withRest(
      by.industries.valueAdded.undataAccounts.of(
        {
          agri: 0.015548,
          mining: 0.003811,
          utilities: 0.021807,
          construction: 0.04696,
          info_comms: 0.043382,
          real_estate: 0.10519,
          public_admin: 0.043979,
          education: 0.067811,
        },
        2024,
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
            ' over B.1*g, 2024',
          ),
        },
      ),
      estimatedBy(method.sectorAccounts),
    ),
    paysEmployees: estimatedBy(method.fillMedian),
    workForThemselves: withRest(
      table.industries.workForThemselves.BRB,
      estimatedBy(method.kindPayGroup),
    ),
    workers: estimatedBy(method.sectorSplitOwn, method.missingIndustryWorkers),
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
    loanRate: estimatedBy(method.loanRateUsualGap),
    cash: estimatedBy(method.banksFill),
    profitsOwnedAbroad: estimatedBy(method.profitOwnedAbroadFill),
    profitsFromAbroad: estimatedBy(method.profitReceivedAbroadFill),
    machinesFromAbroad: estimatedBy(method.machineImportFill),
    marketValue: by.companies.marketValue.of(0.514585, 2020, {
      note: 'Newest year published is 2020',
    }),
    pricePerProfit: estimatedBy(method.fillMedian),
    safeReturn: estimatedBy(method.safeReturn),
    ownersAskForRisk: by.companies.ownersAskForRisk.of(0.113, 2026),
    lendersAskForRisk: estimatedBy(method.lendersAskRisk),
    lostToCrime: estimatedBy(method.gapMedianPeers),
    theftInsured: estimatedBy(method.gapMedianPeers),
    capital: estimatedBy(method.capitalFill),
    borrowed: estimatedBy(method.fillMedian),
    profitTax: by.companies.profitTax.of(0.09, 2026),
    newCapitalTax: estimatedBy(method.newCapitalTaxFill),
    employersCloseBySize: estimatedBy(method.largeClosingElsewhere),
    staffInClosingBySize: estimatedBy(method.largeClosingElsewhere),
  },

  farms: {
    capitalPerWorker: estimatedBy(method.farmCapital),
    workers: by.farms.workers.of({ alone: 0.4619, employees: 0.5381 }, 2024, {
      at: 'EMP_TEMP_SEX_STE_ECO_NB, BA:338, ECO_AGGREGATE_AGR, 2024',
      note: note.farmWorkersByStatus2,
    }),
  },

  // Households and homes

  households: {
    /** The survey asked what people spend. */
    surveyCounts: 'spending',
    income: by.households.income.of(
      {
        d1: 0.0252,
        d2: 0.0439,
        d3: 0.0553,
        d4: 0.0667,
        d5: 0.0785,
        d6: 0.0904,
        d7: 0.1042,
        d8: 0.1239,
        d9: 0.1542,
        d10: 0.2578,
      },
      2016,
      {
        at: words('PIP pip endpoint, survey BSLC 2016, welfare_type=consumption; ', {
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
    inequality: by.households.inequality.of(0.3407, 2016, {
      at: 'PIP pip endpoint, survey BSLC 2016, welfare_type=consumption; gini',
    }),
    wealth: estimatedBy(method.fillMedian),
    spend: by.households.spend.incomeSurveys.of(
      {
        d1: 0.0252,
        d2: 0.0439,
        d3: 0.0553,
        d4: 0.0667,
        d5: 0.0785,
        d6: 0.0904,
        d7: 0.1042,
        d8: 0.1239,
        d9: 0.1542,
        d10: 0.2578,
      },
      2016,
      {
        at: words(
          'PIP pip endpoint, survey BSLC 2016, welfare_type=consumption; ',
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
    mortgagesUnpaid: estimatedBy(method.mortgageNplFromBankNpl),
    eatOutCheaply: estimatedBy(method.eatingOutCheapFill),
    rent: estimatedBy(method.actualRentTotal),
    rentByIncome: estimatedBy(method.actualRentFilled),
    homes: estimatedBy(method.tenantsFilled),
    tenantsMove: estimatedBy(method.tenantsMovedFilled),
    runningRents: estimatedBy(method.rentRuleFilled),
    povertyLine: by.households.povertyLine.of(5021, 2025, {
      at: 'PIP pip endpoint, year 2025, fill_gaps, column spl: 9.459 international dollars of 2021 a day',
      note: '9.46 a day in international dollars of 2021. The newest survey is of 2016, and the World Bank carries it on to 2025. What one person lives on, after taxes and help from the state; pay is before tax, and one pay often feeds a family.',
    }),
    belowPovertyLine: by.households.belowPovertyLine.of(0.1871, 2025, {
      note: note.belowPovertyLine,
    }),
    livesAs: by.households.livesAs.of(
      {
        alone: 0.135,
        couple_children: 0.2763,
        couple: 0.07529,
        parent_alone: 0.118,
        wider: 0.3954,
      },
      2016,
      {
        at: words(
          'GED_TWAP_HHT_NB, BB:15690, ',
          {
            alone: 'HHT_AGGREGATE_O,',
            couple_children: 'HHT_AGGREGATE_K,',
            couple: 'HHT_AGGREGATE_C,',
            parent_alone: 'HHT_AGGREGATE_L,',
            wider: 'HHT_AGGREGATE_E,',
          },
          ' 2016',
        ),
      },
    ),
    atWorkByHousehold: by.households.atWorkByHousehold.of(
      {
        men: {
          alone: 0.7811,
          couple_children: 0.8258,
          couple: 0.8536,
          parent_alone: 0.9137,
          wider: 0.6912,
        },
        women: {
          alone: 0.8324,
          couple_children: 0.6725,
          couple: 0.7694,
          parent_alone: 0.7466,
          wider: 0.661,
        },
      },
      2016,
      {
        at: words(
          'GED_PEPR_SEX_HHT_CHL_RT, BB:15690, ',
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
          ' 2016',
        ),
      },
    ),
    otherEarner: estimatedBy(method.otherEarner),
    online: by.households.online.of(0.7036, 2024),
    electricity: by.households.electricity.of(1, 2024),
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
    murders: by.crime.murders.of(7.438, 2023),
    thefts: estimatedBy(method.gapMedianPeers),
  },
});
