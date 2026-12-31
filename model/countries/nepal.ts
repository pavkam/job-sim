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
import { rupee } from '../money/rupee';

export const nepal = countryModel({
  name: 'Nepal',
  code: 'NPL',
  region: 'Asia and the Pacific',
  incomeLevel: 'Lower-middle income',

  // Who lives there

  population: {
    size: by.population.size.of(29_618_118, 2025),
    ages: by.population.ages.of(
      { '0_14': 0.2805197191, '15_64': 0.6532383937, '65_plus': 0.06624188725 },
      2025,
    ),
    births: by.population.births.of(0.018962, 2024),
    boysPerGirl: by.population.boysPerGirl.of(1.049, 2024),
    girlsLostInFirstYear: by.population.girlsLostInFirstYear.of(0.0202, 2024),
    boysLostInFirstYear: by.population.boysLostInFirstYear.of(0.0241, 2024),
    yearsOfLife: by.population.yearsOfLife.of(70.636, 2024),
    middleAgeOfAdults: by.population.middleAgeOfAdults.of(37.3, 2026),
    yearsLeftAtMiddleAge: by.population.yearsLeftAtMiddleAge.of(37.1, 2026, {
      note: 'At the age of 37.3, if people of each age go on dying as often as now',
    }),
    deathsOfWorkingAge: estimatedBy(method.workingAgeDeathsFromAdultMortality),
    suicides: by.population.suicides.of(10.14, 2021),
    beliefs: by.population.beliefs.of(
      { other: 0.037, buddhist: 0.082, christian: 0.018, hindu: 0.812, muslim: 0.051 },
      2021,
      {
        at: 'The World Factbook, edition of January 2026, south-asia/np, People and Society: Religions',
        note: 'The Factbook lists: Hindu 81.2%, Buddhist 8.2%, Muslim 5.1%, Kirat 3.2%, Christian 1.8%; less than 1%: Prakriti, Bon, Jains, Sikh (2021 est.). We add up the groups it names into seven.',
      },
    ),
    cameFrom: by.population.cameFrom.of(
      { BTN: 0.0564, CHN: 0.0398, IND: 0.8757, PAK: 0.0025 },
      2024,
    ),
    netMigration: by.population.netMigration.of(-0.00675, 2024),
  },

  // Work and pay

  work: {
    force: by.work.force.of(8_826_702, 2025),
    employed: by.work.employed.of(7_897_012, 2025),
    unemployed: by.work.unemployed.of(0.105327, 2025),
    outForAYear: by.work.outForAYear.of(0.29586, 2017, {
      at: 'UNE_TUNE_SEX_AGE_DUR_NB_A; sex=SEX_T; DUR_AGGREGATE_MGE12 / the sum of all durations given; survey BA:1510',
    }),
    findWorkInAMonth: estimatedBy(method.jobFindingFromLongTerm),
    takePart: by.work.takePart.of(0.41421, 2025),
    forTheState: by.work.forTheState.workSurveys.of(0.119415, 2022, {
      at: 'EMP_TEMP_SEX_AGE_INS_NB_A; sex=SEX_T; survey BB:7344',
    }),
    selfEmployed: by.work.selfEmployed.of(0.77458, 2025),
    informal: by.work.informal.of(0.78276, 2022, {
      at: 'EMP_NIFL_SEX_RT_A; sex=SEX_T; survey BB:7344',
    }),
    informalOutsideFarms: by.work.informalOutsideFarms.of(0.76472, 2022, {
      at: 'SDG_0831_SEX_ECO_RT_A; sex=SEX_T; classif1=ECO_SECTOR_NAG; survey BB:7344',
    }),
    averagePay: by.work.averagePay.of(2043.948, 2017, {
      at: 'EAR_EMTA_SEX_ECO_CUR_NB_A; ECO_SECTOR_TOTAL; CUR_TYPE_USD; survey BA:1510 (monthly average of employees times 12)',
    }),
    readyForAi: by.work.readyForAi.of(0.351, 2023),
    groups: estimatedBy(method.groupSplitOwn),
    payOfGroups: estimatedBy(method.payByGroup),
    payMedian: by.work.payMedian.of(0.8543, 2017, {
      at: 'EAR_EMTM_SEX_NB_A / EAR_EMTA_SEX_NB_A; SEX_T; survey BA:1510',
    }),
    bestPaidTenthFrom: estimatedBy(method.payTopTenth),
    paySpreadWithin: estimatedBy(method.paySpreadWithin),
    payOfTenths: by.work.payOfTenths.of(
      {
        d1: 0.00273,
        d2: 0.00611,
        d3: 0.00949,
        d4: 0.01465,
        d5: 0.03313,
        d6: 0.06726,
        d7: 0.1017,
        d8: 0.1408,
        d9: 0.1999,
        d10: 0.4243,
      },
      2025,
    ),
    bornAbroad: estimatedBy(method.migrantsFill),
    withoutCitizenship: estimatedBy(method.migrantsFill),
    bornAbroadByGroup: estimatedBy(method.migrantsFill),
    withoutCitizenshipByGroup: estimatedBy(method.migrantsFill),
    ageWithoutCitizenship: estimatedBy(method.noncitizenAge),
    lowestPay: estimatedBy(method.minimumToMiddle),
    fullTimeHours: estimatedBy(method.fullTimeHoursByBands),
    payWhereTheyCameFrom: estimatedBy(method.migrantsHome),
    workWhereTheyCameFrom: estimatedBy(method.migrantsHome),
  },

  jobs: {
    workers: withRest(
      by.jobs.workers.of({ primary_teach: 0.026877 }, 2024, {
        at: 'SE.PRM.TCHR 2024 + SE.PRE.TCHR 2019 Teachers in primary and pre-primary education (number, World Bank WDI from UNESCO)',
        note: 'The newest count of each, from two different years: 160,758 primary teachers in 2024 and 51,490 pre-primary teachers in 2019, divided by all workers. The year of this record is the newer one. Teaching assistants and private-school teachers are counted differently between countries.',
      }),
      estimatedBy(
        method.occupationSplitOwn,
        method.detailPublishedLowered,
        method.detailPublishedNurses,
        method.detailSplitUs,
      ),
    ),
    pay: estimatedBy(method.payByOccupationUsSpread, method.healthPayRelation),
    hours: withRest(table.jobs.hours.NPL, estimatedBy(method.hoursOfGroup)),
    byIsco: by.jobs.byIsco.of(
      {
        '1': 590_123,
        '2': 684_126,
        '3': 390_204,
        '4': 282_555,
        '5': 1_720_591,
        '7': 1_470_247,
        '8': 579_318,
        '96': 2_179_849,
      },
      2025,
    ),
    informalByIsco: by.jobs.informalByIsco.of(
      {
        '1': 0.5568,
        '2': 0.671,
        '3': 0.6666,
        '4': 0.6977,
        '5': 0.888,
        '6': 0.9204,
        '7': 0.9683,
        '8': 0.9054,
        '9': 0.9711,
      },
      2022,
      {
        at: 'EES_TEES_SEX_IFL_OCU_NB_A, NPL, BB:7344, both sexes, informal over all, ISCO-08 major groups',
      },
    ),
    stateByIsic: table.jobs.stateByIsic.NPL,
    byIsic: table.jobs.byIsic.NPL,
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
    severance: by.jobLoss.severance.of({ y1: 0.989, y5: 4.945, y10: 9.89 }, 2019, {
      at: words(
        'Panel 2003-2019, EW2020, Nepal, Severance pay for redundancy dismissal, ',
        {
          y1: '1 year of tenure: 4.29',
          y5: '5 years of tenure: 21.43',
          y10: '10 years of tenure: 42.86',
        },
        ' weeks',
      ),
    }),
    temporary: by.jobLoss.temporary.ilostatContracts.of(0.8589, 2017, {
      at: 'EES_TEES_SEX_IND_JBC_NB_A, survey BA:1510, 2017: 3279.418 with an end date, 538.902 without, thousand',
    }),
    temporaryByGroup: estimatedBy(method.temporaryByBranch),
    temporaryLasts: estimatedBy(method.fillMedian),
    shortTimeMonths: estimatedBy(method.lawNotRead),
  },

  leavingWork: {
    pensionAge: estimatedBy(method.pensionAgeFill),
    pension: estimatedBy(method.fillMedian),
    pensionReaches: by.leavingWork.pensionReaches.of(0.772, 2021),
    disabilityReaches: by.leavingWork.disabilityReaches.of(0.275, 2021),
    retireEarly: estimatedBy(method.earlyExitAgeMix),
    retireEarlyYears: estimatedBy(method.earlyExitYears),
    leaveIll: estimatedBy(method.earlyExitAgeMix),
    leaveIllYears: estimatedBy(method.earlyExitYears),
  },

  // The state

  state: {
    income: by.state.income.imfWorld.of(0.168009, 2025, {
      at: 'IMF WoRLD, sector S13, 2024: taxes G11 + social security contributions G121, 16.54% of GDP; over IMF WoRLD revenue G1 2024 (19.38% of GDP): 85.4% of the state income; times the state income of the WEO, 19.68% of GDP (2025)',
      note: note.taxRevenue3,
    }),
    spends: by.state.spends.imfOutlook.of(0.21502983, 2025),
    onWelfare: by.state.onWelfare.of(0.021506, 2021),
    onUnemployment: by.state.onUnemployment.imfStateBooks.of(0.00117379, 2021),
    onHealth: by.state.onHealth.of(0.0192793751, 2023),
    onPolice: by.state.onPolice.of(0.00942497, 2021),
    onPrisons: by.state.onPrisons.of(0.000496901, 2021),
    balance: by.state.balance.imfOutlook.of(-0.0182754, 2025),
    debt: by.state.debt.imfOutlook.of(0.47429435, 2025),
    interestPaid: by.state.interestPaid.worldBank.of(0.028975, 2023, {
      note: "Interest paid by the central government, 1.4% of GDP over all gross debt. Taken because it is higher than the IMF's bill after interest received (2.32% in 2025), which hides what debt costs where the state earns interest itself. What regions and towns pay is not in it",
    }),
    yearsUntilRepaid: estimatedBy(method.fillMedian),
    trusted: estimatedBy(method.gapMedianPeers),
    fund: by.state.fund.usIcs2025Measured.of(0, 2025, {
      at: 'section 6, Sovereign Wealth Funds, NPL: "Nepal has no sovereign wealth funds."',
    }),
    stateOwesTo: estimatedBy(method.debtHoldersFill),
    invests: by.state.invests.wbInvestmentByOwner.of(0.0801, 2025),
  },

  taxation: normalTaxation.adjusted({
    brings: by.taxation.brings.imfWorld.of(
      {
        other: 0.00666463,
        consumption: 0.08782,
        income: 0.0174651,
        profit: 0.0264026,
        property: 9.33229e-8,
        social: 0.00166593,
        trade: 0.0279907,
      },
      2025,
      {
        at: words(
          'IMF WoRLD, sector S13, 2024: taxes G11 + social security contributions G121, 16.54% of GDP; this kind is ',
          {
            other: '4.0%',
            consumption: '52.3%',
            income: '10.4%',
            profit: '15.7%',
            property: '0.0%',
            social: '1.0%',
            trade: '16.7%',
          },
          ' of the taxes, applied to tax_revenue',
        ),
      },
    ),
  }),

  // Money and banks

  currency: peggedCurrency({
    name: 'Nepalese rupee',
    to: rupee,
    bank: {
      rate: by.currency.rate.imfMfsIrMonthly.of(0.0575, 2026, {
        at: 'IMF MFS_IR, MFS166_RT_PT_A_PT (monetary policy-related interest rate), monthly, 2026-M10',
      }),
    },
    seen: from.imfAr2026.at(
      'Appendix II.9, pp. 19-23: Nepal, row "Conventional peg", column "Exchange rate anchor, other"',
      2026,
      note.monetaryRegime,
    ),
    price: from.imfErAnchor.at(
      'IMF ER, XDC_USD, PA_RT, monthly, NPL over IND, 2024-M01 to 2026-M07',
      2026,
      'In 31 months one unit of the anchor cost 1.597 of its own money, never more than 1.42% away from that.',
    ),
  }),

  money: {
    arrangement: by.money.arrangement.of({ peg: 1 }, 2026, {
      at: 'Appendix II.9, pp. 19-23: Nepal, row "Conventional peg", column "Exchange rate anchor, other"',
    }),
    inflationThisYear: by.money.inflationThisYear.of(0.03102, 2026, {
      note: 'From December to December: 5.1%',
    }),
  },

  banks: {
    capital: by.banks.capital.of(0.0601, 2025),
    capitalForRisk: by.banks.capitalForRisk.of(0.1376, 2020),
    badLoans: by.banks.badLoans.of(0.05153511457, 2025),
    officeLoans: estimatedBy(method.officeLoansFromBankCredit),
    officesEmpty: estimatedBy(method.officeVacancyNatural),
    countryOwesBanksAbroad: by.banks.countryOwesBanksAbroad.of(601_800_000, 2025, {
      at: 'WS_LBS_D_PUB, 2025-Q4, stocks, claims, loans and deposits (G), all reporting countries (5A), counterparty NP',
    }),
    countryOwesAbroadWithinAYear: by.banks.countryOwesAbroadWithinAYear.wbQeds.of(0.01017, 2023),
  },

  // Trade, and what is owned abroad

  abroad: {
    inWhatHouseholdsBuy: estimatedBy(method.fillMedian),
    fuel: by.abroad.fuel.of(-0.0766, 2022),
    metals: by.abroad.metals.of(-0.0072, 2022, {
      note: 'Exports of ores and metals 0.0% of GDP, imports 0.8%. Positive: the country loses when the price falls.',
    }),
    food: by.abroad.food.of(-0.0444, 2022, {
      note: 'Exports of food 1.6% of GDP, imports 6.0%. Positive: the country loses when the price falls.',
    }),
    visitorsSpend: by.abroad.visitorsSpend.of(0.014087, 2025),
    travellersSpend: by.abroad.travellersSpend.of(0.0360852, 2025),
    sentHome: by.abroad.sentHome.of(0.323122, 2025),
    sentAway: by.abroad.sentAway.of(0.00230318, 2025),
    exportsBilledIn: by.abroad.exportsBilledIn.of(
      { other: 0.6702, EUR: 0.03996, USD: 0.2898 },
      2023,
      { note: note.exportsBilledIn7 },
    ),
    importsBilledIn: by.abroad.importsBilledIn.of(
      { other: 0.5517, EUR: 0.01552, USD: 0.4328 },
      2023,
      { note: note.importsBilledIn6 },
    ),
    soldAtWorldPrice: by.abroad.soldAtWorldPrice.of(
      { food: 0.2534, fuel: 0, metals: 0.0067 },
      2022,
      {
        at: words(
          'World Bank ',
          { food: 'TX.VAL.FOOD.ZS.UN', fuel: 'TX.VAL.FUEL.ZS.UN', metals: 'TX.VAL.MMTL.ZS.UN' },
          ' x TX.VAL.MRCH.CD.WT / BX.GSR.GNFS.CD, mean of 2018, 2021, 2022',
        ),
      },
    ),
    boughtAtWorldPrice: by.abroad.boughtAtWorldPrice.of(
      { food: 0.1885, fuel: 0.1597, metals: 0.0261 },
      2022,
      {
        at: words(
          'World Bank ',
          { food: 'TM.VAL.FOOD.ZS.UN', fuel: 'TM.VAL.FUEL.ZS.UN', metals: 'TM.VAL.MMTL.ZS.UN' },
          ' x TM.VAL.MRCH.CD.WT / BM.GSR.GNFS.CD, mean of 2020, 2021, 2022',
        ),
      },
    ),
    countryOwnsAbroad: by.abroad.countryOwnsAbroad.imfIipKinds.of(
      { all: 0.5426, direct: 3.732e-7, loans: 0.06977, reserves: 0.4728 },
      2025,
      {
        at: words(
          'IMF IIP, NPL, A_P, ',
          { all: 'IIP,', direct: 'D,', loans: 'O,', reserves: 'R,' },
          ' US dollars, 2025',
        ),
      },
    ),
    countryOwesAbroad: by.abroad.countryOwesAbroad.of(
      { all: 0.3437, direct: 0.05202, loans: 0.2917 },
      2025,
      {
        at: words(
          'IMF IIP, NPL, L_P, ',
          { all: 'IIP,', direct: 'D,', loans: 'O,' },
          ' US dollars, 2025',
        ),
      },
    ),
    earns: by.abroad.earns.of(
      { all: 0.01703, bonds: 0, direct: 0, loans: 0.0007654, reserves: 0.01626, shares: 0 },
      2025,
    ),
    pays: by.abroad.pays.of(
      { all: 0.007699, bonds: 0, direct: 0.00407, loans: 0.00363, shares: 0 },
      2025,
    ),
    rateOfOtherBanks: estimatedBy(method.policyRateAbroad),
    stateDebtAbroadIn: by.abroad.stateDebtAbroadIn.of(
      { other: 0.2364, EUR: 0.002643, USD: 0.761 },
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
    agreements: by.abroad.agreements.wtoRta.of(
      { india_nepal: 2009, safta: 2006, sapta: 1995 },
      2026,
      {
        at: words(
          'Export of all agreements, sheet 1, RTA ID ',
          { india_nepal: '392,', safta: '188,', sapta: '124,' },
          ' columns Current signatories, Type and Entry into Force',
        ),
        note: {
          india_nepal: 'India - Nepal: lower customs on some goods.',
          safta: 'South Asian Free Trade Agreement (SAFTA): free trade in goods.',
          sapta: 'South Asian Preferential Trade Arrangement (SAPTA): lower customs on some goods.',
        },
      },
    ),
  },

  links: {
    sellsTo: table.links.sellsTo.NPL,
    ownsCompaniesIn: joined(
      by.links.ownsCompaniesIn.imfDip.of({ other: 82_060_000 }, 2025, {
        at: 'IMF DIP, reported by partners, INWD_D_NETLA_FALL_ALL, counterpart NPL, sum of 73 small pairs',
        note: 'All pairs come to 0.4 billion dollars, and the total of direct investment abroad in the record by kind to 0 billion dollars (2025), a difference of 0.4 billion dollars. Two things make that total larger: it leaves in the loans that companies abroad gave to their owners here, which this table takes off, and some countries value companies there at market prices and here by the books, as the USA does.',
      }),
      by.links.ownsCompaniesIn.imfDipMeasured.of({ NLD: 153_900_000, SGP: 156_500_000 }, 2025, {
        note: 'NPL does not report, so this is what {cell} reports. Many companies there only pass the money on to other countries.',
      }),
    ),
  },

  // What the country makes

  economy: {
    gdp: by.economy.gdp.worldBank.of(45_489_810_280, 2025),
    gdpAtHomePrices: by.economy.gdpAtHomePrices.of(182_896_587_100, 2025),
    growth: by.economy.growth.of(0.0443073195, 2025),
    usualGrowth: by.economy.usualGrowth.of(0.05031, 2031, {
      note: 'Middle of the last three years of the forecast: 5.1, 5.0, 5.0%',
    }),
    usualRiseOfPrices: by.economy.usualRiseOfPrices.of(0.04945, 2031, {
      note: 'Middle of the last three years of the forecast: 4.9, 4.9, 5.0%',
    }),
    inflation: by.economy.inflation.of(0.0879034332, 2016),
    inflationExpected: by.economy.inflationExpected.of(0.0480621, 2031, {
      note: 'Yearly projections: 2026 3.1%, 2027 5.8%, 2028 5.0%, 2029 5.0%, 2030 5.0%, 2031 5.0%',
    }),
    inflationByYear: joined(
      by.economy.inflationByYear.of({ '2026': 0.031022 }, 2026, {
        note: note.inflationExpectedByYear,
      }),
      by.economy.inflationByYear.of({ '2027': 0.05754 }, 2027),
      by.economy.inflationByYear.of({ '2028': 0.05 }, 2028),
      by.economy.inflationByYear.of({ '2029': 0.05 }, 2029),
      by.economy.inflationByYear.of({ '2030': 0.05 }, 2030),
      by.economy.inflationByYear.of({ '2031': 0.05 }, 2031),
    ),
    householdsBuy: by.economy.householdsBuy.worldBank.of(0.8472521409, 2025),
    investment: by.economy.investment.worldBank.of(0.2357217593, 2025),
    stateBuys: by.economy.stateBuys.worldBank.of(0.08384972286, 2025),
    exports: by.economy.exports.worldBank.of(0.08827633599, 2025),
    imports: by.economy.imports.worldBank.of(0.3372441124, 2025),
    goesToWorkers: by.economy.goesToWorkers.of(0.48943, 2025, { note: note.labourShare }),
    capitalPerGdp: by.economy.capitalPerGdp.of(3.5845, 2023),
    wearOfCapital: by.economy.wearOfCapital.of(0.0428, 2023),
    wearsOutWithoutHomes: estimatedBy(method.wearWithoutHomes),
    homes: estimatedBy(method.banksFill),
    wearOfHomes: estimatedBy(method.banksFill),
    resourceRents: by.economy.resourceRents.of(0.005, 2021),
    slumpsLast: estimatedBy(method.slumpMonths),
    miningIsFuel: estimatedBy(method.miningFuelShareRents),
    miningIsTheStates: estimatedBy(method.miningStateShareFill),
  },

  industries: {
    valueAdded: withRest(
      by.industries.valueAdded.undataAccounts.of(
        {
          agri: 0.22166,
          mining: 0.0040568,
          utilities: 0.018998,
          construction: 0.046116,
          info_comms: 0.01707,
          real_estate: 0.073045,
          admin_support: 0.0063478,
          public_admin: 0.076821,
          education: 0.069346,
        },
        2025,
      ),
      estimatedBy(method.foodFactories, method.sectorAccounts),
    ),
    paysEmployees: estimatedBy(method.fillMedian),
    workForThemselves: withRest(
      table.industries.workForThemselves.NPL,
      estimatedBy(method.kindPayGroup),
    ),
    workers: estimatedBy(method.sectorSplitOwn),
    soldToHouseholds: estimatedBy(method.fillMedian),
    soldAbroad: estimatedBy(method.fillMedian),
    groups: estimatedBy(method.groupBySector),
    buildsFor: estimatedBy(method.constructionShareFill),
    capital: estimatedBy(method.capitalFill),
    /** Nobody publishes what its industries buy from each other, so it has the table of the world. */
    buysFrom: worldSupply,
  },

  companies: {
    debt: by.companies.debt.of(0.5798, 2024),
    bankLoans: estimatedBy(method.bankLoansCompaniesCredit),
    loanRate: estimatedBy(method.banksFill),
    cash: estimatedBy(method.banksFill),
    profitsOwnedAbroad: by.companies.profitsOwnedAbroad.of(0.0062, 2023, {
      at: 'IMF BOP, debit: D_F5_D4S (direct investment income on equity, with reinvested earnings) + P_F5_D4S (portfolio equity income), 2021, 2022, 2023, 0.0032 of GDP (World Bank NY.GDP.MKTP.CD); over GDP times one minus the labour share (0.5106 of GDP)',
    }),
    profitsFromAbroad: by.companies.profitsFromAbroad.of(0, 2023, {
      at: 'IMF BOP, credit (CD_T): D_F5_D4S (direct investment income on equity, with reinvested earnings) + P_F5_D4S (portfolio equity income), 2022, 2023, over World Bank NY.GDP.MKTP.CD of the same years',
    }),
    machinesFromAbroad: estimatedBy(method.machineImportFill),
    pricePerProfit: estimatedBy(method.fillMedian),
    safeReturn: estimatedBy(method.safeReturn),
    ownersAskForRisk: by.companies.ownersAskForRisk.of(0.0889, 2026),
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
      { alone: 0.4126, employees: 0.3092, employers: 0.08056, helping: 0.1977 },
      2017,
      {
        at: 'EMP_TEMP_SEX_STE_ECO_NB, BA:1510, ECO_AGGREGATE_AGR, 2017',
        note: note.farmWorkersByStatus3,
      },
    ),
    eatenAtHome: by.farms.eatenAtHome.of(0.728, 2011),
  },

  // Households and homes

  households: {
    /** The survey asked what people spend. */
    surveyCounts: 'spending',
    income: by.households.income.of(
      {
        d1: 0.0367,
        d2: 0.0504,
        d3: 0.0606,
        d4: 0.0699,
        d5: 0.0795,
        d6: 0.0903,
        d7: 0.1025,
        d8: 0.1196,
        d9: 0.1485,
        d10: 0.2418,
      },
      2022,
      {
        at: words('PIP pip endpoint, survey LSS-IV 2022.5, welfare_type=consumption; ', {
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
    inequality: by.households.inequality.of(0.3002, 2022, {
      at: 'PIP pip endpoint, survey LSS-IV 2022.5, welfare_type=consumption; gini',
    }),
    wealth: estimatedBy(method.fillMedian),
    spend: by.households.spend.incomeSurveys.of(
      {
        d1: 0.0367,
        d2: 0.0504,
        d3: 0.0606,
        d4: 0.0699,
        d5: 0.0795,
        d6: 0.0903,
        d7: 0.1025,
        d8: 0.1196,
        d9: 0.1485,
        d10: 0.2418,
      },
      2022,
      {
        at: words(
          'PIP pip endpoint, survey LSS-IV 2022.5, welfare_type=consumption; ',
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
    povertyLine: by.households.povertyLine.of(623.9, 2025, {
      at: 'PIP pip endpoint, year 2025, fill_gaps, column spl: 5.591 international dollars of 2021 a day',
      note: '5.59 a day in international dollars of 2021. The newest survey is of 2022, and the World Bank carries it on to 2025. What one person lives on, after taxes and help from the state; pay is before tax, and one pay often feeds a family.',
    }),
    belowPovertyLine: by.households.belowPovertyLine.of(0.1941, 2025, {
      note: note.belowPovertyLine7,
    }),
    livesAs: by.households.livesAs.of(
      {
        alone: 0.0506,
        couple_children: 0.3849,
        couple: 0.08207,
        parent_alone: 0.1072,
        wider: 0.3753,
      },
      2017,
      {
        at: words(
          'GED_TWAP_HHT_NB, BA:1510, ',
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
          alone: 0.7978,
          couple_children: 0.7143,
          couple: 0.6366,
          parent_alone: 0.5679,
          wider: 0.6189,
        },
        women: {
          alone: 0.4515,
          couple_children: 0.3592,
          couple: 0.3574,
          parent_alone: 0.2818,
          wider: 0.301,
        },
      },
      2017,
      {
        at: words(
          'GED_PEPR_SEX_HHT_CHL_RT, BA:1510, ',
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
      },
    ),
    otherEarner: estimatedBy(method.otherEarner),
    online: by.households.online.of(0.4632, 2024),
    electricity: by.households.electricity.of(0.979, 2024),
  },

  homes: {
    tenure: by.homes.tenure.undataCensusHomes.of({ rent_market: 0.1277 }, 2021),
  },

  baskets: {
    spending: estimatedBy(method.spendingShareFill),
    byIndustry: estimatedBy(method.spendingRatioFill),
    incomeFrom: estimatedBy(method.fillMedian),
  },

  // Crime

  crime: {
    murders: by.crime.murders.of(2.13, 2020),
    thefts: estimatedBy(method.gapMedianPeers),
  },
});
