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

export const pakistan = countryModel({
  name: 'Pakistan',
  code: 'PAK',
  region: 'Asia and the Pacific',
  incomeLevel: 'Lower-middle income',

  // Who lives there

  population: {
    size: by.population.size.of(255_219_554, 2025),
    ages: by.population.ages.of(
      { '0_14': 0.3624410155, '15_64': 0.5939403597, '65_plus': 0.04361862484 },
      2025,
    ),
    births: by.population.births.of(0.027412, 2024),
    boysPerGirl: by.population.boysPerGirl.of(1.055, 2024),
    girlsLostInFirstYear: by.population.girlsLostInFirstYear.of(0.0428, 2024),
    boysLostInFirstYear: by.population.boysLostInFirstYear.of(0.0533, 2024),
    yearsOfLife: by.population.yearsOfLife.of(67.799, 2024),
    middleAgeOfAdults: by.population.middleAgeOfAdults.of(35.1, 2026),
    yearsLeftAtMiddleAge: by.population.yearsLeftAtMiddleAge.of(38.7, 2026, {
      note: 'At the age of 35.1, if people of each age go on dying as often as now',
    }),
    deathsOfWorkingAge: estimatedBy(method.workingAgeDeathsFromAdultMortality),
    suicides: by.population.suicides.of(5.64, 2021),
    beliefs: by.population.beliefs.of(
      { other: 0.005, christian: 0.014, hindu: 0.016, muslim: 0.964 },
      2020,
      {
        at: 'The World Factbook, edition of January 2026, south-asia/pk, People and Society: Religions',
        note: 'The Factbook lists: Muslim 96.4%, Hindu 1.6%, Christian 1.4%; less than 1%: scheduled castes, Qadiani/Ahmadi, other, Sikh. (2020 est.). We add up the groups it names into seven.',
      },
    ),
    cameFrom: by.population.cameFrom.of({ AFG: 0.4606, IND: 0.3825 }, 2024),
    netMigration: by.population.netMigration.of(-0.00599, 2024),
  },

  // Work and pay

  work: {
    force: by.work.force.of(89_525_699, 2025),
    employed: by.work.employed.of(83_297_396, 2025),
    unemployed: by.work.unemployed.of(0.06957, 2025),
    outForAYear: by.work.outForAYear.of(0.223061, 2021, {
      at: 'UNE_TUNE_SEX_AGE_DUR_NB_A; sex=SEX_T; DUR_AGGREGATE_MGE12 / the sum of all durations given; survey BA:538',
      note: 'Unemployed for 12 months or more, divided by all unemployed whose duration is known, national labour-force survey. The duration is unknown for 13% of them. A newer survey was passed over: in 2025 the duration is unknown for 89% of the unemployed.',
    }),
    findWorkInAMonth: estimatedBy(method.jobFindingFromLongTerm),
    takePart: by.work.takePart.of(0.55019, 2025),
    forTheState: by.work.forTheState.workSurveys.of(0.068784, 2025, {
      at: 'EMP_TEMP_SEX_AGE_INS_NB_A; sex=SEX_T; survey BA:538',
    }),
    selfEmployed: by.work.selfEmployed.of(0.566387, 2025),
    informal: by.work.informal.of(0.88685, 2025, {
      at: 'EMP_NIFL_SEX_RT_A; sex=SEX_T; survey BA:538',
    }),
    informalOutsideFarms: by.work.informalOutsideFarms.of(0.83294, 2025, {
      at: 'SDG_0831_SEX_ECO_RT_A; sex=SEX_T; classif1=ECO_SECTOR_NAG; survey BA:538',
    }),
    averagePay: estimatedBy(method.averagePayFromCostRatio),
    readyForAi: by.work.readyForAi.of(0.369, 2023),
    groups: estimatedBy(method.groupSplitOwn),
    payOfGroups: estimatedBy(method.payByGroup),
    payMedian: by.work.payMedian.of(0.9756, 2025, {
      at: 'EAR_EMTM_SEX_NB_A / EAR_EMTA_SEX_NB_A; SEX_T; survey BA:538',
    }),
    bestPaidTenthFrom: estimatedBy(method.payTopTenth),
    paySpreadWithin: estimatedBy(method.paySpreadWithin),
    payOfTenths: by.work.payOfTenths.of(
      {
        d1: 0.00505,
        d2: 0.01076,
        d3: 0.02063,
        d4: 0.03547,
        d5: 0.05042,
        d6: 0.06963,
        d7: 0.09654,
        d8: 0.1283,
        d9: 0.1761,
        d10: 0.4071,
      },
      2025,
    ),
    bornAbroad: by.work.bornAbroad.of(0.0038, 2021, {
      at: 'ILOSTAT EMP_TEMP_SEX_OCU_CBR_NB_A, 2021, survey BA:538, OCU_ISCO08_TOTAL, CBR_BIR_FOREIGN / CBR_BIR_TOTAL',
    }),
    withoutCitizenship: estimatedBy(method.migrantsFill),
    bornAbroadByGroup: estimatedBy(method.migrantsByGroup),
    withoutCitizenshipByGroup: estimatedBy(method.migrantsFill),
    ageWithoutCitizenship: estimatedBy(method.noncitizenAge),
    lowestPay: estimatedBy(method.minimumToMiddle),
    fullTimeHours: estimatedBy(method.fullTimeHoursByBands),
    workplaces: by.work.workplaces.iloWorkplaceSize.of(
      { large: 0.006156, middle: 0.04745, small: 0.9464 },
      2025,
      {
        at: 'EMP_TEMP_SEX_ECO_EST_NB, BA:538, making, building, mines and power, and market services, 2025',
        note: 'Everyone at work, by the size of the place where they work, so a branch of a large company can count as small. Without farms and the state. 13% did not know the size and are left out',
      },
    ),
    payWhereTheyCameFrom: estimatedBy(method.migrantsHome),
    workWhereTheyCameFrom: estimatedBy(method.migrantsHome),
  },

  jobs: {
    workers: withRest(
      by.jobs.workers.of({ doctors: 0.003335 }, 2021),
      estimatedBy(method.occupationSplitOwn, method.detailPublishedNurses, method.detailSplitUs),
    ),
    pay: estimatedBy(method.payByOccupationUsSpread, method.healthPayRelation),
    hours: withRest(table.jobs.hours.PAK, estimatedBy(method.hoursOfGroup, method.hoursFill)),
    byIsco: by.jobs.byIsco.of(
      {
        '1': 1_917_953,
        '2': 5_018_460,
        '3': 3_653_551,
        '4': 1_459_625,
        '5': 14_023_100,
        '7': 11_030_156,
        '8': 6_789_669,
        '96': 39_404_882,
      },
      2025,
    ),
    informalByIsco: by.jobs.informalByIsco.of(
      {
        '1': 0.3938,
        '2': 0.4805,
        '3': 0.4893,
        '4': 0.3522,
        '5': 0.6982,
        '6': 0.5373,
        '7': 0.899,
        '8': 0.8125,
        '9': 0.9152,
      },
      2025,
      {
        at: 'EES_TEES_SEX_IFL_OCU_NB_A, PAK, BA:538, both sexes, informal over all, ISCO-08 major groups',
      },
    ),
    stateByIsic: table.jobs.stateByIsic.PAK,
    byIsic: table.jobs.byIsic.PAK,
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
    notice: by.jobLoss.notice.of({ y1: 1, y5: 1, y10: 1 }, 2019, {
      at: words(
        'Panel 2003-2019, EW2020, Pakistan Karachi, Notice period for redundancy dismissal, ',
        { y1: '1 year', y5: '5 years', y10: '10 years' },
        ' of tenure: 4.33 weeks',
      ),
    }),
    severance: by.jobLoss.severance.of({ y1: 0.989, y5: 4.945, y10: 9.89 }, 2019, {
      at: words(
        'Panel 2003-2019, EW2020, Pakistan Karachi, Severance pay for redundancy dismissal, ',
        {
          y1: '1 year of tenure: 4.29',
          y5: '5 years of tenure: 21.43',
          y10: '10 years of tenure: 42.86',
        },
        ' weeks',
      ),
    }),
    temporary: by.jobLoss.temporary.ilostatContracts.of(0.3481, 2025, {
      at: 'EES_TEES_SEX_IND_JBC_NB_A, survey BA:538, 2025: 3063.674 with an end date, 5738.034 without, thousand',
    }),
    temporaryByGroup: estimatedBy(method.temporaryByBranch),
    temporaryLasts: estimatedBy(method.fillMedian),
    shortTimeMonths: estimatedBy(method.lawNotRead),
  },

  leavingWork: {
    pensionAge: estimatedBy(method.pensionAgeFill),
    pension: estimatedBy(method.fillMedian),
    pensionReaches: by.leavingWork.pensionReaches.of(0.174, 2022),
    disabilityReaches: by.leavingWork.disabilityReaches.of(0.095, 2022),
    retireEarly: estimatedBy(method.earlyExitAgeMix),
    retireEarlyYears: estimatedBy(method.earlyExitYears),
    leaveIll: estimatedBy(method.earlyExitAgeMix),
    leaveIllYears: estimatedBy(method.earlyExitYears),
  },

  // The state

  state: {
    income: by.state.income.oecdTaxes.of(0.153465, 2025, {
      at: 'OECD Global Revenue Statistics (DF_RSGLOBAL), sector S13, 2024, 12.28% of GDP; over IMF WoRLD revenue G1 2024 (12.66% of GDP): 97.0% of the state income; times the state income of the WEO, 15.82% of GDP (2025)',
    }),
    spends: by.state.spends.imfOutlook.of(0.21190606, 2025),
    onWelfare: estimatedBy(method.fillMedian),
    onUnemployment: estimatedBy(method.unemploymentSpending),
    onHealth: by.state.onHealth.of(0.0090008724, 2023),
    onPolice: estimatedBy(method.fillMedian),
    onPrisons: estimatedBy(method.fillMedian),
    balance: by.state.balance.imfOutlook.of(-0.05365823, 2025),
    debt: by.state.debt.imfOutlook.of(0.72767197, 2025),
    debtHeldAbroad: by.state.debtHeldAbroad.wbQpsd.of(0.334187, 2023, {
      at: 'World Bank Quarterly Public Sector Debt, DP.DOD.DECX.CR.CG.CD / (DP.DOD.DECX.CR.CG.CD + DP.DOD.DECD.CR.CG.CD), central government, 2023Q2',
      note: note.publicDebtHeldAbroad2,
    }),
    interestPaid: by.state.interestPaid.imfOutlook.of(0.1071, 2025, {
      note: 'Interest bill 7.8% of GDP over gross debt, general government, after the interest the state receives. The World Bank has no interest payments for this country since 2019 to compare it with',
    }),
    yearsUntilRepaid: by.state.yearsUntilRepaid.of(4.9, 2026),
    trusted: estimatedBy(method.gapMedianPeers),
    assetsAbroad: by.state.assetsAbroad.of(0.0005817, 2025, {
      note: 'End of 2025. loans and deposits 0.2, bonds 0.0, shares 0.0 billion dollars. A fund that the country counts outside the state is not in it, nor are the reserves of the central bank.',
    }),
    stateOwesTo: by.state.stateOwesTo.imfMfs.of(
      { abroad: 0.3342, banks: 0.4938, central_bank: 0.05113, funds: 0.03106, others: 0.08982 },
      2025,
      {
        at: 'IMF MFS_CBS, MFS_ODC, MFS_OFC, PAK, 2025, claims on central (S1311MIXED) and on state and local government (S13M1), over WEO GGXWDG_NGDP x NGDP. Abroad: public_debt_held_abroad 2023',
        note: {
          abroad: 'The record public_debt_held_abroad, 2023.',
          others: 'What is left of the debt.',
          rest: '',
        },
      },
    ),
    invests: by.state.invests.wbInvestmentByOwner.of(0.02663, 2025),
    stateOwesIn: by.state.stateOwesIn.wbPublicDebtCurrency.of(
      { other: 0.33419, own: 0.66581 },
      2023,
      {
        at: 'Quarterly Public Sector Debt, DP.DOD.DECN.CR.CG.CD and DP.DOD.DECF.CR.CG.CD, 2023Q2',
        note: words(
          '',
          { other: 'All foreign money together: the source does not split it. Debt', own: 'Debt' },
          ' of the central government only.',
        ),
      },
    ),
    budgetRule: by.state.budgetRule.imfFiscalRulesWb.of({ unread: 1 }, 2021, {
      at: 'LU_Fiscal_Rules_Thru_2022.dta, pakistan, 2021',
    }),
  },

  taxation: normalTaxation.adjusted({
    brings: by.taxation.brings.oecdTaxes.of(
      {
        other: 0.0916451,
        consumption: 0.0513238,
        income: 0,
        profit: 0,
        property: 0.000531008,
        social: 0,
        trade: 0.00996475,
      },
      2025,
      {
        at: words(
          'OECD Global Revenue Statistics (DF_RSGLOBAL), sector S13, 2024, 12.28% of GDP; this kind is ',
          { other: '59.7%', consumption: '33.4%', property: '0.3%', trade: '6.5%', rest: '0.0%' },
          ' of the taxes, applied to tax_revenue',
        ),
      },
    ),
  }),

  // Money and banks

  currency: stillCurrency({
    name: 'Pakistani rupee',
    bank: {
      rate: measured(
        share(0.12),
        from.cbRatePak.at(
          '"keep the policy rate unchanged at 12.0 percent"',
          2026,
          'Press release of 14 December 2026',
        ),
      ),
    },
    seen: from.imfAr2026.at(
      'Appendix II.9, pp. 19-23: Pakistan, row "Crawl-like arrangement", column "Other"',
      2026,
      note.monetaryRegime,
    ),
  }),

  money: {
    arrangement: by.money.arrangement.of({ crawl_like: 1 }, 2026, {
      at: 'Appendix II.9, pp. 19-23: Pakistan, row "Crawl-like arrangement", column "Other"',
    }),
    steeredAgainst: by.money.steeredAgainst.of({ none: 1 }, 2026, {
      at: 'Appendix II.9, pp. 19-23: Pakistan, row "Crawl-like arrangement", column "Other"',
      note: note.managedAgainst3,
    }),
    bankSteers: by.money.bankSteers.of({ indicators: 1 }, 2026, {
      at: 'Appendix II.9, pp. 19-23: Pakistan, row "Crawl-like arrangement", column "Other"',
      note: note.policySteers,
    }),
    loansFollowTheRate: estimatedBy(method.loanRateFollows),
    inflationThisYear: by.money.inflationThisYear.of(0.07054, 2026, {
      note: 'From December to December: 11.1%',
    }),
  },

  banks: {
    capital: by.banks.capital.of(0.0521, 2025),
    capitalForRisk: by.banks.capitalForRisk.of(0.1856, 2020),
    badLoans: by.banks.badLoans.of(0.05360397278, 2025),
    officeLoans: estimatedBy(method.officeLoansFromBankCredit),
    officesEmpty: estimatedBy(method.officeVacancyNatural),
    countryOwesBanksAbroad: by.banks.countryOwesBanksAbroad.of(29_630_000_000, 2025, {
      at: 'WS_LBS_D_PUB, 2025-Q4, stocks, claims, loans and deposits (G), all reporting countries (5A), counterparty PK',
    }),
    loansInForeignMoney: estimatedBy(method.loansForeignMoneyFilled),
    countryOwesAbroadWithinAYear: by.banks.countryOwesAbroadWithinAYear.wbQeds.of(0.02407, 2025),
  },

  // Trade, and what is owned abroad

  abroad: {
    inWhatHouseholdsBuy: by.abroad.inWhatHouseholdsBuy.oecdTiva2026.of(0.1816, 2022),
    fuel: by.abroad.fuel.of(-0.0405, 2025, {
      note: 'Exports of fuel 0.2% of GDP, imports 4.2%. Positive: the country loses when the price falls.',
    }),
    metals: by.abroad.metals.of(-0.0039, 2025, {
      note: 'Exports of ores and metals 0.3% of GDP, imports 0.7%. Positive: the country loses when the price falls.',
    }),
    food: by.abroad.food.of(-0.0095, 2025, {
      note: 'Exports of food 1.4% of GDP, imports 2.3%. Positive: the country loses when the price falls.',
    }),
    visitorsSpend: by.abroad.visitorsSpend.of(0.00199937, 2025),
    travellersSpend: by.abroad.travellersSpend.of(0.00726821, 2025),
    sentHome: by.abroad.sentHome.of(0.0990581, 2025),
    sentAway: by.abroad.sentAway.of(0.000778212, 2025),
    exportsBilledIn: by.abroad.exportsBilledIn.of({ other: 0.037, EUR: 0.069, USD: 0.894 }, 2003, {
      note: 'Trade in goods. The newest figure there is, and old. The share of its own money is not reported and sits inside other.',
    }),
    importsBilledIn: by.abroad.importsBilledIn.of({ other: 0.082, EUR: 0.09, USD: 0.828 }, 2003, {
      note: 'Trade in goods. The newest figure there is, and old. The share of its own money is not reported and sits inside other.',
    }),
    soldAtWorldPrice: by.abroad.soldAtWorldPrice.of(
      { food: 0.1682, fuel: 0.0122, metals: 0.0348 },
      2025,
    ),
    boughtAtWorldPrice: by.abroad.boughtAtWorldPrice.of(
      { food: 0.1303, fuel: 0.2671, metals: 0.0351 },
      2025,
    ),
    countryOwnsAbroad: by.abroad.countryOwnsAbroad.imfIipKinds.of(
      {
        all: 0.09151,
        bonds: 0.0006415,
        derivatives: 0.00003836,
        direct: 0.00737,
        loans: 0.01826,
        reserves: 0.06482,
        shares: 0.0003814,
      },
      2025,
    ),
    countryOwesAbroad: by.abroad.countryOwesAbroad.of(
      {
        all: 0.4237,
        bonds: 0.01765,
        derivatives: 0.00000456,
        direct: 0.09368,
        loans: 0.3057,
        shares: 0.006629,
      },
      2025,
    ),
    earns: by.abroad.earns.of(
      {
        all: 0.001948,
        bonds: 0.0004851,
        direct: 0.0004998,
        loans: 0.0002009,
        reserves: 0.0007546,
        shares: 0.00000735,
      },
      2025,
    ),
    pays: by.abroad.pays.of(
      { all: 0.02424, bonds: 0.001321, direct: 0.01185, loans: 0.01078, shares: 0.0002965 },
      2025,
    ),
    rateOfOtherBanks: estimatedBy(method.policyRateAbroad),
    sellsMachines: estimatedBy(method.machineExportSplit),
    stateDebtAbroadIn: by.abroad.stateDebtAbroadIn.of(
      { other: 0.1349, EUR: 0.02592, USD: 0.8392 },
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
    agreements: by.abroad.agreements.wtoRta.of(
      {
        eco: 1992,
        gstp: 1989,
        indonesia_pakistan: 2013,
        mauritius_pakistan: 2007,
        pakistan_china: 2007,
        pakistan_malaysia: 2008,
        pakistan_sri_lanka: 2005,
        ptn: 1973,
        safta: 2006,
        sapta: 1995,
      },
      2026,
      {
        at: words(
          'Export of all agreements, sheet 1, RTA ID ',
          {
            eco: '128,',
            gstp: '146,',
            indonesia_pakistan: '952,',
            mauritius_pakistan: '638,',
            pakistan_china: '153,',
            pakistan_malaysia: '187,',
            pakistan_sri_lanka: '561,',
            ptn: '147,',
            safta: '188,',
            sapta: '124,',
          },
          ' columns Current signatories, Type and Entry into Force',
        ),
        note: {
          eco: 'Economic Cooperation Organization (ECO): lower customs on some goods.',
          gstp: 'Global System of Trade Preferences among Developing Countries (GSTP): lower customs on some goods.',
          indonesia_pakistan: 'Indonesia - Pakistan: lower customs on some goods.',
          mauritius_pakistan: 'Mauritius - Pakistan: lower customs on some goods.',
          pakistan_china: 'Pakistan - China: free trade in goods.',
          pakistan_malaysia: 'Pakistan - Malaysia: free trade in goods.',
          pakistan_sri_lanka: 'Pakistan - Sri Lanka: free trade in goods.',
          ptn: 'Protocol on Trade Negotiations (PTN): lower customs on some goods.',
          safta: 'South Asian Free Trade Agreement (SAFTA): free trade in goods.',
          sapta: 'South Asian Preferential Trade Arrangement (SAPTA): lower customs on some goods.',
        },
      },
    ),
  },

  links: {
    sellsTo: table.links.sellsTo.PAK,
    holdsStateBondsOf: by.links.holdsStateBondsOf.imfHoldings.of({ other: 167_200_000 }, 2025, {
      at: 'Sum of 4 smaller pairs of the same source',
      note: 'All partners each below 0.1% of the GDP of PAK, 4 of them, added up.',
    }),
    holdsBondsOf: by.links.holdsBondsOf.imfHoldings.of({ other: 262_000_000 }, 2025, {
      at: 'Sum of 6 smaller pairs of the same source',
      note: 'All partners each below 0.1% of the GDP of PAK, 6 of them, added up.',
    }),
    holdsSharesOf: by.links.holdsSharesOf.imfHoldings.of({ other: 155_800_000 }, 2025, {
      at: 'Sum of 9 smaller pairs of the same source',
      note: 'All partners each below 0.1% of the GDP of PAK, 9 of them, added up.',
    }),
    ownsCompaniesIn: joined(
      by.links.ownsCompaniesIn.imfDip.of({ other: 1_609_000_000 }, 2025, {
        note: 'All pairs come to 3 billion dollars, and the total of direct investment abroad in the record by kind to 3 billion dollars (2025), a difference of -0 billion dollars. Two things make that total larger: it leaves in the loans that companies abroad gave to their owners here, which this table takes off, and some countries value companies there at market prices and here by the books, as the USA does.',
      }),
      by.links.ownsCompaniesIn.imfDipMeasured.of({ ARE: 701_300_000, JEY: 682_000_000 }, 2025, {
        at: 'IMF DIP, PAK, reported, OTWD_D_NETAL_FALL_ALL, counterpart {cell}, 2025',
        note: { ARE: '', JEY: 'Many companies there only pass the money on to other countries.' },
      }),
    ),
  },

  // What the country makes

  economy: {
    gdp: by.economy.gdp.worldBank.of(408_629_049_500, 2025),
    gdpAtHomePrices: by.economy.gdpAtHomePrices.of(1_678_688_210_000, 2025),
    growth: by.economy.growth.of(0.03743604076, 2025),
    usualGrowth: by.economy.usualGrowth.of(0.045, 2031, {
      note: 'Middle of the last three years of the forecast: 4.5, 4.5, 4.5%',
    }),
    usualRiseOfPrices: by.economy.usualRiseOfPrices.of(0.06498, 2031, {
      note: 'Middle of the last three years of the forecast: 6.5, 6.5, 6.5%',
    }),
    inflation: by.economy.inflation.of(0.03545552149, 2025),
    inflationExpected: by.economy.inflationExpected.of(0.0724031, 2031, {
      note: 'Yearly projections: 2026 7.1%, 2027 9.9%, 2028 7.0%, 2029 6.5%, 2030 6.5%, 2031 6.5%',
    }),
    inflationByYear: joined(
      by.economy.inflationByYear.of({ '2026': 0.07054 }, 2026, {
        note: note.inflationExpectedByYear,
      }),
      by.economy.inflationByYear.of({ '2027': 0.099195 }, 2027),
      by.economy.inflationByYear.of({ '2028': 0.070197 }, 2028),
      by.economy.inflationByYear.of({ '2029': 0.064966 }, 2029),
      by.economy.inflationByYear.of({ '2030': 0.064966 }, 2030),
      by.economy.inflationByYear.of({ '2031': 0.064966 }, 2031),
    ),
    householdsBuy: by.economy.householdsBuy.worldBank.of(0.8351436406, 2025),
    investment: by.economy.investment.worldBank.of(0.126673516, 2025),
    stateBuys: by.economy.stateBuys.worldBank.of(0.09364856746, 2025),
    exports: by.economy.exports.worldBank.of(0.09979262471, 2025),
    imports: by.economy.imports.worldBank.of(0.1723583488, 2025),
    goesToWorkers: by.economy.goesToWorkers.of(0.49828, 2025),
    capitalPerGdp: by.economy.capitalPerGdp.of(1.5295, 2023),
    wearOfCapital: by.economy.wearOfCapital.of(0.0784, 2023),
    wearsOutWithoutHomes: estimatedBy(method.wearWithoutHomes),
    homes: estimatedBy(method.banksFill),
    wearOfHomes: estimatedBy(method.banksFill),
    resourceRents: by.economy.resourceRents.of(0.0144, 2021),
    slumpsLast: estimatedBy(method.slumpMonths),
    miningIsFuel: by.economy.miningIsFuel.of(0.901, 2024),
    miningIsTheStates: estimatedBy(method.miningStateShareFill),
  },

  industries: {
    valueAdded: withRest(
      by.industries.valueAdded.undataAccounts.of(
        {
          agri: 0.22992,
          mining: 0.020007,
          utilities: 0.026281,
          construction: 0.024785,
          info_comms: 0.015409,
          real_estate: 0.035702,
          admin_support: 0.0084708,
          public_admin: 0.040432,
          education: 0.022493,
        },
        2025,
        {
          at: words(
            'UNdata, National Accounts Official Country Data, Table 2.4, series 1100, ISIC rev. 4 ',
            {
              agri: 'A',
              mining: 'B',
              utilities: 'D+E',
              construction: 'F',
              info_comms: 'J',
              real_estate: 'L',
              admin_support: 'N',
              public_admin: 'O',
              education: 'P',
            },
            ' over B.1*g, 2025',
          ),
        },
      ),
      estimatedBy(method.sectorAccounts),
    ),
    paysEmployees: estimatedBy(method.fillMedian),
    workForThemselves: table.industries.workForThemselves.PAK,
    workers: estimatedBy(method.sectorSplitOwn),
    soldToHouseholds: estimatedBy(method.fillMedian),
    soldAbroad: withRest(table.industries.soldAbroad.PAK, estimatedBy(method.miningExportShare)),
    groups: estimatedBy(method.groupBySector),
    buildsFor: estimatedBy(method.constructionShareFill),
    capital: estimatedBy(method.capitalFill),
    /** Nobody publishes what its industries buy from each other, so it has the table of the world. */
    buysFrom: worldSupply,
  },

  companies: {
    debt: by.companies.debt.of(0.1648, 2024),
    bankLoans: estimatedBy(method.bankLoansCompaniesCredit),
    loanRate: by.companies.loanRate.wbLendingRate.of(0.0867, 2021),
    cash: estimatedBy(method.banksFill),
    profitsOwnedAbroad: by.companies.profitsOwnedAbroad.of(0.0136, 2023, {
      at: 'IMF BOP, debit: D_F5_D4S (direct investment income on equity, with reinvested earnings) + P_F5_D4S (portfolio equity income), 2021, 2022, 2023, 0.0068 of GDP (World Bank NY.GDP.MKTP.CD); over GDP times one minus the labour share (0.5017 of GDP)',
    }),
    profitsFromAbroad: by.companies.profitsFromAbroad.of(0.0001, 2023),
    machinesFromAbroad: estimatedBy(method.machineImportFill),
    marketValue: by.companies.marketValue.of(0.172013, 2025),
    pricePerProfit: by.companies.pricePerProfit.of(12.88, 2026, {
      note: 'Median of the trailing price-to-earnings ratios of 369 listed companies; a median of companies, not the price of the whole market over its profits',
    }),
    safeReturn: estimatedBy(method.safeReturn),
    ownersAskForRisk: by.companies.ownersAskForRisk.of(0.139, 2026),
    lendersAskForRisk: estimatedBy(method.lendersAskRisk),
    lostToCrime: estimatedBy(method.gapMedianPeers),
    theftInsured: estimatedBy(method.gapMedianPeers),
    capital: estimatedBy(method.capitalFill),
    borrowed: estimatedBy(method.fillMedian),
    profitTax: by.companies.profitTax.of(0.29, 2026),
    newCapitalTax: estimatedBy(method.newCapitalTaxFill),
    employersCloseBySize: estimatedBy(method.largeClosingElsewhere),
    staffInClosingBySize: estimatedBy(method.largeClosingElsewhere),
  },

  farms: {
    capitalPerWorker: estimatedBy(method.farmCapital),
    workers: by.farms.workers.of(
      { alone: 0.4632, employees: 0.08703, employers: 0.0002518, helping: 0.4495 },
      2021,
      {
        at: 'EMP_TEMP_SEX_STE_ECO_NB, BA:538, ECO_AGGREGATE_AGR, 2021',
        note: note.farmWorkersByStatus5,
      },
    ),
    eatenAtHome: by.farms.eatenAtHome.of(0.069, 2019),
  },

  // Households and homes

  households: {
    /** The survey asked what people spend. */
    surveyCounts: 'spending',
    income: by.households.income.of(
      {
        d1: 0.0343,
        d2: 0.048,
        d3: 0.057,
        d4: 0.0655,
        d5: 0.0746,
        d6: 0.0851,
        d7: 0.098,
        d8: 0.1155,
        d9: 0.1454,
        d10: 0.2767,
      },
      2024,
      {
        at: words('PIP pip endpoint, survey HIES 2024.6, welfare_type=consumption; ', {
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
    inequality: by.households.inequality.of(0.3354, 2024, {
      at: 'PIP pip endpoint, survey HIES 2024.6, welfare_type=consumption; gini',
    }),
    wealth: estimatedBy(method.fillMedian),
    spend: by.households.spend.incomeSurveys.of(
      {
        d1: 0.0343,
        d2: 0.048,
        d3: 0.057,
        d4: 0.0655,
        d5: 0.0746,
        d6: 0.0851,
        d7: 0.098,
        d8: 0.1155,
        d9: 0.1454,
        d10: 0.2767,
      },
      2024,
      {
        at: words(
          'PIP pip endpoint, survey HIES 2024.6, welfare_type=consumption; ',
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
    povertyLine: by.households.povertyLine.of(357.4, 2025, {
      at: 'PIP pip endpoint, year 2025, fill_gaps, column spl: 3.465 international dollars of 2021 a day',
      note: '3.46 a day in international dollars of 2021. The newest survey is of 2024, and the World Bank carries it on to 2025. What one person lives on, after taxes and help from the state; pay is before tax, and one pay often feeds a family.',
    }),
    belowPovertyLine: by.households.belowPovertyLine.of(0.3277, 2025, {
      note: note.belowPovertyLine9,
    }),
    livesAs: by.households.livesAs.of(
      {
        alone: 0.003922,
        couple_children: 0.53,
        couple: 0.02899,
        parent_alone: 0.02265,
        wider: 0.4145,
      },
      2021,
      {
        at: words(
          'GED_TWAP_HHT_NB, BA:538, ',
          {
            alone: 'HHT_AGGREGATE_O,',
            couple_children: 'HHT_AGGREGATE_K,',
            couple: 'HHT_AGGREGATE_C,',
            parent_alone: 'HHT_AGGREGATE_L,',
            wider: 'HHT_AGGREGATE_E,',
          },
          ' 2021',
        ),
      },
    ),
    atWorkByHousehold: by.households.atWorkByHousehold.of(
      {
        men: {
          alone: 0.7908,
          couple_children: 0.9572,
          couple: 0.9394,
          parent_alone: 0.905,
          wider: 0.9206,
        },
        women: {
          alone: 0.3991,
          couple_children: 0.2665,
          couple: 0.2487,
          parent_alone: 0.3391,
          wider: 0.2603,
        },
      },
      2021,
      {
        at: words(
          'GED_PEPR_SEX_HHT_CHL_RT, BA:538, ',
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
      },
    ),
    otherEarner: estimatedBy(method.otherEarner),
    online: by.households.online.of(0.5725, 2024),
    electricity: by.households.electricity.of(0.957, 2024),
  },

  homes: {
    tenure: by.homes.tenure.undataCensusHomes.of({ rent_market: 0.1187 }, 2023),
  },

  baskets: {
    spending: estimatedBy(method.spendingShareFill),
    byIndustry: estimatedBy(method.spendingRatioFill),
    incomeFrom: estimatedBy(method.fillMedian),
  },

  // Crime

  crime: {
    murders: by.crime.murders.of(4.335, 2023),
    thefts: estimatedBy(method.gapMedianPeers),
  },
});
