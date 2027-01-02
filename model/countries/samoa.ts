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

export const samoa = countryModel({
  name: 'Samoa',
  code: 'WSM',
  region: 'Asia and the Pacific',
  incomeLevel: 'Upper-middle income',

  // Who lives there

  population: {
    size: by.population.size.of(219_306, 2025),
    ages: by.population.ages.of(
      { '0_14': 0.3806111538, '15_64': 0.5586998105, '65_plus': 0.06068903566 },
      2025,
    ),
    yearsOfLife: by.population.yearsOfLife.of(71.826, 2024),
    middleAgeOfAdults: by.population.middleAgeOfAdults.of(38.9, 2026),
    yearsLeftAtMiddleAge: by.population.yearsLeftAtMiddleAge.of(36.1, 2026, {
      note: 'At the age of 38.9, if people of each age go on dying as often as now',
    }),
    deathsOfWorkingAge: estimatedBy(method.workingAgeDeathsFromAdultMortality),
    suicides: by.population.suicides.of(12, 2021),
    beliefs: by.population.beliefs.of(
      { other: 0.029, christian: 0.97, unaffiliated: 0.002 },
      2016,
      {
        at: 'The World Factbook, edition of January 2026, australia-oceania/ws, People and Society: Religions',
        note: "The Factbook lists: Protestant 54.9% (Congregationalist 29%, Methodist 12.4%, Assembly of God 6.8%, Seventh Day Adventist 4.4%, other Protestant 2.3%), Roman Catholic 18.8%, Church of Jesus Christ 16.9%, Worship Centre 2.8%, other Christian 3.6%, other 2.9% (includes Baha'i, Muslim), none 0.2% (2016 est.). We add up the groups it names into seven.",
      },
    ),
    cameFrom: table.population.cameFrom.WSM,
    netMigration: by.population.netMigration.of(-0.0128, 2024),
  },

  // Work and pay

  work: {
    force: by.work.force.of(58_186, 2025),
    employed: by.work.employed.of(55_395, 2025),
    unemployed: by.work.unemployed.of(0.047967, 2025),
    outForAYear: by.work.outForAYear.of(0.202055, 2012, {
      at: 'UNE_TUNE_SEX_AGE_DUR_NB_A; sex=SEX_T; DUR_AGGREGATE_MGE12 / the sum of all durations given; survey BA:1794',
      note: 'Unemployed for 12 months or more, divided by all unemployed whose duration is known, national labour-force survey. The duration is unknown for 3% of them. A newer survey was passed over: in 2022 the duration is unknown for 88% of the unemployed.',
    }),
    findWorkInAMonth: estimatedBy(method.jobFindingFromLongTerm),
    takePart: by.work.takePart.of(0.42836, 2025),
    forTheState: by.work.forTheState.workSurveys.of(0.191249, 2022, {
      at: 'EMP_TEMP_SEX_AGE_INS_NB_A; sex=SEX_T; survey BA:1794',
    }),
    selfEmployed: by.work.selfEmployed.of(0.440996, 2025),
    informal: by.work.informal.of(0.51515, 2022, {
      at: 'EMP_NIFL_SEX_RT_A; sex=SEX_T; survey BA:1794',
    }),
    informalOutsideFarms: by.work.informalOutsideFarms.of(0.31643, 2022, {
      at: 'SDG_0831_SEX_ECO_RT_A; sex=SEX_T; classif1=ECO_SECTOR_NAG; survey BA:1794',
    }),
    averagePay: by.work.averagePay.of(7356.36, 2022, {
      at: 'EAR_EMTA_SEX_ECO_CUR_NB_A; ECO_SECTOR_TOTAL; CUR_TYPE_USD; survey BA:1794 (monthly average of employees times 12)',
    }),
    readyForAi: estimatedBy(method.aiPreparednessFill),
    groups: estimatedBy(method.groupSplitOwn),
    payOfGroups: estimatedBy(method.payByGroup),
    payMedian: by.work.payMedian.of(0.6829, 2022, {
      at: 'EAR_EMTM_SEX_NB_A / EAR_EMTA_SEX_NB_A; SEX_T; survey BA:1794',
    }),
    bestPaidTenthFrom: estimatedBy(method.payTopTenth),
    paySpreadWithin: estimatedBy(method.paySpreadWithin),
    payOfTenths: by.work.payOfTenths.of(
      {
        d1: 0.01014,
        d2: 0.02161,
        d3: 0.03261,
        d4: 0.04556,
        d5: 0.05823,
        d6: 0.07184,
        d7: 0.09,
        d8: 0.117,
        d9: 0.1641,
        d10: 0.3889,
      },
      2025,
    ),
    bornAbroad: by.work.bornAbroad.of(0.0161, 2022, {
      at: 'ILOSTAT EMP_TEMP_SEX_OCU_CBR_NB_A, 2022, survey BA:1794, OCU_ISCO08_TOTAL, CBR_BIR_FOREIGN / CBR_BIR_TOTAL',
    }),
    withoutCitizenship: by.work.withoutCitizenship.of(0.029, 2022, {
      at: 'ILOSTAT EMP_TEMP_SEX_OCU_CCT_NB_A, 2022, survey BA:1794, OCU_ISCO08_TOTAL, CCT_CIT_NONCIT / CCT_CIT_TOTAL',
    }),
    bornAbroadByGroup: estimatedBy(method.migrantsByGroup),
    withoutCitizenshipByGroup: estimatedBy(method.migrantsByGroup),
    ageWithoutCitizenship: estimatedBy(method.noncitizenAge),
    lowestPay: estimatedBy(method.minimumToMiddle),
    fullTimeHours: estimatedBy(method.fullTimeHoursByBands),
    workplaces: by.work.workplaces.iloWorkplaceSize.of(
      { large: 0.2537, middle: 0.2914, small: 0.4549 },
      2022,
      {
        at: 'EMP_TEMP_SEX_ECO_EST_NB, BA:1794, making, building, mines and power, and market services, 2022',
        note: 'Workers by the size of their workplace, outside farming and government. A branch of a large company can be small. We exclude 679 with unknown size. The shares cover 24,403 with a known size. ILO flags unknown size in manufacturing as unreliable (U). The survey lacks these sizes in construction — 1 (blank, U). In construction the total differs from the counts shown by 55 people. We leave that difference unassigned. ILO flags unknown size in construction as unreliable (U). The survey lacks these sizes in mining and utilities — 1 (blank, U), 2–4 (blank, U), 5–9 (blank, U), 10–19 (blank, U). In mining and utilities the total differs from the counts shown by 139 people and the unknown group is blank. We leave that difference unassigned. ILO flags 20–49 in mining and utilities as unreliable (U).',
      },
    ),
    payWhereTheyCameFrom: estimatedBy(method.migrantsHome),
    workWhereTheyCameFrom: estimatedBy(method.migrantsHome),
    yearsInTheJob: estimatedBy(method.fillMedian),
  },

  jobs: {
    workers: withRest(
      by.jobs.workers.of({ primary_teach: 0.035436 }, 2024, {
        at: 'SE.PRM.TCHR 2024 + SE.PRE.TCHR 2019 Teachers in primary and pre-primary education (number, World Bank WDI from UNESCO)',
        note: 'The newest count of each, from two different years: 1,540 primary teachers in 2024 and 423 pre-primary teachers in 2019, divided by all workers. The year of this record is the newer one. Teaching assistants and private-school teachers are counted differently between countries.',
      }),
      estimatedBy(
        method.occupationSplitOwn,
        method.detailPublishedLowered,
        method.detailPublishedNurses,
        method.detailSplitUs,
      ),
    ),
    pay: estimatedBy(method.payByOccupationUsSpread, method.healthPayRelation),
    hours: withRest(table.jobs.hours.WSM, estimatedBy(method.hoursOfGroup, method.hoursFill)),
    byIsco: by.jobs.byIsco.of(
      { '1': 2706, '2': 6826, '3': 3424, '4': 2189, '5': 9978, '7': 7109, '8': 3383, '96': 19_780 },
      2025,
    ),
    informalByIsco: by.jobs.informalByIsco.of(
      { '1': 0.105, '2': 0.1038, '5': 0.1605, '6': 0.625, '7': 0.3799, '8': 0.246, '9': 0.3249 },
      2022,
      {
        at: 'EES_TEES_SEX_IFL_OCU_NB_A, WSM, BA:1794, both sexes, informal over all, ISCO-08 major groups',
      },
    ),
    stateByIsic: by.jobs.stateByIsic.of(
      {
        C: 0.0724,
        D: 0.8958,
        E: 0.8076,
        H: 0.1937,
        I: 0,
        K: 0.4788,
        O: 0.9432,
        P: 0.7103,
        Q: 0.7623,
        S: 0,
        T: 0,
        U: 1,
      },
      2022,
      {
        at: 'EMP_TEMP_SEX_ECO_INS_NB_A, WSM, BA:1794, both sexes, public over all, ISIC rev. 4 sections',
      },
    ),
    byIsic: table.jobs.byIsic.WSM,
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
    benefitReaches: by.jobLoss.benefitReaches.of(0, 2023),
    assistance: estimatedBy(method.assistancePoorestPeers),
    assistanceReaches: estimatedBy(method.assistanceCoverage),
    haveARight: estimatedBy(method.benefitRightAfterJobLoss),
    notice: by.jobLoss.notice.of({ y1: 0.462, y5: 0.692, y10: 1.154 }, 2019, {
      at: words(
        'Panel 2003-2019, EW2020, Samoa, Notice period for redundancy dismissal, ',
        { y1: '1 year of tenure: 2', y5: '5 years of tenure: 3', y10: '10 years of tenure: 5' },
        ' weeks',
      ),
    }),
    severance: by.jobLoss.severance.of({ y1: 0, y5: 0, y10: 0 }, 2019),
    temporary: by.jobLoss.temporary.ilostatContracts.of(0.1005, 2017, {
      at: 'EES_TEES_SEX_IND_JBC_NB_A, survey BA:1794, 2017: 2.346 with an end date, 20.99 without, thousand',
    }),
    temporaryByGroup: estimatedBy(method.temporaryByBranch),
    temporaryLasts: estimatedBy(method.fillMedian),
    shortTimeMonths: estimatedBy(method.lawNotRead),
  },

  leavingWork: {
    pensionAge: estimatedBy(method.pensionAgeFill),
    pension: estimatedBy(method.fillMedian),
    pensionReaches: by.leavingWork.pensionReaches.of(0.939, 2023),
    disabilityReaches: by.leavingWork.disabilityReaches.of(0.303, 2022),
    retireEarly: estimatedBy(method.earlyExitAgeMix),
    retireEarlyYears: estimatedBy(method.earlyExitYears),
    leaveIll: estimatedBy(method.earlyExitAgeMix),
    leaveIllYears: estimatedBy(method.earlyExitYears),
  },

  // The state

  state: {
    income: by.state.income.oecdTaxes.of(0.192014, 2025, {
      at: 'OECD Global Revenue Statistics (DF_RSGLOBAL), sector S1311, 2024, 22.01% of GDP; over IMF WoRLD revenue G1 2024 (35.63% of GDP): 61.8% of the state income; times the state income of the WEO, 31.08% of GDP (2025)',
      note: note.taxRevenue2,
    }),
    spends: by.state.spends.imfOutlook.of(0.26396594, 2025),
    onWelfare: estimatedBy(method.fillMedian),
    onUnemployment: estimatedBy(method.unemploymentSpending),
    onHealth: by.state.onHealth.of(0.0469490862, 2023),
    onPolice: estimatedBy(method.fillMedian),
    onPrisons: estimatedBy(method.fillMedian),
    balance: by.state.balance.imfOutlook.of(0.04680716, 2025),
    debt: by.state.debt.imfOutlook.of(0.21213755, 2025),
    interestPaid: by.state.interestPaid.worldBank.of(0.013957, 2023, {
      note: "Interest paid by the central government, 0.4% of GDP over all gross debt. The IMF's bill after interest received is below zero here: the state earns more interest than it pays. What regions and towns pay is not in it",
    }),
    yearsUntilRepaid: estimatedBy(method.fillMedian),
    trusted: estimatedBy(method.gapMedianPeers),
    assetsAbroad: by.state.assetsAbroad.of(0.005769, 2025),
    stateOwesTo: by.state.stateOwesTo.imfMfs.of(
      { abroad: 0.8917, banks: 0, central_bank: 0, funds: 0.08431, others: 0.02399 },
      2025,
      {
        at: 'IMF MFS_CBS, MFS_ODC, MFS_OFC, WSM, 2025, claims on central (S1311MIXED) and on state and local government (S13M1), over WEO GGXWDG_NGDP x NGDP. Abroad: World Bank external debt statistics DT.DOD.DECT.CD.GG.AR.US over WEO debt, end of 2025',
        note: {
          abroad:
            'What the state owes abroad at the end of 2025, from external debt statistics, over all its debt.',
          others: 'What is left of the debt.',
          rest: '',
        },
      },
    ),
    invests: estimatedBy(method.fillMedian),
  },

  taxation: normalTaxation.adjusted({
    brings: by.taxation.brings.oecdTaxes.of(
      {
        other: 0,
        consumption: 0.122553,
        income: 0.0232705,
        profit: 0.0259339,
        property: 0,
        social: 0,
        trade: 0.0202565,
      },
      2025,
      {
        at: words(
          'OECD Global Revenue Statistics (DF_RSGLOBAL), sector S1311, 2024, 22.01% of GDP; this kind is ',
          { consumption: '63.8%', income: '12.1%', profit: '13.5%', trade: '10.5%', rest: '0.0%' },
          ' of the taxes, applied to tax_revenue',
        ),
      },
    ),
  }),

  // Money and banks

  currency: stillCurrency({
    name: 'Samoan tala',
    bank: {},
    seen: from.imfAr2026.at(
      'Appendix II.9, pp. 19-23: Samoa, row "Conventional peg", column "Monetary aggregate target"',
      2026,
      note.monetaryRegime,
    ),
  }),

  money: {
    arrangement: by.money.arrangement.of({ peg: 1 }, 2026, {
      at: 'Appendix II.9, pp. 19-23: Samoa, row "Conventional peg", column "Monetary aggregate target"',
    }),
    steeredAgainst: by.money.steeredAgainst.of({ composite: 1 }, 2026, {
      at: 'Appendix II.9, pp. 19-23: Samoa, row "Conventional peg", column "Monetary aggregate target"',
      note: 'Marked by note 4 of the table',
    }),
    bankSteers: by.money.bankSteers.of({ money: 1 }, 2026, {
      at: 'Appendix II.9, pp. 19-23: Samoa, row "Conventional peg", column "Monetary aggregate target"',
    }),
    inflationThisYear: by.money.inflationThisYear.of(0.014, 2026, {
      note: note.inflationThisYear9,
    }),
    mayLeave: measured(
      share({ permit: 1 }),
      from.usStateClimateWsm.at(
        '“controls all foreign exchange transactions as well as matters relating to monetary stability and supply of money within the country”',
        2025,
        'Our least certain reading: the report also says that the government does not seem to restrict investing abroad',
      ),
      method.moneyMayLeave,
    ),
  },

  banks: {
    paysTimeSavers: by.banks.paysTimeSavers.wbDepositRate.of(0.0158, 2025),
    capital: by.banks.capital.of(0.0981, 2024),
    capitalForRisk: by.banks.capitalForRisk.of(0.2935, 2020),
    badLoans: by.banks.badLoans.of(0.0420226648, 2024),
    officeLoans: estimatedBy(method.officeLoansFromBankCredit),
    officesEmpty: estimatedBy(method.officeVacancyNatural),
    countryOwesBanksAbroad: by.banks.countryOwesBanksAbroad.of(4_226_000_000, 2025, {
      at: 'WS_LBS_D_PUB, 2025-Q4, stocks, claims, loans and deposits (G), all reporting countries (5A), counterparty WS',
    }),
    countryOwesAbroadWithinAYear: by.banks.countryOwesAbroadWithinAYear.wbQeds.of(0.06433, 2025),
  },

  // Trade, and what is owned abroad

  abroad: {
    inWhatHouseholdsBuy: estimatedBy(method.fillMedian),
    fuel: by.abroad.fuel.of(-0.0619, 2025, {
      note: 'Exports of fuel 1.2% of GDP, imports 7.4%. Positive: the country loses when the price falls.',
    }),
    metals: by.abroad.metals.of(-0.0015, 2025),
    food: by.abroad.food.of(-0.11, 2025, {
      note: 'Exports of food 0.5% of GDP, imports 11.5%. Positive: the country loses when the price falls.',
    }),
    visitorsSpend: by.abroad.visitorsSpend.of(0.185576, 2025),
    travellersSpend: by.abroad.travellersSpend.of(0.0110513, 2025),
    sentHome: by.abroad.sentHome.of(0.2237, 2025),
    sentAway: by.abroad.sentAway.of(0.034825, 2025),
    exportsBilledIn: by.abroad.exportsBilledIn.of(
      { other: 0.08058, EUR: 0.003441, own: 0.5707, USD: 0.3452 },
      2023,
    ),
    importsBilledIn: by.abroad.importsBilledIn.of(
      { other: 0.356, EUR: 0.005468, own: 0.2217, USD: 0.4168 },
      2023,
    ),
    soldAtWorldPrice: by.abroad.soldAtWorldPrice.of(
      { food: 0.0326, fuel: 0.0443, metals: 0.0015 },
      2025,
    ),
    boughtAtWorldPrice: by.abroad.boughtAtWorldPrice.of(
      { food: 0.2589, fuel: 0.1768, metals: 0.0045 },
      2025,
    ),
    countryOwnsAbroad: by.abroad.countryOwnsAbroad.imfIipKinds.of(
      {
        all: 0.6691,
        bonds: 0.01274,
        derivatives: 0,
        direct: 0.01641,
        loans: 0.1061,
        reserves: 0.4646,
        shares: 0.06926,
      },
      2025,
    ),
    countryOwesAbroad: by.abroad.countryOwesAbroad.of(
      { all: 0.3664, bonds: 0, derivatives: 0, direct: 0.05655, loans: 0.3098, shares: 0 },
      2025,
    ),
    earns: by.abroad.earns.of(
      { all: 0.02005, direct: 0.001556, loans: 0, reserves: 0.01849 },
      2025,
      {
        at: words(
          'IMF BOP, WSM, CD_T, ',
          { all: '_T_F_D4P,', direct: 'D_F_D4P,', loans: 'O_F_D4P,', reserves: 'R_F_D4P,' },
          ' US dollars, 2025',
        ),
      },
    ),
    pays: by.abroad.pays.of({ all: 0.02198, direct: 0.01909, loans: 0.002891 }, 2025, {
      at: words(
        'IMF BOP, WSM, DB_T, ',
        { all: '_T_F_D4P,', direct: 'D_F_D4P,', loans: 'O_F_D4P,' },
        ' US dollars, 2025',
      ),
    }),
    rateOfOtherBanks: estimatedBy(method.policyRateAbroad),
    stateDebtAbroadIn: by.abroad.stateDebtAbroadIn.of(
      { other: 0.6274, EUR: 0, USD: 0.3726 },
      2025,
      {
        note: words(
          'Long-term debt abroad of the state and public companies, and what the state ',
          {
            other:
              'guarantees. 7% is in yen. Debt in its own money, if any, is in here: the source has no line for it.',
            rest: 'guarantees.',
          },
        ),
      },
    ),
    countryOwnsAbroadIn: estimatedBy(method.currencySharesFilled),
    countryOwesAbroadIn: estimatedBy(method.currencySharesFilled),
    agreements: joined(
      by.abroad.agreements.ecTradeAgreements.of({ eu_pacific_states: 2018 }, 2026, {
        at: 'Table "Agreements in place"; policy.trade.ec.europa.eu/eu-trade-relationships-country-and-region/countries-and-regions/pacific_en, "the entry into force of the agreement with Papua New Guinea in 2009"',
        note: 'EU - Pacific States: free trade in goods.',
      }),
      by.abroad.agreements.ukPreferentialTariffs.of({ uk_pacific_states: 2021 }, 2026, {
        note: note.inTradeAgreement55,
      }),
    ),
  },

  links: {
    sellsTo: by.links.sellsTo.of(
      {
        ASM: 0.00095137,
        AUS: 0.0020783,
        FJI: 0.00094824,
        GBR: 1.3976e-8,
        JPN: 0.000082399,
        NZL: 0.0065653,
        SGP: 0.0011337,
        TON: 0.00003927,
        USA: 0.0040221,
      },
      2025,
    ),
    ownsCompaniesIn: table.links.ownsCompaniesIn.WSM,
  },

  // What the country makes

  economy: {
    gdp: by.economy.gdp.worldBank.of(1_287_936_622, 2025),
    gdpAtHomePrices: by.economy.gdpAtHomePrices.of(2_043_703_350, 2025),
    growth: by.economy.growth.of(0.0420440659, 2025),
    usualGrowth: by.economy.usualGrowth.of(0.02454, 2031),
    usualRiseOfPrices: by.economy.usualRiseOfPrices.of(0.03, 2031, {
      note: note.trendGrowthPrices3,
    }),
    inflation: by.economy.inflation.of(0.02211962076, 2025),
    inflationExpected: by.economy.inflationExpected.of(0.0330872, 2031, {
      note: 'Yearly projections: 2026 1.4%, 2027 5.7%, 2028 3.8%, 2029 3.0%, 2030 3.0%, 2031 3.0%',
    }),
    inflationByYear: joined(
      by.economy.inflationByYear.of({ '2026': 0.014 }, 2026, {
        note: note.inflationExpectedByYear,
      }),
      by.economy.inflationByYear.of({ '2027': 0.057 }, 2027),
      by.economy.inflationByYear.of({ '2028': 0.038 }, 2028),
      by.economy.inflationByYear.of({ '2029': 0.03 }, 2029),
      by.economy.inflationByYear.of({ '2030': 0.03 }, 2030),
      by.economy.inflationByYear.of({ '2031': 0.03 }, 2031),
    ),
    householdsBuy: by.economy.householdsBuy.worldBank.of(0.7276999846, 2025),
    investment: by.economy.investment.worldBank.of(0.2877967684, 2025),
    stateBuys: by.economy.stateBuys.worldBank.of(0.1857962903, 2025),
    exports: by.economy.exports.worldBank.of(0.2761898734, 2025),
    imports: by.economy.imports.worldBank.of(0.4301064501, 2025),
    goesToWorkers: by.economy.goesToWorkers.of(0.4211, 2025),
    wearsOutWithoutHomes: estimatedBy(method.wearWithoutHomes),
    homes: estimatedBy(method.banksFill),
    wearOfHomes: estimatedBy(method.banksFill),
    resourceRents: by.economy.resourceRents.of(0.0028, 2021),
    slumpsLast: estimatedBy(method.slumpMonths),
    miningIsFuel: estimatedBy(method.miningFuelShareRents),
    miningIsTheStates: estimatedBy(method.miningStateShareFill),
  },

  industries: {
    valueAdded: withRest(
      by.industries.valueAdded.undataAccounts.of(
        {
          agri: 0.10096875403447325,
          utilities: 0.015016646375576675,
          construction: 0.03911417807825307,
          info_comms: 0.05459159994289025,
          real_estate: 0.049550956196936946,
        },
        2023,
        {
          at: words(
            'UNdata, National Accounts Official Country Data, Table 2.4, series 1100, 2023, ISIC Rev. 4 ',
            { agri: 'A', utilities: 'D', construction: 'F', info_comms: 'J', real_estate: 'L' },
            ' over B.1*g.',
          ),
          note: words(
            '',
            { utilities: 'Electricity and gas include water and waste. The', rest: 'The' },
            ' sum of industries is before the account deducts indirectly measured banking services.',
          ),
        },
      ),
      estimatedBy(method.industryAccounts),
    ),
    paysEmployees: estimatedBy(method.fillMedian),
    workForThemselves: withRest(
      table.industries.workForThemselves.WSM,
      estimatedBy(method.kindPayGroup, method.fillMedian),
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
    debt: by.companies.debt.of(0.2086, 2024),
    bankLoans: estimatedBy(method.bankLoansCompaniesCredit),
    loanRate: by.companies.loanRate.wbLendingRate.of(0.0839, 2025),
    cash: estimatedBy(method.banksFill),
    profitsOwnedAbroad: by.companies.profitsOwnedAbroad.of(0.0441, 2023, {
      at: 'IMF BOP, debit: D_F5_D4S (direct investment income on equity, with reinvested earnings) + P_F5_D4S (portfolio equity income) when reported for every year, 2021, 2022, 2023, 0.0255 of GDP (World Bank NY.GDP.MKTP.CD); over GDP times one minus the labour share (0.5789 of GDP)',
    }),
    profitsFromAbroad: by.companies.profitsFromAbroad.of(0.0002, 2023, {
      at: 'IMF BOP, credit (CD_T): D_F5_D4S (direct investment income on equity, with reinvested earnings), 2021, 2022, 2023, over World Bank NY.GDP.MKTP.CD of the same years',
      note: note.profitReceivedAbroad,
    }),
    machinesFromAbroad: estimatedBy(method.machineImportFill),
    pricePerProfit: estimatedBy(method.fillMedian),
    safeReturn: estimatedBy(method.safeReturn),
    ownersAskForRisk: estimatedBy(method.fillMedian),
    lendersAskForRisk: estimatedBy(method.lendersAskRisk),
    lostToCrime: estimatedBy(method.gapMedianPeers),
    theftInsured: estimatedBy(method.gapMedianPeers),
    capital: estimatedBy(method.capitalFill),
    borrowed: estimatedBy(method.fillMedian),
    profitTax: by.companies.profitTax.of(0.27, 2026),
    newCapitalTax: estimatedBy(method.newCapitalTaxFill),
    employersCloseBySize: estimatedBy(method.largeClosingElsewhere),
    staffInClosingBySize: estimatedBy(method.largeClosingElsewhere),
  },

  farms: {
    workers: by.farms.workers.of(
      { alone: 0.7896, employees: 0.05144, employers: 0.0162, helping: 0.1427 },
      2022,
      {
        at: 'EMP_TEMP_SEX_STE_ECO_NB, BA:1794, ECO_AGGREGATE_AGR, 2022',
        note: note.farmWorkersByStatus,
      },
    ),
  },

  // Households and homes

  households: {
    /** The survey asked what people spend. */
    surveyCounts: 'spending',
    income: by.households.income.of(
      {
        d1: 0.0274,
        d2: 0.0411,
        d3: 0.0507,
        d4: 0.0597,
        d5: 0.0691,
        d6: 0.0799,
        d7: 0.094,
        d8: 0.1145,
        d9: 0.1507,
        d10: 0.3129,
      },
      2013,
      {
        at: words('PIP pip endpoint, survey HIES 2013.25, welfare_type=consumption; ', {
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
        note: 'Survey measures consumption, not income: poor people spend almost all they get, so shares are more equal than income shares would be. The newest survey with tenths of the population is from 2013, 13 years old: it may no longer show how income is shared today',
      },
    ),
    inequality: by.households.inequality.of(0.3874, 2013, {
      at: 'PIP pip endpoint, survey HIES 2013.25, welfare_type=consumption; gini',
      note: 'Survey measures consumption, not income: poor people spend almost all they get, so shares are more equal than income shares would be. The newest survey with tenths of the population is from 2013, 13 years old: it may no longer show how income is shared today',
    }),
    wealth: estimatedBy(method.fillMedian),
    spend: by.households.spend.incomeSurveys.of(
      {
        d1: 0.0274,
        d2: 0.0411,
        d3: 0.0507,
        d4: 0.0597,
        d5: 0.0691,
        d6: 0.0799,
        d7: 0.094,
        d8: 0.1145,
        d9: 0.1507,
        d10: 0.3129,
      },
      2013,
      {
        at: words(
          'PIP pip endpoint, survey HIES 2013.25, welfare_type=consumption; ',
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
        note: 'The survey measures consumption, so this is the share of household spending of each tenth, ranked by spending. The newest survey with tenths of the population is from 2013, 13 years old: it may no longer show how income is shared today',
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
    povertyLine: by.households.povertyLine.of(1867, 2025, {
      at: 'PIP pip endpoint, year 2025, fill_gaps, column spl: 6.213 international dollars of 2021 a day',
      note: '6.21 a day in international dollars of 2021. The newest survey is of 2013, and the World Bank carries it on to 2025. What one person lives on, after taxes and help from the state; pay is before tax, and one pay often feeds a family.',
    }),
    belowPovertyLine: by.households.belowPovertyLine.of(0.2106, 2025, {
      note: 'Share of all people whose household has less than the line for each of its members. The newest survey is of 2013, and the World Bank carries it on to 2025.',
    }),
    livesAs: by.households.livesAs.of(
      {
        alone: 0.008014,
        couple_children: 0.2906,
        couple: 0.01591,
        parent_alone: 0.01771,
        wider: 0.6678,
      },
      2017,
      {
        at: words(
          'GED_TWAP_HHT_NB, BA:1794, ',
          {
            alone: 'HHT_AGGREGATE_O,',
            couple_children: 'HHT_AGGREGATE_K,',
            couple: 'HHT_AGGREGATE_C,',
            parent_alone: 'HHT_AGGREGATE_L,',
            wider: 'HHT_AGGREGATE_E,',
          },
          ' 2017',
        ),
      },
    ),
    atWorkByHousehold: by.households.atWorkByHousehold.of(
      {
        men: {
          alone: 0.7625,
          couple_children: 0.8347,
          couple: 0.7523,
          parent_alone: 0.7506,
          wider: 0.7584,
        },
        women: {
          alone: 0.3124,
          couple_children: 0.4614,
          couple: 0.5146,
          parent_alone: 0.3006,
          wider: 0.4582,
        },
      },
      2017,
      {
        at: words(
          'GED_PEPR_SEX_HHT_CHL_RT, BA:1794, ',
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
          ' 2017',
        ),
        note: {
          'women.alone': 'Aged 25 to 54. The ILO marks it as unreliable (U)',
          rest: 'Aged 25 to 54',
        },
      },
    ),
    otherEarner: estimatedBy(method.otherEarner),
    electricity: by.households.electricity.of(1, 2024),
  },

  homes: {
    tenure: by.homes.tenure.undataCensusHomes.of({ rent_market: 0.0238 }, 2016),
  },

  baskets: {
    spending: estimatedBy(method.spendingShareFill),
    byIndustry: estimatedBy(method.spendingRatioFill),
    incomeFrom: estimatedBy(method.fillMedian),
  },

  // Crime

  crime: {
    murders: by.crime.murders.of(6.263, 2018),
    thefts: estimatedBy(method.gapMedianPeers),
  },
});
