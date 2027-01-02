import { countryModel } from '../kit/country';
import { estimatedBy, withRest } from '../kit/estimate';
import { joined, words } from '../kit/number';
import * as method from '../methods';
import { floatingCurrency } from '../money/currency';
import * as note from '../notes';
import * as by from '../series';
import * as from from '../sources';
import * as table from '../tables';
import { normalTaxation } from '../taxation/normal';
import { worldSupply } from '../work/supply';

export const malaysia = countryModel({
  name: 'Malaysia',
  code: 'MYS',
  region: 'Asia and the Pacific',
  incomeLevel: 'Upper-middle income',

  // Who lives there

  population: {
    size: by.population.size.of(35_977_838, 2025),
    ages: by.population.ages.of(
      { '0_14': 0.2130916538, '15_64': 0.7065765319, '65_plus': 0.08033181427 },
      2025,
    ),
    yearsOfLife: by.population.yearsOfLife.of(76.821, 2024),
    middleAgeOfAdults: by.population.middleAgeOfAdults.of(39.7, 2026),
    yearsLeftAtMiddleAge: by.population.yearsLeftAtMiddleAge.of(39.1, 2026, {
      note: 'At the age of 39.7, if people of each age go on dying as often as now',
    }),
    deathsOfWorkingAge: estimatedBy(method.workingAgeDeathsFromAdultMortality),
    suicides: by.population.suicides.of(5.65, 2021),
    beliefs: by.population.beliefs.of(
      {
        other: 0.009,
        buddhist: 0.187,
        christian: 0.091,
        hindu: 0.061,
        muslim: 0.635,
        unaffiliated: 0.018,
      },
      2020,
      {
        at: 'The World Factbook, edition of January 2026, east-n-southeast-asia/my, People and Society: Religions',
        note: 'The Factbook lists: Muslim (official) 63.5%, Buddhist 18.7%, Christian 9.1%, Hindu 6.1%, other (Confucianism, Taoism, other traditional Chinese religions) 0.9%, none/unspecified 1.8% (2020 est.). We add up the groups it names into seven.',
      },
    ),
    cameFrom: by.population.cameFrom.of(
      {
        BGD: 0.0742,
        BRN: 0.0044,
        CHN: 0.008,
        IDN: 0.4628,
        IND: 0.0367,
        JPN: 0.0033,
        MMR: 0.0809,
        NPL: 0.132,
        PAK: 0.0208,
        PHL: 0.0671,
        SGP: 0.021,
        THA: 0.0186,
      },
      2024,
    ),
    netMigration: by.population.netMigration.of(0.00566, 2024),
  },

  // Work and pay

  work: {
    force: by.work.force.of(18_298_639, 2025),
    employed: by.work.employed.of(17_597_392, 2025),
    unemployed: by.work.unemployed.of(0.038322, 2025),
    outForAYear: by.work.outForAYear.of(0.082505, 2022, {
      at: 'UNE_TUNE_SEX_AGE_DUR_NB_A; sex=SEX_T; DUR_AGGREGATE_MGE12 / the sum of all durations given; survey BA:544',
    }),
    findWorkInAMonth: estimatedBy(method.jobFindingFromLongTerm),
    takePart: by.work.takePart.of(0.64634, 2025),
    forTheState: estimatedBy(method.fillClusterMedian),
    selfEmployed: by.work.selfEmployed.of(0.260173, 2025),
    informal: estimatedBy(method.fillClusterMedian),
    averagePay: by.work.averagePay.of(8373.06, 2020, {
      at: 'EAR_EMTA_SEX_ECO_CUR_NB_A; ECO_SECTOR_TOTAL; CUR_TYPE_USD; survey DA:7341 (monthly average of employees times 12)',
    }),
    readyForAi: by.work.readyForAi.of(0.632, 2023),
    groups: estimatedBy(method.groupSplitCluster),
    payOfGroups: estimatedBy(method.payByGroup),
    payMedian: estimatedBy(method.payFromTenths),
    bestPaidTenthFrom: estimatedBy(method.payFromTenths),
    paySpreadWithin: estimatedBy(method.paySpreadWithin),
    payOfTenths: by.work.payOfTenths.of(
      {
        d1: 0.01101,
        d2: 0.02699,
        d3: 0.04056,
        d4: 0.0558,
        d5: 0.07054,
        d6: 0.08637,
        d7: 0.107,
        d8: 0.1381,
        d9: 0.1792,
        d10: 0.2845,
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
    bornAbroad: estimatedBy(method.migrantsFill),
    withoutCitizenship: by.work.withoutCitizenship.of(0.1442, 2024, {
      at: 'ILOSTAT EMP_TEMP_SEX_OCU_CCT_NB_A, 2024, survey BA:544, by skill level (OCU_SKILL_*), OCU_SKILL_TOTAL, CCT_CIT_NONCIT / CCT_CIT_TOTAL',
    }),
    bornAbroadByGroup: estimatedBy(method.migrantsFill),
    withoutCitizenshipByGroup: estimatedBy(method.migrantsByGroup),
    ageWithoutCitizenship: estimatedBy(method.noncitizenAge),
    fullTimeHours: estimatedBy(method.fullTimeHoursByBands),
    agreementsCover: by.work.agreementsCover.ilostatAgreements.of(0.004, 2018, {
      at: 'ILR_CBCT_NOC_RT_A (XX:8295), 2018',
    }),
    payWhereTheyCameFrom: estimatedBy(method.migrantsHome),
    workWhereTheyCameFrom: estimatedBy(method.migrantsHome),
    yearsInTheJob: estimatedBy(method.fillMedian),
  },

  jobs: {
    workers: withRest(
      joined(
        by.jobs.workers.of({ doctors: 0.004673 }, 2023),
        by.jobs.workers.of({ primary_teach: 0.019074 }, 2024, {
          at: 'SE.PRM.TCHR 2024 + SE.PRE.TCHR 2019 Teachers in primary and pre-primary education (number, World Bank WDI from UNESCO)',
          note: 'The newest count of each, from two different years: 273,792 primary teachers in 2024 and 61,852 pre-primary teachers in 2019, divided by all workers. The year of this record is the newer one. Teaching assistants and private-school teachers are counted differently between countries.',
        }),
      ),
      estimatedBy(
        method.occupationSplitCluster,
        method.detailPublishedNurses,
        method.detailSplitUs,
      ),
    ),
    pay: estimatedBy(method.payByOccupationUsSpread, method.healthPayRelation),
    hours: estimatedBy(method.hoursOfGroup, method.hoursFill),
    byIsco: by.jobs.byIsco.of(
      {
        '1': 852_821,
        '2': 2_054_879,
        '3': 1_848_658,
        '4': 1_623_115,
        '5': 4_185_922,
        '7': 1_920_042,
        '8': 2_130_629,
        '96': 2_981_325,
      },
      2025,
    ),
    stateByIsic: estimatedBy(method.fillMedian),
    byIsic: table.jobs.byIsic.MYS,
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
    benefitReaches: by.jobLoss.benefitReaches.of(0.104, 2019, { note: '' }),
    assistance: estimatedBy(method.assistanceNone),
    assistanceReaches: estimatedBy(method.assistanceCoverage),
    haveARight: estimatedBy(method.benefitRightAfterJobLoss),
    notice: by.jobLoss.notice.of({ y1: 0.923, y5: 1.846, y10: 1.846 }, 2019, {
      at: words(
        'Panel 2003-2019, EW2020, Malaysia, Notice period for redundancy dismissal, ',
        { y1: '1 year of tenure: 4', y5: '5 years of tenure: 8', y10: '10 years of tenure: 8' },
        ' weeks',
      ),
    }),
    severance: by.jobLoss.severance.of({ y1: 0.385, y5: 3.846, y10: 7.692 }, 2019, {
      at: words(
        'Panel 2003-2019, EW2020, Malaysia, Severance pay for redundancy dismissal, ',
        {
          y1: '1 year of tenure: 1.67',
          y5: '5 years of tenure: 16.67',
          y10: '10 years of tenure: 33.33',
        },
        ' weeks',
      ),
    }),
    temporary: estimatedBy(method.fillMedian),
    temporaryLasts: estimatedBy(method.fillMedian),
    shortTimeMonths: estimatedBy(method.lawNotRead),
  },

  leavingWork: {
    pension: estimatedBy(method.fillMedian),
    pensionReaches: by.leavingWork.pensionReaches.of(0.185, 2023),
    disabilityReaches: by.leavingWork.disabilityReaches.of(0.322, 2021),
    retireEarly: estimatedBy(method.fillMedian),
    retireEarlyYears: estimatedBy(method.fillMedian),
    leaveIll: estimatedBy(method.fillMedian),
    leaveIllYears: estimatedBy(method.fillMedian),
  },

  // The state

  state: {
    income: by.state.income.oecdTaxes.of(0.150282, 2025, {
      at: 'OECD Global Revenue Statistics (DF_RSGLOBAL), sector S1311, 2024, 12.60% of GDP; over IMF WoRLD revenue G1 2024 (16.67% of GDP): 75.6% of the state income; times the state income of the WEO, 19.87% of GDP (2025)',
      note: note.taxRevenue2,
    }),
    spends: by.state.spends.imfOutlook.of(0.23405293, 2025),
    onWelfare: estimatedBy(method.fillMedian),
    onUnemployment: estimatedBy(method.unemploymentSpending),
    onHealth: by.state.onHealth.of(0.0197993755, 2023),
    onPolice: estimatedBy(method.fillMedian),
    onPrisons: estimatedBy(method.fillMedian),
    balance: by.state.balance.imfOutlook.of(-0.0353331, 2025),
    debt: by.state.debt.imfOutlook.of(0.70500399, 2025),
    interestPaid: by.state.interestPaid.worldBank.of(0.037407, 2024, {
      note: "Interest paid by the central government, 2.6% of GDP over all gross debt. Taken because it is higher than the IMF's bill after interest received (2.82% in 2025), which hides what debt costs where the state earns interest itself. What regions and towns pay is not in it",
    }),
    yearsUntilRepaid: by.state.yearsUntilRepaid.of(9.6, 2026),
    trusted: estimatedBy(method.gapMedianPeers),
    assetsAbroad: by.state.assetsAbroad.of(0.00001481, 2025),
    stateOwesTo: by.state.stateOwesTo.imfMfs.of(
      { abroad: 0.2191, banks: 0.3271, central_bank: 0.009398, funds: 0, others: 0.4444 },
      2025,
      {
        at: 'IMF MFS_CBS, MFS_ODC, MFS_OFC, MYS, 2025, claims on central (S1311MIXED) and on state and local government (S13M1), over WEO GGXWDG_NGDP x NGDP. Abroad: World Bank external debt statistics DT.DOD.DECT.CD.GG.AR.US over WEO debt, end of 2025',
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
    invests: by.state.invests.wbInvestmentByOwner.of(0.04873, 2025),
    budgetRule: by.state.budgetRule.imfFiscalRulesWb.of({ unread: 1 }, 2021, {
      at: 'LU_Fiscal_Rules_Thru_2022.dta, malaysia, 2021',
    }),
  },

  taxation: normalTaxation.adjusted({
    brings: by.taxation.brings.oecdTaxes.of(
      {
        other: 0.0101821,
        consumption: 0.0411531,
        income: 0.0253599,
        profit: 0.0704003,
        property: 0,
        social: 0,
        trade: 0.00318657,
      },
      2025,
      {
        at: words(
          'OECD Global Revenue Statistics (DF_RSGLOBAL), sector S1311, 2024, 12.60% of GDP; this kind is ',
          {
            other: '6.8%',
            consumption: '27.4%',
            income: '16.9%',
            profit: '46.8%',
            trade: '2.1%',
            rest: '0.0%',
          },
          ' of the taxes, applied to tax_revenue',
        ),
        note: {
          other:
            'Income tax without a known payer: 6.55 billion MYR in 2024 for the central government, published by the OECD under heading 1300. That is 2.69% of all taxes, by our calculation. Nobody says whether people or companies paid it, so it stays here',
          rest: '',
        },
      },
    ),
  }),

  // Money and banks

  currency: floatingCurrency({
    name: 'Malaysian ringgit',
    bank: {
      rate: by.currency.rate.policyRates.of(0.0275, 2026, {
        at: 'BIS WS_CBPOL, monthly, end of period, 2026-11, MY Malaysia',
      }),
    },
    seen: from.imfAr2026.at(
      'Appendix II.9, pp. 19-23: Malaysia, row "Floating", column "Other"',
      2026,
      note.monetaryRegime,
    ),
  }),

  money: {
    arrangement: by.money.arrangement.of({ floating: 1 }, 2026, {
      at: 'Appendix II.9, pp. 19-23: Malaysia, row "Floating", column "Other"',
    }),
    inflationThisYear: by.money.inflationThisYear.of(0.02206, 2026),
    aim: by.money.aim.bisPaper73.of({ calm: 1 }, 2013, {
      at: '“limited to maintaining orderly foreign exchange market conditions with a view to avoiding extreme movements in the ringgit exchange rate”',
      note: 'Written in 2013 for the Bank for International Settlements, page 217. The bank may see it in another way today',
    }),
  },

  banks: {
    paysTimeSavers: by.banks.paysTimeSavers.wbDepositRate.of(0.0242, 2025),
    paysTimeSaversFollowsTheRate: estimatedBy(method.bankSavingsFollow),
    capital: by.banks.capital.of(0.0731, 2025),
    capitalForRisk: by.banks.capitalForRisk.of(0.1887, 2020),
    badLoans: by.banks.badLoans.of(0.01369709028, 2025),
    officeLoans: estimatedBy(method.officeLoansFromBankCredit),
    officesEmpty: estimatedBy(method.officeVacancyNatural),
    countryOwesBanksAbroad: by.banks.countryOwesBanksAbroad.of(82_220_000_000, 2025, {
      at: 'WS_LBS_D_PUB, 2025-Q4, stocks, claims, loans and deposits (G), all reporting countries (5A), counterparty MY',
    }),
    countryOwesAbroadWithinAYear: by.banks.countryOwesAbroadWithinAYear.wbQeds.of(0.3106, 2025),
  },

  // Trade, and what is owned abroad

  abroad: {
    inWhatHouseholdsBuy: by.abroad.inWhatHouseholdsBuy.oecdTiva2026.of(0.3627, 2022),
    fuel: by.abroad.fuel.of(-0.0133, 2025, {
      note: 'Exports of fuel 7.3% of GDP, imports 8.6%. Positive: the country loses when the price falls.',
    }),
    metals: by.abroad.metals.of(-0.0025, 2025, {
      note: 'Exports of ores and metals 3.0% of GDP, imports 3.3%. Positive: the country loses when the price falls.',
    }),
    food: by.abroad.food.of(0.0368, 2025, {
      note: 'Exports of food 9.6% of GDP, imports 5.9%. Positive: the country loses when the price falls.',
    }),
    visitorsSpend: by.abroad.visitorsSpend.of(0.0547936, 2025),
    travellersSpend: by.abroad.travellersSpend.of(0.0307777, 2025),
    sentHome: by.abroad.sentHome.of(0.018901, 2025),
    sentAway: by.abroad.sentAway.of(0.0292482, 2025),
    exportsBilledIn: by.abroad.exportsBilledIn.of(
      { other: 0.0725, EUR: 0.04, own: 0.0375, USD: 0.85 },
      2023,
      { note: note.exportsBilledIn6 },
    ),
    importsBilledIn: by.abroad.importsBilledIn.of(
      { other: 0.1175, EUR: 0.05, own: 0.03, USD: 0.8025 },
      2023,
      { note: 'Trade in goods. The Chinese yuan has 4%, inside other.' },
    ),
    soldAtWorldPrice: by.abroad.soldAtWorldPrice.of(
      { food: 0.1062, fuel: 0.1337, metals: 0.0377 },
      2025,
    ),
    boughtAtWorldPrice: by.abroad.boughtAtWorldPrice.of(
      { food: 0.0837, fuel: 0.1582, metals: 0.0501 },
      2025,
    ),
    countryOwnsAbroad: by.abroad.countryOwnsAbroad.imfIipKinds.of(
      {
        all: 1.338,
        bonds: 0.08501,
        derivatives: 0.01127,
        direct: 0.4059,
        loans: 0.2003,
        reserves: 0.2658,
        shares: 0.3702,
      },
      2025,
    ),
    countryOwesAbroad: by.abroad.countryOwesAbroad.of(
      {
        all: 1.352,
        bonds: 0.24,
        derivatives: 0.01105,
        direct: 0.6658,
        loans: 0.301,
        shares: 0.1342,
      },
      2025,
    ),
    earns: by.abroad.earns.of(
      { all: 0.04016, bonds: 0.002704, direct: 0.01976, loans: 0.01101, shares: 0.006691 },
      2025,
      {
        at: words(
          'IMF BOP, MYS, CD_T, ',
          {
            all: '_T_F_D4P,',
            bonds: 'P_F3_D41,',
            direct: 'D_F_D4P,',
            loans: 'O_F_D4P,',
            shares: 'P_F5_D4S,',
          },
          ' US dollars, 2025',
        ),
      },
    ),
    pays: by.abroad.pays.of(
      { all: 0.06864, bonds: 0.008037, direct: 0.04872, loans: 0.007563, shares: 0.004323 },
      2025,
    ),
    rateOfOtherBanks: estimatedBy(method.policyRateAbroad),
    sellsMachines: estimatedBy(method.machineExportSplit),
    countryOwnsAbroadIn: estimatedBy(method.currencySharesFilled),
    countryOwesAbroadIn: estimatedBy(method.currencySharesFilled),
    agreements: by.abroad.agreements.nzTradeAgreements.of(
      { cptpp: 2022, new_zealand_malaysia: 2010 },
      2026,
      {
        at: {
          cptpp:
            'www.mfat.govt.nz/en/trade/free-trade-agreements/free-trade-agreements-in-force/cptpp/information-for-exporters, "The agreement is in force for all Members"',
          new_zealand_malaysia:
            'www.mfat.govt.nz/en/trade/free-trade-agreements/free-trade-agreements-in-force/nz-malaysia-free-trade-agreement, "came into effect August 2010"',
        },
        note: words(
          '',
          {
            cptpp: 'Comprehensive and Progressive Agreement for Trans-Pacific Partnership (CPTPP):',
            new_zealand_malaysia: 'New Zealand - Malaysia:',
          },
          ' free trade in goods.',
        ),
      },
    ),
  },

  links: {
    sellsTo: estimatedBy(method.tradeScaled),
    holdsStateBondsOf: joined(
      by.links.holdsStateBondsOf.imfHoldings.of({ other: 2_729_000_000 }, 2025, {
        at: 'Sum of 220 smaller pairs of the same source',
        note: 'All partners each below 0.1% of the GDP of MYS, 220 of them, added up.',
      }),
      by.links.holdsStateBondsOf.imfHoldingsMeasured.of(
        {
          AUS: 1_446_000_000,
          IDN: 1_393_000_000,
          JPN: 681_100_000,
          NZL: 881_700_000,
          SAU: 676_600_000,
        },
        2025,
      ),
      by.links.holdsStateBondsOf.usTicHolders.of({ USA: 21_160_000_000 }, 2025, {
        at: 'US Treasury TIC, table 3, column for_treas_pos, Malaysia, 2025-12: 21155 million dollars',
      }),
    ),
    holdsBondsOf: table.links.holdsBondsOf.MYS,
    holdsSharesOf: table.links.holdsSharesOf.MYS,
    ownsCompaniesIn: table.links.ownsCompaniesIn.MYS,
    banksLendTo: by.links.banksLendTo.bisLbs.of({ other: 54_610_000_000 }, 2025, {
      at: 'WS_LBS_D_PUB, 2025-Q4, stocks, claims, loans and deposits (G), reporting MY, all countries (5J)',
      note: 'This country publishes only the total, not the borrowers. All pairs come to 54.6 billion dollars. All loans and deposits abroad of the whole country, not only of banks, are 94.7 billion dollars in the record by kind (2025).',
    }),
  },

  // What the country makes

  economy: {
    gdp: by.economy.gdp.worldBank.of(472_730_756_800, 2025),
    gdpAtHomePrices: by.economy.gdpAtHomePrices.of(1_494_120_119_000, 2025),
    growth: by.economy.growth.of(0.05150546859, 2025),
    usualGrowth: by.economy.usualGrowth.of(0.043, 2031, {
      note: 'Middle of the last three years of the forecast: 4.3, 4.3, 4.3%',
    }),
    usualRiseOfPrices: by.economy.usualRiseOfPrices.of(0.02349, 2031, {
      note: 'Middle of the last three years of the forecast: 2.4, 2.3, 2.2%',
    }),
    inflation: by.economy.inflation.of(0.01380608723, 2025),
    inflationExpected: by.economy.inflationExpected.of(0.0201221, 2031, {
      note: 'Yearly projections: 2026 2.2%, 2027 1.9%, 2028 2.0%, 2029 2.0%, 2030 2.0%, 2031 2.0%',
    }),
    inflationByYear: joined(
      by.economy.inflationByYear.of({ '2026': 0.022056 }, 2026, {
        note: note.inflationExpectedByYear,
      }),
      by.economy.inflationByYear.of({ '2027': 0.019049 }, 2027),
      by.economy.inflationByYear.of({ '2028': 0.019905 }, 2028),
      by.economy.inflationByYear.of({ '2029': 0.019907 }, 2029),
      by.economy.inflationByYear.of({ '2030': 0.019908 }, 2030),
      by.economy.inflationByYear.of({ '2031': 0.01991 }, 2031),
    ),
    householdsBuy: by.economy.householdsBuy.worldBank.of(0.6162342051, 2025),
    investment: by.economy.investment.worldBank.of(0.2131703424, 2025),
    stateBuys: by.economy.stateBuys.worldBank.of(0.1230082444, 2025),
    exports: by.economy.exports.worldBank.of(0.7222256264, 2025),
    imports: by.economy.imports.worldBank.of(0.6675668771, 2025),
    goesToWorkers: by.economy.goesToWorkers.of(0.40712, 2025),
    capitalPerGdp: by.economy.capitalPerGdp.of(4.0796, 2023),
    wearOfCapital: by.economy.wearOfCapital.of(0.0562, 2023),
    wearsOutWithoutHomes: estimatedBy(method.wearWithoutHomes),
    homes: estimatedBy(method.banksFill),
    wearOfHomes: estimatedBy(method.banksFill),
    resourceRents: by.economy.resourceRents.of(0.0692, 2021),
    slumpsLast: estimatedBy(method.slumpMonths),
    miningIsFuel: by.economy.miningIsFuel.of(0.942, 2024),
    miningIsTheStates: estimatedBy(method.miningStateShareFill),
  },

  industries: {
    valueAdded: withRest(table.industries.valueAdded.MYS, estimatedBy(method.tivaSplit)),
    paysEmployees: withRest(
      by.industries.paysEmployees.of(
        { agri: 0.1585, mining: 0.09922, construction: 0.7514 },
        2024,
        {
          at: words(
            'UNdata, National Accounts Official Country Data, Table 2.6, D.1 over B.1g, ISIC rev. 4 ',
            { agri: 'A,', mining: 'B,', construction: 'F,' },
            ' 2024',
          ),
        },
      ),
      estimatedBy(method.kindPayGroup, method.fillMedian),
    ),
    workForThemselves: estimatedBy(method.fillMedian),
    workers: estimatedBy(method.sectorSplitCluster, method.timSplit),
    soldToHouseholds: estimatedBy(method.fillMedian),
    soldAbroad: table.industries.soldAbroad.MYS,
    groups: estimatedBy(method.groupBySectorCluster),
    buildsFor: estimatedBy(method.constructionShareFill),
    capital: estimatedBy(method.capitalFill),
    /** Nobody publishes what its industries buy from each other, so it has the table of the world. */
    buysFrom: worldSupply,
  },

  companies: {
    debt: by.companies.debt.of(0.8755, 2024),
    bankLoans: estimatedBy(method.bankLoansCompaniesCredit),
    bankLoansOfSmall: by.companies.bankLoansOfSmall.of(0.5164, 2025, {
      note: 'Each country says for itself what a small or medium-sized company is, some by staff or sales, some by the size of the loan. So countries can’t be held against each other. Counted in another way since 2022',
    }),
    loanRate: by.companies.loanRate.wbLendingRate.of(0.0482, 2025),
    cash: estimatedBy(method.banksFill),
    profitsOwnedAbroad: by.companies.profitsOwnedAbroad.of(0.1029, 2023, {
      at: 'IMF BOP, debit: D_F5_D4S (direct investment income on equity, with reinvested earnings) + P_F5_D4S (portfolio equity income) when reported for every year, 2021, 2022, 2023, 0.061 of GDP (World Bank NY.GDP.MKTP.CD); over GDP times one minus the labour share (0.5929 of GDP)',
    }),
    profitsFromAbroad: by.companies.profitsFromAbroad.of(0.0338, 2023),
    machinesFromAbroad: estimatedBy(method.machineImportFill),
    marketValue: by.companies.marketValue.of(1.03113, 2025),
    pricePerProfit: by.companies.pricePerProfit.of(14.52, 2026, {
      note: 'Median of the trailing price-to-earnings ratios of 1066 listed companies; a median of companies, not the price of the whole market over its profits',
    }),
    safeReturn: estimatedBy(method.safeReturn),
    ownersAskForRisk: by.companies.ownersAskForRisk.of(0.0578, 2026),
    lendersAskForRisk: estimatedBy(method.lendersAskRisk),
    lostToCrime: estimatedBy(method.gapMedianPeers),
    theftInsured: estimatedBy(method.gapMedianPeers),
    capital: estimatedBy(method.capitalFill),
    borrowed: estimatedBy(method.fillMedian),
    profitTax: by.companies.profitTax.of(0.24, 2026),
    newCapitalTax: by.companies.newCapitalTax.of(0.26526, 2025),
    employersCloseBySize: estimatedBy(method.largeClosingElsewhere),
    staffInClosingBySize: estimatedBy(method.largeClosingElsewhere),
  },

  farms: {
    capitalPerWorker: estimatedBy(method.farmCapital),
  },

  // Households and homes

  households: {
    income: by.households.income.of(
      {
        d1: 0.0235,
        d2: 0.0356,
        d3: 0.0455,
        d4: 0.056,
        d5: 0.068,
        d6: 0.0817,
        d7: 0.0988,
        d8: 0.1219,
        d9: 0.1596,
        d10: 0.3094,
      },
      2021,
      {
        at: words('PIP pip endpoint, survey HIS 2021.46, welfare_type=income; ', {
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
        note: note.incomeShareByBand3,
      },
    ),
    inequality: by.households.inequality.of(0.4067, 2021, {
      at: 'PIP pip endpoint, survey HIS 2021.46, welfare_type=income; gini',
      note: note.gini3,
    }),
    wealth: estimatedBy(method.fillMedian),
    spend: estimatedBy(method.fillMedian),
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
    owns: estimatedBy(method.householdWealthNearest),
    rent: estimatedBy(method.actualRentTotal),
    rentByIncome: estimatedBy(method.actualRentFilled),
    homes: estimatedBy(method.tenantsFilled),
    tenantsMove: estimatedBy(method.tenantsMovedFilled),
    runningRents: estimatedBy(method.rentRuleFilled),
    povertyLine: by.households.povertyLine.of(2685, 2025, {
      at: 'PIP pip endpoint, year 2025, fill_gaps, column spl: 18.527 international dollars of 2021 a day',
      note: '18.53 a day in international dollars of 2021. The newest survey is of 2021, and the World Bank carries it on to 2025. What one person lives on, after taxes and help from the state; pay is before tax, and one pay often feeds a family.',
    }),
    belowPovertyLine: by.households.belowPovertyLine.of(0.1938, 2025, {
      note: note.belowPovertyLine6,
    }),
    otherEarner: estimatedBy(method.otherEarnerFilled),
    online: by.households.online.of(0.9828, 2025),
    electricity: by.households.electricity.of(1, 2024),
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
    murders: by.crime.murders.of(0.734, 2023),
    thefts: estimatedBy(method.gapMedianPeers),
  },
});
