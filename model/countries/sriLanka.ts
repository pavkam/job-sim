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

export const sriLanka = countryModel({
  name: 'Sri Lanka',
  code: 'LKA',
  region: 'Asia and the Pacific',
  incomeLevel: 'Upper-middle income',

  // Who lives there

  population: {
    size: by.population.size.of(21_756_000, 2025),
    ages: by.population.ages.of(
      { '0_14': 0.2170081535, '15_64': 0.6582447069, '65_plus': 0.1247471396 },
      2025,
    ),
    births: by.population.births.of(0.0101, 2024),
    boysPerGirl: by.population.boysPerGirl.of(1.044, 2024),
    girlsLostInFirstYear: by.population.girlsLostInFirstYear.of(0.0046, 2024),
    boysLostInFirstYear: by.population.boysLostInFirstYear.of(0.0057, 2024),
    yearsOfLife: by.population.yearsOfLife.of(77.672, 2024),
    middleAgeOfAdults: by.population.middleAgeOfAdults.of(44.4, 2026),
    yearsLeftAtMiddleAge: by.population.yearsLeftAtMiddleAge.of(35.3, 2026, {
      note: 'At the age of 44.4, if people of each age go on dying as often as now',
    }),
    deathsOfWorkingAge: estimatedBy(method.workingAgeDeathsFromAdultMortality),
    suicides: by.population.suicides.of(14.74, 2021),
    beliefs: by.population.beliefs.of(
      { other: 0.0005, buddhist: 0.702, christian: 0.074, hindu: 0.126, muslim: 0.097 },
      2012,
      {
        at: 'The World Factbook, edition of January 2026, south-asia/ce, People and Society: Religions',
        note: 'The Factbook lists: Buddhist (official) 70.2%, Hindu 12.6%, Muslim 9.7%, Roman Catholic 6.1%, other Christian 1.3%, other 0.05% (2012 est.). We add up the groups it names into seven.',
      },
    ),
    cameFrom: table.population.cameFrom.LKA,
    netMigration: by.population.netMigration.of(-0.00124, 2024),
  },

  // Work and pay

  work: {
    force: by.work.force.of(8_925_508, 2025),
    employed: by.work.employed.of(8_580_535, 2025),
    unemployed: by.work.unemployed.of(0.03865, 2025),
    outForAYear: by.work.outForAYear.of(0.277336, 2025, {
      at: 'UNE_TUNE_SEX_AGE_DUR_NB_A; sex=SEX_T; DUR_AGGREGATE_MGE12 / the sum of all durations given; survey BA:1359',
    }),
    findWorkInAMonth: estimatedBy(method.jobFindingFromLongTerm),
    takePart: by.work.takePart.of(0.49072, 2025),
    forTheState: by.work.forTheState.workSurveys.of(0.152163, 2025, {
      at: 'EMP_TEMP_SEX_AGE_INS_NB_A; sex=SEX_T; survey BA:1359',
    }),
    selfEmployed: by.work.selfEmployed.of(0.409452, 2025),
    informal: by.work.informal.of(0.64358, 2025, {
      at: 'EMP_NIFL_SEX_RT_A; sex=SEX_T; survey BA:1359',
    }),
    informalOutsideFarms: by.work.informalOutsideFarms.of(0.55359, 2025, {
      at: 'SDG_0831_SEX_ECO_RT_A; sex=SEX_T; classif1=ECO_SECTOR_NAG; survey BA:1359',
    }),
    averagePay: by.work.averagePay.of(2192.928, 2025, {
      at: 'EAR_EMTA_SEX_ECO_CUR_NB_A; ECO_SECTOR_TOTAL; CUR_TYPE_USD; survey BA:1359 (monthly average of employees times 12)',
    }),
    readyForAi: by.work.readyForAi.of(0.436, 2023),
    groups: estimatedBy(method.groupSplitOwn),
    payOfGroups: estimatedBy(method.payByGroup),
    payMedian: by.work.payMedian.of(0.8367, 2025, {
      at: 'EAR_EMTM_SEX_NB_A / EAR_EMTA_SEX_NB_A; SEX_T; survey BA:1359',
    }),
    bestPaidTenthFrom: estimatedBy(method.payTopTenth),
    paySpreadWithin: estimatedBy(method.paySpreadWithin),
    payOfTenths: by.work.payOfTenths.of(
      {
        d1: 0.00272,
        d2: 0.00795,
        d3: 0.01359,
        d4: 0.02201,
        d5: 0.03632,
        d6: 0.06329,
        d7: 0.105,
        d8: 0.1502,
        d9: 0.199,
        d10: 0.3999,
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
    agreementsCover: by.work.agreementsCover.ilostatAgreements.of(0.032, 2019, {
      at: 'ILR_CBCT_NOC_RT_A (FX:661), 2019',
    }),
    payWhereTheyCameFrom: estimatedBy(method.migrantsHome),
    workWhereTheyCameFrom: estimatedBy(method.migrantsHome),
  },

  jobs: {
    workers: withRest(
      joined(
        by.jobs.workers.of({ doctors: 0.002918 }, 2023),
        by.jobs.workers.of({ primary_teach: 0.012968 }, 2024, {
          at: 'SE.PRM.TCHR 2024 + SE.PRE.TCHR 2018 Teachers in primary and pre-primary education (number, World Bank WDI from UNESCO)',
          note: 'The newest count of each, from two different years: 75,818 primary teachers in 2024 and 35,455 pre-primary teachers in 2018, divided by all workers. The year of this record is the newer one. Teaching assistants and private-school teachers are counted differently between countries.',
        }),
      ),
      estimatedBy(method.occupationSplitOwn, method.detailPublishedNurses, method.detailSplitUs),
    ),
    pay: estimatedBy(method.payByOccupationUsSpread, method.healthPayRelation),
    hours: withRest(table.jobs.hours.LKA, estimatedBy(method.hoursOfGroup)),
    byIsco: by.jobs.byIsco.of(
      {
        '1': 371_773,
        '2': 658_862,
        '3': 759_847,
        '4': 310_461,
        '5': 1_083_542,
        '7': 1_194_746,
        '8': 876_092,
        '96': 3_325_211,
      },
      2025,
    ),
    informalByIsco: by.jobs.informalByIsco.of(
      {
        '1': 0.1063,
        '2': 0.1294,
        '3': 0.1443,
        '4': 0.2028,
        '5': 0.5375,
        '7': 0.7807,
        '8': 0.4529,
        '9': 0.7803,
      },
      2025,
      {
        at: 'EES_TEES_SEX_IFL_OCU_NB_A, LKA, BA:1359, both sexes, informal over all, ISCO-08 major groups',
      },
    ),
    stateByIsic: table.jobs.stateByIsic.LKA,
    byIsic: table.jobs.byIsic.LKA,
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
    severance: by.jobLoss.severance.of({ y1: 2.5, y5: 12.5, y10: 22.5 }, 2019, {
      at: words(
        'Panel 2003-2019, EW2020, Sri Lanka, Severance pay for redundancy dismissal, ',
        {
          y1: '1 year of tenure: 10.83',
          y5: '5 years of tenure: 54.17',
          y10: '10 years of tenure: 97.5',
        },
        ' weeks',
      ),
    }),
    temporary: by.jobLoss.temporary.ilostatContracts.of(0.5294, 2025, {
      at: 'EES_TEES_SEX_IND_JBC_NB_A, survey BA:1359, 2025: 2588.617 with an end date, 2300.802 without, thousand',
    }),
    temporaryByGroup: estimatedBy(method.temporaryByBranch),
    temporaryLasts: estimatedBy(method.fillMedian),
    shortTimeMonths: estimatedBy(method.lawNotRead),
  },

  leavingWork: {
    pensionAge: estimatedBy(method.pensionAgeFill),
    pension: estimatedBy(method.fillMedian),
    pensionReaches: by.leavingWork.pensionReaches.of(0.311, 2021),
    disabilityReaches: by.leavingWork.disabilityReaches.of(0.178, 2021),
    retireEarly: estimatedBy(method.earlyExitAgeMix),
    retireEarlyYears: estimatedBy(method.earlyExitYears),
    leaveIll: estimatedBy(method.earlyExitAgeMix),
    leaveIllYears: estimatedBy(method.earlyExitYears),
  },

  // The state

  state: {
    income: by.state.income.oecdTaxes.of(0.151755, 2025, {
      at: 'OECD Global Revenue Statistics (DF_RSGLOBAL), sector S1311, 2024, 12.40% of GDP; over IMF WoRLD revenue G1 2024 (13.68% of GDP): 90.6% of the state income; times the state income of the WEO, 16.75% of GDP (2025)',
      note: note.taxRevenue2,
    }),
    spends: by.state.spends.imfOutlook.of(0.19023678, 2025),
    onWelfare: estimatedBy(method.fillMedian),
    onUnemployment: estimatedBy(method.unemploymentSpending),
    onHealth: by.state.onHealth.of(0.0123655903, 2023),
    onPolice: estimatedBy(method.fillMedian),
    onPrisons: estimatedBy(method.fillMedian),
    balance: by.state.balance.imfOutlook.of(-0.02274333, 2025),
    debt: by.state.debt.imfOutlook.of(0.96799247, 2025),
    debtHeldAbroad: by.state.debtHeldAbroad.wbQpsd.of(0.389822, 2026, {
      at: 'World Bank Quarterly Public Sector Debt, DP.DOD.DECX.CR.CG.CD / (DP.DOD.DECX.CR.CG.CD + DP.DOD.DECD.CR.CG.CD), central government, 2026Q2',
      note: note.publicDebtHeldAbroad2,
    }),
    interestPaid: by.state.interestPaid.worldBank.of(0.081137, 2023, {
      note: "Interest paid by the central government, 8.9% of GDP over all gross debt. Taken because it is higher than the IMF's bill after interest received (7.89% in 2025), which hides what debt costs where the state earns interest itself. What regions and towns pay is not in it",
    }),
    yearsUntilRepaid: estimatedBy(method.fillMedian),
    trusted: estimatedBy(method.gapMedianPeers),
    stateOwesTo: estimatedBy(method.debtHoldersFill),
    invests: estimatedBy(method.fillMedian),
    stateOwesIn: by.state.stateOwesIn.wbPublicDebtCurrency.of(
      { other: 0.42304, own: 0.57696 },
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
    budgetRule: by.state.budgetRule.imfFiscalRulesWb.of({ unread: 1 }, 2021, {
      at: 'LU_Fiscal_Rules_Thru_2022.dta, srilanka, 2021',
    }),
  },

  taxation: normalTaxation.adjusted({
    brings: by.taxation.brings.oecdTaxes.of(
      {
        other: 0.00776045,
        consumption: 0.0890686,
        income: 0.0114593,
        profit: 0.0239169,
        property: 0,
        social: 0,
        trade: 0.0195502,
      },
      2025,
      {
        at: words(
          'OECD Global Revenue Statistics (DF_RSGLOBAL), sector S1311, 2024, 12.40% of GDP; this kind is ',
          {
            other: '5.1%',
            consumption: '58.7%',
            income: '7.6%',
            profit: '15.8%',
            trade: '12.9%',
            rest: '0.0%',
          },
          ' of the taxes, applied to tax_revenue',
        ),
      },
    ),
  }),

  // Money and banks

  currency: floatingCurrency({
    name: 'Sri Lankan rupee',
    bank: {
      rate: measured(
        share(0.09),
        from.cbCbslSrilanka.at(
          'Central Bank of Sri Lanka, Monetary Policy Review No. 6 of 2026: Overnight Policy Rate, 2026-11-20',
          2026,
        ),
      ),
      target: measured(
        share(0.05),
        from.cbTargetLka.at(
          'Central bank page: "maintain quarterly headline inflation rate at 5% Accountability margin: A margin of ±2 percentage points"',
          2026,
          'Band 3% to 7%. Colombo CPI, quarterly average of year-on-year rates. Agreement of 1 October 2026, for three years. The margin is for accountability.',
        ),
      ),
    },
    seen: from.imfAr2026.at(
      'Appendix II.9, pp. 19-23: Sri Lanka, row "Crawl-like arrangement", column "Inflation-targeting framework"',
      2026,
      note.monetaryRegime,
    ),
  }),

  money: {
    arrangement: by.money.arrangement.of({ crawl_like: 1 }, 2026, {
      at: 'Appendix II.9, pp. 19-23: Sri Lanka, row "Crawl-like arrangement", column "Inflation-targeting framework"',
    }),
    steeredAgainst: by.money.steeredAgainst.of({ USD: 1 }, 2026),
    loansFollowTheRate: estimatedBy(method.loanRateFollows),
    inflationThisYear: by.money.inflationThisYear.of(0.05273, 2026, {
      note: 'From December to December: 6.5%',
    }),
    targetSince: measured(
      calendarYear(2023),
      from.aimCbsl.at(
        '"the enactment of the Central Bank of Sri Lanka Act in September 2023 was a milestone achievement, enabling the formal recognition of Flexible Inflation Targeting"',
        2023,
        'Some papers of the bank count from 2020',
      ),
    ),
  },

  banks: {
    capital: by.banks.capital.of(0.0692, 2025),
    capitalForRisk: by.banks.capitalForRisk.of(0.1651, 2020),
    badLoans: by.banks.badLoans.of(0.09872198558, 2025),
    officeLoans: estimatedBy(method.officeLoansFromBankCredit),
    officesEmpty: estimatedBy(method.officeVacancyNatural),
    countryOwesBanksAbroad: by.banks.countryOwesBanksAbroad.of(8_786_000_000, 2025, {
      at: 'WS_LBS_D_PUB, 2025-Q4, stocks, claims, loans and deposits (G), all reporting countries (5A), counterparty LK',
    }),
    countryOwesAbroadWithinAYear: by.banks.countryOwesAbroadWithinAYear.wbQeds.of(0.05101, 2025),
  },

  // Trade, and what is owned abroad

  abroad: {
    inWhatHouseholdsBuy: estimatedBy(method.fillMedian),
    fuel: by.abroad.fuel.of(-0.0306, 2025, {
      note: 'Exports of fuel 0.5% of GDP, imports 3.5%. Positive: the country loses when the price falls.',
    }),
    metals: by.abroad.metals.of(-0.0027, 2025, { note: note.netMetalExportsGdp3 }),
    food: by.abroad.food.of(0.0068, 2025, {
      note: 'Exports of food 3.6% of GDP, imports 2.9%. Positive: the country loses when the price falls.',
    }),
    visitorsSpend: by.abroad.visitorsSpend.of(0.0295817, 2025),
    travellersSpend: by.abroad.travellersSpend.of(0.00761419, 2025),
    sentHome: by.abroad.sentHome.of(0.0763208, 2025),
    sentAway: by.abroad.sentAway.of(0.00145828, 2025),
    exportsBilledIn: estimatedBy(method.billedFill),
    importsBilledIn: estimatedBy(method.billedFill),
    soldAtWorldPrice: by.abroad.soldAtWorldPrice.of(
      { food: 0.1815, fuel: 0.0228, metals: 0.0038 },
      2025,
    ),
    boughtAtWorldPrice: by.abroad.boughtAtWorldPrice.of(
      { food: 0.1309, fuel: 0.1844, metals: 0.0134 },
      2025,
    ),
    countryOwnsAbroad: by.abroad.countryOwnsAbroad.imfIipKinds.of(
      { all: 0.1476, bonds: 0.0008693, direct: 0.01651, loans: 0.06743, reserves: 0.06282 },
      2025,
      {
        at: words(
          'IMF IIP, LKA, A_P, ',
          { all: 'IIP,', bonds: 'P_F3_MV,', direct: 'D,', loans: 'O,', reserves: 'R,' },
          ' US dollars, 2025',
        ),
      },
    ),
    countryOwesAbroad: by.abroad.countryOwesAbroad.of(
      { all: 0.6154, bonds: 0.07515, direct: 0.1674, loans: 0.3625, shares: 0.01025 },
      2025,
      {
        at: words(
          'IMF IIP, LKA, L_P, ',
          { all: 'IIP,', bonds: 'P_F3_MV,', direct: 'D,', loans: 'O,', shares: 'P_F5_MV,' },
          ' US dollars, 2025',
        ),
      },
    ),
    earns: by.abroad.earns.of(
      { all: 0.003218, direct: 0.0007125, loans: 0.001144, reserves: 0.001361 },
      2025,
      {
        at: words(
          'IMF BOP, LKA, CD_T, ',
          { all: '_T_F_D4P,', direct: 'D_F_D4P,', loans: 'O_F_D4P,', reserves: 'R_F_D4P,' },
          ' US dollars, 2025',
        ),
      },
    ),
    pays: by.abroad.pays.of(
      { all: 0.02377, bonds: 0.003659, direct: 0.01044, loans: 0.009201, shares: 0.000464 },
      2025,
    ),
    rateOfOtherBanks: estimatedBy(method.policyRateAbroad),
    stateDebtAbroadIn: by.abroad.stateDebtAbroadIn.of(
      { other: 0.1755, EUR: 0.03678, USD: 0.7877 },
      2025,
      {
        note: words(
          'Long-term debt abroad of the state and public companies, and what the state ',
          {
            other:
              'guarantees. 6% is in yen. Debt in its own money, if any, is in here: the source has no line for it.',
            rest: 'guarantees.',
          },
        ),
      },
    ),
    countryOwnsAbroadIn: estimatedBy(method.currencySharesFilled),
    countryOwesAbroadIn: estimatedBy(method.currencySharesFilled),
    agreements: by.abroad.agreements.wtoRta.of(
      {
        apta: 1976,
        gstp: 1989,
        india_sri_lanka: 2000,
        pakistan_sri_lanka: 2005,
        safta: 2006,
        sapta: 1995,
      },
      2026,
      {
        at: words(
          'Export of all agreements, sheet 1, RTA ID ',
          {
            apta: '140,',
            gstp: '146,',
            india_sri_lanka: '72,',
            pakistan_sri_lanka: '561,',
            safta: '188,',
            sapta: '124,',
          },
          ' columns Current signatories, Type and Entry into Force',
        ),
        note: {
          apta: 'Asia Pacific Trade Agreement (APTA): lower customs on some goods.',
          gstp: 'Global System of Trade Preferences among Developing Countries (GSTP): lower customs on some goods.',
          india_sri_lanka: 'India - Sri Lanka: free trade in goods.',
          pakistan_sri_lanka: 'Pakistan - Sri Lanka: free trade in goods.',
          safta: 'South Asian Free Trade Agreement (SAFTA): free trade in goods.',
          sapta: 'South Asian Preferential Trade Arrangement (SAPTA): lower customs on some goods.',
        },
      },
    ),
  },

  links: {
    sellsTo: table.links.sellsTo.LKA,
    ownsCompaniesIn: joined(
      by.links.ownsCompaniesIn.imfDip.of({ other: 894_600_000 }, 2025, {
        note: 'All pairs come to 1.8 billion dollars, and the total of direct investment abroad in the record by kind to 1.8 billion dollars (2025), a difference of 0 billion dollars. Two things make that total larger: it leaves in the loans that companies abroad gave to their owners here, which this table takes off, and some countries value companies there at market prices and here by the books, as the USA does.',
      }),
      by.links.ownsCompaniesIn.imfDipMeasured.of(
        {
          BGD: 132_800_000,
          HKG: 109_700_000,
          IND: 209_000_000,
          MYS: 142_000_000,
          SGP: 337_000_000,
        },
        2025,
        {
          at: 'IMF DIP, LKA, reported, OTWD_D_NETAL_FALL_ALL, counterpart {cell}, 2025',
          note: words('', {
            'HKG SGP': 'Many companies there only pass the money on to other countries.',
            rest: '',
          }),
        },
      ),
    ),
  },

  // What the country makes

  economy: {
    gdp: by.economy.gdp.worldBank.of(108_825_231_800, 2025),
    gdpAtHomePrices: by.economy.gdpAtHomePrices.of(371_266_789_700, 2025),
    growth: by.economy.growth.of(0.04953433912, 2025),
    usualGrowth: by.economy.usualGrowth.of(0.03506, 2031, { note: note.trendGrowthReal4 }),
    usualRiseOfPrices: by.economy.usualRiseOfPrices.of(0.05036, 2031, {
      note: 'Middle of the last three years of the forecast: 5.0, 5.0, 5.0%',
    }),
    inflation: by.economy.inflation.of(-0.0476386037, 2025),
    inflationExpected: by.economy.inflationExpected.of(0.0513317, 2031, {
      note: 'Yearly projections: 2026 5.3%, 2027 5.4%, 2028 5.0%, 2029 5.0%, 2030 5.0%, 2031 5.0%',
    }),
    inflationByYear: joined(
      by.economy.inflationByYear.of({ '2026': 0.052732 }, 2026, {
        note: note.inflationExpectedByYear,
      }),
      by.economy.inflationByYear.of({ '2027': 0.053752 }, 2027),
      by.economy.inflationByYear.of({ '2028': 0.050498 }, 2028),
      by.economy.inflationByYear.of({ '2029': 0.05041 }, 2029),
      by.economy.inflationByYear.of({ '2030': 0.050249 }, 2030),
      by.economy.inflationByYear.of({ '2031': 0.050355 }, 2031),
    ),
    householdsBuy: by.economy.householdsBuy.worldBank.of(0.6748622416, 2025),
    investment: by.economy.investment.worldBank.of(0.2077259192, 2025),
    stateBuys: by.economy.stateBuys.worldBank.of(0.06742618362, 2025),
    exports: by.economy.exports.worldBank.of(0.1896737961, 2025),
    imports: by.economy.imports.worldBank.of(0.2284162304, 2025),
    goesToWorkers: by.economy.goesToWorkers.of(0.28146, 2025, { note: note.labourShare }),
    capitalPerGdp: by.economy.capitalPerGdp.of(3.737, 2023),
    wearOfCapital: by.economy.wearOfCapital.of(0.0635, 2023),
    wearsOutWithoutHomes: estimatedBy(method.wearWithoutHomes),
    homes: estimatedBy(method.banksFill),
    wearOfHomes: estimatedBy(method.banksFill),
    resourceRents: by.economy.resourceRents.of(0.0008, 2021),
    slumpsLast: estimatedBy(method.slumpMonths),
    miningIsFuel: estimatedBy(method.miningFuelShareRents),
    miningIsTheStates: estimatedBy(method.miningStateShareFill),
  },

  industries: {
    valueAdded: withRest(
      by.industries.valueAdded.undataAccounts.of(
        {
          agri: 0.083625,
          mining: 0.015475,
          utilities: 0.010537,
          construction: 0.057231,
          info_comms: 0.02414,
          real_estate: 0.038006,
          admin_support: 0.0051981,
          public_admin: 0.037063,
          education: 0.018023,
        },
        2025,
      ),
      estimatedBy(method.foodFactories, method.sectorAccounts),
    ),
    paysEmployees: withRest(
      by.industries.paysEmployees.of(
        {
          agri: 0.2233,
          mining: 0.2863,
          construction: 0.1996,
          info_comms: 0.5082,
          real_estate: 0.0442,
          admin_support: 0.3866,
          public_admin: 0.8987,
          education: 0.6812,
          arts_sport: 0.3709,
          personal_household: 0.257,
        },
        2024,
      ),
      estimatedBy(method.kindPayGroup),
    ),
    workForThemselves: table.industries.workForThemselves.LKA,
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
    debt: by.companies.debt.of(0.4397, 2019),
    bankLoans: estimatedBy(method.banksFill),
    loanRate: by.companies.loanRate.wbLendingRate.of(0.1124, 2019),
    cash: estimatedBy(method.banksFill),
    profitsOwnedAbroad: by.companies.profitsOwnedAbroad.of(0.0122, 2023, {
      at: 'IMF BOP, debit: D_F5_D4S (direct investment income on equity, with reinvested earnings) + P_F5_D4S (portfolio equity income), 2021, 2022, 2023, 0.0088 of GDP (World Bank NY.GDP.MKTP.CD); over GDP times one minus the labour share (0.7185 of GDP)',
    }),
    profitsFromAbroad: by.companies.profitsFromAbroad.of(0.0002, 2023, {
      at: 'IMF BOP, credit (CD_T): D_F5_D4S (direct investment income on equity, with reinvested earnings), 2021, 2022, 2023, over World Bank NY.GDP.MKTP.CD of the same years',
      note: note.profitReceivedAbroad,
    }),
    machinesFromAbroad: estimatedBy(method.machineImportFill),
    marketValue: by.companies.marketValue.of(0.239953, 2025),
    pricePerProfit: by.companies.pricePerProfit.of(13.96, 2026, {
      note: 'Median of the trailing price-to-earnings ratios of 208 listed companies; a median of companies, not the price of the whole market over its profits',
    }),
    safeReturn: estimatedBy(method.safeReturn),
    ownersAskForRisk: by.companies.ownersAskForRisk.of(0.198, 2026),
    lendersAskForRisk: estimatedBy(method.lendersAskRisk),
    lostToCrime: estimatedBy(method.gapMedianPeers),
    theftInsured: estimatedBy(method.gapMedianPeers),
    capital: estimatedBy(method.capitalFill),
    borrowed: estimatedBy(method.fillMedian),
    profitTax: by.companies.profitTax.of(0.3, 2026),
    newCapitalTax: estimatedBy(method.newCapitalTaxFill),
    employersCloseBySize: estimatedBy(method.largeClosingElsewhere),
    staffInClosingBySize: estimatedBy(method.largeClosingElsewhere),
  },

  farms: {
    capitalPerWorker: estimatedBy(method.farmCapital),
    workers: by.farms.workers.of(
      { alone: 0.5189, employees: 0.3619, employers: 0.01522, helping: 0.104 },
      2025,
      { at: 'EMP_TEMP_SEX_STE_ECO_NB, BA:1359, ECO_AGGREGATE_AGR, 2025' },
    ),
  },

  // Households and homes

  households: {
    /** The survey asked what people spend. */
    surveyCounts: 'spending',
    income: by.households.income.of(
      {
        d1: 0.0311,
        d2: 0.0428,
        d3: 0.0514,
        d4: 0.0599,
        d5: 0.0695,
        d6: 0.0805,
        d7: 0.0942,
        d8: 0.1138,
        d9: 0.1484,
        d10: 0.3084,
      },
      2019,
      {
        at: words('PIP pip endpoint, survey HIES 2019, welfare_type=consumption; ', {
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
    inequality: by.households.inequality.of(0.3766, 2019, {
      at: 'PIP pip endpoint, survey HIES 2019, welfare_type=consumption; gini',
    }),
    wealth: estimatedBy(method.fillMedian),
    spend: by.households.spend.incomeSurveys.of(
      {
        d1: 0.0311,
        d2: 0.0428,
        d3: 0.0514,
        d4: 0.0599,
        d5: 0.0695,
        d6: 0.0805,
        d7: 0.0942,
        d8: 0.1138,
        d9: 0.1484,
        d10: 0.3084,
      },
      2019,
      {
        at: words(
          'PIP pip endpoint, survey HIES 2019, welfare_type=consumption; ',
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
    povertyLine: by.households.povertyLine.of(632.3, 2025, {
      at: 'PIP pip endpoint, year 2025, fill_gaps, column spl: 5.207 international dollars of 2021 a day',
      note: '5.21 a day in international dollars of 2021. The newest survey is of 2019, and the World Bank carries it on to 2025. What one person lives on, after taxes and help from the state; pay is before tax, and one pay often feeds a family.',
    }),
    belowPovertyLine: by.households.belowPovertyLine.of(0.2299, 2025, {
      note: note.belowPovertyLine4,
    }),
    livesAs: by.households.livesAs.of(
      {
        alone: 0.1003,
        couple_children: 0.4583,
        couple: 0.09589,
        parent_alone: 0.0578,
        wider: 0.2877,
      },
      2024,
      {
        at: words(
          'GED_TWAP_HHT_NB, BA:1359, ',
          {
            alone: 'HHT_AGGREGATE_O,',
            couple_children: 'HHT_AGGREGATE_K,',
            couple: 'HHT_AGGREGATE_C,',
            parent_alone: 'HHT_AGGREGATE_L,',
            wider: 'HHT_AGGREGATE_E,',
          },
          ' 2024',
        ),
      },
    ),
    atWorkByHousehold: by.households.atWorkByHousehold.of(
      {
        men: {
          alone: 0.9478,
          couple_children: 0.9573,
          couple: 0.9525,
          parent_alone: 0.8464,
          wider: 0.9182,
        },
        women: {
          alone: 0.4559,
          couple_children: 0.3662,
          couple: 0.3785,
          parent_alone: 0.4596,
          wider: 0.4253,
        },
      },
      2024,
      {
        at: words(
          'GED_PEPR_SEX_HHT_CHL_RT, BA:1359, ',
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
          ' 2024',
        ),
      },
    ),
    otherEarner: estimatedBy(method.otherEarner),
    online: by.households.online.of(0.499, 2024),
    electricity: by.households.electricity.of(1, 2024),
  },

  homes: {
    tenure: by.homes.tenure.undataCensusHomes.of({ rent_market: 0.085 }, 2012),
  },

  baskets: {
    spending: estimatedBy(method.spendingShareFill),
    byIndustry: estimatedBy(method.spendingRatioFill),
    incomeFrom: estimatedBy(method.fillMedian),
  },

  // Crime

  crime: {
    murders: by.crime.murders.of(3.311, 2019),
    thefts: estimatedBy(method.gapMedianPeers),
  },
});
