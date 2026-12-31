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

export const moldova = countryModel({
  name: 'Moldova',
  code: 'MDA',
  region: 'Europe and Central Asia',
  incomeLevel: 'Upper-middle income',

  // Who lives there

  population: {
    size: by.population.size.of(2_377_108, 2025),
    ages: by.population.ages.of(
      { '0_14': 0.1953434217, '15_64': 0.6360799044, '65_plus': 0.168576674 },
      2025,
    ),
    yearsOfLife: by.population.yearsOfLife.of(71.332, 2024),
    middleAgeOfAdults: by.population.middleAgeOfAdults.of(47.9, 2026),
    yearsLeftAtMiddleAge: by.population.yearsLeftAtMiddleAge.of(27.2, 2026, {
      note: 'At the age of 47.9, if people of each age go on dying as often as now',
    }),
    deathsOfWorkingAge: estimatedBy(method.workingAgeDeathsFromAdultMortality),
    suicides: by.population.suicides.of(14.14, 2021),
    beliefs: by.population.beliefs.of(
      { other: 0.07, christian: 0.927, unaffiliated: 0.0025 },
      2014,
      {
        at: 'The World Factbook, edition of January 2026, europe/md, People and Society: Religions',
        note: 'The Factbook lists: Orthodox 90.1%, other Christian 2.6%, other 0.1%, agnostic <0.1%, atheist 0.2%, unspecified 6.9% (2014 est.). We add up the groups it names into seven.',
      },
    ),
    cameFrom: table.population.cameFrom.MDA,
    netMigration: by.population.netMigration.of(-0.0097, 2024),
  },

  // Work and pay

  work: {
    force: by.work.force.of(1_725_464, 2025),
    employed: by.work.employed.of(1_703_395, 2025),
    unemployed: by.work.unemployed.of(0.01279, 2025),
    outForAYear: by.work.outForAYear.of(0.105887, 2025, {
      at: 'UNE_TUNE_SEX_AGE_DUR_NB_A; sex=SEX_T; DUR_AGGREGATE_MGE12 / the sum of all durations given; survey BA:571',
      note: note.longTermUnemployedShare8,
    }),
    findWorkInAMonth: estimatedBy(method.jobFindingFromLongTerm),
    takePart: by.work.takePart.of(0.71571, 2025),
    forTheState: by.work.forTheState.workSurveys.of(0.168754, 2025, {
      at: 'EMP_TEMP_SEX_AGE_INS_NB_A; sex=SEX_T; survey BA:571',
    }),
    selfEmployed: by.work.selfEmployed.of(0.590409, 2025),
    informal: by.work.informal.of(0.55368, 2025, {
      at: 'EMP_NIFL_SEX_RT_A; sex=SEX_T; survey BA:571',
    }),
    informalOutsideFarms: by.work.informalOutsideFarms.of(0.10211, 2025, {
      at: 'SDG_0831_SEX_ECO_RT_A; sex=SEX_T; classif1=ECO_SECTOR_NAG; survey BA:571',
    }),
    averagePay: by.work.averagePay.of(6013.824, 2025, {
      at: 'EAR_EMTA_SEX_ECO_CUR_NB_A; ECO_SECTOR_TOTAL; CUR_TYPE_USD; survey BA:571 (monthly average of employees times 12)',
    }),
    readyForAi: by.work.readyForAi.of(0.481, 2023),
    groups: estimatedBy(method.groupSplitCluster),
    payOfGroups: estimatedBy(method.payByGroup),
    payMedian: by.work.payMedian.of(0.8267, 2025, {
      at: 'EAR_EMTM_SEX_NB_A / EAR_EMTA_SEX_NB_A; SEX_T; survey BA:571',
    }),
    bestPaidTenthFrom: estimatedBy(method.payTopTenth),
    paySpreadWithin: estimatedBy(method.paySpreadWithin),
    payOfTenths: by.work.payOfTenths.of(
      {
        d1: 0.02005,
        d2: 0.02763,
        d3: 0.03326,
        d4: 0.04018,
        d5: 0.05285,
        d6: 0.08277,
        d7: 0.1135,
        d8: 0.1455,
        d9: 0.1886,
        d10: 0.2956,
      },
      2025,
    ),
    bornAbroad: estimatedBy(method.migrantsFill),
    withoutCitizenship: by.work.withoutCitizenship.of(0.0051, 2025, {
      at: 'ILOSTAT EMP_TEMP_SEX_OCU_CCT_NB_A, 2025, survey BA:571, OCU_ISCO08_TOTAL, CCT_CIT_NONCIT / CCT_CIT_TOTAL',
    }),
    bornAbroadByGroup: estimatedBy(method.migrantsFill),
    withoutCitizenshipByGroup: estimatedBy(method.migrantsByGroup),
    ageWithoutCitizenship: estimatedBy(method.noncitizenAge),
    lowestPay: estimatedBy(method.minimumToMiddle),
    fullTimeHours: estimatedBy(method.fullTimeHoursByBands),
    agreementsCover: by.work.agreementsCover.ilostatAgreements.of(0.43, 2020, {
      at: 'ILR_CBCT_NOC_RT_A (FI:638), 2020',
    }),
    workplaces: by.work.workplaces.iloWorkplaceSize.of(
      { large: 0.2954, middle: 0.3896, small: 0.315 },
      2025,
      {
        at: 'EMP_TEMP_SEX_ECO_EST_NB, BA:571, making, building, mines and power, and market services, 2025',
        note: note.peopleByWorkplaceSize2,
      },
    ),
    payWhereTheyCameFrom: estimatedBy(method.migrantsHome),
    workWhereTheyCameFrom: estimatedBy(method.migrantsHome),
  },

  jobs: {
    workers: withRest(
      by.jobs.workers.of({ primary_teach: 0.011036 }, 2024, {
        at: 'SE.PRM.TCHR 2024 + SE.PRE.TCHR 2019 Teachers in primary and pre-primary education (number, World Bank WDI from UNESCO)',
        note: 'The newest count of each, from two different years: 7,408 primary teachers in 2024 and 11,391 pre-primary teachers in 2019, divided by all workers. The year of this record is the newer one. Teaching assistants and private-school teachers are counted differently between countries.',
      }),
      estimatedBy(
        method.occupationSplitCluster,
        method.detailPublishedLowered,
        method.detailPublishedNurses,
        method.detailSplitUs,
      ),
    ),
    pay: estimatedBy(method.payByOccupationUsSpread, method.healthPayRelation),
    hours: estimatedBy(method.hoursOfGroup, method.hoursFill),
    byIsco: by.jobs.byIsco.of(
      {
        '1': 85_843,
        '2': 163_537,
        '3': 66_915,
        '4': 26_773,
        '5': 149_047,
        '7': 133_936,
        '8': 80_556,
        '96': 996_789,
      },
      2025,
    ),
    informalByIsco: by.jobs.informalByIsco.of(
      { '5': 0.0443, '6': 0.4301, '7': 0.0589, '8': 0.0172, '9': 0.1835 },
      2025,
      {
        at: 'EES_TEES_SEX_IFL_OCU_NB_A, MDA, BA:571, both sexes, informal over all, ISCO-08 major groups',
      },
    ),
    stateByIsic: table.jobs.stateByIsic.MDA,
    byIsic: table.jobs.byIsic.MDA,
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
    benefitReaches: by.jobLoss.benefitReaches.of(0.256, 2022, { note: '' }),
    assistance: estimatedBy(method.assistancePoorestPeers),
    assistanceReaches: estimatedBy(method.assistanceCoverage),
    haveARight: estimatedBy(method.benefitRightAfterJobLoss),
    notice: by.jobLoss.notice.of({ y1: 2, y5: 2, y10: 2 }, 2019, {
      at: words(
        'Panel 2003-2019, EW2020, Moldova, Notice period for redundancy dismissal, ',
        { y1: '1 year', y5: '5 years', y10: '10 years' },
        ' of tenure: 8.67 weeks',
      ),
    }),
    severance: by.jobLoss.severance.of({ y1: 2.977, y5: 3.138, y10: 4.292 }, 2019, {
      at: words(
        'Panel 2003-2019, EW2020, Moldova, Severance pay for redundancy dismissal, ',
        {
          y1: '1 year of tenure: 12.9',
          y5: '5 years of tenure: 13.6',
          y10: '10 years of tenure: 18.6',
        },
        ' weeks',
      ),
    }),
    temporary: by.jobLoss.temporary.ilostatTemporary.of(0.0985, 2025, {
      at: 'EES_XTMP_SEX_RT_A, survey BA:571, 2025',
    }),
    temporaryByGroup: estimatedBy(method.temporaryFill),
    temporaryLasts: estimatedBy(method.fillMedian),
    shortTimeMonths: estimatedBy(method.lawNotRead),
  },

  leavingWork: {
    pensionAge: estimatedBy(method.pensionAgeFill),
    pension: estimatedBy(method.fillMedian),
    pensionReaches: by.leavingWork.pensionReaches.of(0.94, 2022),
    disabilityReaches: by.leavingWork.disabilityReaches.of(1, 2022),
    retireEarly: estimatedBy(method.earlyExitAgeMix),
    retireEarlyYears: estimatedBy(method.earlyExitYears),
    leaveIll: estimatedBy(method.earlyExitAgeMix),
    leaveIllYears: estimatedBy(method.earlyExitYears),
  },

  // The state

  state: {
    income: by.state.income.oecdTaxes.of(0.328541, 2025, {
      at: 'OECD Global Revenue Statistics (DF_RSGLOBAL), sector S13, 2024, 31.50% of GDP; over IMF WoRLD revenue G1 2024 (34.07% of GDP): 92.5% of the state income; times the state income of the WEO, 35.53% of GDP (2025)',
    }),
    spends: by.state.spends.imfOutlook.of(0.39387005, 2025),
    onWelfare: by.state.onWelfare.of(0.152908, 2025),
    onUnemployment: by.state.onUnemployment.imfStateBooks.of(0.000426566, 2025),
    onHealth: by.state.onHealth.of(0.0468608952, 2023),
    onPolice: by.state.onPolice.of(0.0133197, 2025),
    onPrisons: by.state.onPrisons.of(0.00288356, 2025),
    balance: by.state.balance.imfOutlook.of(-0.03852337, 2025),
    debt: by.state.debt.imfOutlook.of(0.39197884, 2025),
    debtHeldAbroad: by.state.debtHeldAbroad.wbQpsd.of(0.59741, 2026),
    interestPaid: by.state.interestPaid.worldBank.of(0.034412, 2024, {
      note: "Interest paid by the central government, 1.3% of GDP over all gross debt. Taken because it is higher than the IMF's bill after interest received (3.18% in 2025), which hides what debt costs where the state earns interest itself. What regions and towns pay is not in it",
    }),
    yearsUntilRepaid: estimatedBy(method.fillMedian),
    trusted: estimatedBy(method.gapMedianPeers),
    fund: by.state.fund.usIcs2025Measured.of(0, 2025, {
      at: 'section 6, Sovereign Wealth Funds, MDA: "Moldova has no sovereign wealth funds."',
    }),
    assetsAbroad: by.state.assetsAbroad.of(0.00001917, 2025),
    stateOwesTo: by.state.stateOwesTo.imfMfs.of(
      { abroad: 0.5974, banks: 0.1936, central_bank: 0.08986, funds: 0.02384, others: 0.09527 },
      2025,
    ),
    invests: estimatedBy(method.fillMedian),
    stateOwesIn: by.state.stateOwesIn.wbPublicDebtCurrency.of(
      { other: 0.59736, own: 0.40264 },
      2026,
    ),
  },

  taxation: normalTaxation.adjusted({
    brings: by.taxation.brings.oecdTaxes.of(
      {
        other: 0,
        consumption: 0.152747,
        income: 0.0279129,
        profit: 0.0291849,
        property: 0.00269155,
        social: 0.108062,
        trade: 0.00794231,
      },
      2025,
      {
        at: words(
          'OECD Global Revenue Statistics (DF_RSGLOBAL), sector S13, 2024, 31.50% of GDP; this kind is ',
          {
            other: '0.0%',
            consumption: '46.5%',
            income: '8.5%',
            profit: '8.9%',
            property: '0.8%',
            social: '32.9%',
            trade: '2.4%',
          },
          ' of the taxes, applied to tax_revenue',
        ),
      },
    ),
  }),

  // Money and banks

  currency: floatingCurrency({
    name: 'Moldovan leu',
    bank: {
      rate: by.currency.rate.imfMfsIrMonthly.of(0.09, 2026, {
        at: 'IMF MFS_IR, MFS166_RT_PT_A_PT (monetary policy-related interest rate), monthly, 2026-M10',
      }),
      target: measured(
        share(0.05),
        from.cbTargetMda.at(
          'Central bank page: "at the level of 5.0 percent annually with a possible deviation of ± 1.5 percentage points"',
          2026,
          'Band 3.5% to 6.5%. CPI, medium term.',
        ),
      ),
    },
    seen: from.imfAr2026.at(
      'Appendix II.9, pp. 19-23: Moldova, row "Floating", column "Inflation-targeting framework"',
      2026,
      note.monetaryRegime,
    ),
  }),

  money: {
    arrangement: by.money.arrangement.of({ floating: 1 }, 2026),
    loansFollowTheRate: estimatedBy(method.loanRateFollows),
    inflationThisYear: by.money.inflationThisYear.of(0.07361, 2026, {
      note: 'From December to December: 9.3%',
    }),
    targetSince: measured(
      calendarYear(2010),
      from.aimOecca.at(
        '"2010 new monetary policy strategy announced, including inflation target"',
        2010,
      ),
    ),
  },

  banks: {
    paysTimeSavers: by.banks.paysTimeSavers.wbDepositRate.of(0.0476, 2025),
    capital: by.banks.capital.of(0.1164, 2025),
    capitalForRisk: by.banks.capitalForRisk.of(0.2707, 2020),
    badLoans: by.banks.badLoans.of(0.04173789184, 2025),
    officeLoans: estimatedBy(method.officeLoansFromBankCredit),
    officesEmpty: estimatedBy(method.officeVacancyNatural),
    countryOwesBanksAbroad: by.banks.countryOwesBanksAbroad.of(318_400_000, 2025, {
      at: 'WS_LBS_D_PUB, 2025-Q4, stocks, claims, loans and deposits (G), all reporting countries (5A), counterparty MD',
    }),
    loansInForeignMoney: estimatedBy(method.loansForeignMoneyFilled),
    countryOwesAbroadWithinAYear: by.banks.countryOwesAbroadWithinAYear.wbQeds.of(0.1166, 2025),
  },

  // Trade, and what is owned abroad

  abroad: {
    inWhatHouseholdsBuy: estimatedBy(method.fillMedian),
    fuel: by.abroad.fuel.of(-0.1169, 2025, {
      note: 'Exports of fuel 0.3% of GDP, imports 12.0%. Positive: the country loses when the price falls.',
    }),
    metals: by.abroad.metals.of(0.0011, 2025, {
      note: 'Exports of ores and metals 0.5% of GDP, imports 0.4%. Positive: the country loses when the price falls.',
    }),
    food: by.abroad.food.of(0.0291, 2025, {
      note: 'Exports of food 10.9% of GDP, imports 8.0%. Positive: the country loses when the price falls.',
    }),
    visitorsSpend: by.abroad.visitorsSpend.of(0.0470288, 2025),
    travellersSpend: by.abroad.travellersSpend.of(0.041766, 2025),
    sentHome: by.abroad.sentHome.of(0.0941619, 2025),
    sentAway: by.abroad.sentAway.of(0.0247528, 2025),
    exportsBilledIn: by.abroad.exportsBilledIn.of(
      { other: 0.02, EUR: 0.53, own: 0, USD: 0.45 },
      2023,
    ),
    importsBilledIn: by.abroad.importsBilledIn.of(
      { other: 0.03, EUR: 0.53, own: 0.02, USD: 0.42 },
      2023,
    ),
    soldAtWorldPrice: by.abroad.soldAtWorldPrice.of(
      { food: 0.3639, fuel: 0.0122, metals: 0.0144 },
      2025,
    ),
    boughtAtWorldPrice: by.abroad.boughtAtWorldPrice.of(
      { food: 0.1302, fuel: 0.1835, metals: 0.0065 },
      2025,
    ),
    countryOwnsAbroad: by.abroad.countryOwnsAbroad.imfIipKinds.of(
      {
        all: 0.4204,
        bonds: 0.005795,
        derivatives: 0,
        direct: 0.03482,
        loans: 0.08339,
        reserves: 0.2953,
        shares: 0.001144,
      },
      2025,
    ),
    countryOwesAbroad: by.abroad.countryOwesAbroad.of(
      {
        all: 0.7841,
        bonds: 0.00005191,
        derivatives: 0,
        direct: 0.3035,
        loans: 0.4793,
        shares: 0.001265,
      },
      2025,
    ),
    earns: by.abroad.earns.of(
      {
        all: 0.009991,
        bonds: 0.0005671,
        direct: 0.0005015,
        loans: 0.0009421,
        reserves: 0.007909,
        shares: 0.00007126,
      },
      2025,
    ),
    pays: by.abroad.pays.of(
      { all: 0.04693, bonds: 0, direct: 0.03829, loans: 0.008558, shares: 0.00008681 },
      2025,
    ),
    rateOfOtherBanks: estimatedBy(method.policyRateAbroad),
    stateDebtAbroadIn: by.abroad.stateDebtAbroadIn.of(
      { other: 0.07963, EUR: 0.5597, USD: 0.3607 },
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
    agreements: joined(
      by.abroad.agreements.wtoRta.of(
        {
          armenia_moldova: 1995,
          cefta: 2007,
          cis_free_trade: 2012,
          efta_moldova: 2024,
          guam: 2003,
          kyrgyzstan_moldova: 1996,
          moldova_azerbaijan: 1996,
          turkey_moldova: 2016,
          ukraine_moldova: 2005,
        },
        2026,
        {
          at: words(
            'Export of all agreements, sheet 1, RTA ID ',
            {
              armenia_moldova: '49,',
              cefta: '4,',
              cis_free_trade: '762,',
              efta_moldova: '1154,',
              guam: '620,',
              kyrgyzstan_moldova: '102,',
              moldova_azerbaijan: '1339,',
              turkey_moldova: '931,',
              ukraine_moldova: '574,',
            },
            ' columns Current signatories, Type and Entry into Force',
          ),
          note: words(
            '',
            {
              armenia_moldova: 'Armenia - Moldova, Republic of:',
              cefta: 'Central European Free Trade Agreement (CEFTA) 2006:',
              cis_free_trade:
                'Treaty on a Free Trade Area between members of the Commonwealth of Independent States (CIS):',
              efta_moldova: 'EFTA - Moldova, Republic of:',
              guam: 'GUAM:',
              kyrgyzstan_moldova: 'Kyrgyz Republic - Moldova, Republic of:',
              moldova_azerbaijan: 'Moldova, Republic of - Azerbaijan:',
              turkey_moldova: 'Türkiye - Moldova, Republic of:',
              ukraine_moldova: 'Ukraine - Moldova, Republic of:',
            },
            ' free trade in goods.',
          ),
        },
      ),
      by.abroad.agreements.ecTradeAgreements.of({ eu_moldova: 2014 }, 2026, {
        at: 'Table "Agreements in place"; policy.trade.ec.europa.eu/eu-trade-relationships-country-and-region/countries-and-regions/moldova_en, "Since the Agreement\'s provisional application since September 2014"',
      }),
      by.abroad.agreements.ukPreferentialTariffs.of({ uk_moldova: 2021 }, 2026, {
        note: 'United Kingdom - Moldova, Republic of: free trade in goods. Lower customs that began on 1 January 2021 are in the law since the evening before.',
      }),
    ),
  },

  links: {
    sellsTo: table.links.sellsTo.MDA,
    ownsCompaniesIn: joined(
      by.links.ownsCompaniesIn.imfDip.of({ other: 101_800_000 }, 2025, {
        at: 'IMF DIP, reported by partners, INWD_D_NETLA_FALL_ALL, counterpart MDA, sum of 68 small pairs',
        note: 'All pairs come to 0.5 billion dollars, and the total of direct investment abroad in the record by kind to 0.7 billion dollars (2025), a difference of -0.3 billion dollars. Two things make that total larger: it leaves in the loans that companies abroad gave to their owners here, which this table takes off, and some countries value companies there at market prices and here by the books, as the USA does.',
      }),
      by.links.ownsCompaniesIn.imfDipMeasured.of(
        {
          CYP: 41_140_000,
          CZE: 48_100_000,
          ITA: 28_880_000,
          NLD: -27030000,
          POL: 50_530_000,
          ROU: 209_600_000,
        },
        2025,
        {
          note: words('MDA does not report, so this is what ', {
            CYP: 'CYP reports. Many companies there only pass the money on to other countries.',
            CZE: 'CZE reports.',
            ITA: 'ITA reports.',
            NLD: 'NLD reports. Below zero: the companies there lent more to their owners than the stake is worth. Many companies there only pass the money on to other countries.',
            POL: 'POL reports.',
            ROU: 'ROU reports.',
          }),
        },
      ),
    ),
  },

  // What the country makes

  economy: {
    gdp: by.economy.gdp.worldBank.of(20_351_796_280, 2025),
    gdpAtHomePrices: by.economy.gdpAtHomePrices.of(47_200_529_220, 2025),
    growth: by.economy.growth.of(0.02416497346, 2025),
    usualGrowth: by.economy.usualGrowth.of(0.0345, 2031, { note: note.trendGrowthReal4 }),
    usualRiseOfPrices: by.economy.usualRiseOfPrices.of(0.0532, 2031, {
      note: 'Middle of the last three years of the forecast: 5.3, 5.3, 5.3%',
    }),
    inflation: by.economy.inflation.of(0.0775904124, 2025),
    inflationExpected: by.economy.inflationExpected.of(0.0609876, 2031, {
      note: 'Yearly projections: 2026 7.4%, 2027 9.0%, 2028 5.3%, 2029 5.0%, 2030 5.0%, 2031 5.0%',
    }),
    inflationByYear: joined(
      by.economy.inflationByYear.of({ '2026': 0.073614 }, 2026, {
        note: note.inflationExpectedByYear,
      }),
      by.economy.inflationByYear.of({ '2027': 0.089867 }, 2027),
      by.economy.inflationByYear.of({ '2028': 0.053106 }, 2028),
      by.economy.inflationByYear.of({ '2029': 0.05 }, 2029),
      by.economy.inflationByYear.of({ '2030': 0.05 }, 2030),
      by.economy.inflationByYear.of({ '2031': 0.05 }, 2031),
    ),
    householdsBuy: by.economy.householdsBuy.worldBank.of(0.8651536778, 2025),
    investment: by.economy.investment.worldBank.of(0.2203820392, 2025),
    stateBuys: by.economy.stateBuys.worldBank.of(0.1846131748, 2025),
    exports: by.economy.exports.worldBank.of(0.3175193205, 2025),
    imports: by.economy.imports.worldBank.of(0.6091424074, 2025),
    goesToWorkers: by.economy.goesToWorkers.of(0.60038, 2025, { note: note.labourShare }),
    capitalPerGdp: by.economy.capitalPerGdp.of(3.4199, 2023),
    wearOfCapital: by.economy.wearOfCapital.of(0.0618, 2023),
    wearsOutWithoutHomes: estimatedBy(method.wearWithoutHomes),
    homes: estimatedBy(method.banksFill),
    wearOfHomes: estimatedBy(method.banksFill),
    resourceRents: by.economy.resourceRents.of(0.0024, 2021),
    slumpsLast: estimatedBy(method.slumpMonths),
    miningIsFuel: estimatedBy(method.miningFuelShareRents),
    miningIsTheStates: estimatedBy(method.miningStateShareFill),
  },

  industries: {
    valueAdded: withRest(
      by.industries.valueAdded.undataAccounts.of(
        {
          agri: 0.073763,
          mining: 0.0025506,
          utilities: 0.020912,
          construction: 0.071615,
          info_comms: 0.075423,
          real_estate: 0.0778,
          admin_support: 0.011992,
          public_admin: 0.041128,
          education: 0.062168,
        },
        2025,
      ),
      estimatedBy(method.foodFactories, method.sectorAccounts),
    ),
    paysEmployees: withRest(
      by.industries.paysEmployees.of(
        {
          agri: 0.2094,
          mining: 0.4016,
          construction: 0.2812,
          info_comms: 0.7087,
          real_estate: 0.08353,
          admin_support: 0.608,
          public_admin: 0.9168,
          education: 0.9462,
          arts_sport: 0.7038,
          personal_household: 0.545,
        },
        2024,
      ),
      estimatedBy(method.kindPayGroup),
    ),
    workForThemselves: withRest(
      joined(
        by.industries.workForThemselves.ilostatStatusKind.of(
          {
            agri: 0.9222,
            construction: 0.4257,
            info_comms: 0.05697,
            education: 0.0101,
            arts_sport: 0.06444,
          },
          2025,
          {
            at: words(
              'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 ',
              {
                agri: 'A,',
                construction: 'F,',
                info_comms: 'J,',
                education: 'P,',
                arts_sport: 'R,',
              },
              ' 2025',
            ),
          },
        ),
        by.industries.workForThemselves.ilostatStatusKindStatusByRest.of(
          {
            mining: 0,
            utilities: 0.001562,
            real_estate: 0.03624,
            admin_support: 0.01542,
            public_admin: 0,
            personal_household: 0.3368,
          },
          2025,
          {
            at: words(
              'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 ',
              {
                mining: 'B,',
                utilities: 'D E,',
                real_estate: 'L,',
                admin_support: 'N,',
                public_admin: 'O U,',
                personal_household: 'S T,',
              },
              ' 2025',
            ),
          },
        ),
      ),
      estimatedBy(method.kindPayGroup),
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
    loanRate: by.companies.loanRate.wbLendingRate.of(0.0899, 2025),
    cash: estimatedBy(method.banksFill),
    profitsOwnedAbroad: by.companies.profitsOwnedAbroad.of(0.0918, 2023, {
      at: 'IMF BOP, debit: D_F5_D4S (direct investment income on equity, with reinvested earnings) + P_F5_D4S (portfolio equity income), 2021, 2022, 2023, 0.0367 of GDP (World Bank NY.GDP.MKTP.CD); over GDP times one minus the labour share (0.3996 of GDP)',
    }),
    profitsFromAbroad: by.companies.profitsFromAbroad.of(0.0008, 2023),
    machinesFromAbroad: estimatedBy(method.machineImportFill),
    pricePerProfit: estimatedBy(method.fillMedian),
    safeReturn: estimatedBy(method.safeReturn),
    ownersAskForRisk: by.companies.ownersAskForRisk.of(0.126, 2026),
    lendersAskForRisk: estimatedBy(method.lendersAskRisk),
    lostToCrime: estimatedBy(method.gapMedianPeers),
    theftInsured: estimatedBy(method.gapMedianPeers),
    capital: estimatedBy(method.capitalFill),
    borrowed: estimatedBy(method.fillMedian),
    profitTax: by.companies.profitTax.of(0.12, 2026),
    newCapitalTax: estimatedBy(method.newCapitalTaxFill),
    employersCloseBySize: estimatedBy(method.largeClosingElsewhere),
    staffInClosingBySize: estimatedBy(method.largeClosingElsewhere),
  },

  farms: {
    workers: by.farms.workers.of(
      { alone: 0.8987, employees: 0.07783, employers: 0.0003231, helping: 0.02317 },
      2025,
      { at: 'EMP_TEMP_SEX_STE_ECO_NB, BA:571, ECO_AGGREGATE_AGR, 2025' },
    ),
  },

  // Households and homes

  households: {
    /** The survey asked what people spend. */
    surveyCounts: 'spending',
    income: by.households.income.of(
      {
        d1: 0.0426,
        d2: 0.0559,
        d3: 0.0651,
        d4: 0.073,
        d5: 0.082,
        d6: 0.0918,
        d7: 0.103,
        d8: 0.1186,
        d9: 0.141,
        d10: 0.2271,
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
    inequality: by.households.inequality.of(0.2679, 2024, {
      at: 'PIP pip endpoint, survey HBS 2024, welfare_type=consumption; gini',
    }),
    wealth: estimatedBy(method.fillMedian),
    spend: by.households.spend.incomeSurveys.of(
      {
        d1: 0.0426,
        d2: 0.0559,
        d3: 0.0651,
        d4: 0.073,
        d5: 0.082,
        d6: 0.0918,
        d7: 0.103,
        d8: 0.1186,
        d9: 0.141,
        d10: 0.2271,
      },
      2024,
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
    povertyLine: by.households.povertyLine.of(1592, 2025, {
      at: 'PIP pip endpoint, year 2025, fill_gaps, column spl: 7.264 international dollars of 2021 a day',
      note: '7.26 a day in international dollars of 2021. The newest survey is of 2024, and the World Bank carries it on to 2025. What one person lives on, after taxes and help from the state; pay is before tax, and one pay often feeds a family.',
    }),
    belowPovertyLine: by.households.belowPovertyLine.of(0.1211, 2025, {
      note: note.belowPovertyLine9,
    }),
    otherEarner: estimatedBy(method.otherEarnerFilled),
    online: by.households.online.of(0.7737, 2024),
    electricity: by.households.electricity.of(1, 2024),
  },

  homes: {
    tenure: by.homes.tenure.undataCensusHomes.of({ rent_market: 0.0355 }, 2014),
    taxOfGdp: by.homes.taxOfGdp.of(0.000798, 2025),
  },

  baskets: {
    spending: estimatedBy(method.spendingShareFill),
    byIndustry: estimatedBy(method.spendingRatioFill),
    incomeFrom: estimatedBy(method.fillMedian),
  },

  // Crime

  crime: {
    murders: by.crime.murders.of(2.543, 2023),
    thefts: estimatedBy(method.gapMedianPeers),
  },
});
