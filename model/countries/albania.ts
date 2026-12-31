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

export const albania = countryModel({
  name: 'Albania',
  code: 'ALB',
  region: 'Europe and Central Asia',
  incomeLevel: 'Upper-middle income',

  // Who lives there

  population: {
    size: by.population.size.of(2_349_622, 2025),
    ages: by.population.ages.of(
      { '0_14': 0.1660619717, '15_64': 0.6577169645, '65_plus': 0.1762210638 },
      2025,
    ),
    yearsOfLife: by.population.yearsOfLife.of(79.776, 2024),
    middleAgeOfAdults: by.population.middleAgeOfAdults.of(46.9, 2026),
    yearsLeftAtMiddleAge: by.population.yearsLeftAtMiddleAge.of(35.1, 2026, {
      note: 'At the age of 46.9, if people of each age go on dying as often as now',
    }),
    deathsOfWorkingAge: estimatedBy(method.workingAgeDeathsFromAdultMortality),
    suicides: by.population.suicides.of(2.75, 2021),
    beliefs: by.population.beliefs.of(
      { other: 0.24, christian: 0.168, muslim: 0.567, unaffiliated: 0.025 },
      2011,
      {
        at: 'The World Factbook, edition of January 2026, europe/al, People and Society: Religions',
        note: 'The Factbook lists: Muslim 56.7%, Roman Catholic 10%, Orthodox 6.8%, atheist 2.5%, Bektashi (a Sufi order) 2.1%, other 5.7%, unspecified 16.2% (2011 est.). We add up the groups it names into seven.',
      },
    ),
    cameFrom: by.population.cameFrom.of(
      { CAN: 0.0174, GRC: 0.6073, ITA: 0.1709, MKD: 0.0102, TUR: 0.0376, USA: 0.0456 },
      2024,
    ),
    netMigration: by.population.netMigration.of(-0.00779, 2024),
  },

  // Work and pay

  work: {
    force: by.work.force.of(1_447_444, 2025),
    employed: by.work.employed.of(1_325_369, 2025),
    unemployed: by.work.unemployed.of(0.084338, 2025),
    outForAYear: by.work.outForAYear.of(0.76634, 2024, {
      at: 'UNE_TUNE_SEX_AGE_DUR_NB_A; sex=SEX_T; DUR_AGGREGATE_MGE12 / the sum of all durations given; survey BA:480',
    }),
    findWorkInAMonth: estimatedBy(method.jobFindingFromLongTerm),
    takePart: by.work.takePart.of(0.62626, 2025),
    forTheState: by.work.forTheState.workSurveys.of(0.151333, 2024, {
      at: 'EMP_TEMP_SEX_AGE_INS_NB_A; sex=SEX_T; survey BA:480',
    }),
    selfEmployed: by.work.selfEmployed.of(0.54295, 2025),
    informal: estimatedBy(method.fillClusterMedian),
    averagePay: by.work.averagePay.of(6570.816, 2022),
    readyForAi: by.work.readyForAi.of(0.527, 2023),
    groups: estimatedBy(method.groupSplitOwn),
    payOfGroups: estimatedBy(method.payByGroup),
    payMedian: estimatedBy(method.payFromTenths),
    bestPaidTenthFrom: estimatedBy(method.payFromTenths),
    paySpreadWithin: estimatedBy(method.paySpreadWithin),
    payOfTenths: by.work.payOfTenths.of(
      {
        d1: 0.01478,
        d2: 0.02662,
        d3: 0.03858,
        d4: 0.05383,
        d5: 0.07645,
        d6: 0.09969,
        d7: 0.1279,
        d8: 0.1536,
        d9: 0.1816,
        d10: 0.2269,
      },
      2025,
    ),
    bornAbroad: by.work.bornAbroad.of(0.0017, 2024, {
      at: 'ILOSTAT EMP_TEMP_SEX_OCU_CBR_NB_A, 2024, survey BA:480, OCU_ISCO08_TOTAL, CBR_BIR_FOREIGN / CBR_BIR_TOTAL',
    }),
    withoutCitizenship: by.work.withoutCitizenship.of(0.0033, 2024, {
      at: 'ILOSTAT EMP_TEMP_SEX_OCU_CCT_NB_A, 2024, survey BA:480, OCU_ISCO08_TOTAL, CCT_CIT_NONCIT / CCT_CIT_TOTAL',
    }),
    bornAbroadByGroup: estimatedBy(method.migrantsByGroup),
    withoutCitizenshipByGroup: estimatedBy(method.migrantsByGroup),
    ageWithoutCitizenship: estimatedBy(method.noncitizenAge),
    lowestPay: estimatedBy(method.minimumFromAverage),
    fullTimeHours: estimatedBy(method.fullTimeHoursByBands),
    agreementsCover: by.work.agreementsCover.ilostatAgreements.of(0.511, 2018),
    workplaces: by.work.workplaces.eurostatCompanySize.of(
      { large: 0.5182, middle: 0.275, small: 0.2068 },
      2024,
    ),
    payWhereTheyCameFrom: estimatedBy(method.migrantsHome),
    workWhereTheyCameFrom: estimatedBy(method.migrantsHome),
  },

  jobs: {
    workers: withRest(
      joined(
        by.jobs.workers.of({ doctors: 0.003585 }, 2020),
        by.jobs.workers.of({ primary_teach: 0.010681 }, 2024, {
          at: 'SE.PRM.TCHR 2024 + SE.PRE.TCHR 2019 Teachers in primary and pre-primary education (number, World Bank WDI from UNESCO)',
          note: 'The newest count of each, from two different years: 9,336 primary teachers in 2024 and 4,820 pre-primary teachers in 2019, divided by all workers. The year of this record is the newer one. Teaching assistants and private-school teachers are counted differently between countries.',
        }),
      ),
      estimatedBy(method.occupationSplitOwn, method.detailPublishedNurses, method.detailSplitUs),
    ),
    pay: estimatedBy(method.payByOccupationUsSpread, method.healthPayRelation),
    hours: withRest(table.jobs.hours.ALB, estimatedBy(method.hoursOfGroup)),
    byIsco: by.jobs.byIsco.of(
      {
        '1': 53_836,
        '2': 163_523,
        '3': 59_778,
        '4': 22_625,
        '5': 219_754,
        '7': 142_841,
        '8': 107_132,
        '96': 555_880,
      },
      2025,
    ),
    stateByIsic: table.jobs.stateByIsic.ALB,
    byIsic: table.jobs.byIsic.ALB,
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
    benefitReaches: by.jobLoss.benefitReaches.of(0.026, 2021, {
      note: 'Only a pandemic year (2021) is published, when many countries paid people they normally do not: probably higher than in a normal year',
    }),
    assistance: estimatedBy(method.assistancePoorestPeers),
    assistanceReaches: estimatedBy(method.assistanceCoverage),
    haveARight: estimatedBy(method.benefitRightAfterJobLoss),
    notice: by.jobLoss.notice.of({ y1: 1, y5: 3, y10: 3 }, 2019, {
      at: words(
        'Panel 2003-2019, EW2020, Albania, Notice period for redundancy dismissal, ',
        {
          y1: '1 year of tenure: 4.33',
          y5: '5 years of tenure: 13',
          y10: '10 years of tenure: 13',
        },
        ' weeks',
      ),
    }),
    severance: by.jobLoss.severance.of({ y1: 0, y5: 2.473, y10: 4.945 }, 2019, {
      at: words(
        'Panel 2003-2019, EW2020, Albania, Severance pay for redundancy dismissal, ',
        {
          y1: '1 year of tenure: 0',
          y5: '5 years of tenure: 10.71',
          y10: '10 years of tenure: 21.43',
        },
        ' weeks',
      ),
    }),
    temporary: by.jobLoss.temporary.ilostatContracts.of(0.0485, 2024, {
      at: 'EES_TEES_SEX_IND_JBC_NB_A, survey BA:480, 2024: 26.055 with an end date, 510.95 without, thousand',
    }),
    temporaryByGroup: estimatedBy(method.temporaryByBranch),
    temporaryLasts: estimatedBy(method.fillMedian),
    shortTimeMonths: estimatedBy(method.lawNotRead),
  },

  leavingWork: {
    pensionAge: estimatedBy(method.pensionAgeFill),
    pension: estimatedBy(method.fillMedian),
    pensionReaches: by.leavingWork.pensionReaches.of(0.965, 2021),
    disabilityReaches: by.leavingWork.disabilityReaches.of(1, 2021),
    retireEarly: estimatedBy(method.earlyExitAgeMix),
    retireEarlyYears: estimatedBy(method.earlyExitYears),
    leaveIll: estimatedBy(method.earlyExitAgeMix),
    leaveIllYears: estimatedBy(method.earlyExitYears),
  },

  // The state

  state: {
    income: by.state.income.imfWorld.of(0.264269, 2025, {
      at: 'IMF WoRLD, sector S13, 2024: taxes G11 + social security contributions G121, 26.17% of GDP; over IMF WoRLD revenue G1 2024 (28.21% of GDP): 92.8% of the state income; times the state income of the WEO, 28.49% of GDP (2025)',
      note: note.taxRevenue3,
    }),
    spends: by.state.spends.imfOutlook.of(0.30269829, 2025),
    onWelfare: by.state.onWelfare.of(0.0904679, 2025),
    onUnemployment: by.state.onUnemployment.imfStateBooks.of(0.00095267, 2025),
    onHealth: by.state.onHealth.of(0.0349766994, 2023),
    onPolice: by.state.onPolice.of(0.010962, 2025),
    onPrisons: by.state.onPrisons.of(0.00344149, 2025),
    balance: by.state.balance.imfOutlook.of(-0.01778002, 2025),
    debt: by.state.debt.imfOutlook.of(0.53756984, 2025),
    debtHeldAbroad: by.state.debtHeldAbroad.wbQpsd.of(0.346932, 2026),
    interestPaid: by.state.interestPaid.worldBank.of(0.038673, 2025, {
      note: "Interest paid by the central government, 2.1% of GDP over all gross debt. Taken because it is higher than the IMF's bill after interest received (3.84% in 2025), which hides what debt costs where the state earns interest itself. What regions and towns pay is not in it",
    }),
    yearsUntilRepaid: estimatedBy(method.fillMedian),
    trusted: estimatedBy(method.gapMedianPeers),
    stateOwesTo: by.state.stateOwesTo.imfMfs.of(
      { abroad: 0.3469, banks: 0.4394, central_bank: 0.04145, funds: 0.04921, others: 0.123 },
      2025,
    ),
    invests: estimatedBy(method.fillMedian),
    stateOwesIn: by.state.stateOwesIn.wbPublicDebtCurrency.of(
      { other: 0.42985, own: 0.57015 },
      2026,
    ),
  },

  taxation: normalTaxation.adjusted({
    brings: by.taxation.brings.imfWorld.of(
      {
        other: 0.0317575,
        consumption: 0.11158,
        income: 0.0258468,
        profit: 0.0239537,
        property: 0.00273199,
        social: 0.0647993,
        trade: 0.00359904,
      },
      2025,
      {
        at: words(
          'IMF WoRLD, sector S13, 2024: taxes G11 + social security contributions G121, 26.17% of GDP; this kind is ',
          {
            other: '12.0%',
            consumption: '42.2%',
            income: '9.8%',
            profit: '9.1%',
            property: '1.0%',
            social: '24.5%',
            trade: '1.4%',
          },
          ' of the taxes, applied to tax_revenue',
        ),
      },
    ),
  }),

  // Money and banks

  currency: floatingCurrency({
    name: 'Albanian lek',
    bank: {
      rate: by.currency.rate.imfMfsIrMonthly.of(0.025, 2025, {
        at: 'IMF MFS_IR, MFS166_RT_PT_A_PT (monetary policy-related interest rate), monthly, 2025-M10',
      }),
      target: measured(
        share(0.03),
        from.cbTargetAlb.at(
          'Central bank page: "the Bank of Albania defines price stability as the keeping of the consumer price inflation rate at 3.0%, in the medium term"',
          2026,
          'Annual change in the CPI (INSTAT); medium term.',
        ),
      ),
    },
    seen: from.imfAr2026.at(
      'Appendix II.9, pp. 19-23: Albania, row "Crawl-like arrangement", column "Inflation-targeting framework"',
      2026,
      note.monetaryRegime,
    ),
  }),

  money: {
    arrangement: by.money.arrangement.of({ crawl_like: 1 }, 2026, {
      at: 'Appendix II.9, pp. 19-23: Albania, row "Crawl-like arrangement", column "Inflation-targeting framework"',
    }),
    steeredAgainst: by.money.steeredAgainst.of({ EUR: 1 }, 2026, { note: note.managedAgainst2 }),
    loansFollowTheRate: estimatedBy(method.loanRateFollows),
    inflationThisYear: by.money.inflationThisYear.of(0.03174, 2026),
    targetSince: measured(
      calendarYear(2000),
      from.aimOecca.at('"narrow inflation target announced"', 2000, 'The note counts it from 2000'),
    ),
  },

  banks: {
    paysTimeSavers: by.banks.paysTimeSavers.wbDepositRate.of(0.0186, 2024),
    capital: by.banks.capital.of(0.0919, 2025),
    capitalForRisk: by.banks.capitalForRisk.of(0.1832, 2020),
    badLoans: by.banks.badLoans.of(0.03647046334, 2025),
    officeLoans: estimatedBy(method.officeLoansFromBankCredit),
    officesEmpty: estimatedBy(method.officeVacancyNatural),
    countryOwesBanksAbroad: by.banks.countryOwesBanksAbroad.of(781_500_000, 2025, {
      at: 'WS_LBS_D_PUB, 2025-Q4, stocks, claims, loans and deposits (G), all reporting countries (5A), counterparty AL',
    }),
    loansInForeignMoney: estimatedBy(method.loansForeignMoneyFilled),
    countryOwesAbroadWithinAYear: by.banks.countryOwesAbroadWithinAYear.wbQeds.of(0.04164, 2025),
  },

  // Trade, and what is owned abroad

  abroad: {
    inWhatHouseholdsBuy: by.abroad.inWhatHouseholdsBuy.figaro.of(0.4646, 2024),
    fuel: by.abroad.fuel.of(-0.0257, 2024, {
      note: 'Exports of fuel 0.5% of GDP, imports 3.1%. Positive: the country loses when the price falls.',
    }),
    metals: by.abroad.metals.of(0.0038, 2024, {
      note: 'Exports of ores and metals 0.8% of GDP, imports 0.5%. Positive: the country loses when the price falls.',
    }),
    food: by.abroad.food.of(-0.0393, 2024, {
      note: 'Exports of food 2.0% of GDP, imports 5.9%. Positive: the country loses when the price falls.',
    }),
    visitorsSpend: by.abroad.visitorsSpend.of(0.214217, 2025),
    travellersSpend: by.abroad.travellersSpend.of(0.113222, 2025),
    sentHome: by.abroad.sentHome.of(0.083987, 2025),
    sentAway: by.abroad.sentAway.of(0.00744795, 2025),
    exportsBilledIn: by.abroad.exportsBilledIn.of(
      { other: 0.001281, EUR: 0.8297, own: 0.002791, USD: 0.1663 },
      2023,
    ),
    importsBilledIn: by.abroad.importsBilledIn.of(
      { other: 0.01432, EUR: 0.7478, own: 0.002902, USD: 0.235 },
      2023,
    ),
    soldAtWorldPrice: by.abroad.soldAtWorldPrice.of(
      { food: 0.0555, fuel: 0.0155, metals: 0.0165 },
      2024,
      {
        at: words(
          'World Bank ',
          { food: 'TX.VAL.FOOD.ZS.UN', fuel: 'TX.VAL.FUEL.ZS.UN', metals: 'TX.VAL.MMTL.ZS.UN' },
          ' x TX.VAL.MRCH.CD.WT / BX.GSR.GNFS.CD, mean of 2022, 2023, 2024',
        ),
      },
    ),
    boughtAtWorldPrice: by.abroad.boughtAtWorldPrice.of(
      { food: 0.1266, fuel: 0.0539, metals: 0.0092 },
      2024,
      {
        at: words(
          'World Bank ',
          { food: 'TM.VAL.FOOD.ZS.UN', fuel: 'TM.VAL.FUEL.ZS.UN', metals: 'TM.VAL.MMTL.ZS.UN' },
          ' x TM.VAL.MRCH.CD.WT / BM.GSR.GNFS.CD, mean of 2022, 2023, 2024',
        ),
      },
    ),
    countryOwnsAbroad: by.abroad.countryOwnsAbroad.imfIipKinds.of(
      {
        all: 0.5905,
        bonds: 0.1238,
        direct: 0.09678,
        loans: 0.08271,
        reserves: 0.2852,
        shares: 0.001995,
      },
      2025,
      {
        at: words(
          'IMF IIP, ALB, A_P, ',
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
      { all: 1.002, bonds: 0.0648, direct: 0.6641, loans: 0.2724, shares: 0.0009354 },
      2025,
      {
        at: words(
          'IMF IIP, ALB, L_P, ',
          { all: 'IIP,', bonds: 'P_F3_MV,', direct: 'D,', loans: 'O,', shares: 'P_F5_MV,' },
          ' US dollars, 2025',
        ),
      },
    ),
    earns: by.abroad.earns.of(
      {
        all: 0.01089,
        bonds: 0.002618,
        direct: 0.002711,
        loans: 0.0007212,
        reserves: 0.004839,
        shares: 0,
      },
      2025,
    ),
    pays: by.abroad.pays.of(
      { all: 0.03998, bonds: 0.002294, direct: 0.03247, loans: 0.005215, shares: 0 },
      2025,
    ),
    rateOfOtherBanks: estimatedBy(method.policyRateAbroad),
    sellsMachines: by.abroad.sellsMachines.of(0.000011, 2023),
    countryDebtAbroadIn: by.abroad.countryDebtAbroadIn.of(
      { other: 0.1523, EUR: 0.7421, own: 0.02268, USD: 0.08294 },
      2025,
      {
        note: words(
          'Debt that the state, banks and companies owe abroad. Stakes in companies are not in ',
          { other: 'it. 6% of the debt is in money that the country does not name.', rest: 'it.' },
        ),
      },
    ),
    stateDebtAbroadIn: by.abroad.stateDebtAbroadIn.of(
      { other: 0.03824, EUR: 0.6175, USD: 0.3442 },
      2025,
    ),
    countryOwnsAbroadIn: estimatedBy(method.currencySharesFilled),
    countryOwesAbroadIn: by.abroad.countryOwesAbroadIn.of(
      { other: 0.06426, EUR: 0.2931, own: 0.6088, USD: 0.03382 },
      2025,
    ),
    agreements: joined(
      by.abroad.agreements.wtoRta.of(
        { cefta: 2007, efta_albania: 2010, turkey_albania: 2008 },
        2026,
        {
          at: words(
            'Export of all agreements, sheet 1, RTA ID ',
            { cefta: '4,', efta_albania: '600,', turkey_albania: '560,' },
            ' columns Current signatories, Type and Entry into Force',
          ),
          note: words(
            '',
            {
              cefta: 'Central European Free Trade Agreement (CEFTA) 2006:',
              efta_albania: 'EFTA - Albania:',
              turkey_albania: 'Türkiye - Albania:',
            },
            ' free trade in goods.',
          ),
        },
      ),
      by.abroad.agreements.ecTradeAgreements.of({ eu_albania: 2009 }, 2026),
      by.abroad.agreements.ukPreferentialTariffs.of({ uk_albania: 2021 }, 2026),
    ),
  },

  links: {
    sellsTo: table.links.sellsTo.ALB,
    holdsStateBondsOf: table.links.holdsStateBondsOf.ALB,
    holdsBondsOf: table.links.holdsBondsOf.ALB,
    holdsSharesOf: by.links.holdsSharesOf.imfHoldings.of({ other: 58_970_000 }, 2025, {
      at: 'Sum of 6 smaller pairs of the same source',
      note: 'All partners each below 0.1% of the GDP of ALB, 6 of them, added up.',
    }),
    ownsCompaniesIn: joined(
      by.links.ownsCompaniesIn.imfDip.of({ other: 1_100_000_000 }, 2025, {
        note: 'All pairs come to 2.2 billion dollars, and the total of direct investment abroad in the record by kind to 3 billion dollars (2025), a difference of -0.7 billion dollars. Two things make that total larger: it leaves in the loans that companies abroad gave to their owners here, which this table takes off, and some countries value companies there at market prices and here by the books, as the USA does.',
      }),
      by.links.ownsCompaniesIn.imfDipMeasured.of(
        {
          AUT: 43_880_000,
          DEU: 71_120_000,
          GBR: 129_500_000,
          GRC: 149_300_000,
          ITA: 517_800_000,
          MKD: 75_230_000,
          USA: 158_500_000,
        },
        2025,
        { at: 'IMF DIP, ALB, reported, OTWD_D_NETAL_FALL_ALL, counterpart {cell}, 2025', note: '' },
      ),
    ),
  },

  // What the country makes

  economy: {
    gdp: by.economy.gdp.worldBank.of(30_511_562_040, 2025),
    gdpAtHomePrices: by.economy.gdpAtHomePrices.of(66_244_864_110, 2025),
    growth: by.economy.growth.of(0.03660060312, 2025),
    usualGrowth: by.economy.usualGrowth.of(0.03211, 2031, {
      note: 'Middle of the last three years of the forecast: 3.2, 3.2, 3.2%',
    }),
    usualRiseOfPrices: by.economy.usualRiseOfPrices.of(0.02995, 2031, {
      note: note.trendGrowthPrices3,
    }),
    inflation: by.economy.inflation.of(0.02146185512, 2025),
    inflationExpected: by.economy.inflationExpected.of(0.0307205, 2031, {
      note: 'Yearly projections: 2026 3.2%, 2027 3.2%, 2028 3.0%, 2029 3.0%, 2030 3.0%, 2031 3.0%',
    }),
    inflationByYear: joined(
      by.economy.inflationByYear.of({ '2026': 0.031739 }, 2026, {
        note: note.inflationExpectedByYear,
      }),
      by.economy.inflationByYear.of({ '2027': 0.032472 }, 2027),
      by.economy.inflationByYear.of({ '2028': 0.030115 }, 2028),
      by.economy.inflationByYear.of({ '2029': 0.03 }, 2029),
      by.economy.inflationByYear.of({ '2030': 0.03 }, 2030),
      by.economy.inflationByYear.of({ '2031': 0.03 }, 2031),
    ),
    householdsBuy: by.economy.householdsBuy.worldBank.of(0.6931342761, 2025),
    investment: by.economy.investment.worldBank.of(0.2423395962, 2025),
    stateBuys: by.economy.stateBuys.worldBank.of(0.1289055387, 2025),
    exports: by.economy.exports.worldBank.of(0.3704885081, 2025),
    imports: by.economy.imports.worldBank.of(0.4255858648, 2025),
    goesToWorkers: by.economy.goesToWorkers.of(0.44539, 2025, { note: note.labourShare }),
    capitalPerGdp: by.economy.capitalPerGdp.of(5.6973, 2023),
    wearOfCapital: by.economy.wearOfCapital.of(0.0285, 2023),
    wearsOutWithoutHomes: estimatedBy(method.wearWithoutHomes),
    homes: estimatedBy(method.banksFill),
    wearOfHomes: estimatedBy(method.banksFill),
    resourceRents: by.economy.resourceRents.of(0.0144, 2021),
    slumpsLast: estimatedBy(method.slumpMonths),
    miningIsFuel: estimatedBy(method.miningFuelShareRents),
    miningIsTheStates: estimatedBy(method.miningStateShare),
  },

  industries: {
    valueAdded: withRest(
      table.industries.valueAdded.ALB,
      estimatedBy(method.sectorSplit, method.lawFirms),
    ),
    paysEmployees: withRest(table.industries.paysEmployees.ALB, estimatedBy(method.kindPayGroup)),
    workForThemselves: withRest(
      table.industries.workForThemselves.ALB,
      estimatedBy(method.kindPayGroup),
    ),
    peopleInLarge: joined(
      by.industries.peopleInLarge.of(
        { wholesale: 0.08083, retail: 0.06643, education: 0.1441, health: 0.1849 },
        2023,
      ),
      by.industries.peopleInLarge.of({ social_care: 0, personal_household: 0 }, 2022, {
        at: words(
          'sbs_sc_ovw, AL, EMP_NR, ',
          { social_care: 'Q87 Q88,', personal_household: 'S95 S96,' },
          ' GE250 over TOTAL, 2022',
        ),
        note: words('Companies with 250 people or ', {
          social_care: 'more',
          personal_household: 'more. Clubs, unions and home help are not in the survey',
        }),
      }),
    ),
    salesOfLarge: joined(
      by.industries.salesOfLarge.of(
        { wholesale: 0.07815, retail: 0.1678, education: 0.2084, health: 0.2601 },
        2023,
      ),
      by.industries.salesOfLarge.of({ social_care: 0, personal_household: 0 }, 2022, {
        at: words(
          'sbs_sc_ovw, AL, NETTUR_MEUR, ',
          { social_care: 'Q87 Q88,', personal_household: 'S95 S96,' },
          ' GE250 over TOTAL, 2022',
        ),
        note: words('Companies with 250 people or ', {
          social_care: 'more',
          personal_household: 'more. Clubs, unions and home help are not in the survey',
        }),
      }),
    ),
    workers: estimatedBy(method.sectorSplitOwn),
    buysFrom: table.industries.buysFrom.ALB,
    soldToHouseholds: table.industries.soldToHouseholds.ALB,
    soldToTheState: table.industries.soldToTheState.ALB,
    soldAsInvestment: table.industries.soldAsInvestment.ALB,
    soldAbroad: estimatedBy(method.fillMedian, method.miningExportShareFill),
    groups: estimatedBy(method.groupBySector),
    buildsFor: withRest(
      by.industries.buildsFor.of({ business: 0.344, state: 0.237 }, 2023),
      estimatedBy(method.constructionShareSplit),
    ),
    capital: estimatedBy(method.capitalFill),
    householdsBuy: table.industries.householdsBuy.ALB,
    householdsBuyAbroad: table.industries.householdsBuyAbroad.ALB,
  },

  companies: {
    debt: by.companies.debt.of(0.2122, 2024),
    bankLoans: estimatedBy(method.bankLoansCompaniesCredit),
    loanRate: by.companies.loanRate.wbLendingRate.of(0.0644, 2024),
    cash: by.companies.cash.eurostatFinAccounts.of(0.1849, 2024),
    profitsOwnedAbroad: by.companies.profitsOwnedAbroad.of(0.0666, 2023, {
      at: 'IMF BOP, debit: D_F5_D4S (direct investment income on equity, with reinvested earnings) + P_F5_D4S (portfolio equity income), 2021, 2022, 2023, 0.0369 of GDP (World Bank NY.GDP.MKTP.CD); over GDP times one minus the labour share (0.5546 of GDP)',
      note: 'All income above pay, as the engine counts profits, includes the self-employed and owner-occupied homes. Over the operating surplus of corporations alone (Eurostat nasa_10_nf_tr B2A3G S11+S12, 0.2575 of GDP) it would be 0.1434.',
    }),
    profitsFromAbroad: by.companies.profitsFromAbroad.of(0.0024, 2023),
    machinesFromAbroad: by.companies.machinesFromAbroad.of(0.6105, 2023),
    pricePerProfit: estimatedBy(method.fillMedian),
    safeReturn: estimatedBy(method.safeReturn),
    ownersAskForRisk: by.companies.ownersAskForRisk.of(0.0889, 2026),
    lendersAskForRisk: estimatedBy(method.lendersAskRisk),
    lostToCrime: estimatedBy(method.businessCrimeScaled),
    theftInsured: estimatedBy(method.insuredTheftScaled),
    capital: estimatedBy(method.capitalFill),
    borrowed: estimatedBy(method.fillMedian),
    profitTax: by.companies.profitTax.of(0.15, 2026),
    newCapitalTax: by.companies.newCapitalTax.of(0.15549, 2025),
    businessesOpen: table.companies.businessesOpen.ALB,
    employersCloseBySize: estimatedBy(method.largeClosingElsewhere),
    staffInClosingBySize: estimatedBy(method.largeClosingElsewhere),
  },

  farms: {
    capitalPerWorker: estimatedBy(method.farmCapital),
    workers: by.farms.workers.of(
      { alone: 0.412, employees: 0.01428, employers: 0.007914, helping: 0.5658 },
      2024,
      { at: 'EMP_TEMP_SEX_STE_ECO_NB, BA:480, ECO_AGGREGATE_AGR, 2024' },
    ),
  },

  // Households and homes

  households: {
    /** The survey asked what people spend. */
    surveyCounts: 'spending',
    income: by.households.income.of(
      {
        d1: 0.0342,
        d2: 0.0503,
        d3: 0.0609,
        d4: 0.0711,
        d5: 0.0811,
        d6: 0.0922,
        d7: 0.1056,
        d8: 0.1244,
        d9: 0.1527,
        d10: 0.2276,
      },
      2020,
      {
        at: words('PIP pip endpoint, survey HBS 2020, welfare_type=consumption; ', {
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
    inequality: by.households.inequality.of(0.2942, 2020, {
      at: 'PIP pip endpoint, survey HBS 2020, welfare_type=consumption; gini',
    }),
    wealth: estimatedBy(method.fillMedian),
    spend: by.households.spend.incomeSurveys.of(
      {
        d1: 0.0342,
        d2: 0.0503,
        d3: 0.0609,
        d4: 0.0711,
        d5: 0.0811,
        d6: 0.0922,
        d7: 0.1056,
        d8: 0.1244,
        d9: 0.1527,
        d10: 0.2276,
      },
      2020,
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
    cannotPayAMonthOfBasics: by.households.cannotPayAMonthOfBasics.of(0.362, 2025),
    mortgagesUnpaid: estimatedBy(method.mortgageNplFromBankNpl),
    eatOutCheaply: estimatedBy(method.eatingOutCheapFill),
    rent: by.households.rent.eurostatRentsPaid.of(0.0067, 2024),
    rentByIncome: estimatedBy(method.actualRentFilled),
    homes: estimatedBy(method.tenantsFilled),
    tenantsMove: estimatedBy(method.tenantsMovedFilled),
    runningRents: estimatedBy(method.rentRuleFilled),
    povertyLine: by.households.povertyLine.of(2262, 2025, {
      at: 'PIP pip endpoint, year 2025, fill_gaps, column spl: 9.069 international dollars of 2021 a day',
      note: '9.07 a day in international dollars of 2021. The newest survey is of 2020, and the World Bank carries it on to 2025. What one person lives on, after taxes and help from the state; pay is before tax, and one pay often feeds a family.',
    }),
    belowPovertyLine: by.households.belowPovertyLine.of(0.1497, 2025, {
      note: note.belowPovertyLine5,
    }),
    livesAs: by.households.livesAs.of(
      {
        alone: 0.02282,
        couple_children: 0.4527,
        couple: 0.07489,
        parent_alone: 0.02988,
        wider: 0.4197,
      },
      2024,
      {
        at: words(
          'GED_TWAP_HHT_NB, BA:480, ',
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
          alone: 0.741,
          couple_children: 0.9016,
          couple: 0.9027,
          parent_alone: 0.872,
          wider: 0.8875,
        },
        women: {
          alone: 0.8381,
          couple_children: 0.7635,
          couple: 0.803,
          parent_alone: 0.7527,
          wider: 0.7136,
        },
      },
      2024,
      {
        at: words(
          'GED_PEPR_SEX_HHT_CHL_RT, BA:480, ',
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
    online: by.households.online.of(0.8586, 2024),
    electricity: by.households.electricity.of(1, 2024),
  },

  homes: {
    tenure: by.homes.tenure.undataCensusHomes.of({ rent_market: 0.0881 }, 2023),
  },

  baskets: {
    spending: estimatedBy(method.spendingShareFill),
    byIndustry: estimatedBy(method.spendingRatioFill),
    incomeFrom: estimatedBy(method.fillMedian),
  },

  // Crime

  crime: {
    murders: by.crime.murders.of(1.387, 2023),
    thefts: by.crime.thefts.of(109.2, 2023),
    police: by.crime.police.of(347.1, 2023),
  },
});
