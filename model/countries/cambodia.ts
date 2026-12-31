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

export const cambodia = countryModel({
  name: 'Cambodia',
  code: 'KHM',
  region: 'Asia and the Pacific',
  incomeLevel: 'Lower-middle income',

  // Who lives there

  population: {
    size: by.population.size.of(17_847_982, 2025),
    ages: by.population.ages.of(
      { '0_14': 0.2949729918, '15_64': 0.6412560434, '65_plus': 0.0637709648 },
      2025,
    ),
    yearsOfLife: by.population.yearsOfLife.of(70.817, 2024),
    middleAgeOfAdults: by.population.middleAgeOfAdults.of(38.9, 2026),
    yearsLeftAtMiddleAge: by.population.yearsLeftAtMiddleAge.of(36.8, 2026, {
      note: 'At the age of 38.9, if people of each age go on dying as often as now',
    }),
    deathsOfWorkingAge: estimatedBy(method.workingAgeDeathsFromAdultMortality),
    suicides: by.population.suicides.of(4.5, 2021),
    beliefs: by.population.beliefs.of(
      { other: 0.005, buddhist: 0.971, christian: 0.003, muslim: 0.02 },
      2019,
      {
        at: 'The World Factbook, edition of January 2026, east-n-southeast-asia/cb, People and Society: Religions',
        note: 'The Factbook lists: Buddhist (official) 97.1%, Muslim 2%, Christian 0.3%, other 0.5% (2019 est.). We add up the groups it names into seven.',
      },
    ),
    cameFrom: table.population.cameFrom.KHM,
    netMigration: by.population.netMigration.of(-0.00271, 2024),
  },

  // Work and pay

  work: {
    force: by.work.force.of(10_029_595, 2025),
    employed: by.work.employed.of(10_004_230, 2025),
    unemployed: by.work.unemployed.of(0.002529, 2025),
    outForAYear: by.work.outForAYear.of(0.056631, 2025, {
      at: 'UNE_TUNE_SEX_AGE_DUR_NB_A; sex=SEX_T; DUR_AGGREGATE_MGE12 / the sum of all durations given; survey BA:1321',
      note: note.longTermUnemployedShare5,
    }),
    findWorkInAMonth: estimatedBy(method.jobFindingFromLongTerm),
    takePart: by.work.takePart.of(0.79706, 2025),
    forTheState: by.work.forTheState.workSurveys.of(0.069719, 2025, {
      at: 'EMP_TEMP_SEX_AGE_INS_NB_A; sex=SEX_T; survey BA:1321',
    }),
    selfEmployed: by.work.selfEmployed.of(0.554189, 2025),
    informal: by.work.informal.of(0.78545, 2025, {
      at: 'EMP_NIFL_SEX_RT_A; sex=SEX_T; survey BA:1321',
    }),
    informalOutsideFarms: by.work.informalOutsideFarms.of(0.67063, 2025, {
      at: 'SDG_0831_SEX_ECO_RT_A; sex=SEX_T; classif1=ECO_SECTOR_NAG; survey BA:1321',
    }),
    averagePay: estimatedBy(method.averagePayFromCostRatio),
    readyForAi: by.work.readyForAi.of(0.37, 2023),
    groups: estimatedBy(method.groupSplitOwn),
    payOfGroups: estimatedBy(method.payByGroup),
    payMedian: by.work.payMedian.of(0.8773, 2025, {
      at: 'EAR_EMTM_SEX_NB_A / EAR_EMTA_SEX_NB_A; SEX_T; survey BA:1321',
    }),
    bestPaidTenthFrom: estimatedBy(method.payTopTenth),
    paySpreadWithin: estimatedBy(method.paySpreadWithin),
    payOfTenths: by.work.payOfTenths.of(
      {
        d1: 0.01334,
        d2: 0.02573,
        d3: 0.03636,
        d4: 0.04613,
        d5: 0.05886,
        d6: 0.07929,
        d7: 0.1128,
        d8: 0.144,
        d9: 0.182,
        d10: 0.3015,
      },
      2025,
    ),
    bornAbroad: by.work.bornAbroad.of(0.0023, 2025, {
      at: 'ILOSTAT EMP_TEMP_SEX_OCU_CBR_NB_A, 2025, survey BA:1321, OCU_ISCO08_TOTAL, CBR_BIR_FOREIGN / CBR_BIR_TOTAL',
    }),
    withoutCitizenship: by.work.withoutCitizenship.of(0.0027, 2025, {
      at: 'ILOSTAT EMP_TEMP_SEX_OCU_CCT_NB_A, 2025, survey BA:1321, OCU_ISCO08_TOTAL, CCT_CIT_NONCIT / CCT_CIT_TOTAL',
    }),
    bornAbroadByGroup: estimatedBy(method.migrantsByGroup),
    withoutCitizenshipByGroup: estimatedBy(method.migrantsByGroup),
    ageWithoutCitizenship: estimatedBy(method.noncitizenAge),
    fullTimeHours: estimatedBy(method.fullTimeHoursByBands),
    agreementsCover: by.work.agreementsCover.ilostatAgreements.of(0.013, 2020, {
      at: 'ILR_CBCT_NOC_RT_A (XX:16047), 2020',
    }),
    workplaces: by.work.workplaces.iloWorkplaceSize.of(
      { large: 0.1995, middle: 0.1857, small: 0.6148 },
      2025,
      {
        at: 'EMP_TEMP_SEX_ECO_EST_NB, BA:1321, making, building, mines and power, and market services, 2025',
      },
    ),
    payWhereTheyCameFrom: estimatedBy(method.migrantsHome),
    workWhereTheyCameFrom: estimatedBy(method.migrantsHome),
  },

  jobs: {
    workers: withRest(
      joined(
        by.jobs.workers.of({ doctors: 0.000348 }, 2019),
        by.jobs.workers.of({ primary_teach: 0.005407 }, 2024, {
          at: 'SE.PRM.TCHR 2024 + SE.PRE.TCHR 2019 Teachers in primary and pre-primary education (number, World Bank WDI from UNESCO)',
          note: 'The newest count of each, from two different years: 46,016 primary teachers in 2024 and 8,075 pre-primary teachers in 2019, divided by all workers. The year of this record is the newer one. Teaching assistants and private-school teachers are counted differently between countries.',
        }),
      ),
      estimatedBy(method.occupationSplitOwn, method.detailPublishedNurses, method.detailSplitUs),
    ),
    pay: estimatedBy(method.payByOccupationUsSpread, method.healthPayRelation),
    hours: withRest(table.jobs.hours.KHM, estimatedBy(method.hoursOfGroup)),
    byIsco: by.jobs.byIsco.of(
      {
        '1': 149_438,
        '2': 369_747,
        '3': 290_423,
        '4': 227_955,
        '5': 2_015_241,
        '7': 1_043_929,
        '8': 1_610_070,
        '96': 4_297_428,
      },
      2025,
    ),
    informalByIsco: by.jobs.informalByIsco.of(
      {
        '0': 0.6643,
        '1': 0.1519,
        '2': 0.3099,
        '3': 0.4265,
        '4': 0.4544,
        '5': 0.7586,
        '6': 0.9333,
        '7': 0.8986,
        '8': 0.2808,
        '9': 0.9141,
      },
      2025,
      {
        at: 'EES_TEES_SEX_IFL_OCU_NB_A, KHM, BA:1321, both sexes, informal over all, ISCO-08 major groups',
      },
    ),
    stateByIsic: table.jobs.stateByIsic.KHM,
    byIsic: table.jobs.byIsic.KHM,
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
    notice: by.jobLoss.notice.of({ y1: 0.495, y5: 2, y10: 3 }, 2019, {
      at: words(
        'Panel 2003-2019, EW2020, Cambodia, Notice period for redundancy dismissal, ',
        {
          y1: '1 year of tenure: 2.14',
          y5: '5 years of tenure: 8.67',
          y10: '10 years of tenure: 13',
        },
        ' weeks',
      ),
    }),
    severance: by.jobLoss.severance.of({ y1: 0.495, y5: 2.473, y10: 4.945 }, 2019, {
      at: words(
        'Panel 2003-2019, EW2020, Cambodia, Severance pay for redundancy dismissal, ',
        {
          y1: '1 year of tenure: 2.14',
          y5: '5 years of tenure: 10.71',
          y10: '10 years of tenure: 21.43',
        },
        ' weeks',
      ),
    }),
    temporary: by.jobLoss.temporary.ilostatContracts.of(0.3903, 2025, {
      at: 'EES_TEES_SEX_IND_JBC_NB_A, survey BA:1321, 2025: 1577.92 with an end date, 2464.716 without, thousand',
    }),
    temporaryByGroup: estimatedBy(method.temporaryByBranch),
    temporaryLasts: estimatedBy(method.fillMedian),
    shortTimeMonths: estimatedBy(method.lawNotRead),
  },

  leavingWork: {
    pensionAge: estimatedBy(method.pensionAgeFill),
    pension: estimatedBy(method.fillMedian),
    pensionReaches: by.leavingWork.pensionReaches.of(0.081, 2020),
    disabilityReaches: by.leavingWork.disabilityReaches.of(0.007, 2015),
    retireEarly: estimatedBy(method.earlyExitAgeMix),
    retireEarlyYears: estimatedBy(method.earlyExitYears),
    leaveIll: estimatedBy(method.earlyExitAgeMix),
    leaveIllYears: estimatedBy(method.earlyExitYears),
  },

  // The state

  state: {
    income: by.state.income.oecdTaxes.of(0.124087, 2025, {
      at: 'OECD Global Revenue Statistics (DF_RSGLOBAL), sector S13, 2024, 12.53% of GDP; over IMF WoRLD revenue G1 2024 (15.19% of GDP): 82.5% of the state income; times the state income of the WEO, 15.04% of GDP (2025)',
    }),
    spends: by.state.spends.imfOutlook.of(0.1602494, 2025),
    onWelfare: estimatedBy(method.fillMedian),
    onUnemployment: estimatedBy(method.unemploymentSpending),
    onHealth: by.state.onHealth.of(0.0124129963, 2023),
    onPolice: estimatedBy(method.fillMedian),
    onPrisons: estimatedBy(method.fillMedian),
    balance: by.state.balance.imfOutlook.of(-0.00982897, 2025),
    debt: by.state.debt.imfOutlook.of(0.25538349, 2025),
    interestPaid: by.state.interestPaid.worldBank.of(0.010346, 2023, {
      note: "Interest paid by the central government, 0.3% of GDP over all gross debt. Taken because it is higher than the IMF's bill after interest received (1.01% in 2025), which hides what debt costs where the state earns interest itself. What regions and towns pay is not in it",
    }),
    yearsUntilRepaid: estimatedBy(method.fillMedian),
    trusted: estimatedBy(method.gapMedianPeers),
    fund: by.state.fund.usIcs2025Measured.of(0, 2025),
    assetsAbroad: by.state.assetsAbroad.of(0, 2025, {
      at: 'IMF IIP, assets, KHM, 2025: O_FL1_S13 + P_F3_S13_MV',
      note: 'End of 2025. loans and deposits 0.0, bonds 0.0 billion dollars. Not reported: shares, so the whole may be larger. A fund that the country counts outside the state is not in it, nor are the reserves of the central bank.',
    }),
    stateOwesTo: estimatedBy(method.debtHoldersBooks),
    invests: estimatedBy(method.fillMedian),
    budgetRule: by.state.budgetRule.imfFiscalRulesWb.of({ unread: 1 }, 2021, {
      note: 'It has rules on debt. We have not read their numbers',
    }),
  },

  taxation: normalTaxation.adjusted({
    brings: by.taxation.brings.oecdTaxes.of(
      {
        other: 0.000142719,
        consumption: 0.0646337,
        income: 0.00949828,
        profit: 0.0315259,
        property: 0.0041104,
        social: 0,
        trade: 0.0141759,
      },
      2025,
      {
        at: words(
          'OECD Global Revenue Statistics (DF_RSGLOBAL), sector S13, 2024, 12.53% of GDP; this kind is ',
          {
            other: '0.1%',
            consumption: '52.1%',
            income: '7.7%',
            profit: '25.4%',
            property: '3.3%',
            social: '0.0%',
            trade: '11.4%',
          },
          ' of the taxes, applied to tax_revenue',
        ),
      },
    ),
  }),

  // Money and banks

  currency: peggedCurrency({
    name: 'Cambodian riel',
    to: dollar,
    bank: { rate: by.currency.rate.policyRatesPolicyRateAnchor.of(0.03875, 2026) },
    seen: from.imfAr2026.at(
      'Appendix II.9, pp. 19-23: Cambodia, row "Stabilized arrangement", column "Exchange rate anchor, US dollar"',
      2026,
      note.monetaryRegime,
    ),
  }),

  money: {
    arrangement: by.money.arrangement.of({ stabilised: 1 }, 2026, {
      at: 'Appendix II.9, pp. 19-23: Cambodia, row "Stabilized arrangement", column "Exchange rate anchor, US dollar"',
    }),
    inflationThisYear: by.money.inflationThisYear.of(0.05559, 2026, {
      note: note.inflationThisYear9,
    }),
  },

  banks: {
    paysTimeSavers: by.banks.paysTimeSavers.wbDepositRate.of(0.0129, 2025),
    capital: by.banks.capital.of(0.1436, 2024),
    capitalForRisk: by.banks.capitalForRisk.of(0.2266, 2020),
    badLoans: by.banks.badLoans.of(0.06563175848, 2024),
    officeLoans: estimatedBy(method.officeLoansFromBankCredit),
    officesEmpty: estimatedBy(method.officeVacancyNatural),
    countryOwesBanksAbroad: by.banks.countryOwesBanksAbroad.of(14_420_000_000, 2025, {
      at: 'WS_LBS_D_PUB, 2025-Q4, stocks, claims, loans and deposits (G), all reporting countries (5A), counterparty KH',
    }),
    loansInForeignMoney: estimatedBy(method.loansForeignMoneyFilled),
    countryOwesAbroadWithinAYear: by.banks.countryOwesAbroadWithinAYear.wbQeds.of(0.0788, 2025),
  },

  // Trade, and what is owned abroad

  abroad: {
    inWhatHouseholdsBuy: by.abroad.inWhatHouseholdsBuy.oecdTiva2026.of(0.5302, 2022),
    fuel: by.abroad.fuel.of(-0.0692, 2025, {
      note: 'Exports of fuel 0.0% of GDP, imports 6.9%. Positive: the country loses when the price falls.',
    }),
    metals: by.abroad.metals.of(-0.0056, 2025, {
      note: 'Exports of ores and metals 1.6% of GDP, imports 2.2%. Positive: the country loses when the price falls.',
    }),
    food: by.abroad.food.of(0.033, 2025, {
      note: 'Exports of food 7.8% of GDP, imports 4.5%. Positive: the country loses when the price falls.',
    }),
    visitorsSpend: by.abroad.visitorsSpend.of(0.075766, 2025),
    travellersSpend: by.abroad.travellersSpend.of(0.0125367, 2025),
    sentHome: by.abroad.sentHome.of(0.0428773, 2025),
    sentAway: by.abroad.sentAway.of(0.00674188, 2025),
    exportsBilledIn: by.abroad.exportsBilledIn.of(
      { other: 0.01137, EUR: 0.001519, own: 0, USD: 0.9871 },
      2023,
      { note: note.exportsBilledIn5 },
    ),
    importsBilledIn: by.abroad.importsBilledIn.of(
      { other: 0.09571, EUR: 0.01811, own: 0, USD: 0.8862 },
      2023,
      { note: 'Trade in goods. The Chinese yuan has 2%, inside other.' },
    ),
    soldAtWorldPrice: by.abroad.soldAtWorldPrice.of(
      { food: 0.1011, fuel: 0, metals: 0.0188 },
      2025,
    ),
    boughtAtWorldPrice: by.abroad.boughtAtWorldPrice.of(
      { food: 0.0633, fuel: 0.1048, metals: 0.0261 },
      2025,
    ),
    countryOwnsAbroad: by.abroad.countryOwnsAbroad.imfIipKinds.of(
      {
        all: 0.8895,
        bonds: 0.01242,
        derivatives: 0,
        direct: 0.03524,
        loans: 0.274,
        reserves: 0.5434,
        shares: 0.02441,
      },
      2025,
    ),
    countryOwesAbroad: by.abroad.countryOwesAbroad.of(
      { all: 1.522, direct: 1.141, loans: 0.3807 },
      2025,
      {
        at: words(
          'IMF IIP, KHM, L_P, ',
          { all: 'IIP,', direct: 'D,', loans: 'O,' },
          ' US dollars, 2025',
        ),
      },
    ),
    earns: by.abroad.earns.of(
      {
        all: 0.01184,
        bonds: 0,
        direct: 0.002074,
        loans: 0.000101,
        reserves: 0.009664,
        shares: 0.000001472,
      },
      2025,
    ),
    pays: by.abroad.pays.of({ all: 0.02792, direct: 0.02497, loans: 0.002953, shares: 0 }, 2025, {
      at: words(
        'IMF BOP, KHM, DB_T, ',
        { all: '_T_F_D4P,', direct: 'D_F_D4P,', loans: 'O_F_D4P,', shares: 'P_F5_D4S,' },
        ' US dollars, 2025',
      ),
    }),
    rateOfOtherBanks: estimatedBy(method.policyRateAbroad),
    sellsMachines: estimatedBy(method.machineExportSplit),
    stateDebtAbroadIn: by.abroad.stateDebtAbroadIn.of(
      { other: 0.29, EUR: 0.06813, USD: 0.6419 },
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
    agreements: by.abroad.agreements.wtoRta.of(
      {
        afta: 2010,
        asean_australia_new_zealand: 2011,
        asean_china: 2010,
        asean_hong_kong: 2021,
        asean_india: 2011,
        asean_japan: 2009,
        asean_korea: 2010,
        china_cambodia: 2022,
        korea_cambodia: 2022,
      },
      2026,
      {
        at: words(
          'Export of all agreements, sheet 1, RTA ID ',
          {
            afta: '1170,',
            asean_australia_new_zealand: '437,',
            asean_china: '42,',
            asean_hong_kong: '994,',
            asean_india: '438,',
            asean_japan: '176,',
            asean_korea: '169,',
            china_cambodia: '1092,',
            korea_cambodia: '1168,',
          },
          ' columns Current signatories, Type and Entry into Force',
        ),
        note: words(
          '',
          {
            afta: 'ASEAN Free Trade Area (AFTA):',
            asean_australia_new_zealand: 'ASEAN - Australia - New Zealand:',
            asean_china: 'ASEAN - China:',
            asean_hong_kong: 'ASEAN - Hong Kong, China:',
            asean_india: 'ASEAN - India:',
            asean_japan: 'ASEAN - Japan:',
            asean_korea: 'ASEAN - Korea, Republic of:',
            china_cambodia: 'China - Cambodia:',
            korea_cambodia: 'Korea, Republic of - Cambodia:',
          },
          ' free trade in goods.',
        ),
      },
    ),
  },

  links: {
    sellsTo: table.links.sellsTo.KHM,
    ownsCompaniesIn: joined(
      by.links.ownsCompaniesIn.imfDip.of({ other: 67_090_000 }, 2025, {
        at: 'IMF DIP, reported by partners, INWD_D_NETLA_FALL_ALL, counterpart KHM, sum of 64 small pairs',
        note: 'All pairs come to 1.3 billion dollars, and the total of direct investment abroad in the record by kind to 1.8 billion dollars (2025), a difference of -0.5 billion dollars. Two things make that total larger: it leaves in the loans that companies abroad gave to their owners here, which this table takes off, and some countries value companies there at market prices and here by the books, as the USA does.',
      }),
      by.links.ownsCompaniesIn.imfDipMeasured.of(
        { CHN: 261_800_000, SGP: 701_800_000, THA: 313_100_000 },
        2025,
        {
          note: words('KHM does not report, so this is what ', {
            CHN: 'CHN reports.',
            SGP: 'SGP reports. Many companies there only pass the money on to other countries.',
            THA: 'THA reports.',
          }),
        },
      ),
    ),
  },

  // What the country makes

  economy: {
    gdp: by.economy.gdp.worldBank.of(51_267_065_840, 2025),
    gdpAtHomePrices: by.economy.gdpAtHomePrices.of(152_469_894_000, 2025),
    growth: by.economy.growth.of(0.05349320846, 2025),
    usualGrowth: by.economy.usualGrowth.of(0.05283, 2031, {
      note: 'Middle of the last three years of the forecast: 5.1, 5.3, 5.5%',
    }),
    usualRiseOfPrices: by.economy.usualRiseOfPrices.of(0.027, 2031, {
      note: 'Middle of the last three years of the forecast: 2.6, 2.7, 2.8%',
    }),
    inflation: by.economy.inflation.of(0.02351271059, 2025),
    inflationExpected: by.economy.inflationExpected.of(0.0332223, 2031, {
      note: 'Yearly projections: 2026 5.6%, 2027 3.1%, 2028 2.5%, 2029 2.8%, 2030 3.0%, 2031 3.0%',
    }),
    inflationByYear: joined(
      by.economy.inflationByYear.of({ '2026': 0.055591 }, 2026, {
        note: note.inflationExpectedByYear,
      }),
      by.economy.inflationByYear.of({ '2027': 0.03104 }, 2027),
      by.economy.inflationByYear.of({ '2028': 0.025 }, 2028),
      by.economy.inflationByYear.of({ '2029': 0.028 }, 2029),
      by.economy.inflationByYear.of({ '2030': 0.03 }, 2030),
      by.economy.inflationByYear.of({ '2031': 0.03 }, 2031),
    ),
    householdsBuy: by.economy.householdsBuy.worldBank.of(0.5825258635, 2025),
    investment: by.economy.investment.worldBank.of(0.3091073816, 2025),
    stateBuys: by.economy.stateBuys.worldBank.of(0.05652447025, 2025),
    exports: by.economy.exports.worldBank.of(0.6864652137, 2025),
    imports: by.economy.imports.worldBank.of(0.6744322731, 2025),
    goesToWorkers: by.economy.goesToWorkers.of(0.46225, 2025),
    capitalPerGdp: by.economy.capitalPerGdp.of(4.6133, 2023),
    wearOfCapital: by.economy.wearOfCapital.of(0.0424, 2023),
    wearsOutWithoutHomes: estimatedBy(method.wearWithoutHomes),
    homes: estimatedBy(method.banksFill),
    wearOfHomes: estimatedBy(method.banksFill),
    resourceRents: by.economy.resourceRents.of(0.0084, 2021),
    slumpsLast: estimatedBy(method.slumpMonths),
    miningIsFuel: by.economy.miningIsFuel.of(0, 2024),
    miningIsTheStates: estimatedBy(method.miningStateShareFill),
  },

  industries: {
    valueAdded: withRest(
      by.industries.valueAdded.unAmaBranches.of({ agri: 0.16735, construction: 0.10699 }, 2024),
      estimatedBy(method.sectorUn),
    ),
    paysEmployees: estimatedBy(method.fillMedian),
    workForThemselves: withRest(
      table.industries.workForThemselves.KHM,
      estimatedBy(method.kindPayGroup),
    ),
    workers: estimatedBy(method.sectorSplitOwn),
    soldToHouseholds: estimatedBy(method.fillMedian),
    soldAbroad: table.industries.soldAbroad.KHM,
    groups: estimatedBy(method.groupBySector, method.groupBySectorCluster),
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
    profitsOwnedAbroad: by.companies.profitsOwnedAbroad.of(0.0658, 2023, {
      at: 'IMF BOP, debit: D_F5_D4S (direct investment income on equity, with reinvested earnings) + P_F5_D4S (portfolio equity income), 2021, 2022, 2023, 0.0354 of GDP (World Bank NY.GDP.MKTP.CD); over GDP times one minus the labour share (0.5377 of GDP)',
    }),
    profitsFromAbroad: by.companies.profitsFromAbroad.of(0.001, 2023),
    machinesFromAbroad: estimatedBy(method.machineImportFill),
    pricePerProfit: estimatedBy(method.fillMedian),
    safeReturn: estimatedBy(method.safeReturn),
    ownersAskForRisk: by.companies.ownersAskForRisk.of(0.113, 2026),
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
      { alone: 0.653, employees: 0.116, employers: 0.04149, helping: 0.1895 },
      2019,
      {
        at: 'EMP_TEMP_SEX_STE_ECO_NB, BA:1321, ECO_AGGREGATE_AGR, 2019',
        note: note.farmWorkersByStatus5,
      },
    ),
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
    mortgagesUnpaid: estimatedBy(method.mortgageNplFromBankNpl),
    eatOutCheaply: estimatedBy(method.eatingOutCheapFill),
    rent: estimatedBy(method.actualRentTotal),
    rentByIncome: estimatedBy(method.actualRentFilled),
    homes: estimatedBy(method.tenantsFilled),
    tenantsMove: estimatedBy(method.tenantsMovedFilled),
    runningRents: estimatedBy(method.rentRuleFilled),
    povertyLine: by.households.povertyLine.of(772.3, 2025, {
      at: 'PIP pip endpoint, year 2025, fill_gaps, column spl: 4.842 international dollars of 2021 a day',
      note: '4.84 a day in international dollars of 2021. There is no household survey of this country: the World Bank predicts how its people live from GDP per person, child mortality, life expectancy and how many live in the countryside, so this is rough. What one person lives on, after taxes and help from the state; pay is before tax, and one pay often feeds a family.',
    }),
    belowPovertyLine: by.households.belowPovertyLine.of(0.2501, 2025, {
      note: note.belowPovertyLine10,
    }),
    livesAs: by.households.livesAs.of(
      {
        alone: 0.006243,
        couple_children: 0.5608,
        couple: 0.03989,
        parent_alone: 0.02697,
        wider: 0.3661,
      },
      2025,
      {
        at: words(
          'GED_TWAP_HHT_NB, BA:1321, ',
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
          alone: 0.8415,
          couple_children: 0.9741,
          couple: 0.9602,
          parent_alone: 0.9284,
          wider: 0.9224,
        },
        women: {
          alone: 0.9699,
          couple_children: 0.8502,
          couple: 0.8393,
          parent_alone: 0.8563,
          wider: 0.8492,
        },
      },
      2025,
      {
        at: words(
          'GED_PEPR_SEX_HHT_CHL_RT, BA:1321, ',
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
    online: by.households.online.of(0.6848, 2024),
    electricity: by.households.electricity.of(0.992, 2024),
  },

  homes: {
    tenure: by.homes.tenure.undataCensusHomes.of({ rent_market: 0.0624 }, 2019),
    taxOfGdp: estimatedBy(method.homeTaxGdp),
  },

  baskets: {
    spending: estimatedBy(method.spendingShareFill),
    byIndustry: estimatedBy(method.spendingRatioFill),
    incomeFrom: estimatedBy(method.fillMedian),
  },

  // Crime

  crime: {
    murders: by.crime.murders.of(1.82, 2011),
    thefts: estimatedBy(method.gapMedianPeers),
  },
});
