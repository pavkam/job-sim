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

export const malawi = countryModel({
  name: 'Malawi',
  code: 'MWI',
  region: 'Africa',
  incomeLevel: 'Low income',

  // Who lives there

  population: {
    size: by.population.size.of(22_216_120, 2025),
    ages: by.population.ages.of(
      { '0_14': 0.4012647663, '15_64': 0.5728494348, '65_plus': 0.02588579882 },
      2025,
    ),
    births: by.population.births.of(0.031143, 2024),
    boysPerGirl: by.population.boysPerGirl.of(1.014, 2024),
    girlsLostInFirstYear: by.population.girlsLostInFirstYear.of(0.0335, 2024),
    boysLostInFirstYear: by.population.boysLostInFirstYear.of(0.0422, 2024),
    yearsOfLife: by.population.yearsOfLife.of(67.561, 2024),
    middleAgeOfAdults: by.population.middleAgeOfAdults.of(32.6, 2026),
    yearsLeftAtMiddleAge: by.population.yearsLeftAtMiddleAge.of(39.8, 2026, {
      note: 'At the age of 32.6, if people of each age go on dying as often as now',
    }),
    deathsOfWorkingAge: estimatedBy(method.workingAgeDeathsFromAdultMortality),
    suicides: by.population.suicides.of(7.57, 2021),
    beliefs: by.population.beliefs.of(
      { other: 0.067, christian: 0.773, muslim: 0.138, unaffiliated: 0.021 },
      2018,
      {
        at: 'The World Factbook, edition of January 2026, africa/mi, People and Society: Religions',
        note: 'The Factbook lists: Protestant 33.5% (includes Church of Central Africa Presbyterian 14.2%, Seventh Day Adventist/Baptist 9.4%, Pentecostal 7.6%, Anglican 2.3%), Roman Catholic 17.2%, other Christian 26.6%, Muslim 13.8%, traditionalist 1.1%, other 5.6%, none 2.1% (2018 est.). We add up the groups it names into seven.',
      },
    ),
    cameFrom: by.population.cameFrom.of(
      {
        BDI: 0.0527,
        COD: 0.1451,
        COG: 0.0054,
        GBR: 0.0057,
        IND: 0.0092,
        MOZ: 0.2097,
        RWA: 0.0328,
        TZA: 0.0368,
        ZAF: 0.0316,
        ZMB: 0.164,
        ZWE: 0.1423,
      },
      2024,
    ),
    netMigration: by.population.netMigration.of(-0.00013, 2024),
  },

  // Work and pay

  work: {
    force: by.work.force.of(9_263_022, 2025),
    employed: by.work.employed.of(8_802_841, 2025),
    unemployed: by.work.unemployed.of(0.049679, 2025),
    outForAYear: by.work.outForAYear.of(0.420919, 2013, {
      at: 'UNE_TUNE_SEX_AGE_DUR_NB_A; sex=SEX_T; DUR_AGGREGATE_MGE12 / the sum of all durations given; survey BA:1448',
      note: note.longTermUnemployedShare4,
    }),
    findWorkInAMonth: estimatedBy(method.jobFindingFromLongTerm),
    takePart: by.work.takePart.of(0.69639, 2025),
    forTheState: by.work.forTheState.workSurveys.of(0.047201, 2024, {
      at: 'EMP_TEMP_SEX_AGE_INS_NB_A; sex=SEX_T; survey BA:1448',
    }),
    selfEmployed: by.work.selfEmployed.of(0.578536, 2025),
    informal: by.work.informal.of(0.92554, 2024, {
      at: 'EMP_NIFL_SEX_RT_A; sex=SEX_T; survey BA:1448',
    }),
    informalOutsideFarms: by.work.informalOutsideFarms.of(0.87973, 2024, {
      at: 'SDG_0831_SEX_ECO_RT_A; sex=SEX_T; classif1=ECO_SECTOR_NAG; survey BA:1448',
    }),
    averagePay: estimatedBy(method.averagePayFromCostRatio),
    readyForAi: by.work.readyForAi.of(0.34, 2023),
    groups: estimatedBy(method.groupSplitOwn),
    payOfGroups: estimatedBy(method.payByGroup),
    payMedian: by.work.payMedian.of(0.4748, 2013, {
      at: 'EAR_EMTM_SEX_NB_A / EAR_EMTA_SEX_NB_A; SEX_T; survey BA:1448',
    }),
    bestPaidTenthFrom: estimatedBy(method.payTopTenth),
    paySpreadWithin: estimatedBy(method.paySpreadWithin),
    payOfTenths: by.work.payOfTenths.of(
      {
        d1: 0.00652,
        d2: 0.01444,
        d3: 0.02145,
        d4: 0.02937,
        d5: 0.03919,
        d6: 0.05178,
        d7: 0.0691,
        d8: 0.09464,
        d9: 0.1525,
        d10: 0.521,
      },
      2025,
    ),
    bornAbroad: by.work.bornAbroad.of(0.0061, 2024, {
      at: 'ILOSTAT EMP_TEMP_SEX_OCU_CBR_NB_A, 2024, survey BA:1448, OCU_ISCO08_TOTAL, CBR_BIR_FOREIGN / CBR_BIR_TOTAL',
    }),
    withoutCitizenship: by.work.withoutCitizenship.of(0.0016, 2024, {
      at: 'ILOSTAT EMP_TEMP_SEX_OCU_CCT_NB_A, 2024, survey BA:1448, OCU_ISCO08_TOTAL, CCT_CIT_NONCIT / CCT_CIT_TOTAL',
    }),
    bornAbroadByGroup: estimatedBy(method.migrantsByGroup),
    withoutCitizenshipByGroup: estimatedBy(method.migrantsByGroup),
    ageWithoutCitizenship: estimatedBy(method.noncitizenAge),
    lowestPay: estimatedBy(method.minimumToMiddle),
    fullTimeHours: estimatedBy(method.fullTimeHoursByBands),
    agreementsCover: by.work.agreementsCover.ilostatAgreements.of(0.181, 2013, {
      at: 'ILR_CBCT_NOC_RT_A (BA:1448), 2013',
    }),
    workplaces: by.work.workplaces.iloWorkplaceSize.of(
      { large: 0.08035, middle: 0.07032, small: 0.8493 },
      2024,
      {
        at: 'EMP_TEMP_SEX_ECO_EST_NB, BA:1448, making, building, mines and power, and market services, 2024',
        note: 'Workers by the size of their workplace, outside farming and government. A branch of a large company can be small. ILO flags 10–19 in manufacturing as unreliable (U).',
      },
    ),
    payWhereTheyCameFrom: estimatedBy(method.migrantsHome),
    workWhereTheyCameFrom: estimatedBy(method.migrantsHome),
    yearsInTheJob: estimatedBy(method.fillMedian),
  },

  jobs: {
    workers: withRest(
      joined(
        by.jobs.workers.of({ doctors: 0.000126 }, 2022),
        by.jobs.workers.of({ primary_teach: 0.013654 }, 2024, {
          at: 'SE.PRM.TCHR 2024 + SE.PRE.TCHR 2015 Teachers in primary and pre-primary education (number, World Bank WDI from UNESCO)',
          note: 'The newest count of each, from two different years: 87,834 primary teachers in 2024 and 32,361 pre-primary teachers in 2015, divided by all workers. The year of this record is the newer one. Teaching assistants and private-school teachers are counted differently between countries.',
        }),
      ),
      estimatedBy(method.occupationSplitOwn, method.detailPublishedNurses, method.detailSplitUs),
    ),
    pay: estimatedBy(method.payByOccupationUsSpread, method.healthPayRelation),
    hours: withRest(table.jobs.hours.MWI, estimatedBy(method.hoursOfGroup)),
    byIsco: by.jobs.byIsco.of(
      {
        '1': 1_081_221,
        '2': 475_363,
        '3': 210_356,
        '4': 56_541,
        '5': 1_647_171,
        '7': 614_196,
        '8': 200_508,
        '96': 4_517_485,
      },
      2025,
    ),
    informalByIsco: by.jobs.informalByIsco.of(
      {
        '0': 0.3943,
        '1': 0.7702,
        '2': 0.4461,
        '3': 0.4779,
        '4': 0.5191,
        '5': 0.8253,
        '6': 0.9761,
        '7': 0.9603,
        '8': 0.8676,
        '9': 0.9815,
      },
      2024,
      {
        at: 'EES_TEES_SEX_IFL_OCU_NB_A, MWI, BA:1448, both sexes, informal over all, ISCO-08 major groups',
      },
    ),
    stateByIsic: table.jobs.stateByIsic.MWI,
    byIsic: table.jobs.byIsic.MWI,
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
    severance: by.jobLoss.severance.of({ y1: 0.462, y5: 2.308, y10: 5.769 }, 2019, {
      at: words(
        'Panel 2003-2019, EW2020, Malawi, Severance pay for redundancy dismissal, ',
        { y1: '1 year of tenure: 2', y5: '5 years of tenure: 10', y10: '10 years of tenure: 25' },
        ' weeks',
      ),
    }),
    temporary: by.jobLoss.temporary.ilostatContracts.of(0.6271, 2024, {
      at: 'EES_TEES_SEX_IND_JBC_NB_A, survey BA:1448, 2024: 1132.869 with an end date, 673.725 without, thousand',
    }),
    temporaryByGroup: estimatedBy(method.temporaryByBranch),
    temporaryLasts: estimatedBy(method.fillMedian),
    shortTimeMonths: estimatedBy(method.lawNotRead),
  },

  leavingWork: {
    pensionAge: estimatedBy(method.pensionAgeFill),
    pension: estimatedBy(method.fillMedian),
    pensionReaches: by.leavingWork.pensionReaches.of(0.089, 2022),
    disabilityReaches: by.leavingWork.disabilityReaches.of(0.089, 2022),
    retireEarly: estimatedBy(method.earlyExitAgeMix),
    retireEarlyYears: estimatedBy(method.earlyExitYears),
    leaveIll: estimatedBy(method.earlyExitAgeMix),
    leaveIllYears: estimatedBy(method.earlyExitYears),
  },

  // The state

  state: {
    income: by.state.income.oecdTaxes.of(0.143565, 2025, {
      at: 'OECD Global Revenue Statistics (DF_RSGLOBAL), sector S1311, 2024, 14.11% of GDP; over IMF WoRLD revenue G1 2024 (18.48% of GDP): 76.4% of the state income; times the state income of the WEO, 18.80% of GDP (2025)',
      note: note.taxRevenue2,
    }),
    spends: by.state.spends.imfOutlook.of(0.29025594, 2025),
    onWelfare: estimatedBy(method.fillMedian),
    onUnemployment: estimatedBy(method.unemploymentSpending),
    onHealth: by.state.onHealth.of(0.0083762544, 2023),
    onPolice: estimatedBy(method.fillMedian),
    onPrisons: estimatedBy(method.fillMedian),
    balance: by.state.balance.imfOutlook.of(-0.10224767, 2025),
    debt: by.state.debt.imfOutlook.of(0.96563247, 2025),
    interestPaid: by.state.interestPaid.worldBank.of(0.081569, 2024, {
      note: "Interest paid by the central government, 7.1% of GDP over all gross debt. Taken because it is higher than the IMF's bill after interest received (7.65% in 2025), which hides what debt costs where the state earns interest itself. What regions and towns pay is not in it",
    }),
    yearsUntilRepaid: estimatedBy(method.fillMedian),
    trusted: estimatedBy(method.gapMedianPeers),
    fund: by.state.fund.usIcs2025Measured.of(0, 2025),
    stateOwesTo: estimatedBy(method.debtHoldersBooks),
    invests: estimatedBy(method.fillMedian),
  },

  taxation: normalTaxation.adjusted({
    brings: by.taxation.brings.oecdTaxes.of(
      {
        other: 0.000140858,
        consumption: 0.0571823,
        income: 0.0341341,
        profit: 0.0400206,
        property: 0,
        social: 0,
        trade: 0.0120874,
      },
      2025,
      {
        at: words(
          'OECD Global Revenue Statistics (DF_RSGLOBAL), sector S1311, 2024, 14.11% of GDP; this kind is ',
          {
            other: '0.1%',
            consumption: '39.8%',
            income: '23.8%',
            profit: '27.9%',
            trade: '8.4%',
            rest: '0.0%',
          },
          ' of the taxes, applied to tax_revenue',
        ),
      },
    ),
  }),

  // Money and banks

  currency: stillCurrency({
    name: 'Malawian kwacha',
    bank: { rate: by.currency.rate.imfMfsIrLoans.of(0.24, 2026) },
    seen: from.imfAr2026.at(
      'Appendix II.9, pp. 19-23: Malawi, row "Stabilized arrangement", column "Other"',
      2026,
      note.monetaryRegime,
    ),
  }),

  money: {
    arrangement: by.money.arrangement.of({ stabilised: 1 }, 2026, {
      at: 'Appendix II.9, pp. 19-23: Malawi, row "Stabilized arrangement", column "Other"',
    }),
    steeredAgainst: by.money.steeredAgainst.of({ USD: 1 }, 2026, {
      at: 'Appendix II.9, pp. 19-23: Malawi, row "Stabilized arrangement", column "Other"',
    }),
    bankSteers: by.money.bankSteers.of({ indicators: 1 }, 2026, {
      at: 'Appendix II.9, pp. 19-23: Malawi, row "Stabilized arrangement", column "Other"',
      note: note.policySteers,
    }),
    loansFollowTheRate: estimatedBy(method.loanRateFollows),
    inflationThisYear: by.money.inflationThisYear.of(0.21938, 2026, {
      note: 'From December to December: 22.9%',
    }),
    mayLeave: measured(
      share({ rationed: 1 }),
      from.usStateClimateMwi.at(
        '“Forex scarcity is delaying forex remittances and wait times can be several months long”',
        2025,
        'Pension funds may not invest abroad at all',
      ),
      method.moneyMayLeave,
    ),
  },

  banks: {
    capital: by.banks.capital.of(0.0823, 2023),
    capitalForRisk: by.banks.capitalForRisk.of(0.2127, 2020),
    badLoans: by.banks.badLoans.of(0.05095463724, 2023),
    officeLoans: estimatedBy(method.officeLoansFromBankCredit),
    officesEmpty: estimatedBy(method.officeVacancyNatural),
    countryOwesBanksAbroad: by.banks.countryOwesBanksAbroad.of(394_800_000, 2025, {
      at: 'WS_LBS_D_PUB, 2025-Q4, stocks, claims, loans and deposits (G), all reporting countries (5A), counterparty MW',
    }),
    countryOwesAbroadWithinAYear: by.banks.countryOwesAbroadWithinAYear.wbIdsShort.of(
      0.005392,
      2025,
    ),
  },

  // Trade, and what is owned abroad

  abroad: {
    inWhatHouseholdsBuy: estimatedBy(method.fillMedian),
    fuel: by.abroad.fuel.of(-0.051, 2025, {
      note: 'Exports of fuel 0.0% of GDP, imports 5.1%. Positive: the country loses when the price falls.',
    }),
    metals: by.abroad.metals.of(-0.0023, 2025, { note: note.netMetalExportsGdp2 }),
    food: by.abroad.food.of(0.0312, 2025, {
      note: 'Exports of food 6.0% of GDP, imports 2.9%. Positive: the country loses when the price falls.',
    }),
    visitorsSpend: by.abroad.visitorsSpend.of(0.00640486, 2025),
    travellersSpend: by.abroad.travellersSpend.of(0.00840077, 2025),
    sentHome: by.abroad.sentHome.of(0.0216207, 2025),
    sentAway: by.abroad.sentAway.of(0.00195196, 2025),
    exportsBilledIn: by.abroad.exportsBilledIn.of(
      { other: 0.006668, EUR: 0.1876, own: 0, USD: 0.8057 },
      2019,
    ),
    importsBilledIn: by.abroad.importsBilledIn.of(
      { other: 0.05648, EUR: 0.01102, USD: 0.9325 },
      2019,
      { note: note.importsBilledIn6 },
    ),
    soldAtWorldPrice: by.abroad.soldAtWorldPrice.of(
      { food: 0.5682, fuel: 0, metals: 0.0055 },
      2025,
    ),
    boughtAtWorldPrice: by.abroad.boughtAtWorldPrice.of(
      { food: 0.0865, fuel: 0.1494, metals: 0.0081 },
      2025,
    ),
    countryOwnsAbroad: by.abroad.countryOwnsAbroad.imfIipKinds.of(
      { all: 0.07411, derivatives: 3.409e-9, direct: 0.02169, loans: 0.04478, reserves: 0.007642 },
      2025,
      {
        at: words(
          'IMF IIP, MWI, A_P, ',
          { all: 'IIP,', derivatives: 'F_F7_T,', direct: 'D,', loans: 'O,', reserves: 'R,' },
          ' US dollars, 2025',
        ),
      },
    ),
    countryOwesAbroad: by.abroad.countryOwesAbroad.of(
      {
        all: 0.4389,
        bonds: 0.01452,
        derivatives: 0.002117,
        direct: 0.1063,
        loans: 0.3159,
        shares: 0.0000287,
      },
      2025,
    ),
    earns: by.abroad.earns.of(
      { all: 0.0001922, loans: 0.00004206, reserves: 0.00015, shares: 1.758e-7 },
      2025,
      {
        at: words(
          'IMF BOP, MWI, CD_T, ',
          { all: '_T_F_D4P,', loans: 'O_F_D4P,', reserves: 'R_F_D4P,', shares: 'P_F5_D4S,' },
          ' US dollars, 2025',
        ),
      },
    ),
    pays: by.abroad.pays.of(
      { all: 0.01764, bonds: 0.0009583, direct: 0.0144, loans: 0.002284, shares: 0.000001683 },
      2025,
    ),
    rateOfOtherBanks: estimatedBy(method.policyRateAbroad),
    stateDebtAbroadIn: by.abroad.stateDebtAbroadIn.of(
      { other: 0.2659, EUR: 0.07262, USD: 0.6615 },
      2025,
    ),
    countryOwnsAbroadIn: estimatedBy(method.currencySharesFilled),
    countryOwesAbroadIn: estimatedBy(method.currencySharesFilled),
  },

  links: {
    sellsTo: table.links.sellsTo.MWI,
    ownsCompaniesIn: joined(
      by.links.ownsCompaniesIn.imfDip.of({ other: 35_290_000 }, 2025, {
        at: 'IMF DIP, reported by partners, INWD_D_NETLA_FALL_ALL, counterpart MWI, sum of 68 small pairs',
        note: 'All pairs come to 1.5 billion dollars, and the total of direct investment abroad in the record by kind to 0.3 billion dollars (2025), a difference of 1.2 billion dollars. Two things make that total larger: it leaves in the loans that companies abroad gave to their owners here, which this table takes off, and some countries value companies there at market prices and here by the books, as the USA does.',
      }),
      by.links.ownsCompaniesIn.imfDipMeasured.of({ MUS: 1_371_000_000, ZAF: 143_400_000 }, 2025, {
        note: words('MWI does not report, so this is what ', {
          MUS: 'MUS reports. Many companies there only pass the money on to other countries.',
          ZAF: 'ZAF reports.',
        }),
      }),
    ),
  },

  // What the country makes

  economy: {
    gdp: by.economy.gdp.worldBank.of(14_139_877_620, 2025),
    gdpAtHomePrices: by.economy.gdpAtHomePrices.of(42_432_965_830, 2025),
    growth: by.economy.growth.of(0.02461519861, 2025),
    usualGrowth: by.economy.usualGrowth.of(0.03, 2031, {
      note: 'Middle of the last three years of the forecast: 2.7, 3.0, 3.0%',
    }),
    usualRiseOfPrices: by.economy.usualRiseOfPrices.of(0.14146, 2031, {
      note: 'Middle of the last three years of the forecast: 15.6, 14.1, 11.7%',
    }),
    inflation: by.economy.inflation.of(0.2837025653, 2025),
    inflationExpected: by.economy.inflationExpected.of(0.188498, 2031, {
      note: 'Yearly projections: 2026 21.9%, 2027 25.0%, 2028 20.6%, 2029 17.3%, 2030 15.7%, 2031 13.0%',
    }),
    inflationByYear: joined(
      by.economy.inflationByYear.of({ '2026': 0.21938 }, 2026, {
        note: note.inflationExpectedByYear,
      }),
      by.economy.inflationByYear.of({ '2027': 0.25016 }, 2027),
      by.economy.inflationByYear.of({ '2028': 0.20552 }, 2028),
      by.economy.inflationByYear.of({ '2029': 0.17291 }, 2029),
      by.economy.inflationByYear.of({ '2030': 0.15726 }, 2030),
      by.economy.inflationByYear.of({ '2031': 0.12984 }, 2031),
    ),
    householdsBuy: by.economy.householdsBuy.worldBank.of(0.876107302, 2025),
    investment: by.economy.investment.worldBank.of(0.1664821293, 2025),
    stateBuys: by.economy.stateBuys.worldBank.of(0.1560708667, 2025),
    exports: by.economy.exports.worldBank.of(0.1104361567, 2025),
    imports: by.economy.imports.worldBank.of(0.3188433275, 2025),
    goesToWorkers: by.economy.goesToWorkers.of(0.37071, 2025),
    capitalPerGdp: by.economy.capitalPerGdp.of(0.8723, 2023),
    wearOfCapital: by.economy.wearOfCapital.of(0.0736, 2023),
    wearsOutWithoutHomes: estimatedBy(method.wearWithoutHomes),
    homes: estimatedBy(method.banksFill),
    wearOfHomes: estimatedBy(method.banksFill),
    resourceRents: by.economy.resourceRents.of(0.0422, 2021),
    slumpsLast: estimatedBy(method.slumpMonths),
    miningIsFuel: estimatedBy(method.miningFuelShareRents),
    miningIsTheStates: estimatedBy(method.miningStateShare),
  },

  industries: {
    valueAdded: withRest(
      by.industries.valueAdded.undataAccounts.of(
        {
          agri: 0.3175,
          mining: 0.0060985,
          utilities: 0.025401,
          construction: 0.02548,
          info_comms: 0.052291,
          real_estate: 0.053606,
          admin_support: 0.0084883,
          public_admin: 0.026104,
          education: 0.034157,
        },
        2024,
      ),
      estimatedBy(method.foodFactories, method.sectorAccounts),
    ),
    paysEmployees: estimatedBy(method.fillMedian),
    workForThemselves: withRest(
      table.industries.workForThemselves.MWI,
      estimatedBy(method.kindPayGroup, method.statusByRest),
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
    loanRate: by.companies.loanRate.wbLendingRate.of(0.3706, 2024, {
      note: note.lendingRateCompanies4,
    }),
    cash: estimatedBy(method.banksFill),
    profitsOwnedAbroad: by.companies.profitsOwnedAbroad.of(0.0255, 2023, {
      at: 'IMF BOP, debit: D_F5_D4S (direct investment income on equity, with reinvested earnings) + P_F5_D4S (portfolio equity income) when reported for every year, 2021, 2022, 2023, 0.016 of GDP (World Bank NY.GDP.MKTP.CD); over GDP times one minus the labour share (0.6293 of GDP)',
    }),
    profitsFromAbroad: estimatedBy(method.profitReceivedAbroadIncome),
    machinesFromAbroad: estimatedBy(method.machineImportFill),
    pricePerProfit: estimatedBy(method.fillMedian),
    safeReturn: estimatedBy(method.safeReturn),
    ownersAskForRisk: by.companies.ownersAskForRisk.of(0.172, 2026),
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
      { alone: 0.5252, employees: 0.3548, employers: 0.02551, helping: 0.09445 },
      2024,
      { at: 'EMP_TEMP_SEX_STE_ECO_NB, BA:1448, ECO_AGGREGATE_AGR, 2024' },
    ),
    eatenAtHome: by.farms.eatenAtHome.of(0.557, 2020),
  },

  // Households and homes

  households: {
    /** The survey asked what people spend. */
    surveyCounts: 'spending',
    income: by.households.income.of(
      {
        d1: 0.0285,
        d2: 0.041,
        d3: 0.0502,
        d4: 0.0593,
        d5: 0.0688,
        d6: 0.0804,
        d7: 0.0945,
        d8: 0.1155,
        d9: 0.152,
        d10: 0.3098,
      },
      2019,
      {
        at: words('PIP pip endpoint, survey IHS-V 2019.31, welfare_type=consumption; ', {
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
    inequality: by.households.inequality.of(0.3854, 2019, {
      at: 'PIP pip endpoint, survey IHS-V 2019.31, welfare_type=consumption; gini',
    }),
    wealth: estimatedBy(method.fillMedian),
    spend: by.households.spend.incomeSurveys.of(
      {
        d1: 0.0285,
        d2: 0.041,
        d3: 0.0502,
        d4: 0.0593,
        d5: 0.0688,
        d6: 0.0804,
        d7: 0.0945,
        d8: 0.1155,
        d9: 0.152,
        d10: 0.3098,
      },
      2019,
      {
        at: words(
          'PIP pip endpoint, survey IHS-V 2019.31, welfare_type=consumption; ',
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
    povertyLine: by.households.povertyLine.of(470.4, 2025, {
      note: '3.00 a day in international dollars of 2021, the lowest line used anywhere. The newest survey is of 2019, and the World Bank carries it on to 2025. What one person lives on, after taxes and help from the state; pay is before tax, and one pay often feeds a family.',
    }),
    belowPovertyLine: by.households.belowPovertyLine.of(0.7634, 2025, {
      note: note.belowPovertyLine4,
    }),
    livesAs: by.households.livesAs.of(
      {
        alone: 0.02312,
        couple_children: 0.5999,
        couple: 0.02469,
        parent_alone: 0.103,
        wider: 0.2493,
      },
      2020,
      {
        at: words(
          'GED_TWAP_HHT_NB, BB:7392, ',
          {
            alone: 'HHT_AGGREGATE_O,',
            couple_children: 'HHT_AGGREGATE_K,',
            couple: 'HHT_AGGREGATE_C,',
            parent_alone: 'HHT_AGGREGATE_L,',
            wider: 'HHT_AGGREGATE_E,',
          },
          ' 2020',
        ),
      },
    ),
    atWorkByHousehold: by.households.atWorkByHousehold.of(
      {
        men: {
          alone: 0.9115,
          couple_children: 0.8542,
          couple: 0.8336,
          parent_alone: 0.9472,
          wider: 0.7873,
        },
        women: {
          alone: 0.8992,
          couple_children: 0.6852,
          couple: 0.5828,
          parent_alone: 0.8186,
          wider: 0.6996,
        },
      },
      2020,
      {
        at: words(
          'GED_PEPR_SEX_HHT_CHL_RT, BB:7392, ',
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
          ' 2020',
        ),
      },
    ),
    otherEarner: estimatedBy(method.otherEarner),
    online: by.households.online.of(0.1896, 2024),
    electricity: by.households.electricity.of(0.156, 2024),
  },

  homes: {
    tenure: by.homes.tenure.undataCensusHomes.of({ rent_market: 0.1154 }, 2018),
  },

  baskets: {
    spending: estimatedBy(method.spendingShareFill),
    byIndustry: estimatedBy(method.spendingRatioFill),
    incomeFrom: estimatedBy(method.fillMedian),
  },

  // Crime

  crime: {
    murders: by.crime.murders.of(1.776, 2012),
    thefts: estimatedBy(method.gapMedianPeers),
  },
});
