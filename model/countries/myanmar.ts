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

export const myanmar = countryModel({
  name: 'Myanmar',
  code: 'MMR',
  region: 'Asia and the Pacific',
  incomeLevel: 'Lower-middle income',

  // Who lives there

  population: {
    size: by.population.size.of(54_850_648, 2025),
    ages: by.population.ages.of(
      { '0_14': 0.2407863623, '15_64': 0.6839914362, '65_plus': 0.07522220157 },
      2025,
    ),
    yearsOfLife: by.population.yearsOfLife.of(67.095, 2024),
    middleAgeOfAdults: by.population.middleAgeOfAdults.of(40.9, 2026),
    yearsLeftAtMiddleAge: by.population.yearsLeftAtMiddleAge.of(32.4, 2026, {
      note: 'At the age of 40.9, if people of each age go on dying as often as now',
    }),
    deathsOfWorkingAge: estimatedBy(method.workingAgeDeathsFromAdultMortality),
    suicides: by.population.suicides.of(2.89, 2021),
    beliefs: by.population.beliefs.of(
      {
        other: 0.01,
        buddhist: 0.879,
        christian: 0.062,
        hindu: 0.005,
        muslim: 0.043,
        unaffiliated: 0.001,
      },
      2014,
      {
        at: 'The World Factbook, edition of January 2026, east-n-southeast-asia/bm, People and Society: Religions',
        note: 'The Factbook lists: Buddhist 87.9%, Christian 6.2%, Muslim 4.3%, Animist 0.8%, Hindu 0.5%, other 0.2%, none 0.1% (2014 est.). We add up the groups it names into seven.',
      },
    ),
    cameFrom: by.population.cameFrom.of(
      { BGD: 0.0139, CHN: 0.4592, IND: 0.3574, PAK: 0.0406 },
      2024,
    ),
    netMigration: by.population.netMigration.of(-0.00135, 2024),
  },

  // Work and pay

  work: {
    force: by.work.force.of(25_312_849, 2025),
    employed: by.work.employed.of(24_536_171, 2025),
    unemployed: by.work.unemployed.of(0.030683, 2025),
    outForAYear: by.work.outForAYear.of(0.159954, 2020, {
      at: 'UNE_TUNE_SEX_AGE_DUR_NB_A; sex=SEX_T; DUR_AGGREGATE_MGE12 / the sum of all durations given; survey BA:7009',
      note: note.longTermUnemployedShare6,
    }),
    findWorkInAMonth: estimatedBy(method.jobFindingFromLongTerm),
    takePart: by.work.takePart.of(0.60785, 2025),
    forTheState: by.work.forTheState.workSurveys.of(0.055665, 2020, {
      at: 'EMP_TEMP_SEX_AGE_INS_NB_A; sex=SEX_T; survey BA:7009',
    }),
    selfEmployed: by.work.selfEmployed.of(0.664814, 2025),
    informal: by.work.informal.of(0.8071, 2020, {
      at: 'EMP_NIFL_SEX_RT_A; sex=SEX_T; survey BA:7009',
    }),
    informalOutsideFarms: by.work.informalOutsideFarms.of(0.79417, 2020, {
      at: 'SDG_0831_SEX_ECO_RT_A; sex=SEX_T; classif1=ECO_SECTOR_NAG; survey BA:7009',
    }),
    averagePay: by.work.averagePay.of(1631.76, 2020, {
      at: 'EAR_EMTA_SEX_ECO_CUR_NB_A; ECO_SECTOR_TOTAL; CUR_TYPE_USD; survey BA:7009 (monthly average of employees times 12)',
    }),
    readyForAi: by.work.readyForAi.of(0.327, 2023),
    groups: estimatedBy(method.groupSplitOwn),
    payOfGroups: estimatedBy(method.payByGroup),
    payMedian: by.work.payMedian.of(0.9581, 2020, {
      at: 'EAR_EMTM_SEX_NB_A / EAR_EMTA_SEX_NB_A; SEX_T; survey BA:7009',
    }),
    bestPaidTenthFrom: estimatedBy(method.payTopTenth),
    paySpreadWithin: estimatedBy(method.paySpreadWithin),
    payOfTenths: by.work.payOfTenths.of(
      {
        d1: 0.0371,
        d2: 0.05354,
        d3: 0.06408,
        d4: 0.07499,
        d5: 0.08638,
        d6: 0.09814,
        d7: 0.1104,
        d8: 0.1257,
        d9: 0.1448,
        d10: 0.2049,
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
    workplaces: by.work.workplaces.iloWorkplaceSize.of(
      { large: 0.06723, middle: 0.1445, small: 0.7883 },
      2015,
      {
        at: 'EMP_TEMP_SEX_ECO_EST_NB, BA:7009, making, building, mines and power, and market services, 2015',
        note: 'Workers by the size of their workplace, outside farming and government. A branch of a large company can be small. We exclude 15,808 with unknown size. The shares cover 8,765,341 with a known size. ILO flags unknown size in manufacturing as unreliable (U). In construction the total differs from the counts shown by 1,857 people and the unknown group is blank. We leave that difference unassigned.',
      },
    ),
    payWhereTheyCameFrom: estimatedBy(method.migrantsHome),
    workWhereTheyCameFrom: estimatedBy(method.migrantsHome),
    yearsInTheJob: estimatedBy(method.fillMedian),
  },

  jobs: {
    workers: withRest(
      by.jobs.workers.of({ primary_teach: 0.009287 }, 2018, {
        at: 'SE.PRM.TCHR 2018 + SE.PRE.TCHR 2018 Teachers in primary and pre-primary education (number, World Bank WDI from UNESCO)',
        note: '217,561 primary teachers in 2018 and 10,306 pre-primary teachers in 2018, divided by all workers. Teaching assistants and private-school teachers are counted differently between countries.',
      }),
      estimatedBy(
        method.occupationSplitOwn,
        method.detailPublishedLowered,
        method.detailPublishedNurses,
        method.detailSplitUs,
      ),
    ),
    pay: estimatedBy(method.payByOccupationUsSpread, method.healthPayRelation),
    hours: withRest(table.jobs.hours.MMR, estimatedBy(method.hoursOfGroup)),
    byIsco: by.jobs.byIsco.of(
      {
        '1': 24_286,
        '2': 928_383,
        '3': 304_596,
        '4': 762_013,
        '5': 5_216_080,
        '7': 3_041_164,
        '8': 1_330_980,
        '96': 12_928_668,
      },
      2025,
    ),
    informalByIsco: by.jobs.informalByIsco.of(
      {
        '1': 0.6792,
        '2': 0.2508,
        '3': 0.5078,
        '4': 0.5046,
        '5': 0.9065,
        '7': 0.9011,
        '8': 0.8832,
        '9': 0.9671,
      },
      2020,
      {
        at: 'EES_TEES_SEX_IFL_OCU_NB_A, MMR, BA:7009, both sexes, informal over all, ISCO-08 major groups',
      },
    ),
    stateByIsic: table.jobs.stateByIsic.MMR,
    byIsic: table.jobs.byIsic.MMR,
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
    benefitReaches: by.jobLoss.benefitReaches.of(0, 2019, { note: note.benefitCoverage3 }),
    assistance: estimatedBy(method.assistanceNone),
    assistanceReaches: estimatedBy(method.assistanceCoverage),
    haveARight: estimatedBy(method.benefitRightAfterJobLoss),
    notice: by.jobLoss.notice.of({ y1: 1, y5: 1, y10: 1 }, 2019),
    severance: by.jobLoss.severance.of({ y1: 1, y5: 4, y10: 8 }, 2019, {
      at: words(
        'Panel 2003-2019, EW2020, Myanmar, Severance pay for redundancy dismissal, ',
        {
          y1: '1 year of tenure: 4.33',
          y5: '5 years of tenure: 17.33',
          y10: '10 years of tenure: 34.67',
        },
        ' weeks',
      ),
    }),
    temporary: by.jobLoss.temporary.ilostatContracts.of(0.3629, 2020, {
      at: 'EES_TEES_SEX_IND_JBC_NB_A, survey BA:7009, 2020: 1464.176 with an end date, 2570.043 without, thousand',
    }),
    temporaryByGroup: estimatedBy(method.temporaryByBranch),
    temporaryLasts: estimatedBy(method.fillMedian),
    shortTimeMonths: estimatedBy(method.lawNotRead),
  },

  leavingWork: {
    pensionAge: estimatedBy(method.pensionAgeFill),
    pension: estimatedBy(method.fillMedian),
    pensionReaches: by.leavingWork.pensionReaches.of(0.009, 2016),
    disabilityReaches: by.leavingWork.disabilityReaches.of(0.106, 2019),
    retireEarly: estimatedBy(method.earlyExitAgeMix),
    retireEarlyYears: estimatedBy(method.earlyExitYears),
    leaveIll: estimatedBy(method.earlyExitAgeMix),
    leaveIllYears: estimatedBy(method.earlyExitYears),
  },

  // The state

  state: {
    income: by.state.income.imfWorld.of(0.0771371, 2025, {
      at: 'IMF WoRLD, sector S13, 2024: taxes G11 + social security contributions G121, 5.67% of GDP; over IMF WoRLD revenue G1 2024 (14.92% of GDP): 38.0% of the state income; times the state income of the WEO, 20.30% of GDP (2025)',
      note: note.taxRevenue3,
    }),
    spends: by.state.spends.imfOutlook.of(0.25238831, 2025),
    onWelfare: by.state.onWelfare.of(0.00927318, 2019),
    onUnemployment: by.state.onUnemployment.imfStateBooks.of(0, 2018),
    onHealth: by.state.onHealth.of(0.0049524543, 2023),
    onPolice: by.state.onPolice.of(0.00354864, 2019),
    onPrisons: by.state.onPrisons.of(0.00074267, 2019),
    balance: by.state.balance.imfOutlook.of(-0.04942664, 2025),
    debt: by.state.debt.imfOutlook.of(0.51949478, 2025),
    interestPaid: by.state.interestPaid.imfOutlook.of(0.045778, 2025, {
      note: "Interest bill 2.4% of GDP over gross debt, general government, after the interest the state receives. The World Bank's interest payments of the central government give less (3.75% in 2019)",
    }),
    yearsUntilRepaid: estimatedBy(method.fillMedian),
    trusted: estimatedBy(method.gapMedianPeers),
    fund: by.state.fund.usIcs2025Measured.of(0, 2025, {
      at: 'section 6, Sovereign Wealth Funds, MMR: "Burma does not have a sovereign wealth fund."',
    }),
    stateOwesTo: estimatedBy(method.debtHoldersFill),
    invests: estimatedBy(method.fillMedian),
  },

  taxation: normalTaxation.adjusted({
    brings: withRest(
      by.taxation.brings.imfWorld.of(
        { consumption: 0.0555191, property: 0, social: 0.00160739, trade: 0.00543954 },
        2025,
        {
          at: words(
            'IMF WoRLD, sector S13, 2024: taxes G11 + social security contributions G121, 5.67% of GDP; this kind is ',
            { consumption: '72.0%', property: '0.0%', social: '2.1%', trade: '7.1%' },
            ' of the taxes, applied to tax_revenue',
          ),
        },
      ),
      estimatedBy(method.taxUnsplit),
    ),
  }),

  // Money and banks

  currency: stillCurrency({
    name: 'Myanmar kyat',
    bank: {
      rate: measured(
        share(0.09),
        from.cbRateMmr.at(
          'VDB Loi, August 2024 digest, p. 8. The rate rose to 9% on 1 September 2024. State Integrity reported the same rate on 15 October 2026.',
          2026,
          'Last confirmed in October 2026. We have no December reading. The confirmation page was unavailable on refresh.',
        ),
      ),
    },
    seen: from.imfAr2026.at(
      'Appendix II.9, pp. 19-23: Myanmar, row "Stabilized arrangement", column "Monetary aggregate target"',
      2026,
      note.monetaryRegime,
    ),
  }),

  money: {
    arrangement: by.money.arrangement.of({ stabilised: 1 }, 2026, {
      at: 'Appendix II.9, pp. 19-23: Myanmar, row "Stabilized arrangement", column "Monetary aggregate target"',
    }),
    steeredAgainst: by.money.steeredAgainst.of({ USD: 1 }, 2026, {
      at: 'Appendix II.9, pp. 19-23: Myanmar, row "Stabilized arrangement", column "Monetary aggregate target"',
    }),
    bankSteers: by.money.bankSteers.of({ money: 1 }, 2026, {
      at: 'Appendix II.9, pp. 19-23: Myanmar, row "Stabilized arrangement", column "Monetary aggregate target"',
    }),
    loansFollowTheRate: estimatedBy(method.loanRateFollows),
    inflationThisYear: by.money.inflationThisYear.of(0.2, 2026, {
      note: 'From December to December: 20.0%',
    }),
    mayLeave: measured(
      share({ permit: 1 }),
      from.usStateClimateMmr.at(
        '“particularly in the form of license requirements to purchase dollars from private banks, make official outward investment from Burma exceedingly difficult”',
        2025,
        'The report also names a lack of dollars',
      ),
      method.moneyMayLeave,
    ),
    lawfulAim: measured(
      share({ prices_first: 1 }),
      from.myanmarBankLaw.at(
        '“The aim of the Central Bank shall be to preserve and maintain the domestic price stability”',
        2013,
        'Section 5. Section 6 adds the economic policy of the government as a further aim',
      ),
      method.bankLaws,
    ),
    decidedBy: measured(
      share({ bank: 1 }),
      from.myanmarBankLaw.at(
        '“the Central Bank shall have autonomy and may exercise all the powers conferred upon”',
        2013,
        'Section 7, by the law of 2013. We have not read what holds today',
      ),
      method.bankLaws,
    ),
  },

  banks: {
    capital: estimatedBy(method.banksFill),
    capitalForRisk: by.banks.capitalForRisk.of(0.1088, 2018),
    badLoans: estimatedBy(method.fillMedian),
    officeLoans: estimatedBy(method.officeLoansFromBankCredit),
    officesEmpty: estimatedBy(method.officeVacancyNatural),
    countryOwesBanksAbroad: by.banks.countryOwesBanksAbroad.of(2_513_000_000, 2025, {
      at: 'WS_LBS_D_PUB, 2025-Q4, stocks, claims, loans and deposits (G), all reporting countries (5A), counterparty MM',
    }),
    countryOwesAbroadWithinAYear: by.banks.countryOwesAbroadWithinAYear.wbIdsShort.of(
      0.000866,
      2025,
    ),
  },

  // Trade, and what is owned abroad

  abroad: {
    inWhatHouseholdsBuy: by.abroad.inWhatHouseholdsBuy.oecdTiva2026.of(0.2473, 2022),
    fuel: by.abroad.fuel.of(-0.0087, 2025, {
      note: 'Exports of fuel 3.9% of GDP, imports 4.8%. Positive: the country loses when the price falls.',
    }),
    metals: by.abroad.metals.of(0.0094, 2025, {
      note: 'Exports of ores and metals 1.1% of GDP, imports 0.2%. Positive: the country loses when the price falls.',
    }),
    food: by.abroad.food.of(0.0344, 2025, {
      note: 'Exports of food 5.2% of GDP, imports 1.8%. Positive: the country loses when the price falls.',
    }),
    visitorsSpend: by.abroad.visitorsSpend.of(0.0330814, 2019),
    travellersSpend: by.abroad.travellersSpend.of(0.00247762, 2019),
    sentHome: by.abroad.sentHome.of(0.034013, 2019),
    sentAway: by.abroad.sentAway.of(0.00238285, 2019),
    exportsBilledIn: estimatedBy(method.billedFill),
    importsBilledIn: estimatedBy(method.billedFill),
    soldAtWorldPrice: by.abroad.soldAtWorldPrice.of(
      { food: 0.2789, fuel: 0.2433, metals: 0.0492 },
      2019,
      {
        at: words(
          'World Bank ',
          { food: 'TX.VAL.FOOD.ZS.UN', fuel: 'TX.VAL.FUEL.ZS.UN', metals: 'TX.VAL.MMTL.ZS.UN' },
          ' x TX.VAL.MRCH.CD.WT / BX.GSR.GNFS.CD, mean of 2017, 2018, 2019',
        ),
        note: 'Old: the country has not reported its trade since 2019.',
      },
    ),
    boughtAtWorldPrice: by.abroad.boughtAtWorldPrice.of(
      { food: 0.1312, fuel: 0.1964, metals: 0.0087 },
      2019,
      {
        at: words(
          'World Bank ',
          { food: 'TM.VAL.FOOD.ZS.UN', fuel: 'TM.VAL.FUEL.ZS.UN', metals: 'TM.VAL.MMTL.ZS.UN' },
          ' x TM.VAL.MRCH.CD.WT / BM.GSR.GNFS.CD, mean of 2017, 2018, 2019',
        ),
        note: 'Old: the country has not reported its trade since 2019.',
      },
    ),
    countryOwnsAbroad: by.abroad.countryOwnsAbroad.wbReserves.of({ reserves: 0.1399 }, 2023),
    rateOfOtherBanks: estimatedBy(method.policyRateAbroad),
    sellsMachines: estimatedBy(method.machineExportSplit),
    stateDebtAbroadIn: by.abroad.stateDebtAbroadIn.of(
      { other: 0.5242, EUR: 0.1823, USD: 0.2935 },
      2025,
      {
        note: words(
          'Long-term debt abroad of the state and public companies, and what the state ',
          {
            other:
              'guarantees. 43% is in yen. Debt in its own money, if any, is in here: the source has no line for it.',
            rest: 'guarantees.',
          },
        ),
      },
    ),
  },

  links: {
    sellsTo: table.links.sellsTo.MMR,
    ownsCompaniesIn: joined(
      by.links.ownsCompaniesIn.imfDip.of({ other: 33_490_000 }, 2025, {
        at: 'IMF DIP, reported by partners, INWD_D_NETLA_FALL_ALL, counterpart MMR, sum of 65 small pairs',
      }),
      by.links.ownsCompaniesIn.imfDipMeasured.of({ SGP: 530_600_000, THA: 134_500_000 }, 2025, {
        note: words('MMR does not report, so this is what ', {
          SGP: 'SGP reports. Many companies there only pass the money on to other countries.',
          THA: 'THA reports.',
        }),
      }),
    ),
  },

  // What the country makes

  economy: {
    gdp: by.economy.gdp.worldBank.of(84_501_873_570, 2025),
    gdpAtHomePrices: by.economy.gdpAtHomePrices.of(329_736_585_900, 2025),
    growth: by.economy.growth.of(-0.02011844758, 2025),
    usualGrowth: by.economy.usualGrowth.of(0.00851, 2031, {
      note: 'Middle of the last three years of the forecast: 1.2, 0.9, 0.9%',
    }),
    usualRiseOfPrices: by.economy.usualRiseOfPrices.of(0.078, 2031, {
      note: 'Middle of the last three years of the forecast: 7.8, 7.8, 7.8%',
    }),
    inflation: by.economy.inflation.of(0.08825066968, 2019),
    inflationExpected: by.economy.inflationExpected.of(0.114674, 2031, {
      note: 'Yearly projections: 2026 20.0%, 2027 16.0%, 2028 10.0%, 2029 7.8%, 2030 7.8%, 2031 7.8%',
    }),
    inflationByYear: joined(
      by.economy.inflationByYear.of({ '2026': 0.2 }, 2026, { note: note.inflationExpectedByYear }),
      by.economy.inflationByYear.of({ '2027': 0.16 }, 2027),
      by.economy.inflationByYear.of({ '2028': 0.1 }, 2028),
      by.economy.inflationByYear.of({ '2029': 0.078 }, 2029),
      by.economy.inflationByYear.of({ '2030': 0.078 }, 2030),
      by.economy.inflationByYear.of({ '2031': 0.078 }, 2031),
    ),
    householdsBuy: by.economy.householdsBuy.unSnaMainAggregates.of(0.552092, 2024, {
      note: 'All five parts from the same table and year. Investment is gross fixed capital formation; the parts leave out changes in inventories, so they add up to 100.4% of GDP. The UN fills years a country has not reported with its own estimates; the table does not say which.',
    }),
    investment: by.economy.investment.unSnaMainAggregates.of(0.276315, 2024, {
      note: 'All five parts from the same table and year. Investment is gross fixed capital formation; the parts leave out changes in inventories, so they add up to 100.4% of GDP. The UN fills years a country has not reported with its own estimates; the table does not say which.',
    }),
    stateBuys: by.economy.stateBuys.unSnaMainAggregates.of(0.177539, 2024, {
      note: 'All five parts from the same table and year. Investment is gross fixed capital formation; the parts leave out changes in inventories, so they add up to 100.4% of GDP. The UN fills years a country has not reported with its own estimates; the table does not say which.',
    }),
    exports: by.economy.exports.unSnaMainAggregates.of(0.261252, 2024, {
      note: 'All five parts from the same table and year. Investment is gross fixed capital formation; the parts leave out changes in inventories, so they add up to 100.4% of GDP. The UN fills years a country has not reported with its own estimates; the table does not say which.',
    }),
    imports: by.economy.imports.unSnaMainAggregates.of(0.263052, 2024, {
      note: 'All five parts from the same table and year. Investment is gross fixed capital formation; the parts leave out changes in inventories, so they add up to 100.4% of GDP. The UN fills years a country has not reported with its own estimates; the table does not say which.',
    }),
    goesToWorkers: by.economy.goesToWorkers.of(0.48667, 2025),
    capitalPerGdp: by.economy.capitalPerGdp.of(3.1908, 2023),
    wearOfCapital: by.economy.wearOfCapital.of(0.063, 2023),
    wearsOutWithoutHomes: estimatedBy(method.wearWithoutHomes),
    homes: estimatedBy(method.banksFill),
    wearOfHomes: estimatedBy(method.banksFill),
    resourceRents: by.economy.resourceRents.of(0.0868, 2021),
    slumpsLast: estimatedBy(method.slumpMonths),
    miningIsFuel: by.economy.miningIsFuel.of(0.729, 2024),
    miningIsTheStates: estimatedBy(method.miningStateShare),
  },

  industries: {
    valueAdded: withRest(
      by.industries.valueAdded.unAmaBranches.of({ agri: 0.22614, construction: 0.060615 }, 2024),
      estimatedBy(method.sectorUn),
    ),
    paysEmployees: estimatedBy(method.fillMedian),
    workForThemselves: withRest(
      table.industries.workForThemselves.MMR,
      estimatedBy(method.kindPayGroup),
    ),
    workers: estimatedBy(method.sectorSplitOwn, method.missingIndustryWorkers),
    soldToHouseholds: estimatedBy(method.fillMedian),
    soldAbroad: table.industries.soldAbroad.MMR,
    groups: estimatedBy(method.groupBySector, method.groupBySectorCluster),
    buildsFor: estimatedBy(method.constructionShareFill),
    capital: estimatedBy(method.capitalFill),
    /** Nobody publishes what its industries buy from each other, so it has the table of the world. */
    buysFrom: worldSupply,
  },

  companies: {
    debt: by.companies.debt.of(0.2625, 2020),
    bankLoans: estimatedBy(method.bankLoansCompaniesCredit),
    loanRate: estimatedBy(method.loanRateUsualGap),
    cash: estimatedBy(method.banksFill),
    profitsOwnedAbroad: estimatedBy(method.profitOwnedAbroadFill),
    profitsFromAbroad: estimatedBy(method.profitReceivedAbroadFill),
    machinesFromAbroad: estimatedBy(method.machineImportFill),
    pricePerProfit: estimatedBy(method.fillMedian),
    safeReturn: estimatedBy(method.safeReturn),
    ownersAskForRisk: by.companies.ownersAskForRisk.of(0.198, 2026),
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
      { alone: 0.4054, employees: 0.2259, employers: 0.06615, helping: 0.3025 },
      2020,
      { at: 'EMP_TEMP_SEX_STE_ECO_NB, BA:7009, ECO_AGGREGATE_AGR, 2020' },
    ),
  },

  // Households and homes

  households: {
    /** The survey asked what people spend. */
    surveyCounts: 'spending',
    income: by.households.income.of(
      {
        d1: 0.0376,
        d2: 0.0509,
        d3: 0.0604,
        d4: 0.0691,
        d5: 0.0783,
        d6: 0.0882,
        d7: 0.1,
        d8: 0.1161,
        d9: 0.1443,
        d10: 0.2552,
      },
      2017,
      {
        at: words('PIP pip endpoint, survey MLCS 2017, welfare_type=consumption; ', {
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
    inequality: by.households.inequality.of(0.307, 2017, {
      at: 'PIP pip endpoint, survey MLCS 2017, welfare_type=consumption; gini',
    }),
    wealth: estimatedBy(method.fillMedian),
    spend: by.households.spend.incomeSurveys.of(
      {
        d1: 0.0376,
        d2: 0.0509,
        d3: 0.0604,
        d4: 0.0691,
        d5: 0.0783,
        d6: 0.0882,
        d7: 0.1,
        d8: 0.1161,
        d9: 0.1443,
        d10: 0.2552,
      },
      2017,
      {
        at: words(
          'PIP pip endpoint, survey MLCS 2017, welfare_type=consumption; ',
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
    mortgagesUnpaid: estimatedBy(method.gapMedianPeers),
    eatOutCheaply: estimatedBy(method.eatingOutCheapFill),
    rent: estimatedBy(method.actualRentTotal),
    rentByIncome: estimatedBy(method.actualRentFilled),
    homes: estimatedBy(method.tenantsFilled),
    tenantsMove: estimatedBy(method.tenantsMovedFilled),
    runningRents: estimatedBy(method.rentRuleFilled),
    povertyLine: by.households.povertyLine.of(828.1, 2025, {
      at: 'PIP pip endpoint, year 2025, fill_gaps, column spl: 3.743 international dollars of 2021 a day',
      note: '3.74 a day in international dollars of 2021. The newest survey is of 2017, and the World Bank carries it on to 2025. What one person lives on, after taxes and help from the state; pay is before tax, and one pay often feeds a family.',
    }),
    belowPovertyLine: by.households.belowPovertyLine.of(0.2849, 2025, {
      note: note.belowPovertyLine2,
    }),
    livesAs: by.households.livesAs.of(
      {
        alone: 0.01382,
        couple_children: 0.4952,
        couple: 0.06436,
        parent_alone: 0.03233,
        wider: 0.3943,
      },
      2020,
      {
        at: words(
          'GED_TWAP_HHT_NB, BA:7009, ',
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
          alone: 0.9433,
          couple_children: 0.9739,
          couple: 0.9838,
          parent_alone: 0.9245,
          wider: 0.9509,
        },
        women: {
          alone: 0.9034,
          couple_children: 0.4459,
          couple: 0.4178,
          parent_alone: 0.7896,
          wider: 0.6069,
        },
      },
      2020,
      {
        at: words(
          'GED_PEPR_SEX_HHT_CHL_RT, BA:7009, ',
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
    online: by.households.online.of(0.4545, 2020),
    electricity: by.households.electricity.of(0.804, 2024),
  },

  homes: {
    tenure: by.homes.tenure.undataCensusHomes.of({ rent_market: 0.074 }, 2014),
  },

  baskets: {
    spending: estimatedBy(method.spendingShareFill),
    byIndustry: estimatedBy(method.spendingRatioFill),
    incomeFrom: estimatedBy(method.fillMedian),
  },

  // Crime

  crime: {
    murders: by.crime.murders.of(2.575, 2023),
    thefts: estimatedBy(method.gapMedianPeers),
  },
});
