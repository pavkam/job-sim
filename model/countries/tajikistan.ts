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

export const tajikistan = countryModel({
  name: 'Tajikistan',
  code: 'TJK',
  region: 'Europe and Central Asia',
  incomeLevel: 'Lower-middle income',

  // Who lives there

  population: {
    size: by.population.size.of(10_786_734, 2025),
    ages: by.population.ages.of(
      { '0_14': 0.3586709545, '15_64': 0.6006507438, '65_plus': 0.04067830173 },
      2025,
    ),
    yearsOfLife: by.population.yearsOfLife.of(71.927, 2024),
    middleAgeOfAdults: by.population.middleAgeOfAdults.of(36.6, 2026),
    yearsLeftAtMiddleAge: by.population.yearsLeftAtMiddleAge.of(38.4, 2026, {
      note: 'At the age of 36.6, if people of each age go on dying as often as now',
    }),
    deathsOfWorkingAge: estimatedBy(method.workingAgeDeathsFromAdultMortality),
    suicides: by.population.suicides.of(2.43, 2021),
    beliefs: by.population.beliefs.of({ muslim: 0.98 }, 2014, {
      at: 'The World Factbook, edition of January 2026, central-asia/ti, People and Society: Religions',
      note: 'The Factbook lists: Muslim 98% (Sunni 95%, Shia 3%) other 2% (2014 est.). We add up the groups it names into seven.',
    }),
    cameFrom: table.population.cameFrom.TJK,
    netMigration: by.population.netMigration.of(-0.00104, 2024),
  },

  // Work and pay

  work: {
    force: by.work.force.of(2_743_933, 2025),
    employed: by.work.employed.of(2_552_354, 2025),
    unemployed: by.work.unemployed.of(0.069819, 2025),
    outForAYear: estimatedBy(method.fillClusterMedian),
    findWorkInAMonth: estimatedBy(method.jobFindingFromLongTerm),
    takePart: by.work.takePart.of(0.39665, 2025),
    forTheState: by.work.forTheState.workSurveys.of(0.220766, 2016, {
      at: 'EMP_TEMP_SEX_AGE_INS_NB_A; sex=SEX_T; survey BA:498',
    }),
    selfEmployed: by.work.selfEmployed.of(0.28683, 2025),
    informal: by.work.informal.of(0.6363, 2016, {
      at: 'EMP_NIFL_SEX_RT_A; sex=SEX_T; survey BA:498',
    }),
    informalOutsideFarms: by.work.informalOutsideFarms.of(0.62245, 2016, {
      at: 'SDG_0831_SEX_ECO_RT_A; sex=SEX_T; classif1=ECO_SECTOR_NAG; survey BA:498',
    }),
    averagePay: estimatedBy(method.averagePayFromCostRatio),
    readyForAi: by.work.readyForAi.of(0.366, 2023),
    groups: estimatedBy(method.groupSplitOwn),
    payOfGroups: estimatedBy(method.payByGroupCluster),
    payMedian: by.work.payMedian.of(0.5396, 2009, {
      at: 'EAR_EMTM_SEX_NB_A / EAR_EMTA_SEX_NB_A; SEX_T; survey BB:2229',
    }),
    bestPaidTenthFrom: estimatedBy(method.payTopTenth),
    paySpreadWithin: estimatedBy(method.paySpreadWithin),
    payOfTenths: by.work.payOfTenths.of(
      {
        d1: 0.00806,
        d2: 0.01827,
        d3: 0.02774,
        d4: 0.03773,
        d5: 0.05255,
        d6: 0.07136,
        d7: 0.09002,
        d8: 0.1267,
        d9: 0.1902,
        d10: 0.3773,
      },
      2025,
    ),
    bornAbroad: estimatedBy(method.migrantsFill),
    withoutCitizenship: by.work.withoutCitizenship.of(0.0024, 2016, {
      at: 'ILOSTAT EMP_TEMP_SEX_OCU_CCT_NB_A, 2016, survey BA:498, OCU_ISCO08_TOTAL, CCT_CIT_NONCIT / CCT_CIT_TOTAL',
    }),
    bornAbroadByGroup: estimatedBy(method.migrantsFill),
    withoutCitizenshipByGroup: estimatedBy(method.migrantsByGroup),
    ageWithoutCitizenship: estimatedBy(method.noncitizenAge),
    lowestPay: estimatedBy(method.minimumFromAverage),
    fullTimeHours: estimatedBy(method.fullTimeHoursByBands),
    payWhereTheyCameFrom: estimatedBy(method.migrantsHome),
    workWhereTheyCameFrom: estimatedBy(method.migrantsHome),
    yearsInTheJob: estimatedBy(method.fillMedian),
  },

  jobs: {
    workers: withRest(
      by.jobs.workers.of({ primary_teach: 0.017965 }, 2024, {
        at: 'SE.PRM.TCHR 2024 + SE.PRE.TCHR 2017 Teachers in primary and pre-primary education (number, World Bank WDI from UNESCO)',
        note: 'The newest count of each, from two different years: 37,890 primary teachers in 2024 and 7,964 pre-primary teachers in 2017, divided by all workers. The year of this record is the newer one. Teaching assistants and private-school teachers are counted differently between countries.',
      }),
      estimatedBy(
        method.occupationSplitOwn,
        method.detailPublishedLowered,
        method.detailPublishedNurses,
        method.detailSplitUs,
      ),
    ),
    pay: estimatedBy(method.payByOccupationUsSpread, method.healthPayRelation),
    hours: withRest(table.jobs.hours.TJK, estimatedBy(method.hoursOfGroup)),
    byIsco: by.jobs.byIsco.of(
      {
        '1': 102_098,
        '2': 396_746,
        '3': 128_935,
        '4': 30_574,
        '5': 398_860,
        '7': 519_867,
        '8': 260_279,
        '96': 714_996,
      },
      2025,
    ),
    informalByIsco: by.jobs.informalByIsco.of(
      { '2': 0.0582, '3': 0.2451, '5': 0.5235, '6': 0.4306, '7': 0.7633, '8': 0.3948, '9': 0.6332 },
      2016,
      {
        at: 'EES_TEES_SEX_IFL_OCU_NB_A, TJK, BA:498, both sexes, informal over all, ISCO-08 major groups',
      },
    ),
    stateByIsic: table.jobs.stateByIsic.TJK,
    byIsic: table.jobs.byIsic.TJK,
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
    benefitReaches: by.jobLoss.benefitReaches.of(0.05, 2023, { note: '' }),
    assistance: estimatedBy(method.assistancePoorestPeers),
    assistanceReaches: estimatedBy(method.assistanceCoverage),
    notice: by.jobLoss.notice.of({ y1: 2, y5: 2, y10: 2 }, 2019, {
      at: words(
        'Panel 2003-2019, EW2020, Tajikistan, Notice period for redundancy dismissal, ',
        { y1: '1 year', y5: '5 years', y10: '10 years' },
        ' of tenure: 8.67 weeks',
      ),
    }),
    severance: by.jobLoss.severance.of({ y1: 3, y5: 3, y10: 3 }, 2019, {
      at: words(
        'Panel 2003-2019, EW2020, Tajikistan, Severance pay for redundancy dismissal, ',
        { y1: '1 year', y5: '5 years', y10: '10 years' },
        ' of tenure: 13 weeks',
      ),
    }),
    temporary: estimatedBy(method.fillMedian),
    temporaryLasts: estimatedBy(method.fillMedian),
    shortTimeMonths: estimatedBy(method.lawNotRead),
  },

  leavingWork: {
    pensionAge: estimatedBy(method.pensionAgeFill),
    pension: estimatedBy(method.fillMedian),
    pensionReaches: by.leavingWork.pensionReaches.of(1, 2023),
    disabilityReaches: by.leavingWork.disabilityReaches.of(0.522, 2023),
    retireEarly: estimatedBy(method.earlyExitAgeMix),
    retireEarlyYears: estimatedBy(method.earlyExitYears),
    leaveIll: estimatedBy(method.earlyExitAgeMix),
    leaveIllYears: estimatedBy(method.earlyExitYears),
  },

  // The state

  state: {
    income: by.state.income.imfWorld.of(0.226243, 2025, {
      at: 'IMF WoRLD, sector S13, 2024: taxes G11 + social security contributions G121, 18.92% of GDP; over IMF WoRLD revenue G1 2024 (26.26% of GDP): 72.1% of the state income; times the state income of the WEO, 31.39% of GDP (2025)',
      note: note.taxRevenue3,
    }),
    spends: by.state.spends.imfOutlook.of(0.30903652, 2025),
    onWelfare: by.state.onWelfare.of(0.0427168, 2024),
    onUnemployment: by.state.onUnemployment.imfStateBooks.of(0.000218095, 2024),
    onHealth: by.state.onHealth.of(0.0190488744, 2023),
    onPolice: estimatedBy(method.fillMedian),
    onPrisons: estimatedBy(method.fillMedian),
    balance: by.state.balance.imfOutlook.of(0.00489592, 2025),
    debt: by.state.debt.imfOutlook.of(0.18602124, 2025),
    debtHeldAbroad: by.state.debtHeldAbroad.wbQpsd.of(0.849066, 2026, {
      at: 'World Bank Quarterly Public Sector Debt, DP.DOD.DECX.CR.CG.CD / (DP.DOD.DECX.CR.CG.CD + DP.DOD.DECD.CR.CG.CD), central government, 2026Q2',
      note: note.publicDebtHeldAbroad2,
    }),
    interestPaid: by.state.interestPaid.imfOutlook.of(0.02746, 2025, {
      note: "Interest bill 0.5% of GDP over gross debt, general government, after the interest the state receives. The World Bank's interest payments of the central government give less (2.68% in 2024)",
    }),
    yearsUntilRepaid: estimatedBy(method.fillMedian),
    trusted: estimatedBy(method.gapMedianPeers),
    fund: by.state.fund.usIcs2025Measured.of(0, 2025, {
      at: 'section 6, Sovereign Wealth Funds, TJK: "Tajikistan does not operate a sovereign wealth fund."',
    }),
    stateOwesTo: by.state.stateOwesTo.imfMfs.of(
      { abroad: 0.8491, banks: 0, central_bank: 0.1074, funds: 0.001254, others: 0.04232 },
      2023,
    ),
    invests: estimatedBy(method.fillMedian),
    stateOwesIn: by.state.stateOwesIn.wbPublicDebtCurrency.of(
      { other: 0.84907, own: 0.15093 },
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
    brings: by.taxation.brings.imfWorld.of(
      {
        other: 0.00175479,
        consumption: 0.125032,
        income: 0.0260445,
        profit: 0.0314522,
        property: 0.00831001,
        social: 0.0218909,
        trade: 0.0117589,
      },
      2025,
      {
        at: words(
          'IMF WoRLD, sector S13, 2024: taxes G11 + social security contributions G121, 18.92% of GDP; this kind is ',
          {
            other: '0.8%',
            consumption: '55.3%',
            income: '11.5%',
            profit: '13.9%',
            property: '3.7%',
            social: '9.7%',
            trade: '5.2%',
          },
          ' of the taxes, applied to tax_revenue',
        ),
      },
    ),
  }),

  // Money and banks

  currency: stillCurrency({
    name: 'Tajikistani somoni',
    bank: {
      rate: measured(
        share(0.07),
        from.cbRateTjk.at('"Refinancing rate 7.00%"', 2026, 'Refinancing rate'),
      ),
    },
    seen: from.imfAr2026.at(
      'Appendix II.9, pp. 19-23: Tajikistan, row "Stabilized arrangement", column "Monetary aggregate target"',
      2026,
      note.monetaryRegime,
    ),
  }),

  money: {
    arrangement: by.money.arrangement.of({ stabilised: 1 }, 2026, {
      at: 'Appendix II.9, pp. 19-23: Tajikistan, row "Stabilized arrangement", column "Monetary aggregate target"',
    }),
    steeredAgainst: by.money.steeredAgainst.of({ USD: 1 }, 2026, {
      at: 'Appendix II.9, pp. 19-23: Tajikistan, row "Stabilized arrangement", column "Monetary aggregate target"',
    }),
    bankSteers: by.money.bankSteers.of({ money: 1 }, 2026, {
      at: 'Appendix II.9, pp. 19-23: Tajikistan, row "Stabilized arrangement", column "Monetary aggregate target"',
    }),
    loansFollowTheRate: estimatedBy(method.loanRateFollows),
    inflationThisYear: by.money.inflationThisYear.of(0.041, 2026, {
      note: 'From December to December: 4.7%',
    }),
    mayLeave: measured(
      share({ rationed: 1 }),
      from.usStateClimateTjk.at(
        '“investors find it difficult in practice to conduct large currency transactions due to limited availability of foreign currency in the domestic financial market”',
        2025,
        'The report names no legal limit on transfers',
      ),
      method.moneyMayLeave,
    ),
    ownTarget: measured(
      share(0.05),
      from.tajikistanGoal.at(
        '“Inflation Target 5 % ± 2 p.p. (for 2026 )”',
        2026,
        'The bank calls its own way “inflation targeting”. Two points more or less are allowed',
      ),
      method.bankLaws,
    ),
    lawfulAim: measured(
      share({ prices_first: 1 }),
      from.tajikistanGoal.at(
        '“the primary objective of the National Bank of Tajikistan is achieving and maintaining a stable level of domestic prices (inflation) in the long term”',
        2026,
        'Article 5 of its law, in the words of the bank. Further aims come after it',
      ),
      method.bankLaws,
    ),
  },

  banks: {
    capital: by.banks.capital.of(0.2092, 2021),
    capitalForRisk: by.banks.capitalForRisk.of(0.1613, 2015),
    badLoans: by.banks.badLoans.of(0.1365471968, 2021),
    officeLoans: estimatedBy(method.officeLoansFromBankCredit),
    officesEmpty: estimatedBy(method.officeVacancyNatural),
    countryOwesBanksAbroad: by.banks.countryOwesBanksAbroad.of(800_300_000, 2025, {
      at: 'WS_LBS_D_PUB, 2025-Q4, stocks, claims, loans and deposits (G), all reporting countries (5A), counterparty TJ',
    }),
    countryOwesAbroadWithinAYear: by.banks.countryOwesAbroadWithinAYear.wbQeds.of(0.07494, 2025),
  },

  // Trade, and what is owned abroad

  abroad: {
    inWhatHouseholdsBuy: estimatedBy(method.fillMedian),
    fuel: by.abroad.fuel.of(-0.0084, 2023, {
      note: 'Exports of fuel 1.6% of GDP, imports 2.4%. Positive: the country loses when the price falls.',
    }),
    metals: by.abroad.metals.of(0.0938, 2023, {
      note: 'Exports of ores and metals 10.6% of GDP, imports 1.2%. Positive: the country loses when the price falls.',
    }),
    food: by.abroad.food.of(-0.1166, 2023, {
      note: 'Exports of food 1.0% of GDP, imports 12.7%. Positive: the country loses when the price falls.',
    }),
    visitorsSpend: by.abroad.visitorsSpend.of(0.00177515, 2025),
    travellersSpend: by.abroad.travellersSpend.of(0.00225991, 2025),
    sentHome: by.abroad.sentHome.of(0.576648, 2025),
    sentAway: by.abroad.sentAway.of(0.0378416, 2025),
    exportsBilledIn: estimatedBy(method.billedFill),
    importsBilledIn: estimatedBy(method.billedFill),
    soldAtWorldPrice: by.abroad.soldAtWorldPrice.of(
      { food: 0.0407, fuel: 0.0717, metals: 0.518 },
      2023,
      {
        at: words(
          'World Bank ',
          { food: 'TX.VAL.FOOD.ZS.UN', fuel: 'TX.VAL.FUEL.ZS.UN', metals: 'TX.VAL.MMTL.ZS.UN' },
          ' x TX.VAL.MRCH.CD.WT / BX.GSR.GNFS.CD, mean of 2021, 2022, 2023',
        ),
      },
    ),
    boughtAtWorldPrice: by.abroad.boughtAtWorldPrice.of(
      { food: 0.2349, fuel: 0.1364, metals: 0.0206 },
      2023,
      {
        at: words(
          'World Bank ',
          { food: 'TM.VAL.FOOD.ZS.UN', fuel: 'TM.VAL.FUEL.ZS.UN', metals: 'TM.VAL.MMTL.ZS.UN' },
          ' x TM.VAL.MRCH.CD.WT / BM.GSR.GNFS.CD, mean of 2021, 2022, 2023',
        ),
      },
    ),
    countryOwnsAbroad: by.abroad.countryOwnsAbroad.imfIipKinds.of(
      {
        all: 0.5008,
        bonds: 0.0002087,
        direct: 0.02663,
        loans: 0.1093,
        reserves: 0.3646,
        shares: 0.00001066,
      },
      2025,
      {
        at: words(
          'IMF IIP, TJK, A_P, ',
          {
            all: 'IIP,',
            bonds: 'P_F3_MV,',
            direct: 'D,',
            loans: 'O,',
            reserves: 'R,',
            shares: 'P_F5_MV,',
          },
          ' US dollars, 2025',
        ),
      },
    ),
    countryOwesAbroad: by.abroad.countryOwesAbroad.of(
      { all: 0.5291, bonds: 0.019, direct: 0.2246, loans: 0.2851, shares: 0.0004221 },
      2025,
      {
        at: words(
          'IMF IIP, TJK, L_P, ',
          { all: 'IIP,', bonds: 'P_F3_MV,', direct: 'D,', loans: 'O,', shares: 'P_F5_MV,' },
          ' US dollars, 2025',
        ),
      },
    ),
    earns: by.abroad.earns.of(
      { all: 0.007766, bonds: 0, direct: 0, loans: 0.007758, reserves: 0.000007445, shares: 0 },
      2025,
    ),
    pays: by.abroad.pays.of(
      { all: 0.02162, bonds: 0.001862, direct: 0.01381, loans: 0.005944, shares: 0 },
      2025,
    ),
    rateOfOtherBanks: estimatedBy(method.policyRateAbroad),
    stateDebtAbroadIn: by.abroad.stateDebtAbroadIn.of(
      { other: 0.2869, EUR: 0.05103, USD: 0.6621 },
      2025,
    ),
    countryOwnsAbroadIn: estimatedBy(method.currencySharesFilled),
    countryOwesAbroadIn: estimatedBy(method.currencySharesFilled),
  },

  links: {
    sellsTo: table.links.sellsTo.TJK,
    ownsCompaniesIn: joined(
      by.links.ownsCompaniesIn.imfDip.of({ other: 72_410_000 }, 2025, {
        at: 'IMF DIP, reported by partners, INWD_D_NETLA_FALL_ALL, counterpart TJK, sum of 72 small pairs',
        note: 'All pairs come to 0.8 billion dollars, and the total of direct investment abroad in the record by kind to 0.5 billion dollars (2025), a difference of 0.3 billion dollars. Two things make that total larger: it leaves in the loans that companies abroad gave to their owners here, which this table takes off, and some countries value companies there at market prices and here by the books, as the USA does.',
      }),
      by.links.ownsCompaniesIn.imfDipMeasured.of({ FRA: 657_100_000, IND: 25_750_000 }, 2025),
    ),
  },

  // What the country makes

  economy: {
    gdp: by.economy.gdp.worldBank.of(17_660_626_560, 2025),
    gdpAtHomePrices: by.economy.gdpAtHomePrices.of(63_894_915_020, 2025),
    growth: by.economy.growth.of(0.08400000534, 2025),
    usualGrowth: by.economy.usualGrowth.of(0.055, 2031, {
      note: 'Middle of the last three years of the forecast: 6.0, 5.5, 5.5%',
    }),
    usualRiseOfPrices: by.economy.usualRiseOfPrices.of(0.05, 2031, {
      note: 'Middle of the last three years of the forecast: 5.0, 5.0, 5.5%',
    }),
    inflation: by.economy.inflation.of(0.03388758462, 2025),
    inflationExpected: by.economy.inflationExpected.of(0.0482448, 2031, {
      note: 'Yearly projections: 2026 4.1%, 2027 4.8%, 2028 5.0%, 2029 5.0%, 2030 5.0%, 2031 5.0%',
    }),
    inflationByYear: joined(
      by.economy.inflationByYear.of({ '2026': 0.041 }, 2026, {
        note: note.inflationExpectedByYear,
      }),
      by.economy.inflationByYear.of({ '2027': 0.0485 }, 2027),
      by.economy.inflationByYear.of({ '2028': 0.05 }, 2028),
      by.economy.inflationByYear.of({ '2029': 0.05 }, 2029),
      by.economy.inflationByYear.of({ '2030': 0.05 }, 2030),
      by.economy.inflationByYear.of({ '2031': 0.05 }, 2031),
    ),
    householdsBuy: by.economy.householdsBuy.worldBank.of(0.9266214288, 2024),
    investment: by.economy.investment.worldBank.of(0.302409941, 2024),
    stateBuys: by.economy.stateBuys.worldBank.of(0.1129904952, 2024),
    exports: by.economy.exports.worldBank.of(0.1121264778, 2024),
    imports: by.economy.imports.worldBank.of(0.4787728385, 2024),
    goesToWorkers: by.economy.goesToWorkers.of(0.18995, 2025, { note: note.labourShare }),
    capitalPerGdp: by.economy.capitalPerGdp.of(14.5239, 2023),
    wearOfCapital: by.economy.wearOfCapital.of(0.025, 2023),
    wearsOutWithoutHomes: estimatedBy(method.wearWithoutHomes),
    homes: estimatedBy(method.banksFill),
    wearOfHomes: estimatedBy(method.banksFill),
    resourceRents: by.economy.resourceRents.of(0.0905, 2021),
    slumpsLast: estimatedBy(method.slumpMonths),
    miningIsFuel: estimatedBy(method.miningFuelShareRents),
    miningIsTheStates: estimatedBy(method.miningStateShare),
  },

  industries: {
    valueAdded: withRest(
      by.industries.valueAdded.undataAccounts.of(
        {
          agri: 0.2178,
          mining: 0.041446,
          utilities: 0.035882,
          construction: 0.11473,
          info_comms: 0.015451,
          real_estate: 0.010867,
          admin_support: 0.0022557,
          public_admin: 0.027656,
          education: 0.048715,
        },
        2024,
      ),
      estimatedBy(method.sectorAccounts),
    ),
    paysEmployees: estimatedBy(method.fillMedian),
    workForThemselves: withRest(
      table.industries.workForThemselves.TJK,
      estimatedBy(method.kindPayGroup, method.fillMedian, method.statusByRest),
    ),
    workers: estimatedBy(method.sectorSplitOwn, method.missingIndustryWorkers),
    soldToHouseholds: estimatedBy(method.fillMedian),
    soldAbroad: estimatedBy(method.fillMedian, method.miningExportShare),
    groups: estimatedBy(method.groupBySector, method.groupBySectorCluster),
    buildsFor: estimatedBy(method.constructionShareFill),
    capital: estimatedBy(method.capitalFill),
    /** Nobody publishes what its industries buy from each other, so it has the table of the world. */
    buysFrom: worldSupply,
  },

  companies: {
    debt: by.companies.debt.of(0.0355, 2023),
    bankLoans: estimatedBy(method.bankLoansCompaniesCredit),
    loanRate: estimatedBy(method.loanRateUsualGap),
    cash: estimatedBy(method.banksFill),
    profitsOwnedAbroad: by.companies.profitsOwnedAbroad.of(0.015, 2023, {
      at: 'IMF BOP, debit: D_F5_D4S (direct investment income on equity, with reinvested earnings) + P_F5_D4S (portfolio equity income) when reported for every year, 2021, 2022, 2023, 0.0121 of GDP (World Bank NY.GDP.MKTP.CD); over GDP times one minus the labour share (0.81 of GDP)',
    }),
    profitsFromAbroad: by.companies.profitsFromAbroad.of(0, 2023),
    machinesFromAbroad: estimatedBy(method.machineImportFill),
    pricePerProfit: estimatedBy(method.fillMedian),
    safeReturn: estimatedBy(method.safeReturn),
    ownersAskForRisk: by.companies.ownersAskForRisk.of(0.126, 2026),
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
    workers: estimatedBy(method.farmStatus),
  },

  // Households and homes

  households: {
    /** The survey asked what people spend. */
    surveyCounts: 'spending',
    income: by.households.income.of(
      {
        d1: 0.0288,
        d2: 0.0417,
        d3: 0.0524,
        d4: 0.0622,
        d5: 0.0733,
        d6: 0.0864,
        d7: 0.1018,
        d8: 0.1207,
        d9: 0.1508,
        d10: 0.2818,
      },
      2024,
      {
        at: words('PIP pip endpoint, survey HBS 2024, welfare_type=consumption; ', {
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
    inequality: by.households.inequality.of(0.3611, 2024, {
      at: 'PIP pip endpoint, survey HBS 2024, welfare_type=consumption; gini',
    }),
    wealth: estimatedBy(method.fillMedian),
    spend: by.households.spend.incomeSurveys.of(
      {
        d1: 0.0288,
        d2: 0.0417,
        d3: 0.0524,
        d4: 0.0622,
        d5: 0.0733,
        d6: 0.0864,
        d7: 0.1018,
        d8: 0.1207,
        d9: 0.1508,
        d10: 0.2818,
      },
      2024,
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
    povertyLine: by.households.povertyLine.of(729.2, 2025, {
      at: 'PIP pip endpoint, year 2025, fill_gaps, column spl: 5.259 international dollars of 2021 a day',
      note: '5.26 a day in international dollars of 2021. The newest survey is of 2024, and the World Bank carries it on to 2025. What one person lives on, after taxes and help from the state; pay is before tax, and one pay often feeds a family.',
    }),
    belowPovertyLine: by.households.belowPovertyLine.of(0.2544, 2025, {
      note: note.belowPovertyLine9,
    }),
    otherEarner: estimatedBy(method.otherEarnerFilled),
    online: by.households.online.of(0.5579, 2024),
    electricity: by.households.electricity.of(0.999, 2024),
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
    murders: by.crime.murders.of(0.892, 2020),
    thefts: estimatedBy(method.gapMedianPeers),
  },
});
