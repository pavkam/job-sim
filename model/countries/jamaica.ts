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

export const jamaica = countryModel({
  name: 'Jamaica',
  code: 'JAM',
  region: 'Americas',
  incomeLevel: 'Upper-middle income',

  // Who lives there

  population: {
    size: by.population.size.of(2_837_077, 2025),
    ages: by.population.ages.of(
      { '0_14': 0.1828499574, '15_64': 0.7313592949, '65_plus': 0.0857907477 },
      2025,
    ),
    yearsOfLife: by.population.yearsOfLife.of(71.606, 2024),
    middleAgeOfAdults: by.population.middleAgeOfAdults.of(40.9, 2026),
    yearsLeftAtMiddleAge: by.population.yearsLeftAtMiddleAge.of(34, 2026, {
      note: 'At the age of 40.9, if people of each age go on dying as often as now',
    }),
    deathsOfWorkingAge: estimatedBy(method.workingAgeDeathsFromAdultMortality),
    suicides: by.population.suicides.of(1.69, 2021),
    beliefs: by.population.beliefs.of(
      { other: 0.099, christian: 0.689, unaffiliated: 0.213 },
      2011,
      {
        at: 'The World Factbook, edition of January 2026, central-america-n-caribbean/jm, People and Society: Religions',
        note: "The Factbook lists: Protestant 64.8% (includes Seventh Day Adventist 12.0%, Pentecostal 11.0%, Other Church of God 9.2%, New Testament Church of God 7.2%, Baptist 6.7%, Church of God in Jamaica 4.8%, Church of God of Prophecy 4.5%, Anglican 2.8%, United Church 2.1%, Methodist 1.6%, Revived 1.4%, Brethren 0.9%, and Moravian 0.7%), Roman Catholic 2.2%, Jehovah's Witness 1.9%, Rastafarian 1.1%, other 6.5%, none 21.3%, unspecified 2.3% (2011 est.). We add up the groups it names into seven.",
      },
    ),
    cameFrom: table.population.cameFrom.JAM,
    netMigration: by.population.netMigration.of(-0.00307, 2024),
  },

  // Work and pay

  work: {
    force: by.work.force.of(1_536_514, 2025),
    employed: by.work.employed.of(1_486_353, 2025),
    unemployed: by.work.unemployed.of(0.032646, 2025),
    outForAYear: by.work.outForAYear.of(0.396652, 2024, {
      at: 'UNE_TUNE_SEX_AGE_DUR_NB_A; sex=SEX_T; DUR_AGGREGATE_MGE12 / the sum of all durations given; survey BA:65',
      note: 'Unemployed for 12 months or more, divided by all unemployed whose duration is known, national labour-force survey. The duration is unknown for 25% of them.',
    }),
    findWorkInAMonth: estimatedBy(method.jobFindingFromLongTerm),
    takePart: by.work.takePart.of(0.66277, 2025),
    forTheState: by.work.forTheState.workSurveys.of(0.127673, 2024, {
      at: 'EMP_TEMP_SEX_AGE_INS_NB_A; sex=SEX_T; survey BA:65',
    }),
    selfEmployed: by.work.selfEmployed.of(0.357281, 2025),
    informal: by.work.informal.of(0.569, 2024, {
      at: 'EMP_NIFL_SEX_RT_A; sex=SEX_T; survey BA:65',
    }),
    informalOutsideFarms: by.work.informalOutsideFarms.of(0.51208, 2024, {
      at: 'SDG_0831_SEX_ECO_RT_A; sex=SEX_T; classif1=ECO_SECTOR_NAG; survey BA:65',
    }),
    averagePay: estimatedBy(method.averagePayFromCostRatio),
    readyForAi: by.work.readyForAi.of(0.434, 2023),
    groups: estimatedBy(method.groupSplitOwn),
    payOfGroups: estimatedBy(method.payByGroup),
    payMedian: by.work.payMedian.of(0.4666, 2014, {
      at: 'EAR_EMTM_SEX_NB_A / EAR_EMTA_SEX_NB_A; SEX_T; survey BA:65',
    }),
    bestPaidTenthFrom: estimatedBy(method.payTopTenth),
    paySpreadWithin: estimatedBy(method.paySpreadWithin),
    payOfTenths: by.work.payOfTenths.of(
      {
        d1: 0.00629,
        d2: 0.01316,
        d3: 0.02003,
        d4: 0.02843,
        d5: 0.04227,
        d6: 0.06666,
        d7: 0.08187,
        d8: 0.1254,
        d9: 0.1846,
        d10: 0.4313,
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
    workplaces: withRest(
      by.work.workplaces.iloWorkplaceSize.of({ large: 0.2254 }, 2024, {
        at: 'EMP_TEMP_SEX_ECO_EST_NB, BA:65, making, building, mines and power, and market services, 2024',
        note: 'Workers by the size of their workplace, outside farming and government. A branch of a large company can be small. Reported counts are 386,818 in places with 1–4 people, 263,598 with 5–49 and 189,309 with 50 or more. Only the large share is observed. We allocate 40.15% of the middle group to 5–9, the median of 77 surveys. Allocating none or all puts the 1–9 share between 46.06% and 77.46%, and 10–49 between 0% and 31.39%. We exclude 61,319 with unknown size. The shares cover 839,725 with a known size.',
      }),
      estimatedBy(method.workplaceSizeSplit),
    ),
    payWhereTheyCameFrom: estimatedBy(method.migrantsHome),
    workWhereTheyCameFrom: estimatedBy(method.migrantsHome),
    yearsInTheJob: estimatedBy(method.fillMedian),
  },

  jobs: {
    workers: withRest(
      joined(
        by.jobs.workers.of({ doctors: 0.000879 }, 2023),
        by.jobs.workers.of({ primary_teach: 0.014542 }, 2024, {
          at: 'SE.PRM.TCHR 2024 + SE.PRE.TCHR 2019 Teachers in primary and pre-primary education (number, World Bank WDI from UNESCO)',
          note: 'The newest count of each, from two different years: 11,768 primary teachers in 2024 and 9,847 pre-primary teachers in 2019, divided by all workers. The year of this record is the newer one. Teaching assistants and private-school teachers are counted differently between countries.',
        }),
      ),
      estimatedBy(method.occupationSplitOwn, method.detailPublishedNurses, method.detailSplitUs),
    ),
    pay: estimatedBy(method.payByOccupationUsSpread, method.healthPayRelation),
    hours: withRest(table.jobs.hours.JAM, estimatedBy(method.hoursOfGroup)),
    byIsco: by.jobs.byIsco.of(
      {
        '1': 98_507,
        '2': 133_356,
        '3': 94_248,
        '4': 145_716,
        '5': 351_917,
        '7': 181_502,
        '8': 77_653,
        '96': 403_455,
      },
      2025,
    ),
    informalByIsco: by.jobs.informalByIsco.of(
      {
        '1': 0.1232,
        '2': 0.1092,
        '3': 0.1892,
        '4': 0.1889,
        '5': 0.4034,
        '6': 0.7375,
        '7': 0.761,
        '8': 0.5348,
        '9': 0.6622,
      },
      2024,
      {
        at: 'EES_TEES_SEX_IFL_OCU_NB_A, JAM, BA:65, both sexes, informal over all, ISCO-08 major groups',
      },
    ),
    stateByIsic: table.jobs.stateByIsic.JAM,
    byIsic: table.jobs.byIsic.JAM,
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
    notice: by.jobLoss.notice.of({ y1: 0.462, y5: 0.923, y10: 1.385 }, 2019, {
      at: words(
        'Panel 2003-2019, EW2020, Jamaica, Notice period for redundancy dismissal, ',
        { y1: '1 year of tenure: 2', y5: '5 years of tenure: 4', y10: '10 years of tenure: 6' },
        ' weeks',
      ),
    }),
    severance: by.jobLoss.severance.of({ y1: 0, y5: 2.308, y10: 4.615 }, 2019, {
      at: words(
        'Panel 2003-2019, EW2020, Jamaica, Severance pay for redundancy dismissal, ',
        { y1: '1 year of tenure: 0', y5: '5 years of tenure: 10', y10: '10 years of tenure: 20' },
        ' weeks',
      ),
    }),
    temporary: by.jobLoss.temporary.ilostatTemporary.of(0.1441, 2023, {
      at: 'EES_XTMP_SEX_RT_A, survey BA:65, 2023',
    }),
    temporaryByGroup: estimatedBy(method.temporaryFill),
    temporaryLasts: estimatedBy(method.fillMedian),
    shortTimeMonths: estimatedBy(method.lawNotRead),
  },

  leavingWork: {
    pensionAge: estimatedBy(method.pensionAgeFill),
    pension: estimatedBy(method.fillMedian),
    pensionReaches: by.leavingWork.pensionReaches.of(0.878, 2022),
    disabilityReaches: by.leavingWork.disabilityReaches.of(0.355, 2021),
    retireEarly: estimatedBy(method.earlyExitAgeMix),
    retireEarlyYears: estimatedBy(method.earlyExitYears),
    leaveIll: estimatedBy(method.earlyExitAgeMix),
    leaveIllYears: estimatedBy(method.earlyExitYears),
  },

  // The state

  state: {
    income: by.state.income.oecdTaxes.of(0.273646, 2025, {
      at: 'OECD Global Revenue Statistics (DF_RSGLOBAL), sector S1311, 2024, 28.35% of GDP; over IMF WoRLD revenue G1 2024 (30.84% of GDP): 91.9% of the state income; times the state income of the WEO, 29.77% of GDP (2025)',
      note: 'In the coverage the IMF uses for this country: the central government. The OECD counts more taxes than the IMF counts revenue, so they count different parts of the state: the IMF figures are used',
    }),
    spends: by.state.spends.imfOutlook.of(0.32302101, 2025),
    onWelfare: estimatedBy(method.fillMedian),
    onUnemployment: estimatedBy(method.unemploymentSpending),
    onHealth: by.state.onHealth.of(0.048935523, 2023),
    onPolice: estimatedBy(method.fillMedian),
    onPrisons: estimatedBy(method.fillMedian),
    balance: by.state.balance.imfOutlook.of(-0.02532941, 2025),
    debt: by.state.debt.imfOutlook.of(0.65972692, 2025),
    interestPaid: by.state.interestPaid.imfOutlook.of(0.073671, 2025, {
      note: "Interest bill 4.9% of GDP over gross debt, general government, after the interest the state receives. The World Bank's interest payments of the central government give less (5.97% in 2020)",
    }),
    yearsUntilRepaid: estimatedBy(method.fillMedian),
    trusted: estimatedBy(method.gapMedianPeers),
    fund: by.state.fund.usIcs2025Measured.of(0, 2025, {
      at: 'section 6, Sovereign Wealth Funds, JAM: "Jamaica does not have a sovereign wealth fund or an asset management bureau."',
    }),
    stateOwesTo: by.state.stateOwesTo.imfMfs.of(
      { abroad: 0.5271, banks: 0.1159, central_bank: 0.09285, funds: 0, others: 0.2641 },
      2025,
      {
        at: 'IMF MFS_CBS, MFS_ODC, MFS_OFC, JAM, 2025, claims on central (S1311MIXED) and on state and local government (S13M1), over WEO GGXWDG_NGDP x NGDP. Abroad: World Bank external debt statistics DT.DOD.DECT.CD.GG.AR.US over WEO debt, end of 2025',
        note: {
          abroad:
            'What the state owes abroad at the end of 2025, from external debt statistics, over all its debt.',
          funds:
            'Insurers, pension and investment funds do not report to the IMF here. They are among the others.',
          others: 'What is left of the debt. Insurers, pension and investment funds are in it.',
          rest: '',
        },
      },
    ),
    invests: estimatedBy(method.fillMedian),
    budgetRule: by.state.budgetRule.imfFiscalRulesWb.of({ unread: 1 }, 2021, {
      at: 'LU_Fiscal_Rules_Thru_2022.dta, jamaica, 2021',
    }),
  },

  taxation: normalTaxation.adjusted({
    brings: by.taxation.brings.oecdTaxes.of(
      {
        other: 0.0302585,
        consumption: 0.14024,
        income: 0.0472993,
        profit: 0.0311902,
        property: 0.00376093,
        social: 0,
        trade: 0.0208979,
      },
      2025,
      {
        at: words(
          'OECD Global Revenue Statistics (DF_RSGLOBAL), sector S1311, 2024, 28.35% of GDP; this kind is ',
          {
            other: '11.1%',
            consumption: '51.2%',
            income: '17.3%',
            profit: '11.4%',
            property: '1.4%',
            social: '0.0%',
            trade: '7.6%',
          },
          ' of the taxes, applied to tax_revenue',
        ),
        note: {
          other:
            'Income tax without a known payer: 40.91 billion JMD in 2024 for the central government, published by the OECD under heading 1300. That is 4.77% of all taxes, by our calculation. Nobody says whether people or companies paid it, so it stays here',
          rest: '',
        },
      },
    ),
  }),

  // Money and banks

  currency: floatingCurrency({
    name: 'Jamaican dollar',
    bank: {
      rate: measured(
        share(0.065),
        from.cbBojJamaica.at(
          'Bank of Jamaica, monetary policy press release of November 2026, 19 November 2026',
          2026,
        ),
      ),
      target: measured(
        share(0.05),
        from.cbTargetJam.at(
          'Central bank page: "to achieve an inflation target of 4 to 6 per cent per annum over the current three-year period"',
          2026,
          'Range 4% to 6%. Annual point-to-point CPI. PDF, November 2026 report. No centre stated.',
        ),
        method.targetMidpoint,
      ),
    },
    seen: from.imfAr2026.at(
      'Appendix II.9, pp. 19-23: Jamaica, row "Stabilized arrangement", column "Inflation-targeting framework"',
      2026,
      note.monetaryRegime,
    ),
  }),

  money: {
    arrangement: by.money.arrangement.of({ stabilised: 1 }, 2026, {
      at: 'Appendix II.9, pp. 19-23: Jamaica, row "Stabilized arrangement", column "Inflation-targeting framework"',
    }),
    steeredAgainst: by.money.steeredAgainst.of({ USD: 1 }, 2026, {
      at: 'Appendix II.9, pp. 19-23: Jamaica, row "Stabilized arrangement", column "Inflation-targeting framework"',
    }),
    loansFollowTheRate: estimatedBy(method.loanRateFollows),
    inflationThisYear: by.money.inflationThisYear.of(0.05948, 2026, {
      note: 'From December to December: 5.4%',
    }),
    targetSince: measured(
      calendarYear(2017),
      from.aimJamaica.at(
        '"In September 2017, the Minister of Finance and the Public Service set a continuous medium-term inflation target of 4.0 per cent to 6.0 per cent"',
        2017,
        'To be kept from April 2018 on',
      ),
    ),
  },

  banks: {
    paysTimeSavers: by.banks.paysTimeSavers.wbDepositRate.of(0.0516, 2025),
    capital: estimatedBy(method.banksFill),
    capitalForRisk: estimatedBy(method.banksFill),
    badLoans: estimatedBy(method.fillMedian),
    officeLoans: estimatedBy(method.officeLoansFromBankCredit),
    officesEmpty: estimatedBy(method.officeVacancyNatural),
    countryOwesBanksAbroad: by.banks.countryOwesBanksAbroad.of(1_880_000_000, 2025, {
      at: 'WS_LBS_D_PUB, 2025-Q4, stocks, claims, loans and deposits (G), all reporting countries (5A), counterparty JM',
    }),
    countryOwesAbroadWithinAYear: by.banks.countryOwesAbroadWithinAYear.wbQeds.of(0.1295, 2025),
  },

  // Trade, and what is owned abroad

  abroad: {
    inWhatHouseholdsBuy: estimatedBy(method.fillMedian),
    fuel: by.abroad.fuel.of(-0.0597, 2025, {
      note: 'Exports of fuel 1.7% of GDP, imports 7.7%. Positive: the country loses when the price falls.',
    }),
    metals: by.abroad.metals.of(0.0297, 2025, {
      note: 'Exports of ores and metals 3.1% of GDP, imports 0.1%. Positive: the country loses when the price falls.',
    }),
    food: by.abroad.food.of(-0.052, 2025, {
      note: 'Exports of food 2.1% of GDP, imports 7.3%. Positive: the country loses when the price falls.',
    }),
    visitorsSpend: by.abroad.visitorsSpend.of(0.180968, 2025),
    travellersSpend: by.abroad.travellersSpend.of(0.0137705, 2025),
    sentHome: by.abroad.sentHome.of(0.162914, 2025),
    sentAway: by.abroad.sentAway.of(0.0146264, 2025),
    exportsBilledIn: estimatedBy(method.billedFill),
    importsBilledIn: estimatedBy(method.billedFill),
    soldAtWorldPrice: by.abroad.soldAtWorldPrice.of(
      { food: 0.0757, fuel: 0.0669, metals: 0.111 },
      2025,
    ),
    boughtAtWorldPrice: by.abroad.boughtAtWorldPrice.of(
      { food: 0.1639, fuel: 0.1948, metals: 0.0026 },
      2025,
    ),
    countryOwnsAbroad: by.abroad.countryOwnsAbroad.imfIipKinds.of(
      {
        all: 0.674,
        bonds: 0.1513,
        derivatives: 0,
        direct: 0.05017,
        loans: 0.1707,
        reserves: 0.279,
        shares: 0.02274,
      },
      2025,
    ),
    countryOwesAbroad: by.abroad.countryOwesAbroad.of(
      { all: 1.671, bonds: 0.1514, derivatives: 0, direct: 0.8594, loans: 0.4777, shares: 0.1829 },
      2025,
    ),
    earns: by.abroad.earns.of(
      { all: 0.01678, direct: 0.0004201, loans: 0.003794, reserves: 0.01 },
      2025,
      {
        at: words(
          'IMF BOP, JAM, CD_T, ',
          { all: '_T_F_D4P,', direct: 'D_F_D4P,', loans: 'O_F_D4P,', reserves: 'R_F_D4P,' },
          ' US dollars, 2025',
        ),
        note: { all: 'The kinds given leave 0.3% of GDP without a name.', rest: '' },
      },
    ),
    pays: by.abroad.pays.of({ all: 0.03225, direct: 0.003196, loans: 0.01232 }, 2025, {
      at: words(
        'IMF BOP, JAM, DB_T, ',
        { all: '_T_F_D4P,', direct: 'D_F_D4P,', loans: 'O_F_D4P,' },
        ' US dollars, 2025',
      ),
      note: { all: 'The kinds given leave 1.7% of GDP without a name.', rest: '' },
    }),
    rateOfOtherBanks: estimatedBy(method.policyRateAbroad),
    stateDebtAbroadIn: by.abroad.stateDebtAbroadIn.of(
      { other: 0.03954, EUR: 0.00228, USD: 0.9582 },
      2025,
    ),
    countryOwnsAbroadIn: estimatedBy(method.currencySharesFilled),
    countryOwesAbroadIn: estimatedBy(method.currencySharesFilled),
    agreements: joined(
      by.abroad.agreements.ecTradeAgreements.of({ eu_cariforum_states: 2008 }, 2026, {
        note: note.inTradeAgreement7,
      }),
      by.abroad.agreements.ukPreferentialTariffs.of({ uk_cariforum_states: 2021 }, 2026, {
        note: note.inTradeAgreement53,
      }),
    ),
  },

  links: {
    sellsTo: table.links.sellsTo.JAM,
    holdsStateBondsOf: by.links.holdsStateBondsOf.usTicHolders.of({ USA: 2_044_000_000 }, 2025, {
      at: 'US Treasury TIC, table 3, column for_treas_pos, Jamaica, 2025-12: 2044 million dollars',
    }),
    ownsCompaniesIn: joined(
      by.links.ownsCompaniesIn.imfDip.of({ other: 16_210_000 }, 2025, {
        at: 'IMF DIP, reported by partners, INWD_D_NETLA_FALL_ALL, counterpart JAM, sum of 58 small pairs',
        note: 'All pairs come to 1.4 billion dollars, and the total of direct investment abroad in the record by kind to 1.1 billion dollars (2025), a difference of 0.3 billion dollars. Two things make that total larger: it leaves in the loans that companies abroad gave to their owners here, which this table takes off, and some countries value companies there at market prices and here by the books, as the USA does.',
      }),
      by.links.ownsCompaniesIn.imfDipMeasured.of(
        {
          CRI: 60_900_000,
          DOM: 62_500_000,
          ESP: -275000000,
          GBR: 24_220_000,
          GTM: 48_510_000,
          MEX: 317_300_000,
          MUS: 57_000_000,
          NLD: -199800000,
          PAN: 1_163_000_000,
          SLV: 31_520_000,
          USA: 140_000_000,
        },
        2025,
        {
          note: words('JAM does not report, so this is what ', {
            CRI: 'CRI reports.',
            DOM: 'DOM reports.',
            ESP: 'ESP reports. Below zero: the companies there lent more to their owners than the stake is worth.',
            GBR: 'GBR reports.',
            GTM: 'GTM reports.',
            MEX: 'MEX reports.',
            MUS: 'MUS reports. Many companies there only pass the money on to other countries.',
            NLD: 'NLD reports. Below zero: the companies there lent more to their owners than the stake is worth. Many companies there only pass the money on to other countries.',
            PAN: 'PAN reports. Many companies there only pass the money on to other countries.',
            SLV: 'SLV reports.',
            USA: 'USA reports.',
          }),
        },
      ),
    ),
  },

  // What the country makes

  economy: {
    gdp: by.economy.gdp.worldBank.of(22_704_903_220, 2025),
    gdpAtHomePrices: by.economy.gdpAtHomePrices.of(37_752_923_490, 2025),
    growth: by.economy.growth.of(0.002, 2025),
    usualGrowth: by.economy.usualGrowth.of(0.016, 2031, {
      note: 'Middle of the last three years of the forecast: 1.6, 1.6, 1.6%',
    }),
    usualRiseOfPrices: by.economy.usualRiseOfPrices.of(0.04781, 2031, {
      note: 'Middle of the last three years of the forecast: 4.8, 4.8, 4.8%',
    }),
    inflation: by.economy.inflation.of(0.04004590481, 2025),
    inflationExpected: by.economy.inflationExpected.of(0.0526173, 2031, {
      note: 'Yearly projections: 2026 5.9%, 2027 5.5%, 2028 5.1%, 2029 5.0%, 2030 5.0%, 2031 5.0%',
    }),
    inflationByYear: joined(
      by.economy.inflationByYear.of({ '2026': 0.059484 }, 2026, {
        note: note.inflationExpectedByYear,
      }),
      by.economy.inflationByYear.of({ '2027': 0.055425 }, 2027),
      by.economy.inflationByYear.of({ '2028': 0.051244 }, 2028),
      by.economy.inflationByYear.of({ '2029': 0.049719 }, 2029),
      by.economy.inflationByYear.of({ '2030': 0.049869 }, 2030),
      by.economy.inflationByYear.of({ '2031': 0.05 }, 2031),
    ),
    householdsBuy: by.economy.householdsBuy.unSnaMainAggregates.of(0.763075, 2024, {
      note: 'All five parts from the same table and year. Investment is gross fixed capital formation; the parts leave out changes in inventories, so they add up to 99.7% of GDP. The UN fills years a country has not reported with its own estimates; the table does not say which.',
    }),
    investment: by.economy.investment.unSnaMainAggregates.of(0.204496, 2024, {
      note: 'All five parts from the same table and year. Investment is gross fixed capital formation; the parts leave out changes in inventories, so they add up to 99.7% of GDP. The UN fills years a country has not reported with its own estimates; the table does not say which.',
    }),
    stateBuys: by.economy.stateBuys.unSnaMainAggregates.of(0.136002, 2024, {
      note: 'All five parts from the same table and year. Investment is gross fixed capital formation; the parts leave out changes in inventories, so they add up to 99.7% of GDP. The UN fills years a country has not reported with its own estimates; the table does not say which.',
    }),
    exports: by.economy.exports.unSnaMainAggregates.of(0.324301, 2024, {
      note: 'All five parts from the same table and year. Investment is gross fixed capital formation; the parts leave out changes in inventories, so they add up to 99.7% of GDP. The UN fills years a country has not reported with its own estimates; the table does not say which.',
    }),
    imports: by.economy.imports.unSnaMainAggregates.of(0.430889, 2024, {
      note: 'All five parts from the same table and year. Investment is gross fixed capital formation; the parts leave out changes in inventories, so they add up to 99.7% of GDP. The UN fills years a country has not reported with its own estimates; the table does not say which.',
    }),
    goesToWorkers: by.economy.goesToWorkers.of(0.53447, 2025, { note: note.labourShare }),
    capitalPerGdp: by.economy.capitalPerGdp.of(5.8456, 2023),
    wearOfCapital: by.economy.wearOfCapital.of(0.0312, 2023),
    wearsOutWithoutHomes: estimatedBy(method.wearWithoutHomes),
    homes: estimatedBy(method.banksFill),
    wearOfHomes: estimatedBy(method.banksFill),
    resourceRents: by.economy.resourceRents.of(0.0046, 2021),
    slumpsLast: estimatedBy(method.slumpMonths),
    miningIsFuel: estimatedBy(method.miningFuelShareRents),
    miningIsTheStates: estimatedBy(method.miningStateShareFill),
  },

  industries: {
    valueAdded: withRest(
      by.industries.valueAdded.undataAccounts.of(
        {
          agri: 0.077826,
          mining: 0.0085189,
          utilities: 0.024295,
          construction: 0.055036,
          info_comms: 0.019324,
          real_estate: 0.047916,
          admin_support: 0.037771,
          public_admin: 0.077671,
          education: 0.047253,
        },
        2023,
      ),
      estimatedBy(method.sectorAccounts),
    ),
    paysEmployees: withRest(
      by.industries.paysEmployees.of(
        {
          agri: 0.2852,
          mining: 0.6885,
          construction: 0.692,
          info_comms: 0.3064,
          real_estate: 0.02599,
          admin_support: 0.7533,
          public_admin: 0.9558,
          education: 0.9081,
          arts_sport: 0.5743,
          personal_household: 0.4336,
        },
        2023,
      ),
      estimatedBy(method.kindPayGroup),
    ),
    workForThemselves: withRest(
      table.industries.workForThemselves.JAM,
      estimatedBy(method.kindPayGroup),
    ),
    workers: estimatedBy(method.sectorSplitOwn),
    soldToHouseholds: estimatedBy(method.fillMedian),
    soldAbroad: estimatedBy(method.fillMedian),
    groups: estimatedBy(method.groupBySector, method.groupBySectorCluster),
    buildsFor: estimatedBy(method.constructionShareFill),
    capital: estimatedBy(method.capitalFill),
    /** Nobody publishes what its industries buy from each other, so it has the table of the world. */
    buysFrom: worldSupply,
  },

  companies: {
    debt: estimatedBy(method.companyDebtFill),
    bankLoans: estimatedBy(method.bankLoansCompaniesCredit),
    loanRate: by.companies.loanRate.wbLendingRate.of(0.1188, 2025),
    cash: estimatedBy(method.banksFill),
    profitsOwnedAbroad: estimatedBy(method.profitOwnedAbroadIncome),
    profitsFromAbroad: estimatedBy(method.profitReceivedAbroadIncome),
    machinesFromAbroad: estimatedBy(method.machineImportFill),
    marketValue: by.companies.marketValue.of(0.510411, 2025),
    pricePerProfit: by.companies.pricePerProfit.of(17.02, 2026, {
      note: 'Median of the trailing price-to-earnings ratios of 65 listed companies; a median of companies, not the price of the whole market over its profits',
    }),
    safeReturn: estimatedBy(method.safeReturn),
    ownersAskForRisk: by.companies.ownersAskForRisk.of(0.0889, 2026),
    lendersAskForRisk: estimatedBy(method.lendersAskRisk),
    lostToCrime: estimatedBy(method.gapMedianPeers),
    theftInsured: estimatedBy(method.gapMedianPeers),
    capital: estimatedBy(method.capitalFill),
    borrowed: estimatedBy(method.fillMedian),
    profitTax: by.companies.profitTax.of(0.25, 2026),
    newCapitalTax: by.companies.newCapitalTax.of(0.26412, 2025),
    employersCloseBySize: estimatedBy(method.largeClosingElsewhere),
    staffInClosingBySize: estimatedBy(method.largeClosingElsewhere),
  },

  farms: {
    capitalPerWorker: estimatedBy(method.farmCapital),
    workers: by.farms.workers.of(
      { alone: 0.8237, employees: 0.08433, employers: 0.07465, helping: 0.01728 },
      2024,
      {
        at: 'EMP_TEMP_SEX_STE_ECO_NB, BA:65, ECO_AGGREGATE_AGR, 2024',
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
        d1: 0.0219,
        d2: 0.0353,
        d3: 0.0462,
        d4: 0.0572,
        d5: 0.0697,
        d6: 0.0838,
        d7: 0.1029,
        d8: 0.1247,
        d9: 0.1628,
        d10: 0.2955,
      },
      2021,
      {
        at: words('PIP pip endpoint, survey JSLC 2021, welfare_type=consumption; ', {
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
    inequality: by.households.inequality.of(0.3987, 2021, {
      at: 'PIP pip endpoint, survey JSLC 2021, welfare_type=consumption; gini',
    }),
    wealth: estimatedBy(method.fillMedian),
    spend: by.households.spend.incomeSurveys.of(
      {
        d1: 0.0219,
        d2: 0.0353,
        d3: 0.0462,
        d4: 0.0572,
        d5: 0.0697,
        d6: 0.0838,
        d7: 0.1029,
        d8: 0.1247,
        d9: 0.1628,
        d10: 0.2955,
      },
      2021,
      {
        at: words(
          'PIP pip endpoint, survey JSLC 2021, welfare_type=consumption; ',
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
    mortgages: estimatedBy(method.fillMedian),
    otherDebt: estimatedBy(method.fillMedian),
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
    povertyLine: by.households.povertyLine.of(2408, 2025, {
      at: 'PIP pip endpoint, year 2025, fill_gaps, column spl: 8.987 international dollars of 2021 a day',
      note: '8.99 a day in international dollars of 2021. The newest survey is of 2021, and the World Bank carries it on to 2025. What one person lives on, after taxes and help from the state; pay is before tax, and one pay often feeds a family.',
    }),
    belowPovertyLine: by.households.belowPovertyLine.of(0.2312, 2025, {
      note: note.belowPovertyLine6,
    }),
    livesAs: by.households.livesAs.of(
      {
        alone: 0.2359,
        couple_children: 0.2578,
        couple: 0.06567,
        parent_alone: 0.1321,
        wider: 0.3085,
      },
      2023,
      {
        at: words(
          'GED_TWAP_HHT_NB, BA:65, ',
          {
            alone: 'HHT_AGGREGATE_O,',
            couple_children: 'HHT_AGGREGATE_K,',
            couple: 'HHT_AGGREGATE_C,',
            parent_alone: 'HHT_AGGREGATE_L,',
            wider: 'HHT_AGGREGATE_E,',
          },
          ' 2023',
        ),
      },
    ),
    atWorkByHousehold: by.households.atWorkByHousehold.of(
      {
        men: {
          alone: 0.9179,
          couple_children: 0.9622,
          couple: 0.9529,
          parent_alone: 0.9371,
          wider: 0.8722,
        },
        women: {
          alone: 0.8559,
          couple_children: 0.7615,
          couple: 0.829,
          parent_alone: 0.7977,
          wider: 0.7486,
        },
      },
      2023,
      {
        at: words(
          'GED_PEPR_SEX_HHT_CHL_RT, BA:65, ',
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
          ' 2023',
        ),
      },
    ),
    otherEarner: estimatedBy(method.otherEarner),
    online: by.households.online.of(0.9011, 2024),
    electricity: by.households.electricity.of(0.977, 2024),
  },

  homes: {
    tenure: by.homes.tenure.undataCensusHomes.of({ rent_market: 0.2026 }, 2011),
    taxOfGdp: by.homes.taxOfGdp.of(0.003268, 2024),
  },

  baskets: {
    spending: estimatedBy(method.spendingShareFill),
    byIndustry: estimatedBy(method.spendingRatioFill),
    incomeFrom: estimatedBy(method.fillMedian),
  },

  // Crime

  crime: {
    murders: by.crime.murders.of(49.44, 2023),
    thefts: estimatedBy(method.gapMedianPeers),
  },
});
