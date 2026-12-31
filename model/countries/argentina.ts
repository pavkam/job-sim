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

export const argentina = countryModel({
  name: 'Argentina',
  code: 'ARG',
  region: 'Americas',
  incomeLevel: 'Upper-middle income',

  // Who lives there

  population: {
    size: by.population.size.of(45_851_378, 2025),
    ages: by.population.ages.of(
      { '0_14': 0.2101571212, '15_64': 0.6634985394, '65_plus': 0.1263443394 },
      2025,
    ),
    yearsOfLife: by.population.yearsOfLife.of(77.543, 2024),
    middleAgeOfAdults: by.population.middleAgeOfAdults.of(43.1, 2026),
    yearsLeftAtMiddleAge: by.population.yearsLeftAtMiddleAge.of(37, 2026, {
      note: 'At the age of 43.1, if people of each age go on dying as often as now',
    }),
    deathsOfWorkingAge: estimatedBy(method.workingAgeDeathsFromAdultMortality),
    suicides: by.population.suicides.of(7.94, 2021),
    beliefs: by.population.beliefs.of(
      { other: 0.015, christian: 0.796, unaffiliated: 0.189 },
      2019,
      {
        at: 'The World Factbook, edition of January 2026, south-america/ar, People and Society: Religions',
        note: "The Factbook lists: Roman Catholic 62.9%, Evangelical 15.3% (Pentecostal 13%, other Evangelical 2.3%), Jehovah's Witness and Church of Jesus Christ 1.4%, other 1.2% (includes Muslim, Jewish), none 18.9% (includes agnostic and atheist), unspecified 0.3% (2019 est.). We add up the groups it names into seven.",
      },
    ),
    cameFrom: table.population.cameFrom.ARG,
    netMigration: by.population.netMigration.of(0.00009, 2024),
  },

  // Work and pay

  work: {
    force: by.work.force.of(22_533_936, 2025),
    employed: by.work.employed.of(20_871_608, 2025),
    unemployed: by.work.unemployed.of(0.07377, 2025),
    outForAYear: by.work.outForAYear.of(0.300661, 2025, {
      at: 'UNE_TUNE_SEX_AGE_DUR_NB_A; sex=SEX_T; DUR_AGGREGATE_MGE12 / the sum of all durations given; survey BA:150',
    }),
    findWorkInAMonth: estimatedBy(method.jobFindingFromLongTerm),
    takePart: by.work.takePart.of(0.62222, 2025),
    forTheState: by.work.forTheState.workSurveys.of(0.158383, 2025, {
      at: 'EMP_TEMP_SEX_AGE_INS_NB_A; sex=SEX_T; survey BA:150',
    }),
    selfEmployed: by.work.selfEmployed.of(0.278593, 2025),
    informal: by.work.informal.of(0.52818, 2025, {
      at: 'EMP_NIFL_SEX_RT_A; sex=SEX_T; survey BA:150',
    }),
    informalOutsideFarms: by.work.informalOutsideFarms.of(0.52762, 2025, {
      at: 'SDG_0831_SEX_ECO_RT_A; sex=SEX_T; classif1=ECO_SECTOR_NAG; survey BA:150',
    }),
    averagePay: by.work.averagePay.of(9737.304, 2025, {
      at: 'EAR_EMTA_SEX_ECO_CUR_NB_A; ECO_SECTOR_TOTAL; CUR_TYPE_USD; survey BA:150 (monthly average of employees times 12)',
    }),
    readyForAi: by.work.readyForAi.of(0.474, 2023),
    groups: estimatedBy(method.groupSplitCluster),
    payOfGroups: estimatedBy(method.payByGroup),
    payMedian: by.work.payMedian.of(0.7945, 2025, {
      at: 'EAR_EMTM_SEX_NB_A / EAR_EMTA_SEX_NB_A; SEX_T; survey BA:150',
    }),
    bestPaidTenthFrom: estimatedBy(method.payTopTenth),
    paySpreadWithin: estimatedBy(method.paySpreadWithin),
    payOfTenths: by.work.payOfTenths.of(
      {
        d1: 0.00977,
        d2: 0.02218,
        d3: 0.03415,
        d4: 0.04625,
        d5: 0.05999,
        d6: 0.07611,
        d7: 0.09547,
        d8: 0.1207,
        d9: 0.1622,
        d10: 0.3732,
      },
      2025,
    ),
    bornAbroad: by.work.bornAbroad.of(0.0576, 2025, {
      at: 'ILOSTAT EMP_TEMP_SEX_OCU_CBR_NB_A, 2025, survey BA:150, OCU_ISCO08_TOTAL, CBR_BIR_FOREIGN / CBR_BIR_TOTAL',
    }),
    withoutCitizenship: estimatedBy(method.migrantsFill),
    bornAbroadByGroup: estimatedBy(method.migrantsByGroup),
    withoutCitizenshipByGroup: estimatedBy(method.migrantsFill),
    ageWithoutCitizenship: estimatedBy(method.noncitizenAge),
    fullTimeHours: estimatedBy(method.fullTimeHoursByBands),
    agreementsCover: by.work.agreementsCover.ilostatAgreements.of(0.494, 2018, {
      at: 'ILR_CBCT_NOC_RT_A (FX:8237), 2018',
    }),
    workplaces: withRest(
      by.work.workplaces.iloWorkplaceSize.of({ large: 0.1844 }, 2025, {
        at: 'EMP_TEMP_SEX_ECO_EST_NB, BA:150, making, building, mines and power, and market services, 2025',
        note: note.peopleByWorkplaceSize4,
      }),
      estimatedBy(method.workplaceSizeSplit),
    ),
    payWhereTheyCameFrom: estimatedBy(method.migrantsHome),
    workWhereTheyCameFrom: estimatedBy(method.migrantsHome),
  },

  jobs: {
    workers: estimatedBy(
      method.occupationSplitCluster,
      method.detailPublishedLowered,
      method.detailPublishedNurses,
      method.detailSplitUs,
    ),
    pay: estimatedBy(method.payByOccupationUsSpread, method.healthPayRelation),
    hours: withRest(table.jobs.hours.ARG, estimatedBy(method.hoursOfGroup)),
    byIsco: by.jobs.byIsco.of(
      {
        '1': 958_973,
        '2': 2_793_040,
        '3': 1_907_814,
        '4': 2_416_585,
        '5': 5_377_742,
        '7': 2_850_551,
        '8': 1_895_050,
        '96': 2_671_852,
      },
      2025,
    ),
    informalByIsco: by.jobs.informalByIsco.of(
      {
        '1': 0.0425,
        '2': 0.1398,
        '3': 0.2288,
        '4': 0.1508,
        '5': 0.4645,
        '6': 0.5489,
        '7': 0.4832,
        '8': 0.4275,
        '9': 0.5731,
      },
      2025,
      {
        at: 'EES_TEES_SEX_IFL_OCU_NB_A, ARG, BA:150, both sexes, informal over all, ISCO-08 major groups',
      },
    ),
    stateByIsic: table.jobs.stateByIsic.ARG,
    byIsic: table.jobs.byIsic.ARG,
    payShare: estimatedBy(method.payShareByGroup),
    gdpShare: estimatedBy(method.gdpShareByGroup),
    spendingShare: estimatedBy(method.consumptionShareByGroup),
    investmentShare: estimatedBy(method.investmentShareByGroup),
    incomeFrom: estimatedBy(method.incomeSourceByGroup),
  },

  // Who loses a job, and who leaves work

  jobLoss: {
    benefit: estimatedBy(method.benefitLaws),
    benefitMonths: estimatedBy(method.benefitLaws),
    benefitReaches: by.jobLoss.benefitReaches.of(0.108, 2019, {
      note: 'ILO also has 2021 (14.3%), a pandemic year, not used',
    }),
    assistance: estimatedBy(method.assistancePoorestPeers),
    assistanceReaches: estimatedBy(method.assistanceCoverage),
    haveARight: estimatedBy(method.benefitRightAfterJobLoss),
    benefitSteps: withRest(
      measured(
        share({ m13: 0 }),
        from.benefitLawArg.at(
          '"ni superior al CIEN POR CIENTO (100%) del Salario Mínimo Vital y Móvil vigente"; "SETENTA Y CINCO POR CIENTO (75%) del importe neto"; benefit_law_arg_law: "Del quinto al octavo mes la prestación será equivalente al 85 por ciento de la de los primeros cuatro meses. Del noveno al duodécimo mes la prestación será equivalente al 70 por ciento"',
          2024,
          '75% of pay after deductions, but never more than the minimum wage, which decides at average pay. Minimum wage and average pay both of 2024. Twelve months from three years of work on, so the same at five years',
        ),
        method.benefitLaws,
      ),
      estimatedBy(method.benefitLaws),
    ),
    notice: by.jobLoss.notice.of({ y1: 1, y5: 2, y10: 2 }, 2019, {
      at: words(
        'Panel 2003-2019, EW2020, Argentina, Notice period for redundancy dismissal, ',
        {
          y1: '1 year of tenure: 4.33',
          y5: '5 years of tenure: 8.67',
          y10: '10 years of tenure: 8.67',
        },
        ' weeks',
      ),
    }),
    severance: by.jobLoss.severance.of({ y1: 1, y5: 5, y10: 10 }, 2019, {
      at: words(
        'Panel 2003-2019, EW2020, Argentina, Severance pay for redundancy dismissal, ',
        {
          y1: '1 year of tenure: 4.33',
          y5: '5 years of tenure: 21.67',
          y10: '10 years of tenure: 43.33',
        },
        ' weeks',
      ),
    }),
    temporary: by.jobLoss.temporary.oecdTemporary.of(0.1209, 2023),
    temporaryByGroup: estimatedBy(method.temporaryByBranch),
    temporaryLasts: estimatedBy(method.fillMedian),
    shortTimeMonths: estimatedBy(method.lawNotRead),
  },

  leavingWork: {
    pensionAge: by.leavingWork.pensionAge.of(62.5, 2024, {
      note: 'The current age at which someone who began work at 22 gets a full pension: men 65, women 60',
    }),
    pension: by.leavingWork.pension.of(0.687, 2024),
    pensionReaches: by.leavingWork.pensionReaches.of(0.908, 2021),
    disabilityReaches: by.leavingWork.disabilityReaches.of(1, 2021),
    retireEarly: estimatedBy(method.earlyExitAgeMix),
    retireEarlyYears: estimatedBy(method.earlyExitYears),
    leaveIll: estimatedBy(method.earlyExitAgeMix),
    leaveIllYears: estimatedBy(method.earlyExitYears),
  },

  // The state

  state: {
    income: by.state.income.oecdTaxes.of(0.291837, 2025, {
      at: 'OECD Global Revenue Statistics (DF_RSGLOBAL), sector S13, 2024, 27.63% of GDP; over IMF WoRLD revenue G1 2024 (29.32% of GDP): 94.2% of the state income; times the state income of the WEO, 30.98% of GDP (2025)',
    }),
    spends: by.state.spends.imfOutlook.of(0.31131755, 2025),
    onWelfare: estimatedBy(method.fillMedian),
    onUnemployment: estimatedBy(method.unemploymentSpending),
    onHealth: by.state.onHealth.of(0.0618493843, 2023),
    onPolice: estimatedBy(method.fillMedian),
    onPrisons: estimatedBy(method.fillMedian),
    balance: by.state.balance.imfOutlook.of(-0.00156021, 2025),
    debt: by.state.debt.imfOutlook.of(0.80064217, 2025),
    debtHeldAbroad: by.state.debtHeldAbroad.wbQpsd.of(0.337774, 2026, {
      at: 'World Bank Quarterly Public Sector Debt, DP.DOD.DECX.CR.CG.CD / (DP.DOD.DECX.CR.CG.CD + DP.DOD.DECD.CR.CG.CD), central government, 2026Q2',
      note: note.publicDebtHeldAbroad2,
    }),
    interestPaid: by.state.interestPaid.imfOutlook.of(0.018441, 2025, {
      note: "Interest bill 1.5% of GDP over gross debt, general government, after the interest the state receives. The World Bank's interest payments of the central government give less (1.69% in 2024)",
    }),
    yearsUntilRepaid: by.state.yearsUntilRepaid.of(4.2, 2026),
    trusted: estimatedBy(method.gapMedianPeers),
    assetsAbroad: by.state.assetsAbroad.of(0.01161, 2025, {
      note: 'End of 2025. loans and deposits 7.9, bonds 0.0, shares 0.0 billion dollars. A fund that the country counts outside the state is not in it, nor are the reserves of the central bank.',
    }),
    stateOwesTo: by.state.stateOwesTo.imfMfs.of(
      { abroad: 0.3378, banks: 0.1366, central_bank: 0.1817, funds: 0.03357, others: 0.3104 },
      2025,
    ),
    invests: estimatedBy(method.fillMedian),
    stateOwesIn: by.state.stateOwesIn.wbPublicDebtCurrency.of(
      { other: 0.52277, own: 0.47723 },
      2026,
      {
        at: 'Quarterly Public Sector Debt, DP.DOD.DECN.CR.CG.CD and DP.DOD.DECF.CR.CG.CD, 2026Q2',
        note: words(
          '',
          { other: 'All foreign money together: the source does not split it. Debt', own: 'Debt' },
          ' of the central government only.',
        ),
      },
    ),
    budgetRule: by.state.budgetRule.imfFiscalRulesWb.of({ unread: 1 }, 2021, {
      at: 'LU_Fiscal_Rules_Thru_2022.dta, argentina, 2021',
      note: 'It has rules on spending. We have not read their numbers',
    }),
  },

  taxation: normalTaxation.adjusted({
    brings: by.taxation.brings.oecdTaxes.of(
      {
        other: 0.00516632,
        consumption: 0.142338,
        income: 0.0154823,
        profit: 0.028795,
        property: 0.0279408,
        social: 0.0542918,
        trade: 0.0178223,
      },
      2025,
      {
        at: words(
          'OECD Global Revenue Statistics (DF_RSGLOBAL), sector S13, 2024, 27.63% of GDP; this kind is ',
          {
            other: '1.8%',
            consumption: '48.8%',
            income: '5.3%',
            profit: '9.9%',
            property: '9.6%',
            social: '18.6%',
            trade: '6.1%',
          },
          ' of the taxes, applied to tax_revenue',
        ),
      },
    ),
  }),

  // Money and banks

  currency: stillCurrency({
    name: 'Argentine peso',
    bank: {
      rate: by.currency.rate.policyRates.of(0.29, 2025, {
        at: 'BIS WS_CBPOL, monthly, end of period, 2025-06, AR Argentina',
      }),
    },
    seen: from.imfAr2026.at(
      'Appendix II.9, pp. 19-23: Argentina, row "Other managed arrangement", column "Other"',
      2026,
      note.monetaryRegime,
    ),
  }),

  money: {
    arrangement: by.money.arrangement.of({ managed: 1 }, 2026, {
      at: 'Appendix II.9, pp. 19-23: Argentina, row "Other managed arrangement", column "Other"',
    }),
    steeredAgainst: by.money.steeredAgainst.of({ none: 1 }, 2026, {
      at: 'Appendix II.9, pp. 19-23: Argentina, row "Other managed arrangement", column "Other"',
      note: note.managedAgainst3,
    }),
    bankSteers: by.money.bankSteers.of({ indicators: 1 }, 2026, {
      at: 'Appendix II.9, pp. 19-23: Argentina, row "Other managed arrangement", column "Other"',
      note: note.policySteers,
    }),
    loansFollowTheRate: estimatedBy(method.loanRateFollows),
    inflationThisYear: by.money.inflationThisYear.of(0.32497, 2026, {
      note: 'From December to December: 29.5%',
    }),
  },

  banks: {
    paysTimeSavers: by.banks.paysTimeSavers.wbDepositRate.of(0.349, 2025),
    paysTimeSaversFollowsTheRate: estimatedBy(method.bankSavingsFollow),
    capital: by.banks.capital.of(0.1971, 2025),
    capitalForRisk: by.banks.capitalForRisk.of(0.2378, 2020),
    badLoans: by.banks.badLoans.of(0.0529307312, 2025),
    officeLoans: estimatedBy(method.officeLoansFromBankCredit),
    officesEmpty: estimatedBy(method.officeVacancyNatural),
    countryOwesBanksAbroad: by.banks.countryOwesBanksAbroad.of(16_520_000_000, 2025, {
      at: 'WS_LBS_D_PUB, 2025-Q4, stocks, claims, loans and deposits (G), all reporting countries (5A), counterparty AR',
    }),
    countryOwesAbroadWithinAYear: by.banks.countryOwesAbroadWithinAYear.wbQeds.of(0.04677, 2025),
  },

  // Trade, and what is owned abroad

  abroad: {
    inWhatHouseholdsBuy: by.abroad.inWhatHouseholdsBuy.figaro.of(0.1179, 2024, {
      at: 'FIGARO naio_10_fcp_ii4, 2024, c_dest AR, column P3_S14 (households), with the imports of every industry for the content of home-made products',
      note: 'Of what households buy, 6.6% is imported as it is or bought abroad and 5.2% is the imported part of things made at home. At basic prices, without taxes on products.',
    }),
    fuel: by.abroad.fuel.of(0.0071, 2025, {
      note: 'Exports of fuel 1.2% of GDP, imports 0.4%. Positive: the country loses when the price falls.',
    }),
    metals: by.abroad.metals.of(-0.0026, 2025, { note: note.netMetalExportsGdp2 }),
    food: by.abroad.food.of(0.0551, 2025, {
      note: 'Exports of food 6.4% of GDP, imports 0.9%. Positive: the country loses when the price falls.',
    }),
    visitorsSpend: by.abroad.visitorsSpend.of(0.00708065, 2025),
    travellersSpend: by.abroad.travellersSpend.of(0.0176186, 2025),
    sentHome: by.abroad.sentHome.of(0.00134678, 2025),
    sentAway: by.abroad.sentAway.of(0.00122955, 2025),
    exportsBilledIn: by.abroad.exportsBilledIn.of(
      { other: 0.001915, EUR: 0.01737, own: 0.0009063, USD: 0.9798 },
      2023,
    ),
    importsBilledIn: by.abroad.importsBilledIn.of(
      { other: 0.08955, EUR: 0.06603, own: 0.01891, USD: 0.8255 },
      2023,
      { note: 'Trade in goods. The Chinese yuan has 7%, inside other.' },
    ),
    soldAtWorldPrice: by.abroad.soldAtWorldPrice.of(
      { food: 0.4135, fuel: 0.0727, metals: 0.0018 },
      2025,
    ),
    boughtAtWorldPrice: by.abroad.boughtAtWorldPrice.of(
      { food: 0.0709, fuel: 0.0538, metals: 0.0224 },
      2025,
    ),
    countryOwnsAbroad: by.abroad.countryOwnsAbroad.imfIipKinds.of(
      {
        all: 0.7296,
        bonds: 0.06384,
        derivatives: 0.00003239,
        direct: 0.08034,
        loans: 0.4163,
        reserves: 0.06012,
        shares: 0.109,
      },
      2025,
    ),
    countryOwesAbroad: by.abroad.countryOwesAbroad.of(
      {
        all: 0.6608,
        bonds: 0.1161,
        derivatives: 0.002825,
        direct: 0.2675,
        loans: 0.2507,
        shares: 0.02368,
      },
      2025,
    ),
    earns: by.abroad.earns.of(
      {
        all: 0.009203,
        bonds: 0.002355,
        direct: 0.002872,
        loans: 0.003189,
        reserves: 0.0004857,
        shares: 0.0003017,
      },
      2025,
    ),
    pays: by.abroad.pays.of(
      { all: 0.02966, bonds: 0.006338, direct: 0.01347, loans: 0.009625, shares: 0.0002225 },
      2025,
    ),
    rateOfOtherBanks: estimatedBy(method.policyRateAbroad),
    sellsMachines: by.abroad.sellsMachines.of(0.000526, 2023, {
      at: 'naio_10_fcp_ii4; c_orig=AR; all c_dest but its own; ind_ava=J62_63+C26+C28; all ind_use; 2023',
    }),
    stateDebtAbroadIn: by.abroad.stateDebtAbroadIn.of(
      { other: 0.014, EUR: 0.05476, USD: 0.9312 },
      2025,
    ),
    countryOwnsAbroadIn: estimatedBy(method.currencySharesFilled),
    countryOwesAbroadIn: estimatedBy(method.currencySharesFilled),
    agreements: joined(
      by.abroad.agreements.wtoRta.of(
        {
          argentina_mexico: 1987,
          gstp: 1989,
          laia: 1981,
          mercosur_egypt: 2017,
          mercosur_india: 2009,
          mercosur_israel: 2011,
          mercosur_sacu: 2016,
          mercosur: 1991,
        },
        2026,
        {
          at: words(
            'Export of all agreements, sheet 1, RTA ID ',
            {
              argentina_mexico: '661,',
              gstp: '146,',
              laia: '135,',
              mercosur_egypt: '722,',
              mercosur_india: '520,',
              mercosur_israel: '521,',
              mercosur_sacu: '752,',
              mercosur: '130,',
            },
            ' columns Current signatories, Type and Entry into Force',
          ),
          note: {
            argentina_mexico: 'Argentina - Mexico: lower customs on some goods.',
            gstp: 'Global System of Trade Preferences among Developing Countries (GSTP): lower customs on some goods.',
            laia: 'Latin American Integration Association (LAIA): lower customs on some goods.',
            mercosur_egypt: 'MERCOSUR - Egypt: free trade in goods.',
            mercosur_india: 'MERCOSUR - India: lower customs on some goods.',
            mercosur_israel: 'MERCOSUR - Israel: free trade in goods.',
            mercosur_sacu: 'MERCOSUR - SACU: lower customs on some goods.',
            mercosur: 'Southern Common Market (MERCOSUR): a customs union.',
          },
        },
      ),
      by.abroad.agreements.ecMercosurInterim.of({ eu_mercosur: 2026 }, 2026),
    ),
  },

  links: {
    sellsTo: table.links.sellsTo.ARG,
    holdsStateBondsOf: by.links.holdsStateBondsOf.usTicHolders.of({ USA: 10_520_000_000 }, 2025, {
      at: 'US Treasury TIC, table 3, column for_treas_pos, Argentina, 2025-12: 10524 million dollars',
    }),
    holdsBondsOf: joined(
      by.links.holdsBondsOf.imfHoldings.of({ other: 258_600_000 }, 2025),
      by.links.holdsBondsOf.imfHoldingsMeasured.of({ USA: 15_130_000_000 }, 2025, {
        at: 'IMF PIP (formerly CPIS), ARG on USA, debt securities, all issuers, end of 2025',
      }),
    ),
    holdsSharesOf: joined(
      by.links.holdsSharesOf.imfHoldings.of({ other: 685_500_000 }, 2025),
      by.links.holdsSharesOf.imfHoldingsMeasured.of({ USA: 39_070_000_000 }, 2025, {
        at: 'IMF PIP (formerly CPIS), ARG on USA, equity and investment fund shares, all issuers, end of 2025',
      }),
    ),
    ownsCompaniesIn: joined(
      by.links.ownsCompaniesIn.imfDip.of({ other: 16_240_000_000 }, 2025, {
        note: 'All pairs come to 54.9 billion dollars, and the total of direct investment abroad in the record by kind to 55 billion dollars (2025), a difference of -0.1 billion dollars. Two things make that total larger: it leaves in the loans that companies abroad gave to their owners here, which this table takes off, and some countries value companies there at market prices and here by the books, as the USA does.',
      }),
      by.links.ownsCompaniesIn.imfDipMeasured.of(
        {
          BRA: 4_207_000_000,
          ESP: 1_144_000_000,
          MEX: 2_474_000_000,
          NLD: 1_275_000_000,
          URY: 20_640_000_000,
          USA: 8_936_000_000,
        },
        2025,
        {
          at: 'IMF DIP, ARG, reported, OTWD_D_NETAL_FALL_ALL, counterpart {cell}, 2025',
          note: {
            NLD: 'Many companies there only pass the money on to other countries.',
            rest: '',
          },
        },
      ),
    ),
  },

  // What the country makes

  economy: {
    gdp: by.economy.gdp.worldBank.of(685_206_867_600, 2025),
    gdpAtHomePrices: by.economy.gdpAtHomePrices.of(1_495_500_449_000, 2025),
    growth: by.economy.growth.of(0.04483244628, 2025),
    usualGrowth: by.economy.usualGrowth.of(0.03329, 2031, {
      note: 'Middle of the last three years of the forecast: 3.8, 3.3, 3.0%',
    }),
    usualRiseOfPrices: by.economy.usualRiseOfPrices.of(0.06805, 2031, {
      note: 'Middle of the last three years of the forecast: 8.1, 6.8, 6.3%',
    }),
    inflation: by.economy.inflation.of(2.19883929, 2024),
    inflationExpected: by.economy.inflationExpected.of(0.151689, 2031, {
      note: 'Yearly projections: 2026 32.5%, 2027 21.2%, 2028 14.8%, 2029 9.6%, 2030 7.5%, 2031 7.5%',
    }),
    inflationByYear: joined(
      by.economy.inflationByYear.of({ '2026': 0.32497 }, 2026, {
        note: note.inflationExpectedByYear,
      }),
      by.economy.inflationByYear.of({ '2027': 0.21211 }, 2027),
      by.economy.inflationByYear.of({ '2028': 0.14754 }, 2028),
      by.economy.inflationByYear.of({ '2029': 0.095662 }, 2029),
      by.economy.inflationByYear.of({ '2030': 0.075001 }, 2030),
      by.economy.inflationByYear.of({ '2031': 0.075001 }, 2031),
    ),
    householdsBuy: by.economy.householdsBuy.worldBank.of(0.7082844665, 2025),
    investment: by.economy.investment.worldBank.of(0.1655004375, 2025),
    stateBuys: by.economy.stateBuys.worldBank.of(0.153488541, 2025),
    exports: by.economy.exports.worldBank.of(0.1553165842, 2025),
    imports: by.economy.imports.worldBank.of(0.1481613226, 2025),
    goesToWorkers: by.economy.goesToWorkers.of(0.50188, 2025, { note: note.labourShare }),
    capitalPerGdp: by.economy.capitalPerGdp.of(4.0517, 2023),
    wearOfCapital: by.economy.wearOfCapital.of(0.0374, 2023),
    wearsOutWithoutHomes: estimatedBy(method.wearWithoutHomes),
    homes: estimatedBy(method.banksFill),
    wearOfHomes: estimatedBy(method.banksFill),
    resourceRents: by.economy.resourceRents.of(0.0265, 2021),
    slumpsLast: estimatedBy(method.slumpMonths),
    miningIsFuel: by.economy.miningIsFuel.of(0.728, 2024),
    miningIsTheStates: estimatedBy(method.miningStateShare),
  },

  industries: {
    valueAdded: withRest(table.industries.valueAdded.ARG, estimatedBy(method.sectorSplit)),
    paysEmployees: estimatedBy(method.fillMedian),
    workForThemselves: table.industries.workForThemselves.ARG,
    workers: estimatedBy(method.sectorSplitOwn),
    soldToHouseholds: estimatedBy(method.fillMedian),
    soldToTheState: table.industries.soldToTheState.ARG,
    soldAsInvestment: table.industries.soldAsInvestment.ARG,
    soldAbroad: table.industries.soldAbroad.ARG,
    groups: estimatedBy(method.groupBySector),
    buildsFor: estimatedBy(method.constructionShareFill),
    capital: estimatedBy(method.capitalFill),
    householdsBuy: table.industries.householdsBuy.ARG,
    householdsBuyAbroad: table.industries.householdsBuyAbroad.ARG,
    /** Nobody publishes what its industries buy from each other, so it has the table of the world. */
    buysFrom: worldSupply,
  },

  companies: {
    debt: by.companies.debt.of(0.1862, 2024),
    bankLoans: estimatedBy(method.bankLoansCompaniesCredit),
    bankLoansOfSmall: by.companies.bankLoansOfSmall.of(0.4367, 2025),
    loanRate: by.companies.loanRate.wbLendingRate.of(0.4602, 2025, {
      note: note.lendingRateCompanies2,
    }),
    cash: estimatedBy(method.banksFill),
    profitsOwnedAbroad: by.companies.profitsOwnedAbroad.of(0.0258, 2023, {
      at: 'IMF BOP, debit: D_F5_D4S (direct investment income on equity, with reinvested earnings) + P_F5_D4S (portfolio equity income), 2021, 2022, 2023, 0.0129 of GDP (World Bank NY.GDP.MKTP.CD); over GDP times one minus the labour share (0.4981 of GDP)',
    }),
    profitsFromAbroad: by.companies.profitsFromAbroad.of(0.0028, 2023),
    machinesFromAbroad: by.companies.machinesFromAbroad.of(0.2756, 2023, {
      at: 'naio_10_fcp_ii4; c_dest=AR; ind_ava=J62_63+C26+C28; all ind_use; 2023',
      note: 'Imported over all use of software and computer services, computers and electronics, and machinery (J62_63 0.13, C26 0.53, C28 0.27)',
    }),
    marketValue: by.companies.marketValue.of(0.0835147, 2022),
    pricePerProfit: by.companies.pricePerProfit.of(13.97, 2026, {
      note: 'Median of the trailing price-to-earnings ratios of 60 listed companies; a median of companies, not the price of the whole market over its profits',
    }),
    safeReturn: estimatedBy(method.safeReturn),
    ownersAskForRisk: by.companies.ownersAskForRisk.of(0.139, 2026),
    lendersAskForRisk: estimatedBy(method.lendersAskRisk),
    lostToCrime: estimatedBy(method.gapMedianPeers),
    theftInsured: estimatedBy(method.gapMedianPeers),
    capital: estimatedBy(method.capitalFill),
    borrowed: estimatedBy(method.fillMedian),
    profitTax: by.companies.profitTax.of(0.35, 2026),
    newCapitalTax: by.companies.newCapitalTax.of(0.26688, 2025),
    employersCloseBySize: estimatedBy(method.largeClosingElsewhere),
    staffInClosingBySize: estimatedBy(method.largeClosingElsewhere),
    leaseYears: estimatedBy(method.leaseByLaw),
  },

  farms: {
    capitalPerWorker: estimatedBy(method.farmCapital),
    workers: by.farms.workers.of(
      { alone: 0.1531, employees: 0.772, employers: 0.06743, helping: 0.007515 },
      2025,
      { at: 'EMP_TEMP_SEX_STE_ECO_NB, BA:150, ECO_AGGREGATE_AGR, 2025' },
    ),
  },

  // Households and homes

  households: {
    income: estimatedBy(method.fillMedian),
    inequality: estimatedBy(method.fillMedian),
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
    rent: estimatedBy(method.actualRentTotal),
    rentByIncome: estimatedBy(method.actualRentFilled),
    homes: estimatedBy(method.tenantsFilled),
    tenantsMove: estimatedBy(method.tenantsMovedFilled),
    runningRents: estimatedBy(method.rentRuleFilled),
    povertyLine: by.households.povertyLine.of(2587, 2025, {
      at: 'PIP pip endpoint, year 2025, fill_gaps, column spl: 11.195 international dollars of 2021 a day',
      note: '11.20 a day in international dollars of 2021. The newest survey is of 2024, and the World Bank carries it on to 2025. What one person lives on, after taxes and help from the state; pay is before tax, and one pay often feeds a family.',
    }),
    belowPovertyLine: by.households.belowPovertyLine.of(0.2398, 2025, {
      note: note.belowPovertyLine9,
    }),
    livesAs: by.households.livesAs.of(
      {
        alone: 0.07768,
        couple_children: 0.4987,
        couple: 0.08493,
        parent_alone: 0.09817,
        wider: 0.2405,
      },
      2025,
      {
        at: words(
          'GED_TWAP_HHT_NB, BA:150, ',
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
          alone: 0.9032,
          couple_children: 0.9493,
          couple: 0.9407,
          parent_alone: 0.929,
          wider: 0.8222,
        },
        women: {
          alone: 0.9,
          couple_children: 0.6417,
          couple: 0.8122,
          parent_alone: 0.8522,
          wider: 0.6421,
        },
      },
      2025,
      {
        at: words(
          'GED_PEPR_SEX_HHT_CHL_RT, BA:150, ',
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
    online: by.households.online.of(0.8967, 2024),
    electricity: by.households.electricity.of(0.984, 2024),
  },

  homes: {
    tenure: by.homes.tenure.undataCensusHomes.of({ rent_market: 0.2098 }, 2022),
    taxOfGdp: estimatedBy(method.homeTaxGdp),
  },

  baskets: {
    spending: estimatedBy(method.spendingShareFill),
    byIndustry: estimatedBy(method.spendingRatioFill),
    incomeFrom: estimatedBy(method.fillMedian),
  },

  // Crime

  crime: {
    murders: by.crime.murders.of(4.493, 2023),
    thefts: estimatedBy(method.gapMedianPeers),
  },
});
