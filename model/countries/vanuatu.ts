import { countryModel } from '../kit/country';
import { estimatedBy, withRest } from '../kit/estimate';
import { joined, words } from '../kit/number';
import * as method from '../methods';
import { stillCurrency } from '../money/currency';
import * as note from '../notes';
import * as by from '../series';
import * as from from '../sources';
import * as table from '../tables';
import { normalTaxation } from '../taxation/normal';
import { worldSupply } from '../work/supply';

export const vanuatu = countryModel({
  name: 'Vanuatu',
  code: 'VUT',
  region: 'Asia and the Pacific',
  incomeLevel: 'Lower-middle income',

  // Who lives there

  population: {
    size: by.population.size.of(335_169, 2025),
    ages: by.population.ages.of(
      { '0_14': 0.3796174467, '15_64': 0.5765941958, '65_plus': 0.04378835752 },
      2025,
    ),
    yearsOfLife: by.population.yearsOfLife.of(71.654, 2024),
    middleAgeOfAdults: by.population.middleAgeOfAdults.of(36.2, 2026),
    yearsLeftAtMiddleAge: by.population.yearsLeftAtMiddleAge.of(38.5, 2026, {
      note: 'At the age of 36.2, if people of each age go on dying as often as now',
    }),
    deathsOfWorkingAge: estimatedBy(method.workingAgeDeathsFromAdultMortality),
    suicides: by.population.suicides.of(15.73, 2021),
    beliefs: by.population.beliefs.of(
      { other: 0.152, christian: 0.561, unaffiliated: 0.014 },
      2020,
      {
        at: 'The World Factbook, edition of January 2026, australia-oceania/nh, People and Society: Religions',
        note: 'The Factbook lists: Protestant 39.9% (Presbyterian 27.2%, Seventh Day Adventist 14.8%, Anglican 12%, Churches of Christ 5%, Assemblies of God 4.9%, Neil Thomas Ministry/Inner Life Ministry 3.2%), Roman Catholic 12.1%, Apostolic 2.3%, Church of Jesus Christ 1.8%, customary beliefs (including Jon Frum cargo cult) 3.1%, other 12%, none 1.4%, unspecified 0.1% (2020 est.). We add up the groups it names into seven.',
      },
    ),
    cameFrom: by.population.cameFrom.of(
      {
        AUS: 0.2042,
        FJI: 0.0721,
        FRA: 0.1704,
        GBR: 0.0353,
        NCL: 0.0805,
        NZL: 0.0998,
        PNG: 0.0208,
        SLB: 0.0374,
        TON: 0.0094,
      },
      2024,
    ),
    netMigration: by.population.netMigration.of(-0.00166, 2024),
  },

  // Work and pay

  work: {
    force: by.work.force.of(142_950, 2025),
    employed: by.work.employed.of(140_931, 2025),
    unemployed: by.work.unemployed.of(0.014124, 2025),
    outForAYear: estimatedBy(method.fillClusterMedian),
    findWorkInAMonth: estimatedBy(method.jobFindingFromLongTerm),
    takePart: by.work.takePart.of(0.68748, 2025),
    forTheState: by.work.forTheState.workSurveys.of(0.108969, 2025, {
      at: 'EMP_TEMP_SEX_AGE_INS_NB_A; sex=SEX_T; survey BA:16938',
    }),
    selfEmployed: by.work.selfEmployed.of(0.676253, 2025),
    informal: by.work.informal.of(0.70841, 2025, {
      at: 'EMP_NIFL_SEX_RT_A; sex=SEX_T; survey BA:16938',
    }),
    informalOutsideFarms: by.work.informalOutsideFarms.of(0.48749, 2025, {
      at: 'SDG_0831_SEX_ECO_RT_A; sex=SEX_T; classif1=ECO_SECTOR_NAG; survey BA:16938',
    }),
    averagePay: estimatedBy(method.averagePayFromCostRatio),
    readyForAi: estimatedBy(method.aiPreparednessFill),
    groups: estimatedBy(method.groupSplitOwn),
    payOfGroups: estimatedBy(method.payByGroupCluster),
    payMedian: by.work.payMedian.of(0.7152, 2010, {
      at: 'EAR_EMTM_SEX_NB_A / EAR_EMTA_SEX_NB_A; SEX_T; survey BB:15632',
    }),
    bestPaidTenthFrom: estimatedBy(method.payTopTenth),
    paySpreadWithin: estimatedBy(method.paySpreadWithin),
    payOfTenths: by.work.payOfTenths.of(
      {
        d1: 0.00486,
        d2: 0.01063,
        d3: 0.01725,
        d4: 0.02427,
        d5: 0.03155,
        d6: 0.04309,
        d7: 0.06563,
        d8: 0.1299,
        d9: 0.2015,
        d10: 0.4714,
      },
      2025,
    ),
    bornAbroad: by.work.bornAbroad.of(0.0059, 2025, {
      at: 'ILOSTAT EMP_TEMP_SEX_OCU_CBR_NB_A, 2025, survey BA:16938, OCU_ISCO08_TOTAL, CBR_BIR_FOREIGN / CBR_BIR_TOTAL',
    }),
    withoutCitizenship: by.work.withoutCitizenship.of(0.0025, 2025, {
      at: 'ILOSTAT EMP_TEMP_SEX_OCU_CCT_NB_A, 2025, survey BA:16938, OCU_ISCO08_TOTAL, CCT_CIT_NONCIT / CCT_CIT_TOTAL',
    }),
    bornAbroadByGroup: estimatedBy(method.migrantsByGroup),
    withoutCitizenshipByGroup: estimatedBy(method.migrantsByGroup),
    ageWithoutCitizenship: estimatedBy(method.noncitizenAge),
    lowestPay: estimatedBy(method.minimumToMiddle),
    fullTimeHours: estimatedBy(method.fullTimeHoursByBands),
    workplaces: by.work.workplaces.iloWorkplaceSize.of(
      { large: 0.05994, middle: 0.1609, small: 0.7792 },
      2025,
      {
        at: 'EMP_TEMP_SEX_ECO_EST_NB, BA:16938, making, building, mines and power, and market services, 2025',
        note: 'Workers by the size of their workplace, outside farming and government. A branch of a large company can be small. ILO flags 1, 5–9, 10–19, 20–49, 50 or more in mining and utilities as unreliable (U).',
      },
    ),
    payWhereTheyCameFrom: estimatedBy(method.migrantsHome),
    workWhereTheyCameFrom: estimatedBy(method.migrantsHome),
    yearsInTheJob: estimatedBy(method.fillMedian),
  },

  jobs: {
    workers: withRest(
      joined(
        by.jobs.workers.of({ doctors: 0.00034 }, 2019),
        by.jobs.workers.of({ primary_teach: 0.019967 }, 2024, {
          at: 'SE.PRM.TCHR 2024 + SE.PRE.TCHR 2015 Teachers in primary and pre-primary education (number, World Bank WDI from UNESCO)',
          note: 'The newest count of each, from two different years: 1,892 primary teachers in 2024 and 922 pre-primary teachers in 2015, divided by all workers. The year of this record is the newer one. Teaching assistants and private-school teachers are counted differently between countries.',
        }),
      ),
      estimatedBy(method.occupationSplitOwn, method.detailPublishedNurses, method.detailSplitUs),
    ),
    pay: estimatedBy(method.payByOccupationUsSpread, method.healthPayRelation),
    hours: withRest(table.jobs.hours.VUT, estimatedBy(method.hoursOfGroup)),
    byIsco: by.jobs.byIsco.of(
      {
        '1': 3174,
        '2': 9808,
        '3': 3997,
        '4': 1578,
        '5': 21_010,
        '7': 12_282,
        '8': 4360,
        '96': 84_721,
      },
      2025,
    ),
    informalByIsco: by.jobs.informalByIsco.of(
      { '2': 0.1367, '3': 0.1881, '5': 0.3752, '6': 0.6827, '7': 0.5353, '8': 0.3049, '9': 0.5136 },
      2025,
      {
        at: 'EES_TEES_SEX_IFL_OCU_NB_A, VUT, BA:16938, both sexes, informal over all, ISCO-08 major groups',
      },
    ),
    stateByIsic: table.jobs.stateByIsic.VUT,
    byIsic: table.jobs.byIsic.VUT,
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
    notice: by.jobLoss.notice.of({ y1: 0.462, y5: 3, y10: 3 }, 2019, {
      at: words(
        'Panel 2003-2019, EW2020, Vanuatu, Notice period for redundancy dismissal, ',
        { y1: '1 year of tenure: 2', y5: '5 years of tenure: 13', y10: '10 years of tenure: 13' },
        ' weeks',
      ),
    }),
    severance: by.jobLoss.severance.of({ y1: 1, y5: 5, y10: 10 }, 2019, {
      at: words(
        'Panel 2003-2019, EW2020, Vanuatu, Severance pay for redundancy dismissal, ',
        {
          y1: '1 year of tenure: 4.33',
          y5: '5 years of tenure: 21.67',
          y10: '10 years of tenure: 43.33',
        },
        ' weeks',
      ),
    }),
    temporary: by.jobLoss.temporary.ilostatContracts.of(0.2793, 2025, {
      at: 'EES_TEES_SEX_IND_JBC_NB_A, survey BA:16938, 2025: 9.523 with an end date, 24.567 without, thousand',
    }),
    temporaryByGroup: estimatedBy(method.temporaryByBranch),
    temporaryLasts: estimatedBy(method.fillMedian),
    shortTimeMonths: estimatedBy(method.lawNotRead),
  },

  leavingWork: {
    pensionAge: estimatedBy(method.pensionAgeFill),
    pension: estimatedBy(method.fillMedian),
    pensionReaches: by.leavingWork.pensionReaches.of(0.041, 2019),
    disabilityReaches: by.leavingWork.disabilityReaches.of(0, 2022),
    retireEarly: estimatedBy(method.earlyExitAgeMix),
    retireEarlyYears: estimatedBy(method.earlyExitYears),
    leaveIll: estimatedBy(method.earlyExitAgeMix),
    leaveIllYears: estimatedBy(method.earlyExitYears),
  },

  // The state

  state: {
    income: by.state.income.oecdTaxes.of(0.185287, 2025, {
      at: 'OECD Global Revenue Statistics (DF_RSGLOBAL), sector S1311, 2024, 15.53% of GDP; over IMF WoRLD revenue G1 2024 (32.79% of GDP): 47.4% of the state income; times the state income of the WEO, 39.12% of GDP (2025)',
      note: note.taxRevenue2,
    }),
    spends: by.state.spends.imfOutlook.of(0.32939165, 2025),
    onWelfare: estimatedBy(method.fillMedian),
    onUnemployment: estimatedBy(method.unemploymentSpending),
    onHealth: by.state.onHealth.of(0.0233037138, 2023),
    onPolice: estimatedBy(method.fillMedian),
    onPrisons: estimatedBy(method.fillMedian),
    balance: by.state.balance.imfOutlook.of(0.06183613, 2025),
    debt: by.state.debt.imfOutlook.of(0.36156696, 2025),
    interestPaid: by.state.interestPaid.worldBank.of(0.020107, 2023, {
      note: "Interest paid by the central government, 0.8% of GDP over all gross debt. Taken because it is higher than the IMF's bill after interest received (1.74% in 2025), which hides what debt costs where the state earns interest itself. What regions and towns pay is not in it",
    }),
    yearsUntilRepaid: estimatedBy(method.fillMedian),
    trusted: estimatedBy(method.gapMedianPeers),
    stateOwesTo: estimatedBy(method.debtHoldersBooks),
    invests: estimatedBy(method.fillMedian),
  },

  taxation: normalTaxation.adjusted({
    brings: by.taxation.brings.oecdTaxes.of(
      {
        other: 0,
        consumption: 0.148274,
        income: 0,
        profit: 0,
        property: 0.00557803,
        social: 0,
        trade: 0.0314347,
      },
      2025,
      {
        at: words(
          'OECD Global Revenue Statistics (DF_RSGLOBAL), sector S1311, 2024, 15.53% of GDP; this kind is ',
          { consumption: '80.0%', property: '3.0%', trade: '17.0%', rest: '0.0%' },
          ' of the taxes, applied to tax_revenue',
        ),
        note: {
          other:
            'Income tax without a known payer: the OECD has no row for it (heading 1300) for 2024, which is not a zero',
          rest: '',
        },
      },
    ),
  }),

  // Money and banks

  currency: stillCurrency({
    name: 'Vanuatu vatu',
    bank: { rate: by.currency.rate.imfMfsIrLoans.of(0.0275, 2026) },
    seen: from.imfAr2026.at(
      'Appendix II.9, pp. 19-23: Vanuatu, row "Other managed arrangement", column "Other"',
      2026,
      note.monetaryRegime,
    ),
  }),

  money: {
    arrangement: by.money.arrangement.of({ managed: 1 }, 2026, {
      at: 'Appendix II.9, pp. 19-23: Vanuatu, row "Other managed arrangement", column "Other"',
    }),
    steeredAgainst: by.money.steeredAgainst.of({ none: 1 }, 2026, {
      at: 'Appendix II.9, pp. 19-23: Vanuatu, row "Other managed arrangement", column "Other"',
      note: note.managedAgainst3,
    }),
    bankSteers: by.money.bankSteers.of({ indicators: 1 }, 2026, {
      at: 'Appendix II.9, pp. 19-23: Vanuatu, row "Other managed arrangement", column "Other"',
      note: note.policySteers,
    }),
    loansFollowTheRate: estimatedBy(method.loanRateFollows),
    inflationThisYear: by.money.inflationThisYear.of(0.02763, 2026, {
      note: note.inflationThisYear6,
    }),
  },

  banks: {
    paysTimeSavers: by.banks.paysTimeSavers.wbDepositRate.of(0.00308, 2025),
    capital: by.banks.capital.of(0.1026, 2017),
    capitalForRisk: by.banks.capitalForRisk.of(0.1869, 2018),
    badLoans: by.banks.badLoans.of(0.1504522644, 2017),
    officeLoans: estimatedBy(method.officeLoansFromBankCredit),
    officesEmpty: estimatedBy(method.officeVacancyNatural),
    countryOwesBanksAbroad: by.banks.countryOwesBanksAbroad.of(269_000_000, 2025, {
      at: 'WS_LBS_D_PUB, 2025-Q4, stocks, claims, loans and deposits (G), all reporting countries (5A), counterparty VU',
    }),
    countryOwesAbroadWithinAYear: by.banks.countryOwesAbroadWithinAYear.wbIdsShort.of(
      0.06859,
      2025,
    ),
  },

  // Trade, and what is owned abroad

  abroad: {
    inWhatHouseholdsBuy: estimatedBy(method.fillMedian),
    visitorsSpend: by.abroad.visitorsSpend.of(0.0338994, 2022),
    travellersSpend: by.abroad.travellersSpend.of(0.100646, 2022),
    sentHome: by.abroad.sentHome.of(0.171746, 2022),
    sentAway: by.abroad.sentAway.of(0.0165444, 2022),
    exportsBilledIn: estimatedBy(method.billedFill),
    importsBilledIn: estimatedBy(method.billedFill),
    soldAtWorldPrice: by.abroad.soldAtWorldPrice.of(
      { food: 0.1425, fuel: 0.0027, metals: 0.0015 },
      2011,
      {
        at: words(
          'World Bank ',
          { food: 'TX.VAL.FOOD.ZS.UN', fuel: 'TX.VAL.FUEL.ZS.UN', metals: 'TX.VAL.MMTL.ZS.UN' },
          ' x TX.VAL.MRCH.CD.WT / BX.GSR.GNFS.CD, mean of 2009, 2010, 2011',
        ),
        note: 'Old: the country has not reported its trade since 2011.',
      },
    ),
    boughtAtWorldPrice: by.abroad.boughtAtWorldPrice.of(
      { food: 0.1892, fuel: 0.1229, metals: 0.005 },
      2011,
      {
        at: words(
          'World Bank ',
          { food: 'TM.VAL.FOOD.ZS.UN', fuel: 'TM.VAL.FUEL.ZS.UN', metals: 'TM.VAL.MMTL.ZS.UN' },
          ' x TM.VAL.MRCH.CD.WT / BM.GSR.GNFS.CD, mean of 2009, 2010, 2011',
        ),
        note: 'Old: the country has not reported its trade since 2011.',
      },
    ),
    countryOwnsAbroad: by.abroad.countryOwnsAbroad.imfIipKinds.of(
      { all: 1.079, bonds: 0.05336, direct: 0.02624, loans: 0.4361, reserves: 0.5632 },
      2022,
      {
        at: words(
          'IMF IIP, VUT, A_P, ',
          { all: 'IIP,', bonds: 'P_F3_MV,', direct: 'D,', loans: 'O,', reserves: 'R,' },
          ' US dollars, 2022',
        ),
      },
    ),
    countryOwesAbroad: by.abroad.countryOwesAbroad.of(
      { all: 1.26, bonds: 0, direct: 0.6851, loans: 0.5754 },
      2022,
      {
        at: words(
          'IMF IIP, VUT, L_P, ',
          { all: 'IIP,', bonds: 'P_F3_MV,', direct: 'D,', loans: 'O,' },
          ' US dollars, 2022',
        ),
      },
    ),
    earns: by.abroad.earns.of(
      { all: 0.01653, bonds: 0, direct: 0.0008155, loans: 0.002258, reserves: 0.01346 },
      2022,
      {
        at: words(
          'IMF BOP, VUT, CD_T, ',
          {
            all: '_T_F_D4P,',
            bonds: 'P_F3_D41,',
            direct: 'D_F_D4P,',
            loans: 'O_F_D4P,',
            reserves: 'R_F_D4P,',
          },
          ' US dollars, 2022',
        ),
      },
    ),
    pays: by.abroad.pays.of({ all: 0.01077, direct: 0.004851, loans: 0.005916 }, 2022, {
      at: words(
        'IMF BOP, VUT, DB_T, ',
        { all: '_T_F_D4P,', direct: 'D_F_D4P,', loans: 'O_F_D4P,' },
        ' US dollars, 2022',
      ),
    }),
    rateOfOtherBanks: estimatedBy(method.policyRateAbroad),
    stateDebtAbroadIn: by.abroad.stateDebtAbroadIn.of(
      { other: 0.3965, EUR: 0, USD: 0.6035 },
      2025,
      {
        note: words(
          'Long-term debt abroad of the state and public companies, and what the state ',
          {
            other:
              'guarantees. 10% is in yen. Debt in its own money, if any, is in here: the source has no line for it.',
            rest: 'guarantees.',
          },
        ),
      },
    ),
    countryOwnsAbroadIn: estimatedBy(method.currencySharesFilled),
    countryOwesAbroadIn: estimatedBy(method.currencySharesFilled),
  },

  links: {
    sellsTo: by.links.sellsTo.of(
      {
        AUS: 0.0000047678,
        CHN: 0.0042823,
        FJI: 0.0094936,
        MYS: 0.0041059,
        NCL: 0.0060177,
        NZL: 0.00045621,
        PNG: 0.00091243,
        SGP: 0.00018466,
        SLB: 0.00027155,
        USA: 0.0041059,
      },
      2025,
    ),
    ownsCompaniesIn: joined(
      by.links.ownsCompaniesIn.imfDip.of({ other: 348_100 }, 2025, {
        at: 'IMF DIP, reported by partners, INWD_D_NETLA_FALL_ALL, counterpart VUT, sum of 59 small pairs',
        note: 'All pairs come to 0.4 billion dollars, and the total of direct investment abroad in the record by kind to 0 billion dollars (2022), a difference of 0.3 billion dollars. Two things make that total larger: it leaves in the loans that companies abroad gave to their owners here, which this table takes off, and some countries value companies there at market prices and here by the books, as the USA does.',
      }),
      by.links.ownsCompaniesIn.imfDipMeasured.of(
        {
          CHN: 20_410_000,
          KOR: 2_421_000,
          MUS: -3000000,
          SGP: 313_500_000,
          SLB: 28_190_000,
          THA: 12_760_000,
          USA: 7_000_000,
        },
        2025,
        {
          note: words('VUT does not report, so this is what ', {
            CHN: 'CHN reports.',
            KOR: 'KOR reports.',
            MUS: 'MUS reports. Below zero: the companies there lent more to their owners than the stake is worth. Many companies there only pass the money on to other countries.',
            SGP: 'SGP reports. Many companies there only pass the money on to other countries.',
            SLB: 'SLB reports.',
            THA: 'THA reports.',
            USA: 'USA reports.',
          }),
        },
      ),
      by.links.ownsCompaniesIn.imfDipMeasured.of({ GBR: 2_509_000, NOR: -1586000 }, 2024, {
        note: words('VUT does not report, so this is what ', {
          GBR: 'GBR reports.',
          NOR: 'NOR reports. Below zero: the companies there lent more to their owners than the stake is worth.',
        }),
      }),
    ),
  },

  // What the country makes

  economy: {
    gdp: by.economy.gdp.worldBank.of(1_343_602_743, 2025),
    gdpAtHomePrices: by.economy.gdpAtHomePrices.of(1_525_663_579, 2025),
    growth: by.economy.growth.of(0.03661319834, 2025),
    usualGrowth: by.economy.usualGrowth.of(0.02525, 2031),
    usualRiseOfPrices: by.economy.usualRiseOfPrices.of(0.023, 2031, {
      note: 'Middle of the last three years of the forecast: 2.3, 2.3, 2.3%',
    }),
    inflation: by.economy.inflation.of(0.006564551422, 2025),
    inflationExpected: by.economy.inflationExpected.of(0.0260083, 2031, {
      note: 'Yearly projections: 2026 2.8%, 2027 3.5%, 2028 2.5%, 2029 2.3%, 2030 2.3%, 2031 2.3%',
    }),
    inflationByYear: joined(
      by.economy.inflationByYear.of({ '2026': 0.027634 }, 2026, {
        note: note.inflationExpectedByYear,
      }),
      by.economy.inflationByYear.of({ '2027': 0.034713 }, 2027),
      by.economy.inflationByYear.of({ '2028': 0.024755 }, 2028),
      by.economy.inflationByYear.of({ '2029': 0.023 }, 2029),
      by.economy.inflationByYear.of({ '2030': 0.023 }, 2030),
      by.economy.inflationByYear.of({ '2031': 0.023 }, 2031),
    ),
    householdsBuy: by.economy.householdsBuy.worldBank.of(0.7516341137, 2024),
    investment: by.economy.investment.worldBank.of(0.243684983, 2024),
    stateBuys: by.economy.stateBuys.worldBank.of(0.2143776144, 2024),
    exports: by.economy.exports.worldBank.of(0.2534864325, 2024),
    imports: by.economy.imports.worldBank.of(0.4803486109, 2024),
    goesToWorkers: by.economy.goesToWorkers.of(0.60842, 2025, { note: note.labourShare }),
    wearsOutWithoutHomes: estimatedBy(method.wearWithoutHomes),
    homes: estimatedBy(method.banksFill),
    wearOfHomes: estimatedBy(method.banksFill),
    resourceRents: by.economy.resourceRents.of(0.0057, 2021),
    slumpsLast: estimatedBy(method.slumpMonths),
    miningIsFuel: estimatedBy(method.miningFuelShareRents),
    miningIsTheStates: estimatedBy(method.miningStateShareFill),
  },

  industries: {
    valueAdded: withRest(
      by.industries.valueAdded.undataAccounts.of(
        {
          agri: 0.26627486729897654,
          mining: 0.0034654201498664906,
          utilities: 0.015762489413012136,
          construction: 0.04090618150784568,
          info_comms: 0.04320784115962268,
          real_estate: 0.04413884955809428,
          public_admin: 0.1338712492968947,
        },
        2024,
        {
          at: words(
            'UNdata, National Accounts Official Country Data, Table 2.4, series 400, 2024, ISIC Rev. 4 ',
            {
              agri: 'A',
              mining: 'B',
              utilities: 'D',
              construction: 'F',
              info_comms: 'J',
              real_estate: 'L',
              public_admin: 'O',
            },
            ' over B.1*g.',
          ),
          note: { utilities: 'Electricity and gas include water and waste.', rest: '' },
        },
      ),
      estimatedBy(method.industryAccounts),
    ),
    paysEmployees: estimatedBy(method.fillMedian),
    workForThemselves: withRest(
      table.industries.workForThemselves.VUT,
      estimatedBy(method.kindPayGroup),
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
    debt: by.companies.debt.of(0.2216, 2024),
    bankLoans: estimatedBy(method.bankLoansCompaniesCredit),
    loanRate: by.companies.loanRate.wbLendingRate.of(0.0844, 2025),
    cash: estimatedBy(method.banksFill),
    profitsOwnedAbroad: by.companies.profitsOwnedAbroad.of(0.0422, 2022, {
      at: 'IMF BOP, debit: D_F5_D4S (direct investment income on equity, with reinvested earnings) + P_F5_D4S (portfolio equity income) when reported for every year, 2021, 2022, 0.0165 of GDP (World Bank NY.GDP.MKTP.CD); over GDP times one minus the labour share (0.3916 of GDP)',
    }),
    profitsFromAbroad: by.companies.profitsFromAbroad.of(0.0008, 2022, {
      at: 'IMF BOP, credit (CD_T): D_F5_D4S (direct investment income on equity, with reinvested earnings), 2021, 2022, over World Bank NY.GDP.MKTP.CD of the same years',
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
    profitTax: estimatedBy(method.fillMedian),
    newCapitalTax: estimatedBy(method.newCapitalTaxFill),
    employersCloseBySize: estimatedBy(method.largeClosingElsewhere),
    staffInClosingBySize: estimatedBy(method.largeClosingElsewhere),
  },

  farms: {
    capitalPerWorker: estimatedBy(method.farmCapital),
    workers: by.farms.workers.of(
      { alone: 0.8648, employees: 0.1061, employers: 0.02227, helping: 0.006804 },
      2019,
      {
        at: 'EMP_TEMP_SEX_STE_ECO_NB, BB:15632, ECO_AGGREGATE_AGR, 2019',
        note: '2% had no clear status and are spread like the rest. The newer survey of 2025 has too many people without a clear status, or is of another kind',
      },
    ),
  },

  // Households and homes

  households: {
    /** The survey asked what people spend. */
    surveyCounts: 'spending',
    income: by.households.income.of(
      {
        d1: 0.0304,
        d2: 0.0451,
        d3: 0.0561,
        d4: 0.0674,
        d5: 0.0797,
        d6: 0.0926,
        d7: 0.106,
        d8: 0.1239,
        d9: 0.1515,
        d10: 0.2472,
      },
      2019,
      {
        at: words('PIP pip endpoint, survey NSDP 2019.21, welfare_type=consumption; ', {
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
    inequality: by.households.inequality.of(0.3232, 2019, {
      at: 'PIP pip endpoint, survey NSDP 2019.21, welfare_type=consumption; gini',
    }),
    wealth: estimatedBy(method.fillMedian),
    spend: by.households.spend.incomeSurveys.of(
      {
        d1: 0.0304,
        d2: 0.0451,
        d3: 0.0561,
        d4: 0.0674,
        d5: 0.0797,
        d6: 0.0926,
        d7: 0.106,
        d8: 0.1239,
        d9: 0.1515,
        d10: 0.2472,
      },
      2019,
      {
        at: words(
          'PIP pip endpoint, survey NSDP 2019.21, welfare_type=consumption; ',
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
    povertyLine: by.households.povertyLine.of(1633, 2025, {
      at: 'PIP pip endpoint, year 2025, fill_gaps, column spl: 3.704 international dollars of 2021 a day',
      note: '3.70 a day in international dollars of 2021. The newest survey is of 2019, and the World Bank carries it on to 2025. What one person lives on, after taxes and help from the state; pay is before tax, and one pay often feeds a family.',
    }),
    belowPovertyLine: by.households.belowPovertyLine.of(0.3396, 2025, {
      note: note.belowPovertyLine4,
    }),
    livesAs: by.households.livesAs.of(
      {
        alone: 0.01866,
        couple_children: 0.484,
        couple: 0.05424,
        parent_alone: 0.03303,
        wider: 0.4101,
      },
      2025,
      {
        at: words(
          'GED_TWAP_HHT_NB, BA:16938, ',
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
          alone: 0.9221,
          couple_children: 0.8731,
          couple: 0.8561,
          parent_alone: 0.9067,
          wider: 0.7813,
        },
        women: {
          alone: 0.9573,
          couple_children: 0.7704,
          couple: 0.8068,
          parent_alone: 0.8294,
          wider: 0.7248,
        },
      },
      2025,
      {
        at: words(
          'GED_PEPR_SEX_HHT_CHL_RT, BA:16938, ',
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
    online: by.households.online.of(0.2235, 2015),
    electricity: by.households.electricity.of(0.655, 2024),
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
    murders: by.crime.murders.of(0.335, 2020),
    thefts: estimatedBy(method.gapMedianPeers),
  },
});
