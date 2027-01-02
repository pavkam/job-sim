import { countryModel } from '../kit/country';
import { estimatedBy, withRest } from '../kit/estimate';
import { joined, measured, months, ofGdp, share, words } from '../kit/number';
import * as method from '../methods';
import { floatingCurrency } from '../money/currency';
import * as note from '../notes';
import * as by from '../series';
import * as from from '../sources';
import * as table from '../tables';
import { normalTaxation } from '../taxation/normal';

export const chile = countryModel({
  name: 'Chile',
  code: 'CHL',
  region: 'Americas',
  incomeLevel: 'High income',

  // Who lives there

  population: {
    size: by.population.size.of(19_859_921, 2025),
    ages: by.population.ages.of(
      { '0_14': 0.1654700187, '15_64': 0.6886325228, '65_plus': 0.1458974585 },
      2025,
    ),
    yearsOfLife: by.population.yearsOfLife.of(81.359, 2024),
    middleAgeOfAdults: by.population.middleAgeOfAdults.of(45, 2026),
    yearsLeftAtMiddleAge: by.population.yearsLeftAtMiddleAge.of(38.4, 2026, {
      note: 'At the age of 45.0, if people of each age go on dying as often as now',
    }),
    deathsOfWorkingAge: estimatedBy(method.workingAgeDeathsFromAdultMortality),
    suicides: by.population.suicides.of(7.69, 2021),
    beliefs: by.population.beliefs.of(
      { buddhist: 0.005, christian: 0.745, unaffiliated: 0.257 },
      2024,
      {
        at: 'The World Factbook, edition of January 2026, south-america/ci, People and Society: Religions',
        note: 'The Factbook lists: Catholic 57%, none 25.7%, Evangelical or Protestant 16.2%, other Christians and traditions related to Christ 1.3%; less than 1%: Buddhist, Catholic Orthodox, Church of Jesus Christ of Latter-Day Saints, Islam, Judaism, other religions, no religion (2024). We add up the groups it names into seven.',
      },
    ),
    cameFrom: table.population.cameFrom.CHL,
    netMigration: by.population.netMigration.of(0.00578, 2024),
  },

  // Work and pay

  work: {
    force: by.work.force.of(10_381_818, 2025),
    employed: by.work.employed.of(9_458_459, 2025),
    unemployed: by.work.unemployed.of(0.08894, 2025),
    outForAYear: by.work.outForAYear.of(0.193795, 2025, {
      at: 'UNE_TUNE_SEX_AGE_DUR_NB_A; sex=SEX_T; DUR_AGGREGATE_MGE12 / the sum of all durations given; survey BA:460',
      note: 'Unemployed for 12 months or more, divided by all unemployed whose duration is known, national labour-force survey. The duration is unknown for 23% of them.',
    }),
    findWorkInAMonth: estimatedBy(method.jobFindingFromLongTerm),
    takePart: by.work.takePart.of(0.6264, 2025),
    forTheState: by.work.forTheState.workSurveys.of(0.096063, 2025, {
      at: 'EMP_TEMP_SEX_AGE_INS_NB_A; sex=SEX_T; survey BA:460',
    }),
    selfEmployed: by.work.selfEmployed.of(0.238631, 2025),
    informal: by.work.informal.of(0.26368, 2025, {
      at: 'EMP_NIFL_SEX_RT_A; sex=SEX_T; survey BA:460',
    }),
    informalOutsideFarms: by.work.informalOutsideFarms.of(0.25265, 2025, {
      at: 'SDG_0831_SEX_ECO_RT_A; sex=SEX_T; classif1=ECO_SECTOR_NAG; survey BA:460',
    }),
    averagePay: by.work.averagePay.of(12290.028, 2024, {
      at: 'EAR_EMTA_SEX_ECO_CUR_NB_A; ECO_SECTOR_TOTAL; CUR_TYPE_USD; survey BB:16207 (monthly average of employees times 12)',
    }),
    readyForAi: by.work.readyForAi.of(0.586, 2023),
    groups: estimatedBy(method.groupSplitOwn),
    payOfGroups: estimatedBy(method.payByGroup),
    payMedian: by.work.payMedian.of(0.7244, 2024, {
      at: 'EAR_EMTM_SEX_NB_A / EAR_EMTA_SEX_NB_A; SEX_T; survey BB:16207',
    }),
    bestPaidTenthFrom: estimatedBy(method.payTopTenth),
    paySpreadWithin: estimatedBy(method.paySpreadWithin),
    payOfTenths: by.work.payOfTenths.of(
      {
        d1: 0.01276,
        d2: 0.02799,
        d3: 0.04444,
        d4: 0.05738,
        d5: 0.06514,
        d6: 0.07673,
        d7: 0.09379,
        d8: 0.1183,
        d9: 0.167,
        d10: 0.3365,
      },
      2025,
    ),
    bornAbroad: by.work.bornAbroad.of(0.1173, 2025, {
      at: 'ILOSTAT EMP_TEMP_SEX_OCU_CBR_NB_A, 2025, survey BA:460, OCU_ISCO08_TOTAL, CBR_BIR_FOREIGN / CBR_BIR_TOTAL',
    }),
    withoutCitizenship: by.work.withoutCitizenship.of(0.1089, 2025, {
      at: 'ILOSTAT EMP_TEMP_SEX_OCU_CCT_NB_A, 2025, survey BA:460, OCU_ISCO08_TOTAL, CCT_CIT_NONCIT / CCT_CIT_TOTAL',
    }),
    bornAbroadByGroup: estimatedBy(method.migrantsByGroup),
    withoutCitizenshipByGroup: estimatedBy(method.migrantsByGroup),
    ageWithoutCitizenship: estimatedBy(method.noncitizenAge),
    lowestPay: by.work.lowestPay.oecdMinimumWage.of(0.695, 2024),
    fullTimeHours: estimatedBy(method.fullTimeHoursByBands),
    agreementsCover: by.work.agreementsCover.oecdAgreements.of(0.193, 2024),
    workplaces: by.work.workplaces.iloWorkplaceSize.of(
      { large: 0.4412, middle: 0.1446, small: 0.4142 },
      2025,
      {
        at: 'EMP_TEMP_SEX_ECO_EST_NB, BA:460, making, building, mines and power, and market services, 2025',
        note: 'Workers by the size of their workplace, outside farming and government. A branch of a large company can be small. We exclude 299,887 with unknown size. The shares cover 5,742,494 with a known size. The survey lacks these sizes in manufacturing — 10–19 (no row). The survey lacks these sizes in construction — 10–19 (no row). The survey lacks these sizes in mining and utilities — 10–19 (no row). The survey lacks these sizes in market services — 10–19 (no row).',
      },
    ),
    payWhereTheyCameFrom: estimatedBy(method.migrantsHome),
    workWhereTheyCameFrom: estimatedBy(method.migrantsHome),
    yearsInTheJob: estimatedBy(method.tenureBands),
  },

  jobs: {
    workers: withRest(
      joined(
        by.jobs.workers.of({ doctors: 0.00693 }, 2023),
        by.jobs.workers.of({ primary_teach: 0.012662 }, 2024, {
          at: 'SE.PRM.TCHR 2024 + SE.PRE.TCHR 2018 Teachers in primary and pre-primary education (number, World Bank WDI from UNESCO)',
          note: 'The newest count of each, from two different years: 94,709 primary teachers in 2024 and 25,052 pre-primary teachers in 2018, divided by all workers. The year of this record is the newer one. Teaching assistants and private-school teachers are counted differently between countries.',
        }),
      ),
      estimatedBy(method.occupationSplitOwn, method.detailPublishedNurses, method.detailSplitUs),
    ),
    pay: withRest(
      by.jobs.pay.of({ doctors: 3.27, nurses: 1.55 }, 2023),
      estimatedBy(method.payByOccupationUsSpread),
    ),
    hours: withRest(table.jobs.hours.CHL, estimatedBy(method.hoursOfGroup)),
    byIsco: by.jobs.byIsco.of(
      {
        '1': 457_584,
        '2': 1_647_270,
        '3': 1_214_713,
        '4': 481_429,
        '5': 2_008_742,
        '7': 1_118_804,
        '8': 756_332,
        '96': 1_773_584,
      },
      2025,
    ),
    informalByIsco: by.jobs.informalByIsco.of(
      {
        '1': 0.0461,
        '2': 0.105,
        '3': 0.0861,
        '4': 0.0778,
        '5': 0.2178,
        '6': 0.3103,
        '7': 0.1533,
        '8': 0.1454,
        '9': 0.2851,
      },
      2025,
      {
        at: 'EES_TEES_SEX_IFL_OCU_NB_A, CHL, BA:460, both sexes, informal over all, ISCO-08 major groups',
      },
    ),
    stateByIsic: table.jobs.stateByIsic.CHL,
    byIsic: table.jobs.byIsic.CHL,
    payShare: estimatedBy(method.payShareByGroup),
    gdpShare: estimatedBy(method.gdpShareByGroup),
    spendingShare: estimatedBy(method.consumptionShareByGroup),
    investmentShare: estimatedBy(method.investmentShareByGroup),
    incomeFrom: estimatedBy(method.incomeSourceByGroup),
  },

  // Who loses a job, and who leaves work

  jobLoss: {
    benefit: measured(
      share(0.6),
      from.benefitLawChl.at(
        '"Primero 70% 1.003.056 300.917 Segundo 60% 859.762 257.928 Tercero 45% 644.820 193.446 Cuarto 40% 573.176 171.953 Quinto 35%"',
        2026,
        'The shared fund, for an open-ended contract. Each worker also has savings of their own for this, which are used first and can last longer for those who worked for long',
      ),
      method.benefitLaws,
    ),
    benefitMonths: measured(
      months(2),
      from.benefitLawChl.at(
        '"Primero 70% 1.003.056 300.917 Segundo 60% 859.762 257.928 Tercero 45% 644.820 193.446 Cuarto 40% 573.176 171.953 Quinto 35%"',
        2026,
        'The shared fund, for an open-ended contract. Each worker also has savings of their own for this, which are used first and can last longer for those who worked for long',
      ),
      method.benefitLaws,
    ),
    benefitPaidMonths: estimatedBy(method.lastPayment),
    benefitReaches: by.jobLoss.benefitReaches.of(0.246, 2022, { note: '' }),
    assistance: by.jobLoss.assistance.of(0, 2015, {
      note: 'No minimum income for a single adult of working age in the OECD model of this country',
    }),
    assistanceReaches: estimatedBy(method.assistanceCoverage),
    haveARight: estimatedBy(method.benefitRightAfterJobLoss),
    benefitSteps: measured(
      share({ m1: 0.7, m2: 0.6, m3: 0.45, m4: 0.4, m5: 0.35, m6: 0 }),
      from.benefitLawChl.at(
        '"Primero 70% 1.003.056 300.917 Segundo 60% 859.762 257.928 Tercero 45% 644.820 193.446 Cuarto 40% 573.176 171.953 Quinto 35%"',
        2026,
        'The shared fund, for an open-ended contract. Each worker also has savings of their own for this, which are used first and can last longer for those who worked for long',
      ),
      method.benefitLaws,
    ),
    notice: by.jobLoss.notice.of({ y1: 0.989, y5: 0.989, y10: 0.989 }, 2019, {
      at: words(
        'Panel 2003-2019, EW2020, Chile, Notice period for redundancy dismissal, ',
        { y1: '1 year', y5: '5 years', y10: '10 years' },
        ' of tenure: 4.29 weeks',
      ),
    }),
    severance: by.jobLoss.severance.of({ y1: 1, y5: 5, y10: 10 }, 2019, {
      at: words(
        'Panel 2003-2019, EW2020, Chile, Severance pay for redundancy dismissal, ',
        {
          y1: '1 year of tenure: 4.33',
          y5: '5 years of tenure: 21.67',
          y10: '10 years of tenure: 43.33',
        },
        ' weeks',
      ),
    }),
    temporary: by.jobLoss.temporary.oecdTemporary.of(0.2494, 2025),
    temporaryByGroup: estimatedBy(method.temporaryFill),
    temporaryLasts: estimatedBy(method.fillMedian),
    shortTimeMonths: estimatedBy(method.lawNotRead),
  },

  leavingWork: {
    pensionAge: by.leavingWork.pensionAge.of(65, 2024),
    pension: by.leavingWork.pension.of(0.497, 2024),
    pensionReaches: by.leavingWork.pensionReaches.of(0.716, 2021),
    disabilityReaches: by.leavingWork.disabilityReaches.of(0.915, 2021),
    retireEarly: estimatedBy(method.earlyExitAgeMix),
    retireEarlyYears: estimatedBy(method.earlyExitYears),
    leaveIll: estimatedBy(method.earlyExitAgeMix),
    leaveIllYears: estimatedBy(method.earlyExitYears),
  },

  // The state

  state: {
    income: by.state.income.oecdTaxes.of(0.205295, 2025, {
      at: 'OECD Global Revenue Statistics (DF_RSGLOBAL), sector S13, 2024, 20.92% of GDP; over IMF WoRLD revenue G1 2024 (23.91% of GDP): 87.5% of the state income; times the state income of the WEO, 23.47% of GDP (2025)',
    }),
    spends: by.state.spends.imfOutlook.of(0.26235319, 2025),
    onWelfare: estimatedBy(method.fillMedian),
    onUnemployment: by.state.onUnemployment.oecdSocx.of(0.00102, 2023),
    onHealth: by.state.onHealth.of(0.0510949755, 2024),
    onPolice: estimatedBy(method.fillMedian),
    onPrisons: estimatedBy(method.fillMedian),
    balance: by.state.balance.imfOutlook.of(-0.02767077, 2025),
    debt: by.state.debt.imfOutlook.of(0.41536317, 2025),
    interestPaid: by.state.interestPaid.worldBank.of(0.027334, 2024, {
      note: "Interest paid by the central government, 1.1% of GDP over all gross debt. Taken because it is higher than the IMF's bill after interest received (1.89% in 2025), which hides what debt costs where the state earns interest itself. What regions and towns pay is not in it",
    }),
    yearsUntilRepaid: by.state.yearsUntilRepaid.of(7.7, 2026),
    rateOnNewDebt: by.state.rateOnNewDebt.of(0.0568436, 2025),
    trusted: by.state.trusted.of(0.304, 2023),
    fund: measured(
      ofGdp(0.03571),
      from.dipresAssets.at(
        'Dipres, Reporte activos consolidados del Tesoro Público, octubre 2026: Fondos soberanos US$ 14.362,69 million at end of October 2026',
        2026,
        "Pension Reserve Fund and Economic and Social Stabilization Fund: 14.4 billion US dollars against a GDP of 402. Both funds together, end of October 2026, over the IMF's GDP for 2026. The stabilisation fund pays for deficits when copper or growth fall short, the pension fund for pensions; neither has a fixed share a year.",
      ),
      method.swfShareGdp,
    ),
    assetsAbroad: by.state.assetsAbroad.of(0.0391, 2025, {
      note: 'End of 2025. loans and deposits 0.0, bonds 9.5, shares 4.4 billion dollars. A fund that the country counts outside the state is not in it, nor are the reserves of the central bank.',
    }),
    stateOwesTo: by.state.stateOwesTo.imfMfs.of(
      { abroad: 0.4136, banks: 0.2173, central_bank: 0.002079, funds: 0.3671, others: 0 },
      2025,
      {
        at: 'IMF MFS_CBS, MFS_ODC, MFS_OFC, CHL, 2025, claims on central (S1311MIXED) and on state and local government (S13M1), over WEO GGXWDG_NGDP x NGDP. Abroad: World Bank external debt statistics DT.DOD.DECT.CD.GG.AR.US over WEO debt, end of 2025',
        note: {
          abroad:
            'What the state owes abroad at the end of 2025, from external debt statistics, over all its debt.',
          funds: '',
          others:
            'The other holders together report 100% of the debt, so nothing is left here and the holders at home were scaled down.',
          rest: 'Scaled down, as all holders together report 100% of the debt.',
        },
      },
    ),
    invests: by.state.invests.wbInvestmentByOwner.of(0.01661, 2025),
    budgetRule: by.state.budgetRule.imfFiscalRulesWb.of({ unread: 1 }, 2021, {
      at: 'LU_Fiscal_Rules_Thru_2022.dta, chile, 2021',
      note: note.budgetRuleState3,
    }),
  },

  taxation: normalTaxation.adjusted({
    brings: by.taxation.brings.oecdTaxes.of(
      {
        other: 0.00880999,
        consumption: 0.106357,
        income: 0.022209,
        profit: 0.0418684,
        property: 0.0127037,
        social: 0.011647,
        trade: 0.00170018,
      },
      2025,
      {
        at: words(
          'OECD Global Revenue Statistics (DF_RSGLOBAL), sector S13, 2024, 20.92% of GDP; this kind is ',
          {
            other: '4.3%',
            consumption: '51.8%',
            income: '10.8%',
            profit: '20.4%',
            property: '6.2%',
            social: '5.7%',
            trade: '0.8%',
          },
          ' of the taxes, applied to tax_revenue',
        ),
        note: {
          other:
            'Income tax without a known payer: 2953.89 billion CLP in 2024 for the whole state, published by the OECD under heading 1300. That is 4.55% of all taxes, by our calculation. Repayments and corrections (heading 6000) are below zero, so the amount here is smaller than that. Nobody says whether people or companies paid it, so it stays here',
          rest: '',
        },
      },
    ),
  }),

  taxLaw: {
    fullTimePay: estimatedBy(method.taxAveragePay),
    incomeTaxFrom: estimatedBy(method.taxStepsLaw),
    incomeTaxTakes: estimatedBy(method.taxStepsLaw),
    workerPaysFrom: by.taxLaw.workerPaysFrom.of({ s1: 0, s2: 2.9322 }, 2025, {
      at: 'DSD_TAX_SSC@DF_SSC_EMPLOYEE, CHL, 2025, over the average wage 14201852',
    }),
    workerPays: by.taxLaw.workerPays.of({ s1: 0.07, s2: 0 }, 2025, {
      at: 'DSD_TAX_SSC@DF_SSC_EMPLOYEE, CHL, 2025, over the average wage 14201852',
    }),
    companyPaysFrom: estimatedBy(method.taxStepsPaid),
    companyPays: estimatedBy(method.taxStepsPaid),
  },

  // Money and banks

  currency: floatingCurrency({
    name: 'Chilean peso',
    bank: {
      rate: by.currency.rate.policyRates.of(0.045, 2026, {
        at: 'BIS WS_CBPOL, monthly, end of period, 2026-11, CL Chile',
      }),
    },
    seen: from.imfAr2026.at(
      'Appendix II.9, pp. 19-23: Chile, row "Floating", column "Inflation-targeting framework"',
      2026,
      note.monetaryRegime,
    ),
  }),

  money: {
    arrangement: by.money.arrangement.of({ floating: 1 }, 2026),
    loansFollowTheRate: estimatedBy(method.loanRateFollows),
    inflationThisYear: by.money.inflationThisYear.of(0.03707, 2026, {
      note: note.inflationThisYear6,
    }),
    aim: by.money.aim.bisPaper73.of({ calm: 1 }, 2013, {
      at: '“has intervened the exchange market on a few exceptional occasions”',
      note: 'Written in 2013 for the Bank for International Settlements, page 81. The bank may see it in another way today. It wanted to build up reserves and to calm the market',
    }),
  },

  banks: {
    paysTimeSavers: by.banks.paysTimeSavers.wbDepositRate.of(0.0607, 2024),
    paysTimeSaversFollowsTheRate: estimatedBy(method.bankSavingsFollow),
    capital: by.banks.capital.of(0.0906, 2025),
    capitalForRisk: by.banks.capitalForRisk.of(0.1467, 2020),
    badLoans: by.banks.badLoans.of(0.02399903915, 2025),
    officeLoans: estimatedBy(method.officeLoansFromBankCredit),
    officesEmpty: estimatedBy(method.officeVacancyNatural),
    countryOwesBanksAbroad: by.banks.countryOwesBanksAbroad.of(64_620_000_000, 2025, {
      at: 'WS_LBS_D_PUB, 2025-Q4, stocks, claims, loans and deposits (G), all reporting countries (5A), counterparty CL',
    }),
    loansInForeignMoney: estimatedBy(method.loansForeignMoneyFilled),
    countryOwesAbroadWithinAYear: by.banks.countryOwesAbroadWithinAYear.wbQeds.of(0.07467, 2025),
  },

  // Trade, and what is owned abroad

  abroad: {
    inWhatHouseholdsBuy: by.abroad.inWhatHouseholdsBuy.oecdTiva2026.of(0.3247, 2022),
    fuel: by.abroad.fuel.of(-0.0376, 2025, {
      note: 'Exports of fuel 0.3% of GDP, imports 4.0%. Positive: the country loses when the price falls.',
    }),
    metals: by.abroad.metals.of(0.1761, 2025, {
      note: 'Exports of ores and metals 18.1% of GDP, imports 0.5%. Positive: the country loses when the price falls.',
    }),
    food: by.abroad.food.of(0.0376, 2025, {
      note: 'Exports of food 6.8% of GDP, imports 3.0%. Positive: the country loses when the price falls.',
    }),
    visitorsSpend: by.abroad.visitorsSpend.of(0.0107567, 2025),
    travellersSpend: by.abroad.travellersSpend.of(0.00882179, 2025),
    sentHome: by.abroad.sentHome.of(0.000280632, 2025),
    sentAway: by.abroad.sentAway.of(0.0019345, 2025),
    exportsBilledIn: by.abroad.exportsBilledIn.of(
      { other: 0.05887, EUR: 0.02518, own: 0.01029, USD: 0.9057 },
      2023,
      { note: 'Trade in goods. The Chinese yuan has 5%, inside other.' },
    ),
    importsBilledIn: by.abroad.importsBilledIn.of(
      { other: 0.02064, EUR: 0.08287, own: 0.06319, USD: 0.8333 },
      2023,
      { note: note.importsBilledIn5 },
    ),
    soldAtWorldPrice: by.abroad.soldAtWorldPrice.of(
      { food: 0.2048, fuel: 0.0121, metals: 0.4971 },
      2025,
    ),
    boughtAtWorldPrice: by.abroad.boughtAtWorldPrice.of(
      { food: 0.1016, fuel: 0.1561, metals: 0.0151 },
      2025,
    ),
    countryOwnsAbroad: by.abroad.countryOwnsAbroad.imfIipKinds.of(
      {
        all: 1.469,
        bonds: 0.09693,
        derivatives: 0.0691,
        direct: 0.482,
        loans: 0.1282,
        reserves: 0.1384,
        shares: 0.5548,
      },
      2025,
    ),
    countryOwesAbroad: by.abroad.countryOwesAbroad.of(
      {
        all: 1.67,
        bonds: 0.3727,
        derivatives: 0.06119,
        direct: 0.9028,
        loans: 0.2417,
        shares: 0.09141,
      },
      2025,
    ),
    earns: by.abroad.earns.of(
      { all: 0.03577, bonds: 0.003514, direct: 0.01809, loans: 0.005499, shares: 0.008663 },
      2025,
      {
        at: words(
          'IMF BOP, CHL, CD_T, ',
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
      { all: 0.08827, bonds: 0.01526, direct: 0.06399, loans: 0.0062, shares: 0.00282 },
      2025,
    ),
    rateOfOtherBanks: estimatedBy(method.policyRateAbroad),
    sellsMachines: estimatedBy(method.machineExportSplit),
    countryOwnsAbroadIn: estimatedBy(method.currencySharesFilled),
    countryOwesAbroadIn: estimatedBy(method.currencySharesFilled),
    agreements: joined(
      by.abroad.agreements.nzTradeAgreements.of({ cptpp: 2023, trans_pacific_p4: 2006 }, 2026, {
        at: {
          cptpp:
            'www.mfat.govt.nz/en/trade/free-trade-agreements/free-trade-agreements-in-force/cptpp/information-for-exporters, "The agreement is in force for all Members"',
          trans_pacific_p4:
            'www.mfat.govt.nz/en/trade/free-trade-agreements/free-trade-agreements-in-force/trans-pacific-strategic-economic-partnership-p4, "came into force for all countries in 2006"',
        },
        note: words(
          '',
          {
            cptpp: 'Comprehensive and Progressive Agreement for Trans-Pacific Partnership (CPTPP):',
            trans_pacific_p4: 'Trans-Pacific Strategic Economic Partnership:',
          },
          ' free trade in goods.',
        ),
      }),
      by.abroad.agreements.ecTradeAgreements.of({ eu_chile: 2025 }, 2026),
      by.abroad.agreements.ukPreferentialTariffs.of({ uk_chile: 2021 }, 2026),
      by.abroad.agreements.usaCustomsAgreements.of({ usa_chile: 2004 }, 2026, {
        at: 'www.cbp.gov/trade/free-trade-agreements/chile, "went into effect on January 1, 2004"',
      }),
    ),
  },

  links: {
    sellsTo: table.links.sellsTo.CHL,
    holdsStateBondsOf: by.links.holdsStateBondsOf.usTicHolders.of({ USA: 39_620_000_000 }, 2025, {
      at: 'US Treasury TIC, table 3, column for_treas_pos, Chile, 2025-12: 39617 million dollars',
    }),
    holdsBondsOf: table.links.holdsBondsOf.CHL,
    holdsSharesOf: table.links.holdsSharesOf.CHL,
    ownsCompaniesIn: table.links.ownsCompaniesIn.CHL,
    banksLendTo: joined(
      by.links.banksLendTo.bisLbs.of({ other: 2_431_000_000 }, 2025, {
        at: 'WS_LBS_D_PUB, 2025-Q4, stocks, claims, loans and deposits (G), reporting CL, all countries (5J) less the pairs shown',
        note: 'All pairs come to 9.3 billion dollars. All loans and deposits abroad of the whole country, not only of banks, are 45.8 billion dollars in the record by kind (2025).',
      }),
      by.links.banksLendTo.bisLbsMeasured.of(
        {
          BRA: 753_600_000,
          COL: 565_800_000,
          JPN: 398_400_000,
          PAN: 512_000_000,
          USA: 4_606_000_000,
        },
        2025,
        {
          at: words(
            'WS_LBS_D_PUB, 2025-Q4, stocks, claims, loans and deposits (G), all currencies, reporting CL, counterparty ',
            { BRA: 'BR,', COL: 'CO,', JPN: 'JP,', PAN: 'PA,', USA: 'US,' },
            ' all sectors, cross-border',
          ),
        },
      ),
    ),
  },

  // What the country makes

  economy: {
    gdp: by.economy.gdp.worldBank.of(357_371_159_600, 2025),
    gdpAtHomePrices: by.economy.gdpAtHomePrices.of(750_190_401_700, 2025),
    growth: by.economy.growth.of(0.02459254748, 2025),
    usualGrowth: by.economy.usualGrowth.of(0.02309, 2031, {
      note: 'Middle of the last three years of the forecast: 2.3, 2.3, 2.3%',
    }),
    usualRiseOfPrices: by.economy.usualRiseOfPrices.of(0.02999, 2031, {
      note: 'Middle of the last three years of the forecast: 2.7, 3.1, 3.0%',
    }),
    inflation: by.economy.inflation.of(0.04212940318, 2025),
    inflationExpected: by.economy.inflationExpected.of(0.031943, 2031, {
      note: 'Yearly projections: 2026 3.7%, 2027 3.5%, 2028 3.0%, 2029 3.0%, 2030 3.0%, 2031 3.0%',
    }),
    inflationByYear: joined(
      by.economy.inflationByYear.of({ '2026': 0.037072 }, 2026, {
        note: note.inflationExpectedByYear,
      }),
      by.economy.inflationByYear.of({ '2027': 0.03461 }, 2027),
      by.economy.inflationByYear.of({ '2028': 0.03 }, 2028),
      by.economy.inflationByYear.of({ '2029': 0.03 }, 2029),
      by.economy.inflationByYear.of({ '2030': 0.03 }, 2030),
      by.economy.inflationByYear.of({ '2031': 0.03 }, 2031),
    ),
    householdsBuy: by.economy.householdsBuy.worldBank.of(0.5674422889, 2025),
    investment: by.economy.investment.worldBank.of(0.2408696675, 2025),
    stateBuys: by.economy.stateBuys.worldBank.of(0.1505598764, 2025),
    exports: by.economy.exports.worldBank.of(0.3456356093, 2025),
    imports: by.economy.imports.worldBank.of(0.3042081611, 2025),
    goesToWorkers: by.economy.goesToWorkers.of(0.51833, 2025, { note: note.labourShare }),
    capitalPerGdp: by.economy.capitalPerGdp.of(3.8859, 2023),
    wearOfCapital: by.economy.wearOfCapital.of(0.0429, 2023),
    wearsOutWithoutHomes: estimatedBy(method.wearWithoutHomes),
    homes: estimatedBy(method.banksFill),
    wearOfHomes: estimatedBy(method.banksFill),
    resourceRents: by.economy.resourceRents.of(0.169, 2021),
    slumpsLast: estimatedBy(method.slumpMonths),
    miningIsFuel: by.economy.miningIsFuel.of(0.004, 2024),
    miningIsTheStates: estimatedBy(method.miningStateShare),
  },

  industries: {
    valueAdded: withRest(table.industries.valueAdded.CHL, estimatedBy(method.sectorSplit)),
    paysEmployees: withRest(table.industries.paysEmployees.CHL, estimatedBy(method.kindPayGroup)),
    workForThemselves: withRest(
      table.industries.workForThemselves.CHL,
      estimatedBy(method.kindPayGroup),
    ),
    workers: estimatedBy(method.sectorSplitCluster, method.timSplit),
    buysFrom: table.industries.buysFrom.CHL,
    soldToHouseholds: table.industries.soldToHouseholds.CHL,
    soldAbroad: table.industries.soldAbroad.CHL,
    groups: estimatedBy(method.groupBySector, method.groupBySectorCluster),
    buildsFor: estimatedBy(method.constructionShareFill),
    capital: estimatedBy(method.capitalFill),
  },

  companies: {
    debt: by.companies.debt.of(0.9421, 2024),
    bankLoans: estimatedBy(method.bankLoansCompaniesCredit),
    bankLoansOfSmall: by.companies.bankLoansOfSmall.of(0.2, 2025),
    loanRate: estimatedBy(method.loanRateOwnGap),
    cash: by.companies.cash.oecdFinBs.of(0.1493, 2025),
    profitsOwnedAbroad: by.companies.profitsOwnedAbroad.of(0.1289, 2023, {
      at: 'IMF BOP, debit: D_F5_D4S (direct investment income on equity, with reinvested earnings) + P_F5_D4S (portfolio equity income) when reported for every year, 2021, 2022, 2023, 0.0621 of GDP (World Bank NY.GDP.MKTP.CD); over GDP times one minus the labour share (0.4817 of GDP)',
    }),
    profitsFromAbroad: by.companies.profitsFromAbroad.of(0.0314, 2023),
    machinesFromAbroad: estimatedBy(method.machineImportFill),
    marketValue: by.companies.marketValue.of(1.36197, 2025),
    pricePerProfit: by.companies.pricePerProfit.of(14.06, 2026, {
      note: 'Median of the trailing price-to-earnings ratios of 98 listed companies; a median of companies, not the price of the whole market over its profits',
    }),
    safeReturn: estimatedBy(method.safeReturn),
    ownersAskForRisk: by.companies.ownersAskForRisk.of(0.0533, 2026),
    lendersAskForRisk: estimatedBy(method.lendersAskRisk),
    lostToCrime: estimatedBy(method.gapMedianPeers),
    theftInsured: estimatedBy(method.gapMedianPeers),
    capital: estimatedBy(method.capitalFill),
    borrowed: by.companies.borrowed.of(0.415, 2025, {
      at: 'DSD_NASEC20@DF_T720R_A, CHL, S11, liabilities F3, F4 and F5, 2025',
      note: note.companyCapitalBorrowed3,
    }),
    profitTax: by.companies.profitTax.of(0.27, 2026),
    newCapitalTax: by.companies.newCapitalTax.of(0.04509, 2025),
    employersCloseBySize: estimatedBy(method.largeClosingElsewhere),
    staffInClosingBySize: estimatedBy(method.largeClosingElsewhere),
  },

  farms: {
    capitalPerWorker: estimatedBy(method.farmCapital),
    workers: by.farms.workers.of(
      { alone: 0.268, employees: 0.6849, employers: 0.03524, helping: 0.01186 },
      2025,
      { at: 'EMP_TEMP_SEX_STE_ECO_NB, BA:460, ECO_AGGREGATE_AGR, 2025' },
    ),
  },

  // Households and homes

  households: {
    income: by.households.income.of(
      {
        d1: 0.0227,
        d2: 0.0357,
        d3: 0.0448,
        d4: 0.0542,
        d5: 0.064,
        d6: 0.0757,
        d7: 0.0906,
        d8: 0.1129,
        d9: 0.1566,
        d10: 0.3429,
      },
      2024,
      {
        at: words('PIP pip endpoint, survey CASEN 2024, welfare_type=income; ', {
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
    inequality: by.households.inequality.of(0.4302, 2024, {
      at: 'PIP pip endpoint, survey CASEN 2024, welfare_type=income; gini',
      note: note.gini3,
    }),
    wealth: withRest(
      by.households.wealth.of({ d10: 0.53438 }, 2021),
      estimatedBy(method.wealthDeciles),
    ),
    spend: estimatedBy(method.fillMedian),
    save: estimatedBy(method.fillMedian),
    payTaxes: estimatedBy(method.taxProgressivity),
    savingsLast: estimatedBy(method.savingsMonthsOecd),
    mortgages: by.households.mortgages.of(0.2695, 2024, {
      at: 'IMF Global Debt Database GDD, F3T4_S14_POGDP_PT (household loans and debt securities, % of GDP): all household debt 0.44806 of GDP, times the share of home loans',
      note: 'Loans for homes are 60.1% of all that households owe on loans, to every lender (OECD table 7HH, F4B long-term over F4), 2025-Q4',
    }),
    otherDebt: by.households.otherDebt.of(0.17856, 2024, {
      at: 'IMF Global Debt Database GDD, F3T4_S14_POGDP_PT (household loans and debt securities, % of GDP): all household debt 0.44806 of GDP, times one minus the share of home loans',
      note: 'Loans for homes are 60.1% of all that households owe on loans, to every lender (OECD table 7HH, F4B long-term over F4), 2025-Q4',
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
    owns: estimatedBy(method.wealthLargeHomes),
    holds: estimatedBy(method.wealthLargeHomes),
    rent: estimatedBy(method.actualRentTotal),
    rentByIncome: estimatedBy(method.actualRentFilled),
    homes: table.households.homes.CHL,
    tenantsMove: estimatedBy(method.tenantsMovedFilled),
    runningRents: estimatedBy(method.rentRunningRule),
    rentContract: by.households.rentContract.of(12, 2023),
    povertyLine: by.households.povertyLine.of(3271, 2025, {
      at: 'PIP pip endpoint, year 2025, fill_gaps, column spl: 13.818 international dollars of 2021 a day',
      note: '13.82 a day in international dollars of 2021. The newest survey is of 2024, and the World Bank carries it on to 2025. What one person lives on, after taxes and help from the state; pay is before tax, and one pay often feeds a family.',
    }),
    belowPovertyLine: by.households.belowPovertyLine.of(0.1749, 2025, {
      note: note.belowPovertyLine9,
    }),
    livesAs: by.households.livesAs.of(
      {
        alone: 0.08577,
        couple_children: 0.4273,
        couple: 0.1074,
        parent_alone: 0.1048,
        wider: 0.2747,
      },
      2025,
      {
        at: words(
          'GED_TWAP_HHT_NB, BA:460, ',
          {
            alone: 'HHT_AGGREGATE_O,',
            couple_children: 'HHT_AGGREGATE_K,',
            couple: 'HHT_AGGREGATE_C,',
            parent_alone: 'HHT_AGGREGATE_L,',
            wider: 'HHT_AGGREGATE_E,',
          },
          ' 2025',
        ),
      },
    ),
    atWorkByHousehold: by.households.atWorkByHousehold.of(
      {
        men: {
          alone: 0.8777,
          couple_children: 0.9274,
          couple: 0.8983,
          parent_alone: 0.9248,
          wider: 0.8131,
        },
        women: {
          alone: 0.8561,
          couple_children: 0.6259,
          couple: 0.7746,
          parent_alone: 0.7973,
          wider: 0.663,
        },
      },
      2025,
      {
        at: words(
          'GED_PEPR_SEX_HHT_CHL_RT, BA:460, ',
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
          ' 2025',
        ),
      },
    ),
    otherEarner: estimatedBy(method.otherEarner),
    online: by.households.online.of(0.9559, 2024),
    electricity: by.households.electricity.of(0.99, 2024),
  },

  homes: {
    tenure: by.homes.tenure.oecdHm13.of(
      { other: 0.1645, own_mortgage: 0.1277, own_outright: 0.4425, rent_market: 0.2652 },
      2022,
      {
        note: {
          rent_market:
            'Share of households. Tenants who pay a reduced rent are in it too, as this country does not tell them apart.',
          rest: 'Share of households.',
        },
      },
    ),
    regularRises: by.homes.regularRises.of(1, 2023, {
      note: 'The OECD adds: "Rent readjusted based on CPI. The frequency depends on the provisions of the tenancy agreement."',
    }),
    taxOfGdp: estimatedBy(method.homeTaxGdp),
  },

  baskets: {
    spending: estimatedBy(method.spendingShareFill),
    byIndustry: estimatedBy(method.spendingRatioFill),
    incomeFrom: estimatedBy(method.fillMedian),
  },

  // Crime

  crime: {
    murders: by.crime.murders.of(6.348, 2023),
    thefts: estimatedBy(method.gapMedianPeers),
  },
});
