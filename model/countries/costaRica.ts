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

export const costaRica = countryModel({
  name: 'Costa Rica',
  code: 'CRI',
  region: 'Americas',
  incomeLevel: 'High income',

  // Who lives there

  population: {
    size: by.population.size.of(5_152_950, 2025),
    ages: by.population.ages.of(
      { '0_14': 0.1830858052, '15_64': 0.6893945216, '65_plus': 0.1275196732 },
      2025,
    ),
    yearsOfLife: by.population.yearsOfLife.of(80.996, 2024),
    middleAgeOfAdults: by.population.middleAgeOfAdults.of(43.7, 2026),
    yearsLeftAtMiddleAge: by.population.yearsLeftAtMiddleAge.of(39.8, 2026, {
      note: 'At the age of 43.7, if people of each age go on dying as often as now',
    }),
    deathsOfWorkingAge: estimatedBy(method.workingAgeDeathsFromAdultMortality),
    suicides: by.population.suicides.of(8.06, 2021),
    beliefs: by.population.beliefs.of(
      { other: 0.031, christian: 0.699, unaffiliated: 0.27 },
      2021,
      {
        at: 'The World Factbook, edition of January 2026, central-america-n-caribbean/cs, People and Society: Religions',
        note: "The Factbook lists: Roman Catholic 47.5%, Evangelical and Pentecostal 19.8%, Jehovah's Witness 1.4%, other Protestant 1.2%, other 3.1%, none 27% (2021 est.). We add up the groups it names into seven.",
      },
    ),
    cameFrom: table.population.cameFrom.CRI,
    netMigration: by.population.netMigration.of(0.00027, 2024),
  },

  // Work and pay

  work: {
    force: by.work.force.of(2_442_590, 2025),
    employed: by.work.employed.of(2_287_681, 2025),
    unemployed: by.work.unemployed.of(0.06342, 2025),
    outForAYear: by.work.outForAYear.of(0.12322, 2025, {
      at: 'UNE_TUNE_SEX_AGE_DUR_NB_A; sex=SEX_T; DUR_AGGREGATE_MGE12 / the sum of all durations given; survey BA:12883',
      note: 'Unemployed for 12 months or more, divided by all unemployed whose duration is known, national labour-force survey. The duration is unknown for 14% of them.',
    }),
    findWorkInAMonth: estimatedBy(method.jobFindingFromLongTerm),
    takePart: by.work.takePart.of(0.58025, 2025),
    forTheState: by.work.forTheState.workSurveys.of(0.147987, 2025, {
      at: 'EMP_TEMP_SEX_AGE_INS_NB_A; sex=SEX_T; survey BA:12883',
    }),
    selfEmployed: by.work.selfEmployed.of(0.266767, 2025),
    informal: by.work.informal.of(0.3611, 2025, {
      at: 'EMP_NIFL_SEX_RT_A; sex=SEX_T; survey BA:12883',
    }),
    informalOutsideFarms: by.work.informalOutsideFarms.of(0.3375, 2025, {
      at: 'SDG_0831_SEX_ECO_RT_A; sex=SEX_T; classif1=ECO_SECTOR_NAG; survey BA:12883',
    }),
    averagePay: by.work.averagePay.of(14455.104, 2025, {
      at: 'EAR_EMTA_SEX_ECO_CUR_NB_A; ECO_SECTOR_TOTAL; CUR_TYPE_USD; survey BA:12883 (monthly average of employees times 12)',
    }),
    readyForAi: by.work.readyForAi.of(0.54, 2023),
    groups: estimatedBy(method.groupSplitOwn),
    payOfGroups: estimatedBy(method.payByGroup),
    payMedian: by.work.payMedian.of(0.742, 2025, {
      at: 'EAR_EMTM_SEX_NB_A / EAR_EMTA_SEX_NB_A; SEX_T; survey BA:12883',
    }),
    bestPaidTenthFrom: estimatedBy(method.payTopTenth),
    paySpreadWithin: estimatedBy(method.paySpreadWithin),
    payOfTenths: by.work.payOfTenths.of(
      {
        d1: 0.01206,
        d2: 0.02857,
        d3: 0.04363,
        d4: 0.05774,
        d5: 0.06787,
        d6: 0.07813,
        d7: 0.09171,
        d8: 0.1159,
        d9: 0.1689,
        d10: 0.3355,
      },
      2025,
    ),
    bornAbroad: by.work.bornAbroad.of(0.1057, 2025, {
      at: 'ILOSTAT EMP_TEMP_SEX_OCU_CBR_NB_A, 2025, survey BA:12883, OCU_ISCO08_TOTAL, CBR_BIR_FOREIGN / CBR_BIR_TOTAL',
    }),
    withoutCitizenship: estimatedBy(method.migrantsFill),
    bornAbroadByGroup: estimatedBy(method.migrantsByGroup),
    withoutCitizenshipByGroup: estimatedBy(method.migrantsFill),
    ageWithoutCitizenship: estimatedBy(method.noncitizenAge),
    lowestPay: by.work.lowestPay.oecdMinimumWage.of(0.847, 2025),
    fullTimeHours: estimatedBy(method.fullTimeHoursByBands),
    agreementsCover: by.work.agreementsCover.oecdAgreements.of(0.104, 2025),
    workplaces: by.work.workplaces.iloWorkplaceSize.of(
      { large: 0.4297, middle: 0.1356, small: 0.4347 },
      2025,
      {
        at: 'EMP_TEMP_SEX_ECO_EST_NB, BA:12883, making, building, mines and power, and market services, 2025',
        note: 'Workers by the size of their workplace, outside farming and government. A branch of a large company can be small. We exclude 6,105 with unknown size. The shares cover 1,356,224 with a known size. ILO flags unknown size in manufacturing as unreliable (U). In mining and utilities the total differs from the counts shown by 45 people and the unknown group is blank. We leave that difference unassigned.',
      },
    ),
    payWhereTheyCameFrom: estimatedBy(method.migrantsHome),
    workWhereTheyCameFrom: estimatedBy(method.migrantsHome),
    yearsInTheJob: estimatedBy(method.tenureBands),
  },

  jobs: {
    workers: withRest(
      joined(
        by.jobs.workers.of({ doctors: 0.005969 }, 2022),
        by.jobs.workers.of({ primary_teach: 0.023913 }, 2024, {
          at: 'SE.PRM.TCHR 2024 + SE.PRE.TCHR 2019 Teachers in primary and pre-primary education (number, World Bank WDI from UNESCO)',
          note: 'The newest count of each, from two different years: 43,058 primary teachers in 2024 and 11,647 pre-primary teachers in 2019, divided by all workers. The year of this record is the newer one. Teaching assistants and private-school teachers are counted differently between countries.',
        }),
      ),
      estimatedBy(method.occupationSplitOwn, method.detailPublishedNurses, method.detailSplitUs),
    ),
    pay: withRest(
      by.jobs.pay.of({ doctors: 2.085, nurses: 1.69 }, 2023),
      estimatedBy(method.payByOccupationUsSpread),
    ),
    hours: withRest(table.jobs.hours.CRI, estimatedBy(method.hoursOfGroup, method.hoursFill)),
    byIsco: by.jobs.byIsco.of(
      {
        '1': 33_564,
        '2': 325_277,
        '3': 245_060,
        '4': 183_127,
        '5': 452_590,
        '7': 262_517,
        '8': 206_647,
        '96': 578_899,
      },
      2025,
    ),
    informalByIsco: by.jobs.informalByIsco.of(
      {
        '2': 0.0156,
        '3': 0.0588,
        '4': 0.0435,
        '5': 0.2493,
        '6': 0.3437,
        '7': 0.2302,
        '8': 0.2956,
        '9': 0.4208,
      },
      2025,
      {
        at: 'EES_TEES_SEX_IFL_OCU_NB_A, CRI, BA:12883, both sexes, informal over all, ISCO-08 major groups',
      },
    ),
    stateByIsic: table.jobs.stateByIsic.CRI,
    byIsic: table.jobs.byIsic.CRI,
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
    benefitReaches: estimatedBy(method.fillMedian),
    assistance: estimatedBy(method.assistancePoorestPeers),
    assistanceReaches: estimatedBy(method.assistanceCoverage),
    notice: by.jobLoss.notice.of({ y1: 1, y5: 1, y10: 1 }, 2019),
    severance: by.jobLoss.severance.of({ y1: 0.643, y5: 3.501, y10: 5.802 }, 2019, {
      at: words(
        'Panel 2003-2019, EW2020, Costa Rica, Severance pay for redundancy dismissal, ',
        {
          y1: '1 year of tenure: 2.79',
          y5: '5 years of tenure: 15.17',
          y10: '10 years of tenure: 25.14',
        },
        ' weeks',
      ),
    }),
    temporary: by.jobLoss.temporary.oecdTemporary.of(0.0428, 2025),
    temporaryByGroup: estimatedBy(method.temporaryByBranch),
    temporaryLasts: estimatedBy(method.fillMedian),
    shortTimeMonths: estimatedBy(method.lawNotRead),
  },

  leavingWork: {
    pensionAge: by.leavingWork.pensionAge.of(64, 2024, {
      note: 'The current age at which someone who began work at 22 gets a full pension: men 65, women 63',
    }),
    pension: by.leavingWork.pension.of(0.657, 2024),
    pensionReaches: by.leavingWork.pensionReaches.of(0.569, 2022),
    disabilityReaches: by.leavingWork.disabilityReaches.of(0.76, 2022),
    retireEarly: estimatedBy(method.earlyExitAgeMix),
    retireEarlyYears: estimatedBy(method.earlyExitYears),
    leaveIll: estimatedBy(method.earlyExitAgeMix),
    leaveIllYears: estimatedBy(method.earlyExitYears),
  },

  // The state

  state: {
    income: by.state.income.oecdTaxes.of(0.143646, 2025, {
      at: 'OECD Global Revenue Statistics (DF_RSGLOBAL), sector S1311, 2024, 14.81% of GDP; over IMF WoRLD revenue G1 2024 (14.86% of GDP): 99.6% of the state income; times the state income of the WEO, 14.42% of GDP (2025)',
      note: note.taxRevenue2,
    }),
    spends: by.state.spends.imfOutlook.of(0.17768793, 2025),
    onWelfare: by.state.onWelfare.of(0.0691593, 2024),
    onUnemployment: by.state.onUnemployment.oecdSocx.of(0.00015, 2022, {
      note: 'The IMF reports 0 for 2024',
    }),
    onHealth: by.state.onHealth.of(0.0461124086, 2023),
    onPolice: estimatedBy(method.fillMedian),
    onPrisons: estimatedBy(method.fillMedian),
    balance: by.state.balance.imfOutlook.of(-0.03350291, 2025),
    debt: by.state.debt.imfOutlook.of(0.60411707, 2025),
    interestPaid: by.state.interestPaid.worldBank.of(0.080702, 2024, {
      note: "Interest paid by the central government, 4.8% of GDP over all gross debt. Taken because it is higher than the IMF's bill after interest received (7.10% in 2025), which hides what debt costs where the state earns interest itself. What regions and towns pay is not in it",
    }),
    yearsUntilRepaid: estimatedBy(method.fillMedian),
    rateOnNewDebt: by.state.rateOnNewDebt.of(0.0655493, 2025),
    trusted: by.state.trusted.of(0.348, 2023),
    fund: by.state.fund.usIcs2025Measured.of(0, 2025, {
      at: 'section 6, Sovereign Wealth Funds, CRI: "Costa Rica does not have a Sovereign Wealth Fund."',
    }),
    assetsAbroad: by.state.assetsAbroad.of(0.002513, 2025, {
      at: 'IMF IIP, assets, CRI, 2025: O_FL1_S13 + P_F3_S13_MV',
      note: 'End of 2025. loans and deposits 0.3, bonds 0.0 billion dollars. Not reported: shares, so the whole may be larger. A fund that the country counts outside the state is not in it, nor are the reserves of the central bank.',
    }),
    stateOwesTo: by.state.stateOwesTo.imfMfs.of(
      { abroad: 0.2406, banks: 0.1213, central_bank: 0, funds: 0.2556, others: 0.3826 },
      2025,
      {
        at: 'IMF MFS_CBS, MFS_ODC, MFS_OFC, CRI, 2025, claims on central (S1311MIXED) and on state and local government (S13M1), over WEO GGXWDG_NGDP x NGDP. Abroad: World Bank external debt statistics DT.DOD.DECT.CD.GG.AR.US over WEO debt, end of 2025',
        note: {
          abroad:
            'What the state owes abroad at the end of 2025, from external debt statistics, over all its debt.',
          others: 'What is left of the debt.',
          rest: '',
        },
      },
    ),
    invests: by.state.invests.oecdGovernmentAccounts.of(0.0162, 2025),
    stateOwesIn: by.state.stateOwesIn.wbPublicDebtCurrency.of(
      { other: 0.33867, own: 0.66133 },
      2026,
    ),
    budgetRule: by.state.budgetRule.imfFiscalRulesWb.of({ unread: 1 }, 2021, {
      at: 'LU_Fiscal_Rules_Thru_2022.dta, costarica, 2021',
      note: note.budgetRuleState6,
    }),
  },

  taxation: normalTaxation.adjusted({
    brings: by.taxation.brings.oecdTaxes.of(
      {
        other: 0.0160872,
        consumption: 0.0745154,
        income: 0.014172,
        profit: 0.0221332,
        property: 0.00137694,
        social: 0.0116317,
        trade: 0.00372924,
      },
      2025,
      {
        at: words(
          'OECD Global Revenue Statistics (DF_RSGLOBAL), sector S1311, 2024, 14.81% of GDP; this kind is ',
          {
            other: '11.2%',
            consumption: '51.9%',
            income: '9.9%',
            profit: '15.4%',
            property: '1.0%',
            social: '8.1%',
            trade: '2.6%',
          },
          ' of the taxes, applied to tax_revenue',
        ),
        note: {
          other:
            'Income tax without a known payer: 579.89 billion CRC in 2024 for the central government, published by the OECD under heading 1300. That is 7.97% of all taxes, by our calculation. Nobody says whether people or companies paid it, so it stays here',
          rest: '',
        },
      },
    ),
  }),

  taxLaw: {
    fullTimePay: estimatedBy(method.taxAveragePay),
    incomeTaxFrom: estimatedBy(method.taxStepsLaw),
    incomeTaxTakes: estimatedBy(method.taxStepsLaw),
    workerPaysFrom: by.taxLaw.workerPaysFrom.of({ s1: 0 }, 2025, {
      at: 'DSD_TAX_SSC@DF_SSC_EMPLOYEE, CRI, 2025, over the average wage 10340494',
      note: 'As the law writes it. A last step at 0 is a ceiling; without one there is none. Rates times 0.923, so that they give what the OECD publishes at average pay',
    }),
    workerPays: by.taxLaw.workerPays.of({ s1: 0.0985 }, 2025, {
      at: 'DSD_TAX_SSC@DF_SSC_EMPLOYEE, CRI, 2025, over the average wage 10340494',
      note: 'As the law writes it. A last step at 0 is a ceiling; without one there is none. Rates times 0.923, so that they give what the OECD publishes at average pay',
    }),
    companyPaysFrom: estimatedBy(method.taxStepsPaid),
    companyPays: estimatedBy(method.taxStepsPaid),
  },

  // Money and banks

  currency: floatingCurrency({
    name: 'Costa Rican colón',
    bank: {
      rate: by.currency.rate.imfMfsIrMonthly.of(0.0275, 2026, {
        at: 'IMF MFS_IR, MFS166_RT_PT_A_PT (monetary policy-related interest rate), monthly, 2026-M11',
      }),
      target: measured(
        share(0.03),
        from.cbTargetCri.at(
          'Central bank page: "definió la meta explícita de inflación en 3%, con un margen de tolerancia de ± 1 punto porcentual, en un horizonte de 24 meses"',
          2026,
          'Band 2% to 4%. Spanish PDF, October 2026 report. The board is reviewing the framework, including the number itself.',
        ),
      ),
    },
    seen: from.imfAr2026.at(
      'Appendix II.9, pp. 19-23: Costa Rica, row "Crawl-like arrangement", column "Inflation-targeting framework"',
      2026,
      note.monetaryRegime,
    ),
  }),

  money: {
    arrangement: by.money.arrangement.of({ crawl_like: 1 }, 2026, {
      at: 'Appendix II.9, pp. 19-23: Costa Rica, row "Crawl-like arrangement", column "Inflation-targeting framework"',
    }),
    steeredAgainst: by.money.steeredAgainst.of({ USD: 1 }, 2026),
    loansFollowTheRate: estimatedBy(method.loanRateFollows),
    inflationThisYear: by.money.inflationThisYear.of(-0.00779, 2026, {
      note: 'From December to December: 0.7%',
    }),
    targetSince: measured(
      calendarYear(2018),
      from.aimCostaRica.at(
        '"se adopta un esquema flexible de metas de inflación"',
        2018,
        'Announced on 31 January 2018. The bank had named yearly numbers for some years before, beside its aim for the exchange rate',
      ),
    ),
  },

  banks: {
    paysTimeSavers: by.banks.paysTimeSavers.wbDepositRate.of(0.0344, 2025),
    capital: by.banks.capital.of(0.1077, 2025),
    capitalForRisk: by.banks.capitalForRisk.of(0.1675, 2020),
    badLoans: by.banks.badLoans.of(0.02049432972, 2025),
    officeLoans: estimatedBy(method.officeLoansFromBankCredit),
    officesEmpty: estimatedBy(method.officeVacancyNatural),
    countryOwesBanksAbroad: by.banks.countryOwesBanksAbroad.of(6_681_000_000, 2025, {
      at: 'WS_LBS_D_PUB, 2025-Q4, stocks, claims, loans and deposits (G), all reporting countries (5A), counterparty CR',
    }),
    loansInForeignMoney: estimatedBy(method.loansForeignMoneyFilled),
    countryOwesAbroadWithinAYear: by.banks.countryOwesAbroadWithinAYear.wbQeds.of(0.06477, 2025),
  },

  // Trade, and what is owned abroad

  abroad: {
    inWhatHouseholdsBuy: by.abroad.inWhatHouseholdsBuy.oecdTiva2026.of(0.3164, 2022),
    fuel: by.abroad.fuel.of(-0.0225, 2025, {
      note: 'Exports of fuel 0.0% of GDP, imports 2.3%. Positive: the country loses when the price falls.',
    }),
    metals: by.abroad.metals.of(-0.0019, 2025, {
      note: 'Exports of ores and metals 0.3% of GDP, imports 0.5%. Positive: the country loses when the price falls.',
    }),
    food: by.abroad.food.of(0.0394, 2025, {
      note: 'Exports of food 7.5% of GDP, imports 3.5%. Positive: the country loses when the price falls.',
    }),
    visitorsSpend: by.abroad.visitorsSpend.of(0.0541402, 2025),
    travellersSpend: by.abroad.travellersSpend.of(0.0206663, 2025),
    sentHome: by.abroad.sentHome.of(0.00821654, 2025),
    sentAway: by.abroad.sentAway.of(0.00641871, 2025),
    exportsBilledIn: by.abroad.exportsBilledIn.of(
      { other: 0.01316, EUR: 0.02946, own: 0.0041, USD: 0.9533 },
      2023,
    ),
    importsBilledIn: by.abroad.importsBilledIn.of(
      { other: 0.004364, EUR: 0.02531, own: 0.005084, USD: 0.9652 },
      2023,
    ),
    soldAtWorldPrice: by.abroad.soldAtWorldPrice.of(
      { food: 0.184, fuel: 0.0002, metals: 0.0077 },
      2025,
    ),
    boughtAtWorldPrice: by.abroad.boughtAtWorldPrice.of(
      { food: 0.1115, fuel: 0.0842, metals: 0.0139 },
      2025,
    ),
    countryOwnsAbroad: by.abroad.countryOwnsAbroad.imfIipKinds.of(
      {
        all: 0.6031,
        bonds: 0.03667,
        derivatives: -0.001266,
        direct: 0.0816,
        loans: 0.174,
        reserves: 0.166,
        shares: 0.1461,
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
        all: 1.062,
        bonds: 0.1001,
        derivatives: -0.0001578,
        direct: 0.7449,
        loans: 0.206,
        shares: 0.01135,
      },
      2025,
      {
        note: {
          derivatives: 'Below zero, as losses or loans the other way round are taken off.',
          rest: '',
        },
      },
    ),
    earns: by.abroad.earns.of(
      {
        all: 0.011,
        bonds: 0.0004951,
        direct: 0.001439,
        loans: 0.003856,
        reserves: 0.005213,
        shares: 0,
      },
      2025,
    ),
    pays: by.abroad.pays.of(
      { all: 0.1052, bonds: 0.009068, direct: 0.08442, loans: 0.01147, shares: 0.0002213 },
      2025,
    ),
    rateOfOtherBanks: estimatedBy(method.policyRateAbroad),
    sellsMachines: estimatedBy(method.machineExportSplit),
    countryOwnsAbroadIn: estimatedBy(method.currencySharesFilled),
    countryOwesAbroadIn: estimatedBy(method.currencySharesFilled),
    agreements: joined(
      by.abroad.agreements.usaTradeAgreements.of({ cafta_dr: 2009 }, 2026),
      by.abroad.agreements.ecTradeAgreements.of({ eu_central_america: 2013 }, 2026, {
        note: note.inTradeAgreement11,
      }),
      by.abroad.agreements.ukPreferentialTariffs.of({ uk_central_america: 2021 }, 2026, {
        note: note.inTradeAgreement54,
      }),
    ),
  },

  links: {
    sellsTo: table.links.sellsTo.CRI,
    holdsStateBondsOf: joined(
      by.links.holdsStateBondsOf.imfHoldings.of({ other: 123_800_000 }, 2025),
      by.links.holdsStateBondsOf.imfHoldingsMeasured.of({ PAN: 161_000_000 }, 2025, {
        at: 'IMF PIP (formerly CPIS), CRI on PAN, debt securities, issuer general government (S13), end of 2025',
        note: 'Bonds of the state of PAN held by residents of CRI, end of 2025, as CRI reports them.',
      }),
      by.links.holdsStateBondsOf.usTicHolders.of({ USA: 4_655_000_000 }, 2025, {
        at: 'US Treasury TIC, table 3, column for_treas_pos, Costa Rica, 2025-12: 4655 million dollars',
      }),
    ),
    holdsBondsOf: joined(
      by.links.holdsBondsOf.imfHoldings.of({ other: 249_200_000 }, 2025, {
        at: 'Sum of 224 smaller pairs of the same source',
        note: 'All partners each below 0.1% of the GDP of CRI, 224 of them, added up.',
      }),
      by.links.holdsBondsOf.imfHoldingsMeasured.of({ PAN: 186_700_000, USA: 1_493_000_000 }, 2025, {
        note: words('Bonds of the state, banks and companies of ', {
          PAN: 'PAN held by residents of CRI as portfolio (stakes under 10%), end of 2025. Many of the companies and funds of PAN only pass the money on to other countries.',
          USA: 'USA held by residents of CRI as portfolio (stakes under 10%), end of 2025.',
        }),
      }),
    ),
    holdsSharesOf: joined(
      by.links.holdsSharesOf.imfHoldings.of({ other: 146_000_000 }, 2025),
      by.links.holdsSharesOf.imfHoldingsMeasured.of({ LUX: 130_900_000 }, 2025, {
        at: 'IMF PIP (formerly CPIS), CRI on LUX, equity and investment fund shares, all issuers, end of 2025',
        note: 'Shares of companies and funds of LUX held by residents of CRI as portfolio (stakes under 10%), end of 2025. Many of the companies and funds of LUX only pass the money on to other countries.',
      }),
    ),
    ownsCompaniesIn: joined(
      by.links.ownsCompaniesIn.imfDip.of({ other: 510_300_000 }, 2025, {
        note: 'All pairs come to 5.2 billion dollars, and the total of direct investment abroad in the record by kind to 8.4 billion dollars (2025), a difference of -3.2 billion dollars. Two things make that total larger: it leaves in the loans that companies abroad gave to their owners here, which this table takes off, and some countries value companies there at market prices and here by the books, as the USA does.',
      }),
      by.links.ownsCompaniesIn.imfDipMeasured.of(
        {
          CHE: 167_000_000,
          COL: 124_800_000,
          GTM: 2_238_000_000,
          IRL: 299_700_000,
          MEX: 112_600_000,
          NIC: 833_200_000,
          PAN: 717_200_000,
          PER: 163_800_000,
        },
        2025,
        {
          at: 'IMF DIP, CRI, reported, OTWD_D_NETAL_FALL_ALL, counterpart {cell}, 2025',
          note: words('', {
            'CHE IRL PAN': 'Many companies there only pass the money on to other countries.',
            rest: '',
          }),
        },
      ),
    ),
  },

  // What the country makes

  economy: {
    gdp: by.economy.gdp.worldBank.of(102_904_921_200, 2025),
    gdpAtHomePrices: by.economy.gdpAtHomePrices.of(174_245_817_200, 2025),
    growth: by.economy.growth.of(0.04560335478, 2025),
    usualGrowth: by.economy.usualGrowth.of(0.0347, 2031, { note: note.trendGrowthReal4 }),
    usualRiseOfPrices: by.economy.usualRiseOfPrices.of(0.027, 2031, {
      note: 'Middle of the last three years of the forecast: 2.5, 2.7, 3.0%',
    }),
    inflation: by.economy.inflation.of(-0.000736714406, 2025),
    inflationExpected: by.economy.inflationExpected.of(0.0200653, 2031, {
      note: 'Yearly projections: 2026 -0.8%, 2027 2.2%, 2028 2.3%, 2029 2.5%, 2030 2.8%, 2031 3.0%',
    }),
    inflationByYear: joined(
      by.economy.inflationByYear.of({ '2026': -0.0077859 }, 2026, {
        note: note.inflationExpectedByYear,
      }),
      by.economy.inflationByYear.of({ '2027': 0.022333 }, 2027),
      by.economy.inflationByYear.of({ '2028': 0.022832 }, 2028),
      by.economy.inflationByYear.of({ '2029': 0.0255 }, 2029),
      by.economy.inflationByYear.of({ '2030': 0.028 }, 2030),
      by.economy.inflationByYear.of({ '2031': 0.03 }, 2031),
    ),
    householdsBuy: by.economy.householdsBuy.worldBank.of(0.6399622551, 2025),
    investment: by.economy.investment.worldBank.of(0.1625424273, 2025),
    stateBuys: by.economy.stateBuys.worldBank.of(0.1401113529, 2025),
    exports: by.economy.exports.worldBank.of(0.3884990591, 2025),
    imports: by.economy.imports.worldBank.of(0.3264199874, 2025),
    goesToWorkers: by.economy.goesToWorkers.of(0.55393, 2025, { note: note.labourShare }),
    capitalPerGdp: by.economy.capitalPerGdp.of(3.2403, 2023),
    wearOfCapital: by.economy.wearOfCapital.of(0.0497, 2023),
    wearsOutWithoutHomes: estimatedBy(method.wearWithoutHomes),
    homes: estimatedBy(method.banksFill),
    wearOfHomes: estimatedBy(method.banksFill),
    resourceRents: by.economy.resourceRents.of(0.0076, 2021),
    slumpsLast: estimatedBy(method.slumpMonths),
    miningIsFuel: by.economy.miningIsFuel.of(0, 2024),
    miningIsTheStates: estimatedBy(method.miningStateShareFill),
  },

  industries: {
    valueAdded: withRest(
      table.industries.valueAdded.CRI,
      estimatedBy(method.foodFactories, method.sectorSplit),
    ),
    paysEmployees: withRest(table.industries.paysEmployees.CRI, estimatedBy(method.kindPayGroup)),
    workForThemselves: table.industries.workForThemselves.CRI,
    workers: estimatedBy(method.sectorSplitOwn),
    soldToHouseholds: estimatedBy(method.fillMedian),
    soldAbroad: table.industries.soldAbroad.CRI,
    groups: estimatedBy(method.groupBySector),
    buildsFor: estimatedBy(method.constructionShareFill),
    capital: estimatedBy(method.capitalFill),
    /** Nobody publishes what its industries buy from each other, so it has the table of the world. */
    buysFrom: worldSupply,
  },

  companies: {
    debt: by.companies.debt.of(0.2883, 2024),
    bankLoans: estimatedBy(method.bankLoansCompaniesCredit),
    bankLoansOfSmall: by.companies.bankLoansOfSmall.of(0.1246, 2025),
    loanRate: by.companies.loanRate.wbLendingRate.of(0.0688, 2025),
    cash: estimatedBy(method.banksFill),
    profitsOwnedAbroad: by.companies.profitsOwnedAbroad.of(0.138, 2023, {
      at: 'IMF BOP, debit: D_F5_D4S (direct investment income on equity, with reinvested earnings) + P_F5_D4S (portfolio equity income) when reported for every year, 2021, 2022, 2023, 0.0616 of GDP (World Bank NY.GDP.MKTP.CD); over GDP times one minus the labour share (0.4461 of GDP)',
    }),
    profitsFromAbroad: by.companies.profitsFromAbroad.of(0.0011, 2023),
    machinesFromAbroad: estimatedBy(method.machineImportFill),
    marketValue: by.companies.marketValue.of(0.0314369, 2022),
    pricePerProfit: estimatedBy(method.fillMedian),
    safeReturn: estimatedBy(method.safeReturn),
    ownersAskForRisk: by.companies.ownersAskForRisk.of(0.0813, 2026),
    lendersAskForRisk: estimatedBy(method.lendersAskRisk),
    lostToCrime: estimatedBy(method.gapMedianPeers),
    theftInsured: estimatedBy(method.gapMedianPeers),
    capital: estimatedBy(method.capitalFill),
    borrowed: estimatedBy(method.fillMedian),
    profitTax: by.companies.profitTax.of(0.3, 2026),
    newCapitalTax: by.companies.newCapitalTax.of(0.26121, 2025),
    employersCloseBySize: estimatedBy(method.largeClosingElsewhere),
    staffInClosingBySize: estimatedBy(method.largeClosingElsewhere),
  },

  farms: {
    capitalPerWorker: estimatedBy(method.farmCapital),
    workers: by.farms.workers.of(
      { alone: 0.3973, employees: 0.5619, employers: 0.03028, helping: 0.0105 },
      2025,
      { at: 'EMP_TEMP_SEX_STE_ECO_NB, BA:12883, ECO_AGGREGATE_AGR, 2025' },
    ),
  },

  // Households and homes

  households: {
    income: by.households.income.of(
      {
        d1: 0.0176,
        d2: 0.0296,
        d3: 0.0397,
        d4: 0.0505,
        d5: 0.0622,
        d6: 0.0762,
        d7: 0.0947,
        d8: 0.1203,
        d9: 0.1665,
        d10: 0.3427,
      },
      2025,
      {
        at: words('PIP pip endpoint, survey ENAHO 2025, welfare_type=income; ', {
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
    inequality: by.households.inequality.of(0.4546, 2025, {
      at: 'PIP pip endpoint, survey ENAHO 2025, welfare_type=income; gini',
      note: note.gini3,
    }),
    wealth: estimatedBy(method.fillMedian),
    spend: by.households.spend.oecdDna.of(
      {
        d1: 0.02819,
        d2: 0.04741,
        d3: 0.04594,
        d4: 0.05843,
        d5: 0.06712,
        d6: 0.08223,
        d7: 0.09764,
        d8: 0.12403,
        d9: 0.14682,
        d10: 0.30219,
      },
      2017,
    ),
    save: by.households.save.of(
      {
        d1: -1.6078,
        d2: -1.6078,
        d3: -0.8267,
        d4: -0.8267,
        d5: -0.4538,
        d6: -0.4538,
        d7: -0.2037,
        d8: -0.2037,
        d9: 0.1834,
        d10: 0.1834,
      },
      2017,
    ),
    payTaxes: by.households.payTaxes.of(
      {
        d1: 0,
        d2: 0,
        d3: 0.0002052,
        d4: 0.00026102,
        d5: 0.00028474,
        d6: 0.00034882,
        d7: 0.012273,
        d8: 0.01559,
        d9: 0.31751,
        d10: 0.65352,
      },
      2017,
    ),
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
    rent: by.households.rent.oecdRentsPaid.of(0.0283, 2021, {
      at: 'Actual rentals for housing (CP041, COICOP 1999), over final consumption of households and those that serve them (P3, S1M), current prices, 2021',
    }),
    rentByIncome: estimatedBy(method.actualRentFilled),
    homes: table.households.homes.CRI,
    tenantsMove: estimatedBy(method.tenantsMovedFilled),
    runningRents: estimatedBy(method.rentRunningRule),
    rentContract: by.households.rentContract.of(36, 2023, { note: note.rentContractMonths2 }),
    povertyLine: by.households.povertyLine.of(3710, 2025, {
      at: 'PIP pip endpoint, year 2025, fill_gaps, column spl: 12.993 international dollars of 2021 a day',
      note: '12.99 a day in international dollars of 2021. The newest survey is of 2025, and the World Bank carries it on to 2025. What one person lives on, after taxes and help from the state; pay is before tax, and one pay often feeds a family.',
    }),
    belowPovertyLine: by.households.belowPovertyLine.of(0.2355, 2025, {
      note: 'Share of all people whose household has less than the line for each of its members. The newest survey is of 2025, and the World Bank carries it on to 2025.',
    }),
    livesAs: by.households.livesAs.of(
      {
        alone: 0.07398,
        couple_children: 0.4265,
        couple: 0.1241,
        parent_alone: 0.1095,
        wider: 0.266,
      },
      2025,
      {
        at: words(
          'GED_TWAP_HHT_NB, BA:12883, ',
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
          alone: 0.9115,
          couple_children: 0.9407,
          couple: 0.9413,
          parent_alone: 0.9244,
          wider: 0.8746,
        },
        women: {
          alone: 0.8088,
          couple_children: 0.4699,
          couple: 0.6622,
          parent_alone: 0.7059,
          wider: 0.654,
        },
      },
      2025,
      {
        at: words(
          'GED_PEPR_SEX_HHT_CHL_RT, BA:12883, ',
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
    online: by.households.online.of(0.8995, 2025),
    electricity: by.households.electricity.of(0.998, 2024),
  },

  homes: {
    tenure: by.homes.tenure.oecdHm13.of(
      { other: 0.07901, own_mortgage: 0.06834, own_outright: 0.6645, rent_market: 0.1882 },
      2024,
      {
        note: {
          rent_market:
            'Share of households. Tenants who pay a reduced rent are in it too, as this country does not tell them apart.',
          rest: 'Share of households.',
        },
      },
    ),
    regularRises: by.homes.regularRises.of(1, 2023, {
      note: 'The OECD adds: "Rent can be adjusted based on the interannual price index."',
    }),
    taxOfGdp: estimatedBy(method.homeTaxGdp),
  },

  baskets: {
    spending: estimatedBy(method.spendingShareFill),
    byIndustry: estimatedBy(method.spendingRatioFill),
    incomeFrom: table.baskets.incomeFrom.CRI,
  },

  // Crime

  crime: {
    murders: by.crime.murders.of(17.745, 2023),
    thefts: estimatedBy(method.gapMedianPeers),
  },
});
