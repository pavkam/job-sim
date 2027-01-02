import { countryModel } from '../kit/country';
import { estimatedBy, withRest } from '../kit/estimate';
import { joined, measured, months, ofGdp, share, words, years } from '../kit/number';
import * as method from '../methods';
import { floatingCurrency } from '../money/currency';
import * as note from '../notes';
import * as by from '../series';
import * as from from '../sources';
import * as table from '../tables';
import { normalTaxation } from '../taxation/normal';

export const republicOfKorea = countryModel({
  name: 'Republic of Korea',
  code: 'KOR',
  region: 'Asia and the Pacific',
  incomeLevel: 'High income',

  // Who lives there

  population: {
    size: by.population.size.of(51_684_564, 2025),
    ages: by.population.ages.of(
      { '0_14': 0.1020446705, '15_64': 0.6946511411, '65_plus': 0.2033041884 },
      2025,
    ),
    yearsOfLife: by.population.yearsOfLife.of(83.629, 2024),
    middleAgeOfAdults: by.population.middleAgeOfAdults.of(51.3, 2026),
    yearsLeftAtMiddleAge: by.population.yearsLeftAtMiddleAge.of(34.2, 2026, {
      note: 'At the age of 51.3, if people of each age go on dying as often as now',
    }),
    deathsOfWorkingAge: estimatedBy(method.workingAgeDeathsFromAdultMortality),
    suicides: by.population.suicides.of(27.53, 2021),
    beliefs: by.population.beliefs.of(
      { buddhist: 0.16, christian: 0.23, unaffiliated: 0.6 },
      2021,
      {
        at: 'The World Factbook, edition of January 2026, east-n-southeast-asia/ks, People and Society: Religions',
        note: 'The Factbook lists: Protestant 17%, Buddhist 16%, Catholic 6%, none 60% (2021 est.). We add up the groups it names into seven.',
      },
    ),
    cameFrom: table.population.cameFrom.KOR,
    netMigration: by.population.netMigration.of(0.00207, 2024),
  },

  // Work and pay

  work: {
    force: by.work.force.of(29_951_280, 2025),
    employed: by.work.employed.of(29_115_938, 2025),
    unemployed: by.work.unemployed.of(0.02789, 2025),
    outForAYear: by.work.outForAYear.of(0.00485, 2025, {
      at: 'UNE_TUNE_SEX_AGE_DUR_NB_A; sex=SEX_T; DUR_AGGREGATE_MGE12 / the sum of all durations given; survey BA:222',
    }),
    findWorkInAMonth: estimatedBy(method.jobFindingFromLongTerm),
    takePart: by.work.takePart.of(0.64558, 2025),
    forTheState: by.work.forTheState.workSurveys.of(0.107689, 2019, {
      at: 'EMP_TEMP_SEX_AGE_INS_NB_A; sex=SEX_T; survey BB:14110',
    }),
    selfEmployed: by.work.selfEmployed.of(0.224071, 2025),
    informal: by.work.informal.of(0.29122, 2019, {
      at: 'EMP_NIFL_SEX_RT_A; sex=SEX_T; survey BB:14110',
    }),
    informalOutsideFarms: by.work.informalOutsideFarms.of(0.25585, 2019, {
      at: 'SDG_0831_SEX_ECO_RT_A; sex=SEX_T; classif1=ECO_SECTOR_NAG; survey BB:14110',
    }),
    averagePay: estimatedBy(method.averagePayFromCostRatio),
    readyForAi: by.work.readyForAi.of(0.727, 2023),
    groups: estimatedBy(method.groupSplitCluster),
    payOfGroups: estimatedBy(method.payByGroup),
    payMedian: estimatedBy(method.payMedianDecile),
    bestPaidTenthFrom: estimatedBy(method.payMedianDecile),
    paySpreadWithin: estimatedBy(method.paySpreadWithin),
    payOfTenths: by.work.payOfTenths.of(
      {
        d1: 0.01175,
        d2: 0.02926,
        d3: 0.04382,
        d4: 0.05964,
        d5: 0.07442,
        d6: 0.08946,
        d7: 0.1087,
        d8: 0.1389,
        d9: 0.1775,
        d10: 0.2666,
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
    bornAbroad: by.work.bornAbroad.of(0.0439, 2020, {
      at: 'ILOSTAT EMP_TEMP_SEX_OCU_CBR_NB_A, 2020, survey AA:1330, by skill level (OCU_SKILL_*), OCU_SKILL_TOTAL, CBR_BIR_FOREIGN / CBR_BIR_TOTAL',
    }),
    withoutCitizenship: estimatedBy(method.migrantsFill),
    bornAbroadByGroup: estimatedBy(method.migrantsByGroup),
    withoutCitizenshipByGroup: estimatedBy(method.migrantsFill),
    mustLeaveWithin: measured(
      months(3),
      from.korForeignWorkersAct.at(
        'Act on the Employment of Foreign Workers, Article 25(3): three months from the application for another workplace, which is due within one month',
        2026,
        'For workers who come through the state (E-9). Those who apply late in the first month have up to four months',
      ),
      method.mustLeave,
    ),
    ageWithoutCitizenship: estimatedBy(method.noncitizenAge),
    lowestPay: by.work.lowestPay.oecdMinimumWage.of(0.596, 2025),
    fullTimeHours: estimatedBy(method.fullTimeHoursByBands),
    agreementsCover: by.work.agreementsCover.oecdAgreements.of(0.162, 2024),
    workplaces: by.work.workplaces.oecdCompanySize.of(
      { large: 0.3337, middle: 0.2268, small: 0.4395 },
      2020,
      {
        note: 'Everyone who works in a company, by the size of the whole company. Without farms, banks and the state. The published size classes add to 112.0% of the published total. The shares use the sum of those classes. The reason for the difference is unknown. The comparison survey BB:14110 (2019) counts workplaces. Workers by the size of their workplace, outside farming and government. A branch of a large company can be small. We exclude 4,045,300 with unknown size. The shares cover 13,827,742 with a known size. The survey lacks these sizes in mining and utilities — 1 (no row), 2–4 (blank, U). In mining and utilities the total differs from the counts shown by 4,257 people. We leave that difference unassigned. ILO flags 5–9, 10–19 in mining and utilities as unreliable (U).',
      },
    ),
    payWhereTheyCameFrom: estimatedBy(method.migrantsHome),
    workWhereTheyCameFrom: estimatedBy(method.migrantsHome),
    yearsInTheJob: by.work.yearsInTheJob.of(6.552, 2025),
  },

  jobs: {
    workers: withRest(
      joined(
        by.jobs.workers.of({ doctors: 0.004632 }, 2022),
        by.jobs.workers.of({ primary_teach: 0.009347 }, 2024, {
          at: 'SE.PRM.TCHR 2024 + SE.PRE.TCHR 2018 Teachers in primary and pre-primary education (number, World Bank WDI from UNESCO)',
          note: 'The newest count of each, from two different years: 173,133 primary teachers in 2024 and 99,020 pre-primary teachers in 2018, divided by all workers. The year of this record is the newer one. Teaching assistants and private-school teachers are counted differently between countries.',
        }),
      ),
      estimatedBy(
        method.occupationSplitCluster,
        method.detailPublishedNurses,
        method.detailSplitUs,
      ),
    ),
    pay: withRest(
      by.jobs.pay.of({ doctors: 3.23, nurses: 1.19 }, 2020),
      estimatedBy(method.payByOccupationUsSpread),
    ),
    hours: estimatedBy(method.hoursOfGroup, method.hoursFill),
    byIsco: by.jobs.byIsco.of(
      {
        '1': 420_140,
        '2': 6_727_437,
        '3': 5_224_603,
        '4': 3_647_200,
        '5': 2_526_142,
        '7': 2_257_463,
        '8': 2_977_191,
        '96': 5_335_763,
      },
      2025,
    ),
    stateByIsic: by.jobs.stateByIsic.of(
      {
        D: 0.3871,
        F: 0,
        H: 0.1048,
        K: 0.0804,
        M: 0.0818,
        N: 0.0358,
        O: 0.9641,
        P: 0.3486,
        Q: 0.1453,
        R: 0.1843,
        S: 0.0339,
        T: 0,
      },
      2019,
      {
        at: 'EMP_TEMP_SEX_ECO_INS_NB_A, KOR, BB:14110, both sexes, public over all, ISIC rev. 4 sections',
      },
    ),
    byIsic: table.jobs.byIsic.KOR,
    payShare: estimatedBy(method.payShareByGroup),
    gdpShare: estimatedBy(method.gdpShareByGroup),
    spendingShare: estimatedBy(method.consumptionShareByGroup),
    investmentShare: estimatedBy(method.investmentShareByGroup),
    incomeFrom: estimatedBy(method.incomeSourceByGroup),
  },

  // Who loses a job, and who leaves work

  jobLoss: {
    benefit: by.jobLoss.benefit.of(0.5, 2025),
    benefitMonths: by.jobLoss.benefitMonths.of(8, 2025),
    benefitReaches: by.jobLoss.benefitReaches.of(0.454, 2018, {
      note: 'ILO also has 2021 (100.0%), a pandemic year, not used',
    }),
    assistance: by.jobLoss.assistance.of(0.28, 2025),
    assistanceReaches: estimatedBy(method.assistanceCoverage),
    haveARight: estimatedBy(method.benefitRightAfterJobLoss),
    benefitSteps: by.jobLoss.benefitSteps.of({ m1: 0.5, m9: 0.13, m15: 0 }, 2025, {
      at: words(
        'OECD DF_NRR, single person without children, previous earnings 100% of the average wage, no earnings while unemployed, without social assistance, month ',
        { m1: '1', m9: '9', m15: '15' },
      ),
    }),
    notice: by.jobLoss.notice.of({ y1: 0.989, y5: 0.989, y10: 0.989 }, 2019, {
      at: words(
        'Panel 2003-2019, EW2020, Korea, Rep., Notice period for redundancy dismissal, ',
        { y1: '1 year', y5: '5 years', y10: '10 years' },
        ' of tenure: 4.29 weeks',
      ),
    }),
    severance: by.jobLoss.severance.of({ y1: 1, y5: 5, y10: 10 }, 2019, {
      at: words(
        'Panel 2003-2019, EW2020, Korea, Rep., Severance pay for redundancy dismissal, ',
        {
          y1: '1 year of tenure: 4.33',
          y5: '5 years of tenure: 21.67',
          y10: '10 years of tenure: 43.33',
        },
        ' weeks',
      ),
    }),
    temporary: by.jobLoss.temporary.oecdTemporary.of(0.2748, 2025),
    temporaryByGroup: estimatedBy(method.temporaryFill),
    temporaryLasts: estimatedBy(method.fillMedian),
    shortTimeMonths: estimatedBy(method.shortTime),
    shortTimePay: estimatedBy(method.shortTime),
    shortTimeCompanyPays: estimatedBy(method.shortTime),
    shortTimeContributions: estimatedBy(method.shortTime),
  },

  leavingWork: {
    pensionAge: by.leavingWork.pensionAge.of(63, 2024, {
      note: 'The current age at which someone who began work at 22 gets a full pension: men 63, women 63',
    }),
    pension: by.leavingWork.pension.of(0.334, 2024),
    pensionReaches: by.leavingWork.pensionReaches.of(1, 2022),
    disabilityReaches: by.leavingWork.disabilityReaches.of(0.294, 2021),
    retireEarly: estimatedBy(method.earlyExitAgeMix),
    retireEarlyYears: estimatedBy(method.earlyExitYears),
    leaveIll: estimatedBy(method.earlyExitAgeMix),
    leaveIllYears: estimatedBy(method.earlyExitYears),
  },

  // The state

  state: {
    income: by.state.income.imfWorld.of(0.256583, 2025, {
      at: 'IMF WoRLD, sector S13, 2024: taxes G11 + social security contributions G121, 16.90% of GDP; over IMF WoRLD revenue G1 2024 (22.13% of GDP): 76.3% of the state income; times the state income of the WEO, 33.61% of GDP (2025)',
      note: note.taxRevenue4,
    }),
    spends: by.state.spends.imfOutlookModelled.of(0.35935685, 2025),
    onWelfare: estimatedBy(method.fillMedian),
    onUnemployment: by.state.onUnemployment.oecdSocx.of(0.02372, 2022, {
      note: 'The IMF has no figure for this country. 2022 is far above the years before the pandemic (0.42% in 2019), so it is probably not typical.',
    }),
    onHealth: by.state.onHealth.of(0.0491143751, 2024),
    onPolice: estimatedBy(method.fillMedian),
    onPrisons: estimatedBy(method.fillMedian),
    balance: by.state.balance.imfOutlookModelled.of(-0.02325621, 2025),
    debt: by.state.debt.imfOutlookModelled.of(0.52416575, 2025),
    debtHeldAbroad: by.state.debtHeldAbroad.wbQpsd.of(0.199718, 2024, {
      at: 'World Bank Quarterly Public Sector Debt, DP.DOD.DECX.CR.GG.CD / (DP.DOD.DECX.CR.GG.CD + DP.DOD.DECD.CR.GG.CD), general government, 2024Q4',
    }),
    interestPaid: by.state.interestPaid.worldBank.of(0.027963, 2024, {
      note: "Interest paid by the central government, 1.4% of GDP over all gross debt. Taken because it is higher than the IMF's bill after interest received (0.56% in 2025), which hides what debt costs where the state earns interest itself. What regions and towns pay is not in it",
    }),
    yearsUntilRepaid: by.state.yearsUntilRepaid.of(10, 2026, {
      at: 'IMF Fiscal Monitor April 2026, Methodological and Statistical Appendix, Table A23, Average Term to Maturity, 2026 (years), Korea',
      note: note.debtMaturity,
    }),
    rateOnNewDebt: by.state.rateOnNewDebt.of(0.0289225, 2025),
    trusted: by.state.trusted.of(0.371, 2023),
    fund: measured(
      ofGdp(0.1233),
      from.kicAssets.at(
        'Korea Investment Corporation, assets at end-2025, about US$232 billion. IMF WEO, Korea, NGDPD, 2025, US$1,881,747,653,000.',
        2025,
        'We divided the year-end value by annual GDP in US dollars. The corporation also manages central bank assets, so adding its whole value to reserves could count some assets twice. Aju Press distinguished the 2025 value from August 2026.',
      ),
      method.swfShareGdp,
    ),
    assetsAbroad: by.state.assetsAbroad.of(0.3012, 2025, {
      note: 'End of 2025. loans and deposits 23.3, bonds 38.4, shares 505.1 billion dollars. A fund that the country counts outside the state is not in it, nor are the reserves of the central bank.',
    }),
    stateOwesTo: by.state.stateOwesTo.imfMfs.of(
      { abroad: 0.1997, banks: 0.1905, central_bank: 0.02598, funds: 0, others: 0.5838 },
      2024,
      {
        at: 'IMF MFS_CBS, MFS_ODC, MFS_OFC, KOR, 2024, claims on central (S1311MIXED) and on state and local government (S13M1), over WEO GGXWDG_NGDP x NGDP. Abroad: public_debt_held_abroad 2024',
        note: {
          abroad: 'The record public_debt_held_abroad, 2024.',
          funds:
            'Insurers, pension and investment funds do not report to the IMF here. They are among the others.',
          others: 'What is left of the debt. Insurers, pension and investment funds are in it.',
          rest: '',
        },
      },
    ),
    invests: by.state.invests.oecdGovernmentAccounts.of(0.04429, 2025),
  },

  taxation: normalTaxation.adjusted({
    brings: by.taxation.brings.imfWorld.of(
      {
        other: 0.0124742,
        consumption: 0.0625131,
        income: 0.0697272,
        profit: 0.0371205,
        property: 0.0143986,
        social: 0.0560644,
        trade: 0.00428526,
      },
      2025,
      {
        at: words(
          'IMF WoRLD, sector S13, 2024: taxes G11 + social security contributions G121, 16.90% of GDP; this kind is ',
          {
            other: '4.9%',
            consumption: '24.4%',
            income: '27.2%',
            profit: '14.5%',
            property: '5.6%',
            social: '21.9%',
            trade: '1.7%',
          },
          ' of the taxes, applied to tax_revenue',
        ),
      },
    ),
  }),

  taxLaw: {
    fullTimePay: estimatedBy(method.taxAveragePay),
    incomeTaxFrom: estimatedBy(method.taxStepsLaw),
    incomeTaxTakes: estimatedBy(method.taxStepsLaw),
    workerPaysFrom: by.taxLaw.workerPaysFrom.of({ s1: 0, s2: 1.3258, s3: 26.8668 }, 2025, {
      at: 'DSD_TAX_SSC@DF_SSC_EMPLOYEE, KOR, 2025, over the average wage 56749797',
    }),
    workerPays: by.taxLaw.workerPays.of({ s1: 0.094, s2: 0.049, s3: 0.009 }, 2025, {
      at: 'DSD_TAX_SSC@DF_SSC_EMPLOYEE, KOR, 2025, over the average wage 56749797',
    }),
    companyPaysFrom: estimatedBy(method.taxStepsPaid),
    companyPays: estimatedBy(method.taxStepsPaid),
  },

  // Money and banks

  currency: floatingCurrency({
    name: 'South Korean won',
    bank: {
      rate: by.currency.rate.policyRates.of(0.0325, 2026, {
        at: 'BIS WS_CBPOL, monthly, end of period, 2026-11, KR Korea',
      }),
      target: measured(
        share(0.02),
        from.cbTargetKor.at(
          'Central bank page: "The inflation target for 2019 onwards has been set at 2 percent"',
          2026,
          'Year-on-year CPI, since 2019.',
        ),
      ),
    },
    seen: from.imfAr2026.at(
      'Appendix II.9, pp. 19-23: Korea, row "Floating", column "Inflation-targeting framework"',
      2026,
      note.monetaryRegime,
    ),
  }),

  money: {
    arrangement: by.money.arrangement.of({ floating: 1 }, 2026, {
      at: 'Appendix II.9, pp. 19-23: Korea, row "Floating", column "Inflation-targeting framework"',
    }),
    loansFollowTheRate: estimatedBy(method.loanRateFollows),
    inflationThisYear: by.money.inflationThisYear.of(0.02726, 2026, {
      note: note.inflationThisYear,
    }),
    aim: measured(
      share({ calm: 1 }),
      from.bokSpeech.at(
        '“foreign exchange intervention is aimed not at targeting a specific level, but at controlling the speed of depreciation”',
        2025,
      ),
      method.moneyAim,
    ),
    heldDown: by.money.heldDown.imfInterventionsMoneyHeldDown.of({ no: 1 }, 2021),
  },

  banks: {
    paysTimeSavers: by.banks.paysTimeSavers.wbDepositRate.of(0.0273, 2025),
    paysTimeSaversFollowsTheRate: estimatedBy(method.bankSavingsFollow),
    moneyKeptForTime: by.banks.moneyKeptForTime.of(0.872, 2025, {
      note: 'Of companies’ money 79%, of people’s 90%',
    }),
    capital: by.banks.capital.of(0.0629, 2023),
    capitalForRisk: by.banks.capitalForRisk.of(0.1456, 2020),
    badLoans: by.banks.badLoans.of(0.002636760556, 2023),
    officeLoans: estimatedBy(method.officeLoansFromBankCredit),
    officesEmpty: estimatedBy(method.officeVacancyNatural),
    countryOwesBanksAbroad: by.banks.countryOwesBanksAbroad.of(158_500_000_000, 2025, {
      at: 'WS_LBS_D_PUB, 2025-Q4, stocks, claims, loans and deposits (G), all reporting countries (5A), counterparty KR',
    }),
    loansInForeignMoney: estimatedBy(method.loansForeignMoneyFilled),
    countryOwesAbroadWithinAYear: by.banks.countryOwesAbroadWithinAYear.wbQeds.of(0.09531, 2025),
  },

  // Trade, and what is owned abroad

  abroad: {
    inWhatHouseholdsBuy: by.abroad.inWhatHouseholdsBuy.figaro.of(0.2849, 2024, {
      at: 'FIGARO naio_10_fcp_ii4, 2024, c_dest KR, column P3_S14 (households), with the imports of every industry for the content of home-made products',
      note: 'Of what households buy, 12.3% is imported as it is or bought abroad and 16.1% is the imported part of things made at home. At basic prices, without taxes on products.',
    }),
    fuel: by.abroad.fuel.of(-0.0494, 2025, {
      note: 'Exports of fuel 2.5% of GDP, imports 7.4%. Positive: the country loses when the price falls.',
    }),
    metals: by.abroad.metals.of(-0.0144, 2025, {
      note: 'Exports of ores and metals 1.0% of GDP, imports 2.4%. Positive: the country loses when the price falls.',
    }),
    food: by.abroad.food.of(-0.0155, 2025, {
      note: 'Exports of food 0.6% of GDP, imports 2.2%. Positive: the country loses when the price falls.',
    }),
    visitorsSpend: by.abroad.visitorsSpend.of(0.0118017, 2025),
    travellersSpend: by.abroad.travellersSpend.of(0.0189721, 2025),
    sentHome: by.abroad.sentHome.of(0.00375762, 2025),
    sentAway: by.abroad.sentAway.of(0.00760431, 2025),
    exportsBilledIn: by.abroad.exportsBilledIn.of(
      { other: 0.073, EUR: 0.068, own: 0.028, USD: 0.831 },
      2023,
      { note: note.exportsBilledIn6 },
    ),
    importsBilledIn: by.abroad.importsBilledIn.of(
      { other: 0.069, EUR: 0.058, own: 0.067, USD: 0.806 },
      2023,
      { note: 'Trade in goods. The Chinese yuan has 2%, inside other.' },
    ),
    soldAtWorldPrice: by.abroad.soldAtWorldPrice.of(
      { food: 0.0134, fuel: 0.0623, metals: 0.0209 },
      2025,
    ),
    boughtAtWorldPrice: by.abroad.boughtAtWorldPrice.of(
      { food: 0.0531, fuel: 0.2073, metals: 0.0572 },
      2025,
    ),
    countryOwnsAbroad: by.abroad.countryOwnsAbroad.imfIipKinds.of(
      {
        all: 1.524,
        bonds: 0.1472,
        derivatives: 0.01915,
        direct: 0.4444,
        loans: 0.1669,
        reserves: 0.2275,
        shares: 0.5188,
      },
      2025,
    ),
    countryOwesAbroad: by.abroad.countryOwesAbroad.of(
      {
        all: 1.053,
        bonds: 0.2414,
        derivatives: 0.02509,
        direct: 0.1711,
        loans: 0.1318,
        shares: 0.4838,
      },
      2025,
    ),
    earns: by.abroad.earns.of(
      { all: 0.03839, bonds: 0.004308, direct: 0.01652, loans: 0.008399, shares: 0.009157 },
      2025,
      {
        at: words(
          'IMF BOP, KOR, CD_T, ',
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
      { all: 0.02236, bonds: 0.004746, direct: 0.009208, loans: 0.00338, shares: 0.005021 },
      2025,
    ),
    rateOfOtherBanks: estimatedBy(method.policyRateAbroad),
    sellsMachines: by.abroad.sellsMachines.of(0.05432, 2023, {
      at: 'naio_10_fcp_ii4; c_orig=KR; all c_dest but its own; ind_ava=J62_63+C26+C28; all ind_use; 2023',
    }),
    countryDebtAbroadIn: by.abroad.countryDebtAbroadIn.of(
      { other: 0.1196, EUR: 0.04902, own: 0.3338, USD: 0.4976 },
      2025,
    ),
    countryOwnsAbroadIn: estimatedBy(method.currencySharesFilled),
    countryOwesAbroadIn: by.abroad.countryOwesAbroadIn.of(
      { other: 0.0476, EUR: 0.01951, own: 0.7348, USD: 0.1981 },
      2025,
      {
        note: words(
          'Shares and stakes 60%: its own money, in which they are priced; bonds and loans 40%: the IMF by currency, ',
          { own: '2025-Q4. This is its own money', rest: '2025-Q4' },
        ),
      },
    ),
    agreements: joined(
      by.abroad.agreements.ecTradeAgreements.of({ eu_korea: 2011 }, 2026, {
        at: 'Table "Agreements in place"; policy.trade.ec.europa.eu/eu-trade-relationships-country-and-region/countries-and-regions/south-korea_en, "provisionally applied since July 2011"',
        note: 'EU - Korea: free trade in goods.',
      }),
      by.abroad.agreements.nzTradeAgreements.of({ korea_new_zealand: 2015 }, 2026, {
        at: 'www.mfat.govt.nz/en/trade/free-trade-agreements/free-trade-agreements-in-force/korea-new-zealand-free-trade-agreement/overview, "in force since 20 December 2015"',
        note: 'Korea, Republic of - New Zealand: free trade in goods.',
      }),
      by.abroad.agreements.usaCustomsAgreements.of({ korea_usa: 2012 }, 2026, {
        at: 'www.cbp.gov/trade/free-trade-agreements/korea, "went into effect on March 15, 2012"',
        note: 'Korea, Republic of - United States: free trade in goods.',
      }),
      by.abroad.agreements.ukPreferentialTariffs.of({ uk_korea: 2021 }, 2026, {
        note: 'United Kingdom - Korea, Republic of: free trade in goods. Lower customs that began on 1 January 2021 are in the law since the evening before.',
      }),
    ),
  },

  links: {
    sellsTo: table.links.sellsTo.KOR,
    holdsStateBondsOf: by.links.holdsStateBondsOf.usTicHolders.of({ USA: 140_600_000_000 }, 2025, {
      at: 'US Treasury TIC, table 3, column for_treas_pos, Korea, South, 2025-12: 140577 million dollars',
      note: 'US Treasury securities held in Korea, South, by households, companies, banks, funds and the central bank, end of 2025. Counted for all countries by where they are kept, not by who owns them.',
    }),
    holdsBondsOf: table.links.holdsBondsOf.KOR,
    holdsSharesOf: table.links.holdsSharesOf.KOR,
    ownsCompaniesIn: table.links.ownsCompaniesIn.KOR,
    banksLendTo: table.links.banksLendTo.KOR,
  },

  // What the country makes

  economy: {
    gdp: by.economy.gdp.worldBank.of(1_881_747_724_000, 2025),
    gdpAtHomePrices: by.economy.gdpAtHomePrices.of(3_278_915_611_000, 2025),
    growth: by.economy.growth.of(0.0113903989, 2025),
    usualGrowth: by.economy.usualGrowth.of(0.01904, 2031, {
      note: 'Middle of the last three years of the forecast: 2.1, 1.9, 1.9%',
    }),
    usualRiseOfPrices: by.economy.usualRiseOfPrices.of(0.0251, 2031, {
      note: 'Middle of the last three years of the forecast: 2.5, 2.5, 2.8%',
    }),
    inflation: by.economy.inflation.of(0.02123094215, 2025),
    inflationExpected: by.economy.inflationExpected.of(0.021661, 2031, {
      note: 'Yearly projections: 2026 2.7%, 2027 2.3%, 2028 2.0%, 2029 2.0%, 2030 2.0%, 2031 2.0%',
    }),
    inflationByYear: joined(
      by.economy.inflationByYear.of({ '2026': 0.027258 }, 2026, {
        note: note.inflationExpectedByYear,
      }),
      by.economy.inflationByYear.of({ '2027': 0.022729 }, 2027),
      by.economy.inflationByYear.of({ '2028': 0.02 }, 2028),
      by.economy.inflationByYear.of({ '2029': 0.02 }, 2029),
      by.economy.inflationByYear.of({ '2030': 0.02 }, 2030),
      by.economy.inflationByYear.of({ '2031': 0.02 }, 2031),
    ),
    householdsBuy: by.economy.householdsBuy.worldBank.of(0.4806183403, 2025),
    investment: by.economy.investment.worldBank.of(0.2838647788, 2025),
    stateBuys: by.economy.stateBuys.worldBank.of(0.175286105, 2025),
    exports: by.economy.exports.worldBank.of(0.4598782041, 2025),
    imports: by.economy.imports.worldBank.of(0.405210151, 2025),
    goesToWorkers: by.economy.goesToWorkers.of(0.58681, 2025),
    capitalPerGdp: by.economy.capitalPerGdp.of(5.1079, 2023),
    wearOfCapital: by.economy.wearOfCapital.of(0.0532, 2023),
    wearsOutWithoutHomes: estimatedBy(method.wearWithoutHomes),
    homes: estimatedBy(method.banksFill),
    wearOfHomes: estimatedBy(method.banksFill),
    resourceRents: by.economy.resourceRents.of(0.0005, 2021),
    slumpsLast: estimatedBy(method.slumpMonths),
    miningIsFuel: by.economy.miningIsFuel.of(0.143, 2024),
    miningIsTheStates: estimatedBy(method.miningStateShareFill),
  },

  industries: {
    valueAdded: withRest(
      by.industries.valueAdded.undataAccounts.of(
        { agri: 0.014583, construction: 0.047938, info_comms: 0.044587, real_estate: 0.065748 },
        2024,
        {
          at: words(
            'UNdata, National Accounts Official Country Data, Table 2.4, series 1100, ISIC rev. 4 ',
            { agri: 'A', construction: 'F', info_comms: 'J', real_estate: 'L' },
            ' over B.1*g, 2024',
          ),
        },
      ),
      estimatedBy(method.sectorAccounts, method.foodFactories),
    ),
    paysEmployees: withRest(
      joined(
        by.industries.paysEmployees.of(
          {
            agri: 0.2102,
            mining: 0.3587,
            construction: 0.8766,
            info_comms: 0.452,
            real_estate: 0.1289,
            public_admin: 0.5975,
            education: 0.8216,
          },
          2023,
          {
            at: words(
              'UNdata, National Accounts Official Country Data, Table 2.6, D.1 over B.1g, ISIC rev. 4 ',
              {
                agri: 'A,',
                mining: 'B,',
                construction: 'F,',
                info_comms: 'J,',
                real_estate: 'L,',
                public_admin: 'O,',
                education: 'P,',
              },
              ' 2023',
            ),
          },
        ),
        by.industries.paysEmployees.of(
          { admin_support: 0.6201, arts_sport: 0.495, personal_household: 0.6131 },
          2022,
          {
            at: words(
              'UNdata, National Accounts Official Country Data, Table 2.6, D.1 over B.1g, ISIC rev. 4 ',
              { admin_support: 'N,', arts_sport: 'R,', personal_household: 'S,' },
              ' 2022',
            ),
          },
        ),
      ),
      estimatedBy(method.kindPayGroup, method.fillMedian),
    ),
    workForThemselves: withRest(
      table.industries.workForThemselves.KOR,
      estimatedBy(method.kindPayGroup),
    ),
    workers: estimatedBy(method.sectorSplitOwn),
    buysFrom: table.industries.buysFrom.KOR,
    soldToHouseholds: table.industries.soldToHouseholds.KOR,
    soldToTheState: table.industries.soldToTheState.KOR,
    soldAsInvestment: table.industries.soldAsInvestment.KOR,
    soldAbroad: table.industries.soldAbroad.KOR,
    groups: estimatedBy(method.groupBySectorCluster),
    buildsFor: estimatedBy(method.constructionShareFill),
    capital: withRest(table.industries.capital.KOR, estimatedBy(method.capitalFill)),
    householdsBuy: table.industries.householdsBuy.KOR,
    householdsBuyAbroad: table.industries.householdsBuyAbroad.KOR,
  },

  companies: {
    debt: by.companies.debt.of(1.1052, 2024),
    bankLoans: estimatedBy(method.bankLoansCompaniesCredit),
    bankLoansWithMovingRate: measured(
      share(0.705),
      from.moneyTodayKorea2026.at(
        'Loans of companies at deposit-taking banks, end of July 2026, from the Economic Statistics System of the Bank of Korea',
        2026,
        'A newspaper quotes the central bank, whose own tables need a key. A year before it was 60.8%. Fixed loans that run for less than a year aren’t counted, so by our measure it is at least this much',
      ),
    ),
    bankLoansOfSmall: by.companies.bankLoansOfSmall.of(0.7804, 2025),
    loanRate: by.companies.loanRate.wbLendingRate.of(0.0419, 2025),
    cash: by.companies.cash.oecdFinBs.of(0.3799, 2025),
    profitsOwnedAbroad: by.companies.profitsOwnedAbroad.of(0.0362, 2023, {
      at: 'IMF BOP, debit: D_F5_D4S (direct investment income on equity, with reinvested earnings) + P_F5_D4S (portfolio equity income) when reported for every year, 2021, 2022, 2023, 0.015 of GDP (World Bank NY.GDP.MKTP.CD); over GDP times one minus the labour share (0.4132 of GDP)',
    }),
    profitsFromAbroad: by.companies.profitsFromAbroad.of(0.022, 2023),
    machinesFromAbroad: by.companies.machinesFromAbroad.of(0.2798, 2023, {
      at: 'naio_10_fcp_ii4; c_dest=KR; ind_ava=J62_63+C26+C28; all ind_use; 2023',
      note: 'Imported over all use of software and computer services, computers and electronics, and machinery (J62_63 0.17, C26 0.33, C28 0.27)',
    }),
    marketValue: by.companies.marketValue.of(1.46495, 2025),
    pricePerProfit: by.companies.pricePerProfit.of(12.61, 2026, {
      at: 'Damodaran, Country Averages (data as of January 2026), column median(Trailing PE), row South Korea',
      note: 'Median of the trailing price-to-earnings ratios of 2486 listed companies; a median of companies, not the price of the whole market over its profits',
    }),
    safeReturn: estimatedBy(method.safeReturn),
    ownersAskForRisk: by.companies.ownersAskForRisk.of(0.0487, 2026, {
      at: 'Damodaran, Country Default Spreads and Risk Premiums, January 5, 2026, column Equity Risk Premium, row Korea',
    }),
    lendersAskForRisk: estimatedBy(method.lendersAskRisk),
    lostToCrime: estimatedBy(method.gapMedianPeers),
    theftInsured: estimatedBy(method.gapMedianPeers),
    capital: by.companies.capital.oecdFixedAssets.of(2.8331, 2023),
    borrowed: by.companies.borrowed.of(0.387, 2025, {
      at: 'DSD_NASEC20@DF_T720R_A, KOR, S11, liabilities F3, F4 and F5, 2025',
      note: note.companyCapitalBorrowed3,
    }),
    profitTax: by.companies.profitTax.of(0.275, 2026),
    newCapitalTax: by.companies.newCapitalTax.of(0.21996, 2025),
    debtService: by.companies.debtService.of(0.343, 2026),
    lossesEnd: measured(
      share({ yes: 1 }),
      from.companyLossesKor.at(
        '"within 15 years before the start date of the current business year"',
        2025,
        'Small and medium companies up to their whole profit',
      ),
    ),
    lossesCount: measured(
      share(0.8),
      from.companyLossesKor.at(
        '"shall be 80/100 of the income for each business year"',
        2025,
        'Small and medium companies up to their whole profit',
      ),
    ),
    lossesLast: measured(
      years(15),
      from.companyLossesKor.at(
        '"within 15 years before the start date of the current business year"',
        2025,
        'Small and medium companies up to their whole profit',
      ),
    ),
    businessesClose: table.companies.businessesClose.KOR,
    businessesOpen: table.companies.businessesOpen.KOR,
    businessesLeftAfter1: measured(
      share({
        mining: 0.544,
        construction: 0.655,
        info_comms: 0.631,
        real_estate: 0.647,
        admin_support: 0.574,
        education: 0.613,
        arts_sport: 0.582,
      }),
      from.oecdBusinessDemography.at(
        words(
          'KOR, ',
          {
            mining: 'B,',
            construction: 'F,',
            info_comms: 'J,',
            real_estate: 'L,',
            admin_support: 'N,',
            education: 'P,',
            arts_sport: 'R,',
          },
          ' YS1_R of 2015 for entrants of 2014',
        ),
        2015,
        'All businesses, people who work alone too. The OECD publishes the survival rate for those that opened in 2014. The number still trading in 2015 is unavailable.',
      ),
      method.reportedSurvival,
    ),
    businessesLeftAfter3: measured(
      share({
        mining: 0.378,
        construction: 0.422,
        info_comms: 0.404,
        real_estate: 0.477,
        admin_support: 0.358,
        education: 0.386,
        arts_sport: 0.296,
      }),
      from.oecdBusinessDemography.at(
        words(
          'KOR, ',
          {
            mining: 'B,',
            construction: 'F,',
            info_comms: 'J,',
            real_estate: 'L,',
            admin_support: 'N,',
            education: 'P,',
            arts_sport: 'R,',
          },
          ' YS3_R of 2015 for entrants of 2012',
        ),
        2015,
        'All businesses, people who work alone too. The OECD publishes the survival rate for those that opened in 2012. The number still trading in 2015 is unavailable.',
      ),
      method.reportedSurvival,
    ),
    businessesLeftAfter5: measured(
      share({ construction: 0.277, real_estate: 0.393, education: 0.244 }),
      from.oecdBusinessDemography.at(
        words(
          'KOR, ',
          { construction: 'F,', real_estate: 'L,', education: 'P,' },
          ' YS5_R of 2015 for entrants of 2010',
        ),
        2015,
        'All businesses, people who work alone too. The OECD publishes the survival rate for those that opened in 2010. The number still trading in 2015 is unavailable.',
      ),
      method.reportedSurvival,
    ),
    employersClose: measured(
      share({
        mining: 0.08774,
        utilities: 0.04556,
        construction: 0.07936,
        info_comms: 0.0955,
        real_estate: 0.1108,
        admin_support: 0.1186,
        education: 0.1382,
        arts_sport: 0.1601,
      }),
      from.oecdBusinessDemography.at(
        words(
          'KOR, ',
          {
            mining: 'B,',
            utilities: 'D+E,',
            construction: 'F,',
            info_comms: 'J,',
            real_estate: 'L,',
            admin_support: 'N,',
            education: 'P,',
            arts_sport: 'R,',
          },
          ' D_EMPL over ENTR, 2017, 2018, 2019, 2022, 2023, 2024',
        ),
        2024,
        'Only those with employees: opening is the first employee, closing is the end of the last one, with or without the end of the business. Mean of 2017, 2018, 2019, 2022, 2023, 2024, years without a slump',
      ),
      method.businessTurnover,
    ),
    employersCloseBySize: estimatedBy(method.largeClosingElsewhere),
    staffInClosingBySize: estimatedBy(method.largeClosingElsewhere),
    employersOpen: measured(
      share({
        mining: 0.08133,
        utilities: 0.101,
        construction: 0.1068,
        info_comms: 0.1401,
        real_estate: 0.1434,
        admin_support: 0.1521,
        education: 0.19,
        arts_sport: 0.2294,
      }),
      from.oecdBusinessDemography.at(
        words(
          'KOR, ',
          {
            mining: 'B,',
            utilities: 'D+E,',
            construction: 'F,',
            info_comms: 'J,',
            real_estate: 'L,',
            admin_support: 'N,',
            education: 'P,',
            arts_sport: 'R,',
          },
          ' B over ENTR, 2017, 2018, 2019, 2022, 2023, 2024',
        ),
        2024,
        'Only those with employees: opening is the first employee, closing is the end of the last one, with or without the end of the business. Mean of 2017, 2018, 2019, 2022, 2023, 2024, years without a slump',
      ),
      method.businessTurnover,
    ),
    employersLeftAfter1: by.companies.employersLeftAfter1.of(
      {
        utilities: 0.7933,
        construction: 0.672,
        info_comms: 0.6809,
        real_estate: 0.6606,
        admin_support: 0.5992,
        education: 0.6542,
        arts_sport: 0.6149,
      },
      2019,
      {
        at: words(
          'KOR, ',
          {
            utilities: 'D+E,',
            construction: 'F,',
            info_comms: 'J,',
            real_estate: 'L,',
            admin_support: 'N,',
            education: 'P,',
            arts_sport: 'R,',
          },
          ' YS1 of 2019 over B of 2018',
        ),
      },
    ),
    employersLeftAfter3: joined(
      measured(
        share({ mining: 0.3137 }),
        from.oecdBusinessDemography.at(
          'KOR, B, YS3 of 2015 over B of 2012',
          2015,
          'Only those with employees: opening is the first employee, closing is the end of the last one, with or without the end of the business. Those that opened in 2012, counted in 2015',
        ),
        method.businessSurvival,
      ),
      measured(
        share({
          utilities: 0.637,
          construction: 0.4832,
          info_comms: 0.4632,
          real_estate: 0.4763,
          admin_support: 0.3735,
          education: 0.445,
          arts_sport: 0.3942,
        }),
        from.oecdBusinessDemography.at(
          words(
            'KOR, ',
            {
              utilities: 'D+E,',
              construction: 'F,',
              info_comms: 'J,',
              real_estate: 'L,',
              admin_support: 'N,',
              education: 'P,',
              arts_sport: 'R,',
            },
            ' YS3 of 2019 over B of 2016',
          ),
          2019,
          note.employersAliveAfter3,
        ),
        method.businessSurvival,
      ),
    ),
    employersLeftAfter5: joined(
      measured(
        share({ mining: 0.2353 }),
        from.oecdBusinessDemography.at(
          'KOR, B, YS5 of 2017 over B of 2012',
          2017,
          'Only those with employees: opening is the first employee, closing is the end of the last one, with or without the end of the business. Those that opened in 2012, counted in 2017',
        ),
        method.businessSurvival,
      ),
      measured(
        share({
          utilities: 0.5386,
          construction: 0.3708,
          info_comms: 0.349,
          real_estate: 0.3765,
          admin_support: 0.3024,
          education: 0.3129,
          arts_sport: 0.2664,
        }),
        from.oecdBusinessDemography.at(
          words(
            'KOR, ',
            {
              utilities: 'D+E,',
              construction: 'F,',
              info_comms: 'J,',
              real_estate: 'L,',
              admin_support: 'N,',
              education: 'P,',
              arts_sport: 'R,',
            },
            ' YS5 of 2019 over B of 2014',
          ),
          2019,
          note.employersAliveAfter5,
        ),
        method.businessSurvival,
      ),
    ),
  },

  farms: {
    capitalPerWorker: estimatedBy(method.farmCapital),
    workers: by.farms.workers.of(
      { alone: 0.6361, employees: 0.07211, employers: 0.04036, helping: 0.2514 },
      2025,
      { at: 'EMP_TEMP_SEX_STE_ECO_NB, BA:222, ECO_AGGREGATE_AGR, 2025' },
    ),
  },

  // Households and homes

  households: {
    income: by.households.income.of(
      {
        d1: 0.0285,
        d2: 0.045,
        d3: 0.0566,
        d4: 0.067,
        d5: 0.0783,
        d6: 0.0907,
        d7: 0.1059,
        d8: 0.1249,
        d9: 0.1531,
        d10: 0.25,
      },
      2021,
      {
        at: words('PIP pip endpoint, survey SHFLC-LIS 2021, welfare_type=income; ', {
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
    inequality: by.households.inequality.of(0.3291, 2021, {
      at: 'PIP pip endpoint, survey SHFLC-LIS 2021, welfare_type=income; gini',
      note: note.gini3,
    }),
    wealth: estimatedBy(method.fillMedian),
    spend: estimatedBy(method.fillMedian),
    save: estimatedBy(method.fillMedian),
    payTaxes: by.households.payTaxes.of(
      {
        d1: 0.010663,
        d2: 0.016837,
        d3: 0.019029,
        d4: 0.022525,
        d5: 0.032243,
        d6: 0.037349,
        d7: 0.071409,
        d8: 0.084221,
        d9: 0.26804,
        d10: 0.43768,
      },
      2022,
    ),
    savingsLast: estimatedBy(method.savingsMonthsOecd),
    mortgages: by.households.mortgages.of(0.53374, 2024, {
      at: 'IMF Global Debt Database GDD, F3T4_S14_POGDP_PT (household loans and debt securities, % of GDP): all household debt 0.90141 of GDP, times the share of home loans',
      note: 'Loans for homes are 59.2% of all household credit with purchases on card (1,202.3 of 2,030.5 trillion won, Bank of Korea), 2026-09',
    }),
    otherDebt: by.households.otherDebt.of(0.36767, 2024, {
      at: 'IMF Global Debt Database GDD, F3T4_S14_POGDP_PT (household loans and debt securities, % of GDP): all household debt 0.90141 of GDP, times one minus the share of home loans',
      note: 'Loans for homes are 59.2% of all household credit with purchases on card (1,202.3 of 2,030.5 trillion won, Bank of Korea), 2026-09',
    }),
    shortOfMoney: estimatedBy(method.shortOfMoneyLink),
    shortOfMoneyOweHomeLoans: estimatedBy(method.shortOfMoneyLoans),
    shortOfMoneyOweOtherLoans: estimatedBy(method.shortOfMoneyLoans),
    shortOfMoneyIncome: estimatedBy(method.shortOfMoneyLoans),
    shortOfMoneySpending: estimatedBy(method.shortOfMoneyLoans),
    shortOfMoneyOwns: estimatedBy(method.shortOfMoneyLoans),
    becomesShortOfMoney: estimatedBy(method.becomesShortElsewhere),
    mortgagesUnpaid: estimatedBy(method.mortgageNplFromBankNpl),
    eatOutCheaply: estimatedBy(method.eatingOutCheapFill),
    debtService: by.households.debtService.of(0.11, 2026),
    owns: by.households.owns.oecdHouseholdAccounts.of(6, 2025),
    holds: withRest(
      by.households.holds.oecdHouseholdAccounts.of(
        { bonds: 0.0112, deposits: 0.1672, housing: 0.6168, pensions: 0.1028 },
        2025,
        {
          note: {
            housing: 'With all land of households, also a little that is not under homes',
            rest: '',
          },
        },
      ),
      estimatedBy(method.wealthLargeSplit),
    ),
    rent: estimatedBy(method.actualRentTotal),
    rentByIncome: estimatedBy(method.actualRentFilled),
    homes: table.households.homes.KOR,
    tenantsMove: estimatedBy(method.tenantsMovedFilled),
    runningRents: estimatedBy(method.rentRuleFilled),
    povertyLine: by.households.povertyLine.of(8477, 2025, {
      at: 'PIP pip endpoint, year 2025, fill_gaps, column spl: 30.78 international dollars of 2021 a day',
      note: '30.78 a day in international dollars of 2021. The newest survey is of 2021, and the World Bank carries it on to 2025. What one person lives on, after taxes and help from the state; pay is before tax, and one pay often feeds a family.',
    }),
    belowPovertyLine: by.households.belowPovertyLine.of(0.1404, 2025, {
      note: note.belowPovertyLine6,
    }),
    otherEarner: estimatedBy(method.otherEarnerFilled),
    online: by.households.online.of(0.9609, 2025),
    electricity: by.households.electricity.of(1, 2024),
  },

  homes: {
    tenure: by.homes.tenure.oecdHm13.of(
      { other: 0.03646, own_outright: 0.5802, rent_market: 0.3336, rent_reduced: 0.04974 },
      2023,
      {
        at: 'HM1.3, sheet HM1.3.A1, Korea, 2023',
        note: {
          own_outright: 'Share of households. Owners with a mortgage are in it too.',
          rest: 'Share of households.',
        },
      },
    ),
    regularRises: by.homes.regularRises.of(0, 2023, {
      at: 'PH6.1, table PH6.1.1, Korea, regular rent increases',
    }),
    land: by.homes.land.of(0.7491, 2025),
    taxOfGdp: estimatedBy(method.homeTaxGdp),
    sold: estimatedBy(method.homeLendingMedian),
    loanYears: estimatedBy(method.homeLendingMedian),
  },

  baskets: {
    spending: estimatedBy(method.spendingShareFill),
    byIndustry: estimatedBy(method.spendingRatioFill),
    incomeFrom: table.baskets.incomeFrom.KOR,
  },

  // Crime

  crime: {
    murders: by.crime.murders.of(0.477, 2023),
    thefts: estimatedBy(method.gapMedianPeers),
  },
});
