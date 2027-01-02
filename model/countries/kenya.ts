import { countryModel } from '../kit/country';
import { estimatedBy, withRest } from '../kit/estimate';
import { joined, measured, ofGdp, share, words, years } from '../kit/number';
import * as method from '../methods';
import { floatingCurrency } from '../money/currency';
import * as note from '../notes';
import * as by from '../series';
import * as from from '../sources';
import * as table from '../tables';
import { normalTaxation } from '../taxation/normal';
import { worldSupply } from '../work/supply';

export const kenya = countryModel({
  name: 'Kenya',
  code: 'KEN',
  region: 'Africa',
  incomeLevel: 'Lower-middle income',

  // Who lives there

  population: {
    size: by.population.size.of(57_532_493, 2025),
    ages: by.population.ages.of(
      { '0_14': 0.3625779293, '15_64': 0.6072125591, '65_plus': 0.03020951161 },
      2025,
    ),
    births: by.population.births.of(0.026968, 2024),
    boysPerGirl: by.population.boysPerGirl.of(1.021, 2024),
    girlsLostInFirstYear: by.population.girlsLostInFirstYear.of(0.0304, 2024),
    boysLostInFirstYear: by.population.boysLostInFirstYear.of(0.0376, 2024),
    yearsOfLife: by.population.yearsOfLife.of(63.834, 2024),
    middleAgeOfAdults: by.population.middleAgeOfAdults.of(33.8, 2026),
    yearsLeftAtMiddleAge: by.population.yearsLeftAtMiddleAge.of(35.7, 2026, {
      note: 'At the age of 33.8, if people of each age go on dying as often as now',
    }),
    deathsOfWorkingAge: estimatedBy(method.workingAgeDeathsFromAdultMortality),
    suicides: by.population.suicides.of(4.58, 2021),
    beliefs: by.population.beliefs.of(
      { other: 0.02, christian: 0.855, muslim: 0.109, unaffiliated: 0.016 },
      2019,
      {
        at: 'The World Factbook, edition of January 2026, africa/ke, People and Society: Religions',
        note: "The Factbook lists: Christian 85.5% (Protestant 33.4%, Catholic 20.6%, Evangelical 20.4%, African Instituted Churches 7%, other Christian 4.1%), Muslim 10.9%, other 1.8%, none 1.6%, don't know/no answer 0.2% (2019 est.). We add up the groups it names into seven.",
      },
    ),
    cameFrom: by.population.cameFrom.of(
      {
        BDI: 0.0144,
        COD: 0.0415,
        ERI: 0.0018,
        ETH: 0.0306,
        RWA: 0.0052,
        SDN: 0.0095,
        SOM: 0.405,
        SSD: 0.1157,
        TZA: 0.0331,
        UGA: 0.2767,
      },
      2024,
    ),
    netMigration: by.population.netMigration.of(-0.00093, 2024),
  },

  // Work and pay

  work: {
    force: by.work.force.of(24_925_891, 2025),
    employed: by.work.employed.of(23_572_888, 2025),
    unemployed: by.work.unemployed.of(0.054281, 2025),
    outForAYear: by.work.outForAYear.of(0.590041, 2021, {
      at: 'UNE_TUNE_SEX_AGE_DUR_NB_A; sex=SEX_T; DUR_AGGREGATE_MGE12 / the sum of all durations given; survey BX:3465',
    }),
    findWorkInAMonth: estimatedBy(method.jobFindingFromLongTerm),
    takePart: by.work.takePart.of(0.67969, 2025),
    forTheState: by.work.forTheState.workSurveys.of(0.103364, 2021, {
      at: 'EMP_TEMP_SEX_AGE_INS_NB_A; sex=SEX_T; survey BX:3465',
    }),
    selfEmployed: by.work.selfEmployed.of(0.643447, 2025),
    informal: by.work.informal.of(0.86489, 2019, {
      at: 'EMP_NIFL_SEX_RT_A; sex=SEX_T; survey BX:3465',
    }),
    informalOutsideFarms: by.work.informalOutsideFarms.of(0.81118, 2019, {
      at: 'SDG_0831_SEX_ECO_RT_A; sex=SEX_T; classif1=ECO_SECTOR_NAG; survey BX:3465',
    }),
    averagePay: by.work.averagePay.of(1639.296, 2019, {
      at: 'EAR_EMTA_SEX_ECO_CUR_NB_A; ECO_SECTOR_TOTAL; CUR_TYPE_USD; survey BX:3465 (monthly average of employees times 12)',
    }),
    readyForAi: by.work.readyForAi.of(0.445, 2023),
    groups: estimatedBy(method.groupSplitOwn),
    payOfGroups: estimatedBy(method.payByGroup),
    payMedian: by.work.payMedian.of(0.4306, 2019, {
      at: 'EAR_EMTM_SEX_NB_A / EAR_EMTA_SEX_NB_A; SEX_T; survey BX:3465',
    }),
    bestPaidTenthFrom: estimatedBy(method.payTopTenth),
    paySpreadWithin: estimatedBy(method.paySpreadWithin),
    payOfTenths: by.work.payOfTenths.of(
      {
        d1: 0.00283,
        d2: 0.00846,
        d3: 0.01482,
        d4: 0.02264,
        d5: 0.03388,
        d6: 0.04862,
        d7: 0.06911,
        d8: 0.1036,
        d9: 0.1721,
        d10: 0.5239,
      },
      2025,
    ),
    bornAbroad: estimatedBy(method.migrantsFill),
    withoutCitizenship: estimatedBy(method.migrantsFill),
    bornAbroadByGroup: estimatedBy(method.migrantsFill),
    withoutCitizenshipByGroup: estimatedBy(method.migrantsFill),
    ageWithoutCitizenship: estimatedBy(method.noncitizenAge),
    lowestPay: estimatedBy(method.minimumLowest),
    fullTimeHours: estimatedBy(method.fullTimeHoursByBands),
    agreementsCover: by.work.agreementsCover.ilostatAgreements.of(0.097, 2019, {
      at: 'ILR_CBCT_NOC_RT_A (XX:16051), 2019',
    }),
    payWhereTheyCameFrom: estimatedBy(method.migrantsHome),
    workWhereTheyCameFrom: estimatedBy(method.migrantsHome),
    yearsInTheJob: estimatedBy(method.fillMedian),
  },

  jobs: {
    workers: withRest(
      by.jobs.workers.of({ doctors: 0.000678, primary_teach: 0.016643 }, 2023, {
        at: {
          doctors:
            'SH.MED.PHYS.ZS Physicians per 1,000 people (World Bank WDI, from WHO and OECD), 2023, x SP.POP.TOTL',
          primary_teach:
            'SE.PRM.TCHR 2023 + SE.PRE.TCHR 2016 Teachers in primary and pre-primary education (number, World Bank WDI from UNESCO)',
        },
        note: {
          doctors:
            'Head count of doctors divided by all workers (ILO modelled employment). The count is the World Bank density (WHO and OECD data) times population; it counts licensed or practising doctors, which can include people not working.',
          primary_teach:
            'The newest count of each, from two different years: 281,500 primary teachers in 2023 and 110,819 pre-primary teachers in 2016, divided by all workers. The year of this record is the newer one. Teaching assistants and private-school teachers are counted differently between countries.',
        },
      }),
      estimatedBy(method.occupationSplitOwn, method.detailPublishedNurses, method.detailSplitUs),
    ),
    pay: estimatedBy(method.payByOccupationUsSpread, method.healthPayRelation),
    hours: withRest(table.jobs.hours.KEN, estimatedBy(method.hoursOfGroup, method.hoursFill)),
    trainingByLaw: joined(
      measured(
        years({ teachers: 0, primary_teach: 0 }),
        from.kenTeacherRulesNews.at(
          'What the commission for teachers said of Regulation 20 of its code',
          2026,
          words(
            '',
            {
              teachers: 'Primary and secondary schools ask for a diploma.',
              primary_teach: 'A diploma replaced the shorter certificate in 2020.',
            },
            ' It names no number of years. The site of the commission did not answer, so this is a newspaper that quotes it',
          ),
        ),
        method.trainingByLaw,
      ),
      measured(
        years({ doctors: 6 }),
        from.kenMedicineCurriculum.at('PDF page 14: not less than six years', 2026),
        method.trainingByLaw,
      ),
      measured(
        years({ nurses: 0 }),
        from.kenNursesAct.at(
          'Sections 13 and 19, PDF pages 11 and 15: a nurse has done the course that the council sets',
          2026,
          'It names no number of years. We could not open what the council sets. The college of the state takes three years (Kenya Medical Training College, Department of Nursing)',
        ),
        method.trainingByLaw,
      ),
    ),
    openByLaw: measured(
      share({ child_carers: 1 }),
      from.kenCarePolicy.at(
        'Section 2.4, PDF page 31: private child care “is not regulated by requirements such as mandatory registration, licensing”',
        2025,
        'For children under four, whom only private places and nannies care for. Teachers of kindergartens are another kind of work',
      ),
      method.openByLaw,
    ),
    byIsco: by.jobs.byIsco.of(
      {
        '1': 2_097_939,
        '2': 922_874,
        '3': 1_320_480,
        '4': 210_012,
        '5': 2_089_312,
        '7': 1_246_108,
        '8': 1_168_176,
        '96': 14_517_986,
      },
      2025,
    ),
    informalByIsco: by.jobs.informalByIsco.of(
      {
        '0': 0.3473,
        '1': 0.3036,
        '2': 0.2707,
        '3': 0.3864,
        '4': 0.1274,
        '5': 0.6514,
        '6': 0.9236,
        '7': 0.859,
        '8': 0.6205,
        '9': 0.8511,
      },
      2019,
      {
        at: 'EES_TEES_SEX_IFL_OCU_NB_A, KEN, BX:3465, both sexes, informal over all, ISCO-08 major groups',
      },
    ),
    stateByIsic: table.jobs.stateByIsic.KEN,
    byIsic: table.jobs.byIsic.KEN,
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
    notice: by.jobLoss.notice.of({ y1: 1, y5: 1, y10: 1 }, 2019),
    severance: by.jobLoss.severance.of({ y1: 0.495, y5: 2.473, y10: 4.945 }, 2019, {
      at: words(
        'Panel 2003-2019, EW2020, Kenya, Severance pay for redundancy dismissal, ',
        {
          y1: '1 year of tenure: 2.14',
          y5: '5 years of tenure: 10.71',
          y10: '10 years of tenure: 21.43',
        },
        ' weeks',
      ),
    }),
    temporary: by.jobLoss.temporary.ilostatContracts.of(0.6035, 2019, {
      at: 'EES_TEES_SEX_IND_JBC_NB_A, survey BX:3465, 2019: 2830.713 with an end date, 1859.787 without, thousand',
    }),
    temporaryByGroup: estimatedBy(method.temporaryByBranch),
    temporaryLasts: estimatedBy(method.fillMedian),
    shortTimeMonths: estimatedBy(method.lawNotRead),
  },

  leavingWork: {
    pensionAge: estimatedBy(method.pensionAgeFill),
    pension: estimatedBy(method.fillMedian),
    pensionReaches: by.leavingWork.pensionReaches.of(0.198, 2021),
    disabilityReaches: by.leavingWork.disabilityReaches.of(0.024, 2021),
    retireEarly: estimatedBy(method.earlyExitAgeMix),
    retireEarlyYears: estimatedBy(method.earlyExitYears),
    leaveIll: estimatedBy(method.earlyExitAgeMix),
    leaveIllYears: estimatedBy(method.earlyExitYears),
  },

  // The state

  state: {
    income: by.state.income.oecdTaxes.of(0.158991, 2025, {
      at: 'OECD Global Revenue Statistics (DF_RSGLOBAL), sector S1311, 2024, 15.27% of GDP; over IMF WoRLD revenue G1 2024 (16.79% of GDP): 90.9% of the state income; times the state income of the WEO, 17.48% of GDP (2025)',
      note: note.taxRevenue2,
    }),
    spends: by.state.spends.imfOutlook.of(0.23972331, 2025),
    onWelfare: by.state.onWelfare.of(0.0114181, 2023),
    onUnemployment: by.state.onUnemployment.imfStateBooks.of(0, 2023),
    onHealth: by.state.onHealth.of(0.0195431077, 2023),
    onPolice: by.state.onPolice.of(0.00860347, 2023),
    onPrisons: by.state.onPrisons.of(0.00159579, 2023),
    balance: by.state.balance.imfOutlook.of(-0.06490324, 2025),
    debt: by.state.debt.imfOutlook.of(0.71269491, 2025),
    debtHeldAbroad: by.state.debtHeldAbroad.wbQpsd.of(0.471738, 2025, {
      at: 'World Bank Quarterly Public Sector Debt, DP.DOD.DECX.CR.GG.CD / (DP.DOD.DECX.CR.GG.CD + DP.DOD.DECD.CR.GG.CD), general government, 2025Q4',
    }),
    interestPaid: by.state.interestPaid.imfOutlook.of(0.076428, 2025, {
      note: "Interest bill 5.4% of GDP over gross debt, general government, after the interest the state receives. The World Bank's interest payments of the central government give less (6.22% in 2023)",
    }),
    yearsUntilRepaid: estimatedBy(method.fillMedian),
    trusted: estimatedBy(method.gapMedianPeers),
    assetsAbroad: by.state.assetsAbroad.of(0, 2025),
    stateOwesTo: by.state.stateOwesTo.imfMfs.of(
      { abroad: 0.4717, banks: 0.2143, central_bank: 0.0513, funds: 0, others: 0.2626 },
      2025,
      {
        at: 'IMF MFS_CBS, MFS_ODC, MFS_OFC, KEN, 2025, claims on central (S1311MIXED) and on state and local government (S13M1), over WEO GGXWDG_NGDP x NGDP. Abroad: public_debt_held_abroad 2025',
        note: {
          abroad: 'The record public_debt_held_abroad, 2025.',
          funds:
            'Insurers, pension and investment funds do not report to the IMF here. They are among the others.',
          others: 'What is left of the debt. Insurers, pension and investment funds are in it.',
          rest: '',
        },
      },
    ),
    invests: estimatedBy(method.fillMedian),
    stateOwesIn: by.state.stateOwesIn.wbPublicDebtCurrency.of(
      { other: 0.45298, own: 0.54702 },
      2025,
      { at: 'Quarterly Public Sector Debt, DP.DOD.DECN.CR.GG.CD and DP.DOD.DECF.CR.GG.CD, 2025Q4' },
    ),
    budgetRule: measured(
      share({ number: 1 }),
      from.kenSenate2025.at('Recommendations: "threshold of 55%"', 2025, note.budgetRuleState7),
      method.budgetRules,
    ),
    ruleLimits: measured(
      ofGdp({ national: { debt: 0.55 } }),
      from.kenSenate2025.at(
        'Recommendations: "threshold of 55%"',
        2025,
        'Debt in present value, which is below its face value for cheap loans. It stood at 63% in June 2024, says the same report',
      ),
      method.budgetRules,
    ),
  },

  taxation: normalTaxation.adjusted({
    brings: by.taxation.brings.oecdTaxes.of(
      {
        other: 0.0165769,
        consumption: 0.0711249,
        income: 0.0379881,
        profit: 0.0185268,
        property: 0.00000738968,
        social: 0,
        trade: 0.0147666,
      },
      2025,
      {
        at: words(
          'OECD Global Revenue Statistics (DF_RSGLOBAL), sector S1311, 2024, 15.27% of GDP; this kind is ',
          {
            other: '10.4%',
            consumption: '44.7%',
            income: '23.9%',
            profit: '11.7%',
            trade: '9.3%',
            rest: '0.0%',
          },
          ' of the taxes, applied to tax_revenue',
        ),
        note: {
          other:
            'Income tax without a known payer: 211.03 billion KES in 2024 for the central government, published by the OECD under heading 1300. That is 8.84% of all taxes, by our calculation. Nobody says whether people or companies paid it, so it stays here',
          rest: '',
        },
      },
    ),
  }),

  // Money and banks

  currency: floatingCurrency({
    name: 'Kenyan shilling',
    bank: { rate: by.currency.rate.imfMfsIrMonthly.of(0.095, 2025) },
    seen: from.imfAr2026.at(
      'Appendix II.9, pp. 19-23: Kenya, row "Crawl-like arrangement", column "Inflation-targeting framework"',
      2026,
      note.monetaryRegime,
    ),
  }),

  money: {
    arrangement: by.money.arrangement.of({ crawl_like: 1 }, 2026, {
      at: 'Appendix II.9, pp. 19-23: Kenya, row "Crawl-like arrangement", column "Inflation-targeting framework"',
    }),
    steeredAgainst: by.money.steeredAgainst.of({ USD: 1 }, 2026),
    loansFollowTheRate: estimatedBy(method.loanRateFollows),
    inflationThisYear: by.money.inflationThisYear.of(0.05964, 2026, {
      note: 'From December to December: 6.7%',
    }),
  },

  banks: {
    paysTimeSavers: by.banks.paysTimeSavers.wbDepositRate.of(0.12, 2024),
    capital: by.banks.capital.of(0.1169, 2024),
    capitalForRisk: by.banks.capitalForRisk.of(0.1915, 2020),
    badLoans: by.banks.badLoans.of(0.1357297613, 2024),
    officeLoans: estimatedBy(method.officeLoansFromBankCredit),
    officesEmpty: estimatedBy(method.officeVacancyNatural),
    countryOwesBanksAbroad: by.banks.countryOwesBanksAbroad.of(9_747_000_000, 2025, {
      at: 'WS_LBS_D_PUB, 2025-Q4, stocks, claims, loans and deposits (G), all reporting countries (5A), counterparty KE',
    }),
    loansInForeignMoney: estimatedBy(method.loansForeignMoneyFilled),
    countryOwesAbroadWithinAYear: by.banks.countryOwesAbroadWithinAYear.wbIdsShort.of(
      0.01621,
      2025,
    ),
  },

  // Trade, and what is owned abroad

  abroad: {
    inWhatHouseholdsBuy: by.abroad.inWhatHouseholdsBuy.oecdTiva2026.of(0.1861, 2022),
    fuel: by.abroad.fuel.of(-0.0325, 2025, {
      note: 'Exports of fuel 0.1% of GDP, imports 3.4%. Positive: the country loses when the price falls.',
    }),
    metals: by.abroad.metals.of(-0.0009, 2025, {
      note: 'Exports of ores and metals 0.2% of GDP, imports 0.3%. Positive: the country loses when the price falls.',
    }),
    food: by.abroad.food.of(0.0057, 2025, {
      note: 'Exports of food 3.2% of GDP, imports 2.6%. Positive: the country loses when the price falls.',
    }),
    visitorsSpend: by.abroad.visitorsSpend.of(0.0281412, 2025),
    travellersSpend: by.abroad.travellersSpend.of(0.00739631, 2025),
    sentHome: by.abroad.sentHome.of(0.037617, 2025),
    sentAway: by.abroad.sentAway.of(0.0000117882, 2025),
    exportsBilledIn: by.abroad.exportsBilledIn.of(
      { other: 0.0316, EUR: 0.03587, own: 0.1042, USD: 0.8284 },
      2023,
    ),
    importsBilledIn: by.abroad.importsBilledIn.of(
      { other: 0.03347, EUR: 0.05081, own: 0.2192, USD: 0.6965 },
      2023,
    ),
    soldAtWorldPrice: by.abroad.soldAtWorldPrice.of(
      { food: 0.2, fuel: 0.0071, metals: 0.0185 },
      2025,
    ),
    boughtAtWorldPrice: by.abroad.boughtAtWorldPrice.of(
      { food: 0.1244, fuel: 0.17, metals: 0.0116 },
      2025,
    ),
    countryOwnsAbroad: by.abroad.countryOwnsAbroad.imfIipKinds.of(
      {
        all: 0.2611,
        bonds: 0.02455,
        derivatives: 0.00003943,
        direct: 0.02761,
        loans: 0.07587,
        reserves: 0.09119,
        shares: 0.04185,
      },
      2025,
    ),
    countryOwesAbroad: by.abroad.countryOwesAbroad.of(
      {
        all: 0.7356,
        bonds: 0.0824,
        derivatives: 0.000002716,
        direct: 0.08955,
        loans: 0.5589,
        shares: 0.004707,
      },
      2025,
    ),
    earns: by.abroad.earns.of(
      {
        all: 0.002953,
        bonds: 0,
        direct: 0.0002098,
        loans: 0.00003277,
        reserves: 0.002711,
        shares: 0,
      },
      2025,
    ),
    pays: by.abroad.pays.of(
      { all: 0.01866, bonds: 0.004448, direct: 0.006671, loans: 0.007431, shares: 0.0001081 },
      2025,
    ),
    rateOfOtherBanks: estimatedBy(method.policyRateAbroad),
    sellsMachines: estimatedBy(method.machineExportSplit),
    stateDebtAbroadIn: by.abroad.stateDebtAbroadIn.of(
      { other: 0.2574, EUR: 0.08039, USD: 0.6622 },
      2025,
      {
        note: words(
          'Long-term debt abroad of the state and public companies, and what the state ',
          {
            other:
              'guarantees. 3% is in yen. Debt in its own money, if any, is in here: the source has no line for it.',
            rest: 'guarantees.',
          },
        ),
      },
    ),
    countryOwnsAbroadIn: estimatedBy(method.currencySharesFilled),
    countryOwesAbroadIn: estimatedBy(method.currencySharesFilled),
    agreements: joined(
      by.abroad.agreements.ecTradeAgreements.of({ eu_kenya: 2024 }, 2026, {
        at: 'Table "Agreements in place"; policy.trade.ec.europa.eu/eu-trade-relationships-country-and-region/countries-and-regions/east-african-community-eac_en, "entered into force on 1 July 2024"',
      }),
      by.abroad.agreements.ukPreferentialTariffs.of({ uk_kenya: 2021 }, 2026),
    ),
  },

  links: {
    sellsTo: table.links.sellsTo.KEN,
    ownsCompaniesIn: joined(
      by.links.ownsCompaniesIn.imfDip.of({ other: 456_100_000 }, 2025, {
        at: 'IMF DIP, reported by partners, INWD_D_NETLA_FALL_ALL, counterpart KEN, sum of 69 small pairs',
        note: 'All pairs come to 7.3 billion dollars, and the total of direct investment abroad in the record by kind to 3.8 billion dollars (2025), a difference of 3.6 billion dollars. Two things make that total larger: it leaves in the loans that companies abroad gave to their owners here, which this table takes off, and some countries value companies there at market prices and here by the books, as the USA does.',
      }),
      by.links.ownsCompaniesIn.imfDipMeasured.of(
        { MUS: 3_883_000_000, RWA: 600_500_000, UGA: 1_498_000_000, ZAF: 296_400_000 },
        2025,
        {
          note: words('KEN does not report, so this is what ', {
            MUS: 'MUS reports. Many companies there only pass the money on to other countries.',
            RWA: 'RWA reports.',
            UGA: 'UGA reports.',
            ZAF: 'ZAF reports.',
          }),
        },
      ),
      by.links.ownsCompaniesIn.imfDipMeasured.of({ TZA: 574_400_000 }, 2023, {
        at: 'IMF DIP, TZA, reported, INWD_D_NETLA_FALL_ALL, counterpart KEN, 2023',
        note: 'KEN does not report, so this is what TZA reports.',
      }),
    ),
  },

  // What the country makes

  economy: {
    gdp: by.economy.gdp.worldBank.of(135_941_278_900, 2025),
    gdpAtHomePrices: by.economy.gdpAtHomePrices.of(403_644_276_600, 2025),
    growth: by.economy.growth.of(0.04632610938, 2025),
    usualGrowth: by.economy.usualGrowth.of(0.0497, 2031, { note: note.trendGrowthReal5 }),
    usualRiseOfPrices: by.economy.usualRiseOfPrices.of(0.04789, 2031, {
      note: 'Middle of the last three years of the forecast: 5.0, 4.8, 4.8%',
    }),
    inflation: by.economy.inflation.of(0.04069307606, 2025),
    inflationExpected: by.economy.inflationExpected.of(0.0523865, 2031, {
      note: 'Yearly projections: 2026 6.0%, 2027 5.0%, 2028 5.3%, 2029 5.2%, 2030 5.0%, 2031 5.0%',
    }),
    inflationByYear: joined(
      by.economy.inflationByYear.of({ '2026': 0.05964 }, 2026, {
        note: note.inflationExpectedByYear,
      }),
      by.economy.inflationByYear.of({ '2027': 0.049641 }, 2027),
      by.economy.inflationByYear.of({ '2028': 0.052739 }, 2028),
      by.economy.inflationByYear.of({ '2029': 0.052075 }, 2029),
      by.economy.inflationByYear.of({ '2030': 0.04999 }, 2030),
      by.economy.inflationByYear.of({ '2031': 0.050269 }, 2031),
    ),
    householdsBuy: by.economy.householdsBuy.worldBank.of(0.7694118699, 2025),
    investment: by.economy.investment.worldBank.of(0.1791693806, 2025),
    stateBuys: by.economy.stateBuys.worldBank.of(0.1121152957, 2025),
    exports: by.economy.exports.worldBank.of(0.1576406778, 2025),
    imports: by.economy.imports.worldBank.of(0.2175697681, 2025),
    goesToWorkers: by.economy.goesToWorkers.of(0.33276, 2025, { note: note.labourShare }),
    capitalPerGdp: by.economy.capitalPerGdp.of(2.2892, 2023),
    wearOfCapital: by.economy.wearOfCapital.of(0.0513, 2023),
    wearsOutWithoutHomes: estimatedBy(method.wearWithoutHomes),
    homes: estimatedBy(method.banksFill),
    wearOfHomes: estimatedBy(method.banksFill),
    resourceRents: by.economy.resourceRents.of(0.0123, 2021),
    slumpsLast: estimatedBy(method.slumpMonths),
    miningIsFuel: by.economy.miningIsFuel.of(0.112, 2024),
    miningIsTheStates: estimatedBy(method.miningStateShareFill),
  },

  industries: {
    valueAdded: withRest(table.industries.valueAdded.KEN, estimatedBy(method.tivaSplit)),
    paysEmployees: withRest(
      by.industries.paysEmployees.of(
        {
          agri: 0.07928,
          mining: 0.1731,
          construction: 0.5881,
          info_comms: 0.4109,
          real_estate: 0.09123,
          admin_support: 0.4609,
          public_admin: 0.7505,
          education: 0.925,
          arts_sport: 0.4072,
          personal_household: 0.3463,
        },
        2024,
      ),
      estimatedBy(method.kindPayGroup),
    ),
    workForThemselves: withRest(
      table.industries.workForThemselves.KEN,
      estimatedBy(method.kindPayGroup),
    ),
    workers: estimatedBy(method.sectorSplitOwn),
    soldToHouseholds: estimatedBy(method.fillMedian),
    soldAbroad: table.industries.soldAbroad.KEN,
    groups: estimatedBy(method.groupBySector, method.groupBySectorCluster),
    buildsFor: estimatedBy(method.constructionShareFill),
    capital: estimatedBy(method.capitalFill),
    /** Nobody publishes what its industries buy from each other, so it has the table of the world. */
    buysFrom: worldSupply,
  },

  companies: {
    debt: estimatedBy(method.companyDebtFill),
    bankLoans: estimatedBy(method.bankLoansCompaniesCredit),
    loanRate: by.companies.loanRate.wbLendingRate.of(0.1659, 2024),
    cash: estimatedBy(method.banksFill),
    profitsOwnedAbroad: by.companies.profitsOwnedAbroad.of(0.0089, 2023, {
      at: 'IMF BOP, debit: D_F5_D4S (direct investment income on equity, with reinvested earnings) + P_F5_D4S (portfolio equity income) when reported for every year, 2021, 2022, 2023, 0.0059 of GDP (World Bank NY.GDP.MKTP.CD); over GDP times one minus the labour share (0.6672 of GDP)',
    }),
    profitsFromAbroad: by.companies.profitsFromAbroad.of(0.0004, 2023),
    machinesFromAbroad: estimatedBy(method.machineImportFill),
    marketValue: by.companies.marketValue.of(0.167949, 2025),
    pricePerProfit: by.companies.pricePerProfit.of(11.78, 2026, {
      note: 'Median of the trailing price-to-earnings ratios of 37 listed companies; a median of companies, not the price of the whole market over its profits',
    }),
    safeReturn: estimatedBy(method.safeReturn),
    ownersAskForRisk: by.companies.ownersAskForRisk.of(0.139, 2026),
    lendersAskForRisk: estimatedBy(method.lendersAskRisk),
    lostToCrime: estimatedBy(method.gapMedianPeers),
    theftInsured: estimatedBy(method.gapMedianPeers),
    capital: estimatedBy(method.capitalFill),
    borrowed: estimatedBy(method.fillMedian),
    profitTax: by.companies.profitTax.of(0.3, 2026),
    newCapitalTax: by.companies.newCapitalTax.of(0.15954, 2025),
    employersCloseBySize: estimatedBy(method.largeClosingElsewhere),
    staffInClosingBySize: estimatedBy(method.largeClosingElsewhere),
  },

  farms: {
    capitalPerWorker: estimatedBy(method.farmCapital),
    workers: by.farms.workers.of(
      { alone: 0.3381, employees: 0.1634, employers: 0.006946, helping: 0.4915 },
      2021,
      { at: 'EMP_TEMP_SEX_STE_ECO_NB, BX:3465, ECO_AGGREGATE_AGR, 2021' },
    ),
    eatenAtHome: by.farms.eatenAtHome.of(0.548, 2005),
  },

  // Households and homes

  households: {
    /** The survey asked what people spend. */
    surveyCounts: 'spending',
    income: by.households.income.of(
      {
        d1: 0.0288,
        d2: 0.042,
        d3: 0.0505,
        d4: 0.0585,
        d5: 0.0673,
        d6: 0.0782,
        d7: 0.0941,
        d8: 0.1179,
        d9: 0.1541,
        d10: 0.3086,
      },
      2022,
      {
        at: words('PIP pip endpoint, survey KCHS 2022.67, welfare_type=consumption; ', {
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
    inequality: by.households.inequality.of(0.3853, 2022, {
      at: 'PIP pip endpoint, survey KCHS 2022.67, welfare_type=consumption; gini',
    }),
    wealth: estimatedBy(method.fillMedian),
    spend: by.households.spend.incomeSurveys.of(
      {
        d1: 0.0288,
        d2: 0.042,
        d3: 0.0505,
        d4: 0.0585,
        d5: 0.0673,
        d6: 0.0782,
        d7: 0.0941,
        d8: 0.1179,
        d9: 0.1541,
        d10: 0.3086,
      },
      2022,
      {
        at: words(
          'PIP pip endpoint, survey KCHS 2022.67, welfare_type=consumption; ',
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
    povertyLine: by.households.povertyLine.of(452.9, 2025),
    belowPovertyLine: by.households.belowPovertyLine.of(0.418, 2025, {
      note: note.belowPovertyLine7,
    }),
    livesAs: by.households.livesAs.of(
      {
        alone: 0.07471,
        couple_children: 0.4782,
        couple: 0.03139,
        parent_alone: 0.09407,
        wider: 0.3216,
      },
      2021,
      {
        at: words(
          'GED_TWAP_HHT_NB, BX:3465, ',
          {
            alone: 'HHT_AGGREGATE_O,',
            couple_children: 'HHT_AGGREGATE_K,',
            couple: 'HHT_AGGREGATE_C,',
            parent_alone: 'HHT_AGGREGATE_L,',
            wider: 'HHT_AGGREGATE_E,',
          },
          ' 2021',
        ),
        note: "People aged 25 to 54, at work or not. Handle with care: this edition (BX:3465, 2021) stands for 1,175,220 people, the one of 2019 (BX:3465) for 13,144,378 people. We don't know why",
      },
    ),
    atWorkByHousehold: by.households.atWorkByHousehold.of(
      {
        men: {
          alone: 0.9062,
          couple_children: 0.9472,
          couple: 0.8989,
          parent_alone: 0.8683,
          wider: 0.7923,
        },
        women: {
          alone: 0.8094,
          couple_children: 0.633,
          couple: 0.3762,
          parent_alone: 0.8705,
          wider: 0.7236,
        },
      },
      2021,
      {
        at: words(
          'GED_PEPR_SEX_HHT_CHL_RT, BX:3465, ',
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
          ' 2021',
        ),
        note: "Aged 25 to 54. Handle with care: this edition (BX:3465, 2021) stands for 1,175,220 people, the one of 2019 (BX:3465) for 13,144,378 people. We don't know why",
      },
    ),
    otherEarner: estimatedBy(method.otherEarner),
    online: by.households.online.of(0.3498, 2024),
    electricity: by.households.electricity.of(0.77, 2024),
  },

  homes: {
    tenure: by.homes.tenure.undataCensusHomes.of({ rent_market: 0.3871 }, 2019),
    taxOfGdp: estimatedBy(method.homeTaxGdp),
  },

  baskets: {
    spending: estimatedBy(method.spendingShareFill),
    byIndustry: estimatedBy(method.spendingRatioFill),
    incomeFrom: estimatedBy(method.fillMedian),
  },

  // Crime

  crime: {
    murders: by.crime.murders.of(4.872, 2022),
    thefts: estimatedBy(method.gapMedianPeers),
  },
});
