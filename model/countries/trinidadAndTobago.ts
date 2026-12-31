import { countryModel } from '../kit/country';
import { estimatedBy, withRest } from '../kit/estimate';
import { joined, measured, share, words } from '../kit/number';
import * as method from '../methods';
import { peggedCurrency } from '../money/currency';
import * as note from '../notes';
import * as by from '../series';
import * as from from '../sources';
import * as table from '../tables';
import { normalTaxation } from '../taxation/normal';
import { worldSupply } from '../work/supply';
import { dollar } from '../money/dollar';

export const trinidadAndTobago = countryModel({
  name: 'Trinidad and Tobago',
  code: 'TTO',
  region: 'Americas',
  incomeLevel: 'High income',

  // Who lives there

  population: {
    size: by.population.size.of(1_367_764, 2025),
    ages: by.population.ages.of(
      { '0_14': 0.1749228239, '15_64': 0.6958224007, '65_plus': 0.1292547753 },
      2025,
    ),
    births: by.population.births.of(0.010543, 2024),
    boysPerGirl: by.population.boysPerGirl.of(1.04, 2024),
    girlsLostInFirstYear: by.population.girlsLostInFirstYear.of(0.0153, 2024),
    boysLostInFirstYear: by.population.boysLostInFirstYear.of(0.0186, 2024),
    yearsOfLife: by.population.yearsOfLife.of(73.617, 2024),
    middleAgeOfAdults: by.population.middleAgeOfAdults.of(45.1, 2026),
    yearsLeftAtMiddleAge: by.population.yearsLeftAtMiddleAge.of(32.5, 2026, {
      note: 'At the age of 45.1, if people of each age go on dying as often as now',
    }),
    deathsOfWorkingAge: estimatedBy(method.workingAgeDeathsFromAdultMortality),
    suicides: by.population.suicides.of(13.34, 2021),
    beliefs: by.population.beliefs.of(
      { other: 0.195, christian: 0.552, hindu: 0.182, muslim: 0.05, unaffiliated: 0.022 },
      2011,
      {
        at: 'The World Factbook, edition of January 2026, central-america-n-caribbean/td, People and Society: Religions',
        note: "The Factbook lists: Protestant 32.1% (Pentecostal/Evangelical/Full Gospel 12%, Baptist 6.9%, Anglican 5.7%, Seventh Day Adventist 4.1%, Presbyterian/Congregational 2.5%, other Protestant 0.9%), Roman Catholic 21.6%, Hindu 18.2%, Muslim 5%, Jehovah's Witness 1.5%, other 8.4%, none 2.2%, unspecified 11.1% (2011 est.). We add up the groups it names into seven.",
      },
    ),
    cameFrom: table.population.cameFrom.TTO,
    netMigration: by.population.netMigration.of(0.00227, 2024),
  },

  // Work and pay

  work: {
    force: by.work.force.of(669_729, 2025),
    employed: by.work.employed.of(642_896, 2025),
    unemployed: by.work.unemployed.of(0.040065, 2025),
    outForAYear: estimatedBy(method.fillClusterMedian),
    findWorkInAMonth: estimatedBy(method.jobFindingFromLongTerm),
    takePart: by.work.takePart.of(0.53715, 2025),
    forTheState: by.work.forTheState.workSurveys.of(0.233816, 2024, {
      at: 'EMP_TEMP_SEX_AGE_INS_NB_A; sex=SEX_T; survey BA:549',
    }),
    selfEmployed: by.work.selfEmployed.of(0.248555, 2025),
    informal: estimatedBy(method.fillClusterMedian),
    averagePay: by.work.averagePay.of(10361.532, 2016, {
      at: 'EAR_EMTA_SEX_ECO_CUR_NB_A; ECO_SECTOR_TOTAL; CUR_TYPE_USD; survey BA:549 (monthly average of employees times 12)',
    }),
    readyForAi: by.work.readyForAi.of(0.436, 2023),
    groups: estimatedBy(method.groupSplitCluster),
    payOfGroups: estimatedBy(method.payByGroupCluster),
    payMedian: by.work.payMedian.of(0.9117, 2016, {
      at: 'EAR_EMTM_SEX_NB_A / EAR_EMTA_SEX_NB_A; SEX_T; survey BA:549',
    }),
    bestPaidTenthFrom: estimatedBy(method.payTopTenth),
    paySpreadWithin: estimatedBy(method.paySpreadFill),
    payOfTenths: by.work.payOfTenths.of(
      {
        d1: 0.01081,
        d2: 0.02625,
        d3: 0.04101,
        d4: 0.05535,
        d5: 0.06944,
        d6: 0.08488,
        d7: 0.1038,
        d8: 0.1282,
        d9: 0.166,
        d10: 0.3143,
      },
      2025,
      {
        at: words(
          'LAP_2LID_QTL_RT_A; ',
          {
            d1: 'DCL_DECILE_01;',
            d2: 'DCL_DECILE_02;',
            d3: 'DCL_DECILE_03;',
            d4: 'DCL_DECILE_04;',
            d5: 'DCL_DECILE_05;',
            d6: 'DCL_DECILE_06;',
            d7: 'DCL_DECILE_07;',
            d8: 'DCL_DECILE_08;',
            d9: 'DCL_DECILE_09;',
            d10: 'DCL_DECILE_10;',
          },
          ' status I',
        ),
        note: note.payShareByBand2,
      },
    ),
    bornAbroad: by.work.bornAbroad.of(0.0252, 2024, {
      at: 'ILOSTAT EMP_TEMP_SEX_OCU_CBR_NB_A, 2024, survey BA:549, by skill level (OCU_SKILL_*), OCU_SKILL_TOTAL, CBR_BIR_FOREIGN / CBR_BIR_TOTAL',
    }),
    withoutCitizenship: by.work.withoutCitizenship.of(0.0366, 2022, {
      at: 'ILOSTAT EMP_TEMP_SEX_OCU_CCT_NB_A, 2022, survey BA:549, by skill level (OCU_SKILL_*), OCU_SKILL_TOTAL, CCT_CIT_NONCIT / CCT_CIT_TOTAL',
    }),
    bornAbroadByGroup: estimatedBy(method.migrantsByGroup),
    withoutCitizenshipByGroup: estimatedBy(method.migrantsByGroup),
    ageWithoutCitizenship: estimatedBy(method.noncitizenAge),
    lowestPay: estimatedBy(method.minimumToMiddle),
    fullTimeHours: estimatedBy(method.fullTimeHoursByBands),
    agreementsCover: by.work.agreementsCover.ilostatAgreements.of(0.199, 2020, {
      at: 'ILR_CBCT_NOC_RT_A (XX:16059), 2020',
    }),
    payWhereTheyCameFrom: estimatedBy(method.migrantsHome),
    workWhereTheyCameFrom: estimatedBy(method.migrantsHome),
  },

  jobs: {
    workers: withRest(
      by.jobs.workers.of({ primary_teach: 0.016508 }, 2023, {
        at: 'SE.PRM.TCHR 2023 + SE.PRE.TCHR 2019 Teachers in primary and pre-primary education (number, World Bank WDI from UNESCO)',
        note: 'The newest count of each, from two different years: 8,219 primary teachers in 2023 and 2,394 pre-primary teachers in 2019, divided by all workers. The year of this record is the newer one. Teaching assistants and private-school teachers are counted differently between countries.',
      }),
      estimatedBy(
        method.occupationSplitCluster,
        method.detailPublishedLowered,
        method.detailPublishedNurses,
        method.detailSplitUs,
      ),
    ),
    pay: estimatedBy(method.payByOccupationUsSpread, method.healthPayRelation),
    hours: estimatedBy(method.hoursFill),
    byIsco: by.jobs.byIsco.of(
      {
        '1': 71_669,
        '2': 40_038,
        '3': 92_816,
        '4': 66_024,
        '5': 97_903,
        '7': 86_627,
        '8': 40_754,
        '96': 147_065,
      },
      2025,
    ),
    byIsic: table.jobs.byIsic.TTO,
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
    notice: by.jobLoss.notice.of({ y1: 1.484, y5: 1.484, y10: 1.484 }, 2019, {
      at: words(
        'Panel 2003-2019, EW2020, Trinidad and Tobago, Notice period for redundancy dismissal, ',
        { y1: '1 year', y5: '5 years', y10: '10 years' },
        ' of tenure: 6.43 weeks',
      ),
    }),
    severance: by.jobLoss.severance.of({ y1: 0.5, y5: 2.75, y10: 6.5 }, 2019, {
      at: words(
        'Panel 2003-2019, EW2020, Trinidad and Tobago, Severance pay for redundancy dismissal, ',
        {
          y1: '1 year of tenure: 2.17',
          y5: '5 years of tenure: 11.92',
          y10: '10 years of tenure: 28.17',
        },
        ' weeks',
      ),
    }),
    temporary: estimatedBy(method.fillMedian),
    temporaryLasts: estimatedBy(method.fillMedian),
    shortTimeMonths: estimatedBy(method.lawNotRead),
  },

  leavingWork: {
    pensionAge: estimatedBy(method.pensionAgeFill),
    pension: estimatedBy(method.fillMedian),
    pensionReaches: by.leavingWork.pensionReaches.of(0.908, 2022),
    disabilityReaches: by.leavingWork.disabilityReaches.of(0.601, 2022),
    retireEarly: estimatedBy(method.earlyExitAgeMix),
    retireEarlyYears: estimatedBy(method.earlyExitYears),
    leaveIll: estimatedBy(method.earlyExitAgeMix),
    leaveIllYears: estimatedBy(method.earlyExitYears),
  },

  // The state

  state: {
    income: by.state.income.oecdTaxes.of(0.227778, 2025, {
      at: 'OECD Global Revenue Statistics (DF_RSGLOBAL), sector S1311, 2024, 21.85% of GDP; over IMF WoRLD revenue G1 2024 (25.73% of GDP): 84.9% of the state income; times the state income of the WEO, 26.83% of GDP (2025)',
      note: note.taxRevenue2,
    }),
    spends: by.state.spends.imfOutlook.of(0.32274101, 2025),
    onWelfare: estimatedBy(method.fillMedian),
    onUnemployment: estimatedBy(method.unemploymentSpending),
    onHealth: by.state.onHealth.of(0.0364105821, 2023),
    onPolice: estimatedBy(method.fillMedian),
    onPrisons: estimatedBy(method.fillMedian),
    balance: by.state.balance.imfOutlook.of(-0.05444284, 2025),
    debt: by.state.debt.imfOutlook.of(0.83964495, 2025),
    interestPaid: by.state.interestPaid.worldBank.of(0.050764, 2019, {
      note: "Interest paid by the central government, 3.2% of GDP over all gross debt. Taken because it is higher than the IMF's bill after interest received (4.23% in 2025), which hides what debt costs where the state earns interest itself. What regions and towns pay is not in it",
    }),
    yearsUntilRepaid: estimatedBy(method.fillMedian),
    trusted: estimatedBy(method.gapMedianPeers),
    fund: by.state.fund.usIcs2025.of(0.2345, 2024, {
      at: 'section 6, Sovereign Wealth Funds, TTO: "reported a total net asset value of $6.08 billion"',
      note: 'Heritage and Stabilisation Fund. As the US State Department reports it.',
    }),
    fundSpends: measured(
      share(0.25),
      from.ttoHsf.at(
        'Heritage and Stabilisation Fund: "twenty-five per cent of the balance standing to the credit of the Fund at the beginning of that year"',
        2025,
        'The most in a year, and never more than 60% of what oil brings in less than planned.',
      ),
      method.fundRule,
    ),
    assetsAbroad: by.state.assetsAbroad.of(0.002026, 2025, {
      note: 'End of 2025. loans and deposits 0.1, bonds 0.0, shares 0.0 billion dollars. A fund that the country counts outside the state is not in it, nor are the reserves of the central bank.',
    }),
    stateOwesTo: by.state.stateOwesTo.imfMfs.of(
      { abroad: 0.2413, banks: 0.1417, central_bank: 0.06609, funds: 0.2765, others: 0.2744 },
      2025,
      {
        at: 'IMF MFS_CBS, MFS_ODC, MFS_OFC, TTO, 2025, claims on central (S1311MIXED) and on state and local government (S13M1), over WEO GGXWDG_NGDP x NGDP. Abroad: World Bank external debt statistics DT.DOD.DECT.CD.GG.AR.US over WEO debt, end of 2025',
        note: {
          abroad:
            'What the state owes abroad at the end of 2025, from external debt statistics, over all its debt.',
          others: 'What is left of the debt.',
          rest: '',
        },
      },
    ),
    invests: estimatedBy(method.fillMedian),
    fundTakesIn: measured(
      share({ above_price: 1 }),
      from.ttoHsf.at(
        'Heritage and Stabilisation Fund: "to deposit excess petroleum revenue"',
        2025,
        'What oil and gas bring in above what the budget counted on.',
      ),
      method.fundRule,
    ),
    fundGivesOut: measured(
      share({ shortfall: 1 }),
      from.ttoHsf.at(
        'Heritage and Stabilisation Fund: "where the petroleum revenues collected in any financial year fall below the estimated petroleum revenues for that financial year by at least ten per cent"',
        2025,
        'The smaller of 60% of what is missing and a quarter of the fund. Since 2020 more in an emergency.',
      ),
      method.fundRule,
    ),
  },

  taxation: normalTaxation.adjusted({
    brings: by.taxation.brings.oecdTaxes.of(
      {
        other: 0.00687947,
        consumption: 0.0723201,
        income: 0.0390983,
        profit: 0.090023,
        property: 0.00267295,
        social: 0,
        trade: 0.0167842,
      },
      2025,
      {
        at: words(
          'OECD Global Revenue Statistics (DF_RSGLOBAL), sector S1311, 2024, 21.85% of GDP; this kind is ',
          {
            other: '3.0%',
            consumption: '31.8%',
            income: '17.2%',
            profit: '39.5%',
            property: '1.2%',
            social: '0.0%',
            trade: '7.4%',
          },
          ' of the taxes, applied to tax_revenue',
        ),
      },
    ),
  }),

  // Money and banks

  currency: peggedCurrency({
    name: 'Trinidad & tobago dollar',
    to: dollar,
    bank: { rate: by.currency.rate.imfMfsIrMonthly.of(0.035, 2026) },
    seen: from.imfAr2026.at(
      'Appendix II.9, pp. 19-23: Trinidad and Tobago, row "Stabilized arrangement", column "Exchange rate anchor, US dollar"',
      2026,
      note.monetaryRegime,
    ),
  }),

  money: {
    arrangement: by.money.arrangement.of({ stabilised: 1 }, 2026, {
      at: 'Appendix II.9, pp. 19-23: Trinidad and Tobago, row "Stabilized arrangement", column "Exchange rate anchor, US dollar"',
    }),
    loansFollowTheRate: estimatedBy(method.loanRateFollows),
    inflationThisYear: by.money.inflationThisYear.of(0.00789, 2026, {
      note: 'From December to December: 1.2%',
    }),
  },

  banks: {
    paysTimeSavers: by.banks.paysTimeSavers.wbDepositRate.of(0.015, 2025),
    capital: by.banks.capital.of(0.1192, 2023),
    capitalForRisk: by.banks.capitalForRisk.of(0.1705, 2020),
    badLoans: by.banks.badLoans.of(0.02845205696, 2024),
    officeLoans: estimatedBy(method.officeLoansFromBankCredit),
    officesEmpty: estimatedBy(method.officeVacancyNatural),
    countryOwesBanksAbroad: by.banks.countryOwesBanksAbroad.of(3_689_000_000, 2025, {
      at: 'WS_LBS_D_PUB, 2025-Q4, stocks, claims, loans and deposits (G), all reporting countries (5A), counterparty TT',
    }),
    countryOwesAbroadWithinAYear: by.banks.countryOwesAbroadWithinAYear.wbQeds.of(0.04923, 2025),
  },

  // Trade, and what is owned abroad

  abroad: {
    inWhatHouseholdsBuy: estimatedBy(method.fillMedian),
    fuel: by.abroad.fuel.of(0.0991, 2025, {
      note: 'Exports of fuel 10.1% of GDP, imports 0.2%. Positive: the country loses when the price falls.',
    }),
    metals: by.abroad.metals.of(-0.0132, 2025, {
      note: 'Exports of ores and metals 0.2% of GDP, imports 1.5%. Positive: the country loses when the price falls.',
    }),
    food: by.abroad.food.of(-0.0267, 2025, {
      note: 'Exports of food 2.5% of GDP, imports 5.1%. Positive: the country loses when the price falls.',
    }),
    visitorsSpend: by.abroad.visitorsSpend.of(0.0180841, 2025),
    travellersSpend: by.abroad.travellersSpend.of(0.0256401, 2025),
    sentHome: by.abroad.sentHome.of(0.00769729, 2025),
    sentAway: by.abroad.sentAway.of(0.00584067, 2025),
    exportsBilledIn: estimatedBy(method.billedFill),
    importsBilledIn: estimatedBy(method.billedFill),
    soldAtWorldPrice: by.abroad.soldAtWorldPrice.of(
      { food: 0.0589, fuel: 0.2317, metals: 0.0101 },
      2025,
    ),
    boughtAtWorldPrice: by.abroad.boughtAtWorldPrice.of(
      { food: 0.1143, fuel: 0.1242, metals: 0.038 },
      2025,
    ),
    countryOwnsAbroad: by.abroad.countryOwnsAbroad.imfIipKinds.of(
      {
        all: 1.168,
        bonds: 0.2979,
        derivatives: -0.000006073,
        direct: 0.2266,
        loans: 0.2157,
        reserves: 0.2071,
        shares: 0.2205,
      },
      2025,
      {
        note: {
          derivatives: 'Below zero, as losses or loans the other way round are taken off.',
          rest: '',
        },
      },
    ),
    countryOwesAbroad: by.abroad.countryOwesAbroad.of(
      {
        all: 0.9287,
        bonds: 0.1778,
        derivatives: 0.002388,
        direct: 0.5101,
        loans: 0.2345,
        shares: 0.003939,
      },
      2025,
    ),
    earns: by.abroad.earns.of(
      {
        all: 0.05374,
        bonds: 0.01139,
        direct: 0.02486,
        loans: 0.007095,
        reserves: 0.006606,
        shares: 0.00379,
      },
      2025,
    ),
    pays: by.abroad.pays.of(
      { all: 0.07996, bonds: 0.01021, direct: 0.06222, loans: 0.007082, shares: 0.0004513 },
      2025,
    ),
    rateOfOtherBanks: estimatedBy(method.policyRateAbroad),
    countryOwnsAbroadIn: estimatedBy(method.currencySharesFilled),
    countryOwesAbroadIn: estimatedBy(method.currencySharesFilled),
    agreements: joined(
      by.abroad.agreements.wtoRta.of({ caricom: 1973, gstp: 1989 }, 2026, {
        at: words(
          'Export of all agreements, sheet 1, RTA ID ',
          { caricom: '141,', gstp: '146,' },
          ' columns Current signatories, Type and Entry into Force',
        ),
        note: {
          caricom: 'Caribbean Community and Common Market (CARICOM): a customs union.',
          gstp: 'Global System of Trade Preferences among Developing Countries (GSTP): lower customs on some goods.',
        },
      }),
      by.abroad.agreements.ecTradeAgreements.of({ eu_cariforum_states: 2008 }, 2026, {
        note: note.inTradeAgreement56,
      }),
      by.abroad.agreements.ukPreferentialTariffs.of({ uk_cariforum_states: 2021 }, 2026, {
        note: note.inTradeAgreement125,
      }),
    ),
  },

  links: {
    sellsTo: table.links.sellsTo.TTO,
    holdsStateBondsOf: by.links.holdsStateBondsOf.usTicHolders.of({ USA: 3_741_000_000 }, 2025, {
      at: 'US Treasury TIC, table 3, column for_treas_pos, Trinidad and Tobago, 2025-12: 3741 million dollars',
    }),
    ownsCompaniesIn: joined(
      by.links.ownsCompaniesIn.imfDip.of({ other: 2_197_000_000 }, 2025, {
        note: 'All pairs come to 5.7 billion dollars, and the total of direct investment abroad in the record by kind to 5.9 billion dollars (2025), a difference of -0.1 billion dollars. Two things make that total larger: it leaves in the loans that companies abroad gave to their owners here, which this table takes off, and some countries value companies there at market prices and here by the books, as the USA does.',
      }),
      by.links.ownsCompaniesIn.imfDipMeasured.of(
        {
          BRB: 768_900_000,
          GBR: 1_166_000_000,
          GUY: 118_500_000,
          LCA: 555_400_000,
          USA: 933_700_000,
        },
        2025,
        {
          at: 'IMF DIP, TTO, reported, OTWD_D_NETAL_FALL_ALL, counterpart {cell}, 2025',
          note: {
            BRB: 'Many companies there only pass the money on to other countries.',
            rest: '',
          },
        },
      ),
    ),
  },

  // What the country makes

  economy: {
    gdp: by.economy.gdp.worldBank.of(25_925_646_610, 2025),
    gdpAtHomePrices: by.economy.gdpAtHomePrices.of(51_065_111_840, 2025),
    growth: by.economy.growth.of(-0.004905956442, 2025),
    usualGrowth: by.economy.usualGrowth.of(0.01954, 2031, {
      note: 'Middle of the last three years of the forecast: 2.8, 2.0, 1.9%',
    }),
    usualRiseOfPrices: by.economy.usualRiseOfPrices.of(0.00817, 2031, {
      note: 'Middle of the last three years of the forecast: 0.6, 0.9, 0.8%',
    }),
    inflation: by.economy.inflation.of(0.009944899879, 2025),
    inflationExpected: by.economy.inflationExpected.of(0.0168133, 2031, {
      note: 'Yearly projections: 2026 0.8%, 2027 1.5%, 2028 1.9%, 2029 2.0%, 2030 2.0%, 2031 2.0%',
    }),
    inflationByYear: joined(
      by.economy.inflationByYear.of({ '2026': 0.0078897 }, 2026, {
        note: note.inflationExpectedByYear,
      }),
      by.economy.inflationByYear.of({ '2027': 0.014652 }, 2027),
      by.economy.inflationByYear.of({ '2028': 0.01858 }, 2028),
      by.economy.inflationByYear.of({ '2029': 0.019814 }, 2029),
      by.economy.inflationByYear.of({ '2030': 0.020001 }, 2030),
      by.economy.inflationByYear.of({ '2031': 0.02 }, 2031),
    ),
    householdsBuy: by.economy.householdsBuy.unSnaMainAggregates.of(0.613772, 2024),
    investment: by.economy.investment.unSnaMainAggregates.of(0.196753, 2024),
    stateBuys: by.economy.stateBuys.unSnaMainAggregates.of(0.149579, 2024),
    exports: by.economy.exports.unSnaMainAggregates.of(0.43998, 2024),
    imports: by.economy.imports.unSnaMainAggregates.of(0.400084, 2024),
    goesToWorkers: by.economy.goesToWorkers.of(0.45202, 2025, { note: note.labourShare }),
    capitalPerGdp: by.economy.capitalPerGdp.of(5.6212, 2023),
    wearOfCapital: by.economy.wearOfCapital.of(0.0336, 2023),
    wearsOutWithoutHomes: estimatedBy(method.wearWithoutHomes),
    homes: estimatedBy(method.banksFill),
    wearOfHomes: estimatedBy(method.banksFill),
    resourceRents: by.economy.resourceRents.of(0.0786, 2021),
    slumpsLast: estimatedBy(method.slumpMonths),
    miningIsFuel: estimatedBy(method.miningFuelShareRents),
    miningIsTheStates: estimatedBy(method.miningStateShare),
  },

  industries: {
    valueAdded: withRest(
      by.industries.valueAdded.undataAccounts.of(
        {
          agri: 0.0082377,
          mining: 0.13052,
          utilities: 0.026564,
          construction: 0.05037,
          info_comms: 0.023357,
          real_estate: 0.020126,
          admin_support: 0.033081,
          public_admin: 0.078343,
          education: 0.020445,
        },
        2023,
      ),
      estimatedBy(method.sectorAccounts),
    ),
    paysEmployees: estimatedBy(method.fillMedian),
    workForThemselves: withRest(
      joined(
        by.industries.workForThemselves.ilostatStatusKind.of(
          {
            agri: 0.6322,
            construction: 0.3178,
            info_comms: 0.1578,
            education: 0.05724,
            arts_sport: 0.269,
            personal_household: 0.7044,
          },
          2024,
          {
            at: words(
              'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 ',
              {
                agri: 'A,',
                construction: 'F,',
                info_comms: 'J,',
                education: 'P,',
                arts_sport: 'R,',
                personal_household: 'S,',
              },
              ' 2024',
            ),
          },
        ),
        by.industries.workForThemselves.ilostatStatusKindStatusByRest.of(
          { mining: 0.03283, utilities: 0.01533, public_admin: 0.001683 },
          2024,
          {
            at: words(
              'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 ',
              { mining: 'B,', utilities: 'D E,', public_admin: 'O U,' },
              ' 2024',
            ),
          },
        ),
      ),
      estimatedBy(method.kindPayGroup, method.fillMedian),
    ),
    workers: estimatedBy(method.sectorSplitCluster),
    soldToHouseholds: estimatedBy(method.fillMedian),
    soldAbroad: estimatedBy(method.fillMedian, method.miningExportShare),
    groups: estimatedBy(method.groupBySectorCluster),
    buildsFor: estimatedBy(method.constructionShareFill),
    capital: estimatedBy(method.capitalFill),
    /** Nobody publishes what its industries buy from each other, so it has the table of the world. */
    buysFrom: worldSupply,
  },

  companies: {
    debt: estimatedBy(method.companyDebtFill),
    bankLoans: estimatedBy(method.bankLoansCompaniesCredit),
    loanRate: by.companies.loanRate.wbLendingRate.of(0.075, 2025),
    cash: estimatedBy(method.banksFill),
    profitsOwnedAbroad: by.companies.profitsOwnedAbroad.of(0.1178, 2023, {
      at: 'IMF BOP, debit: D_F5_D4S (direct investment income on equity, with reinvested earnings) + P_F5_D4S (portfolio equity income), 2021, 2022, 2023, 0.0645 of GDP (World Bank NY.GDP.MKTP.CD); over GDP times one minus the labour share (0.548 of GDP)',
    }),
    profitsFromAbroad: by.companies.profitsFromAbroad.of(0.0166, 2023),
    machinesFromAbroad: estimatedBy(method.machineImportFill),
    pricePerProfit: by.companies.pricePerProfit.of(8.29, 2026, {
      at: 'Damodaran, Country Averages (data as of January 2026), column median(Trailing PE), row Trinidad & Tobago',
      note: 'Median of the trailing price-to-earnings ratios of 18 listed companies; a median of companies, not the price of the whole market over its profits',
    }),
    safeReturn: estimatedBy(method.safeReturn),
    ownersAskForRisk: by.companies.ownersAskForRisk.of(0.0813, 2026),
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
      { alone: 0.5495, employees: 0.3678, employers: 0.05904, helping: 0.0236 },
      2024,
      {
        at: 'EMP_TEMP_SEX_STE_ECO_NB, BA:549, ECO_AGGREGATE_AGR, 2024',
        note: '4% had no clear status and are spread like the rest',
      },
    ),
  },

  // Households and homes

  households: {
    income: by.households.income.of(
      {
        d1: 0.0213,
        d2: 0.034,
        d3: 0.0459,
        d4: 0.0578,
        d5: 0.0703,
        d6: 0.0842,
        d7: 0.1011,
        d8: 0.124,
        d9: 0.1622,
        d10: 0.2992,
      },
      1992,
      {
        at: words('PIP pip endpoint, survey PHC 1992, welfare_type=income; ', {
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
        note: 'Survey measures income. The newest survey with tenths of the population is from 1992, 34 years old: it may no longer show how income is shared today',
      },
    ),
    inequality: by.households.inequality.of(0.4019, 1992, {
      at: 'PIP pip endpoint, survey PHC 1992, welfare_type=income; gini',
      note: 'Survey measures income. The newest survey with tenths of the population is from 1992, 34 years old: it may no longer show how income is shared today',
    }),
    wealth: estimatedBy(method.fillMedian),
    spend: estimatedBy(method.fillMedian),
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
    mortgagesUnpaid: estimatedBy(method.mortgageNplFromBankNpl),
    eatOutCheaply: estimatedBy(method.eatingOutCheapFill),
    rent: estimatedBy(method.actualRentTotal),
    rentByIncome: estimatedBy(method.actualRentFilled),
    homes: estimatedBy(method.tenantsFilled),
    tenantsMove: estimatedBy(method.tenantsMovedFilled),
    runningRents: estimatedBy(method.rentRuleFilled),
    povertyLine: by.households.povertyLine.of(3961, 2025, {
      at: 'PIP pip endpoint, year 2025, fill_gaps, column spl: 16.039 international dollars of 2021 a day',
      note: '16.04 a day in international dollars of 2021. The newest survey is of 1992, and the World Bank carries it on to 2025. What one person lives on, after taxes and help from the state; pay is before tax, and one pay often feeds a family.',
    }),
    belowPovertyLine: by.households.belowPovertyLine.of(0.2153, 2025, {
      note: 'Share of all people whose household has less than the line for each of its members. The newest survey is of 1992, and the World Bank carries it on to 2025.',
    }),
    livesAs: by.households.livesAs.of(
      {
        alone: 0.09801,
        couple_children: 0.3628,
        couple: 0.09313,
        parent_alone: 0.06542,
        wider: 0.3807,
      },
      2016,
      {
        at: words(
          'GED_TWAP_HHT_NB, BA:549, ',
          {
            alone: 'HHT_AGGREGATE_O,',
            couple_children: 'HHT_AGGREGATE_K,',
            couple: 'HHT_AGGREGATE_C,',
            parent_alone: 'HHT_AGGREGATE_L,',
            wider: 'HHT_AGGREGATE_E,',
          },
          ' 2016',
        ),
      },
    ),
    atWorkByHousehold: by.households.atWorkByHousehold.of(
      {
        men: {
          alone: 0.8888,
          couple_children: 0.9413,
          couple: 0.9338,
          parent_alone: 0.9337,
          wider: 0.8866,
        },
        women: {
          alone: 0.8194,
          couple_children: 0.5952,
          couple: 0.6654,
          parent_alone: 0.7759,
          wider: 0.6817,
        },
      },
      2016,
      {
        at: words(
          'GED_PEPR_SEX_HHT_CHL_RT, BA:549, ',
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
          ' 2016',
        ),
      },
    ),
    otherEarner: estimatedBy(method.otherEarner),
    online: by.households.online.of(0.8216, 2024),
    electricity: by.households.electricity.of(1, 2024),
  },

  homes: {
    tenure: estimatedBy(method.tenantsFilled),
    taxOfGdp: estimatedBy(method.homeTaxGdp),
  },

  baskets: {
    spending: estimatedBy(method.spendingShareFill),
    byIndustry: estimatedBy(method.spendingRatioFill),
    incomeFrom: estimatedBy(method.fillMedian),
  },

  // Crime

  crime: {
    murders: by.crime.murders.of(40.443, 2022),
    thefts: estimatedBy(method.gapMedianPeers),
  },
});
