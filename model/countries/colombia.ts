import { countryModel } from '../kit/country';
import { estimatedBy, withRest } from '../kit/estimate';
import { joined, measured, share, words } from '../kit/number';
import * as method from '../methods';
import { floatingCurrency } from '../money/currency';
import * as note from '../notes';
import * as by from '../series';
import * as from from '../sources';
import * as table from '../tables';
import { normalTaxation } from '../taxation/normal';
import { worldSupply } from '../work/supply';

export const colombia = countryModel({
  name: 'Colombia',
  code: 'COL',
  region: 'Americas',
  incomeLevel: 'Upper-middle income',

  // Who lives there

  population: {
    size: by.population.size.of(53_425_635, 2025),
    ages: by.population.ages.of(
      { '0_14': 0.1999292175, '15_64': 0.6980697497, '65_plus': 0.1020010328 },
      2025,
    ),
    births: by.population.births.of(0.013251, 2024),
    boysPerGirl: by.population.boysPerGirl.of(1.046, 2024),
    girlsLostInFirstYear: by.population.girlsLostInFirstYear.of(0.0093, 2024),
    boysLostInFirstYear: by.population.boysLostInFirstYear.of(0.0116, 2024),
    yearsOfLife: by.population.yearsOfLife.of(77.913, 2024),
    middleAgeOfAdults: by.population.middleAgeOfAdults.of(41.7, 2026),
    yearsLeftAtMiddleAge: by.population.yearsLeftAtMiddleAge.of(39.4, 2026, {
      note: 'At the age of 41.7, if people of each age go on dying as often as now',
    }),
    deathsOfWorkingAge: estimatedBy(method.workingAgeDeathsFromAdultMortality),
    suicides: by.population.suicides.of(4.96, 2021),
    beliefs: by.population.beliefs.of(
      { other: 0.023, christian: 0.815, unaffiliated: 0.162 },
      2023,
      {
        at: 'The World Factbook, edition of January 2026, south-america/co, People and Society: Religions',
        note: "The Factbook lists: Roman Catholic 63.6%, Protestant 17.2% (Evangelical 16.7%, Adventist 0.3%, other Protestant 0.2%), Jehovah's Witness 0.6%, Church of Jesus Christ 0.1%, other 0.3%, believer, 0.2%. agnostic 1%, atheist 1%, none 14.2%, unspecified 1.8% (2023 est.). We add up the groups it names into seven.",
      },
    ),
    cameFrom: table.population.cameFrom.COL,
    netMigration: by.population.netMigration.of(0.00458, 2024),
  },

  // Work and pay

  work: {
    force: by.work.force.of(27_857_347, 2025),
    employed: by.work.employed.of(25_509_530, 2025),
    unemployed: by.work.unemployed.of(0.08428, 2025),
    outForAYear: by.work.outForAYear.of(0.288822, 2025, {
      at: 'UNE_TUNE_SEX_AGE_DUR_NB_A; sex=SEX_T; DUR_AGGREGATE_MGE12 / the sum of all durations given; survey BA:358',
      note: 'Unemployed for 12 months or more, divided by all unemployed whose duration is known, national labour-force survey. The duration is unknown for 13% of them.',
    }),
    findWorkInAMonth: estimatedBy(method.jobFindingFromLongTerm),
    takePart: by.work.takePart.of(0.65172, 2025),
    forTheState: by.work.forTheState.workSurveys.of(0.036655, 2025, {
      at: 'EMP_TEMP_SEX_AGE_INS_NB_A; sex=SEX_T; survey BA:358',
    }),
    selfEmployed: by.work.selfEmployed.of(0.455734, 2025),
    informal: by.work.informal.of(0.56012, 2025, {
      at: 'EMP_NIFL_SEX_RT_A; sex=SEX_T; survey BA:358',
    }),
    informalOutsideFarms: by.work.informalOutsideFarms.of(0.51116, 2025, {
      at: 'SDG_0831_SEX_ECO_RT_A; sex=SEX_T; classif1=ECO_SECTOR_NAG; survey BA:358',
    }),
    averagePay: by.work.averagePay.of(5988.42, 2025, {
      at: 'EAR_EMTA_SEX_ECO_CUR_NB_A; ECO_SECTOR_TOTAL; CUR_TYPE_USD; survey BA:358 (monthly average of employees times 12)',
    }),
    readyForAi: by.work.readyForAi.of(0.489, 2023),
    groups: estimatedBy(method.groupSplitOwn),
    payOfGroups: estimatedBy(method.payByGroup),
    payMedian: by.work.payMedian.of(0.7416, 2025, {
      at: 'EAR_EMTM_SEX_NB_A / EAR_EMTA_SEX_NB_A; SEX_T; survey BA:358',
    }),
    bestPaidTenthFrom: estimatedBy(method.payTopTenth),
    paySpreadWithin: estimatedBy(method.paySpreadWithin),
    payOfTenths: by.work.payOfTenths.of(
      {
        d1: 0.01346,
        d2: 0.02775,
        d3: 0.03937,
        d4: 0.05238,
        d5: 0.07128,
        d6: 0.09088,
        d7: 0.0951,
        d8: 0.1128,
        d9: 0.1556,
        d10: 0.3413,
      },
      2025,
    ),
    bornAbroad: by.work.bornAbroad.of(0.0453, 2025, {
      at: 'ILOSTAT EMP_TEMP_SEX_OCU_CBR_NB_A, 2025, survey BA:358, OCU_ISCO08_TOTAL, CBR_BIR_FOREIGN / CBR_BIR_TOTAL',
    }),
    withoutCitizenship: by.work.withoutCitizenship.of(0.0383, 2025, {
      at: 'ILOSTAT EMP_TEMP_SEX_OCU_CCT_NB_A, 2025, survey BA:358, OCU_ISCO08_TOTAL, CCT_CIT_NONCIT / CCT_CIT_TOTAL',
    }),
    bornAbroadByGroup: estimatedBy(method.migrantsByGroup),
    withoutCitizenshipByGroup: estimatedBy(method.migrantsByGroup),
    ageWithoutCitizenship: estimatedBy(method.noncitizenAge),
    lowestPay: by.work.lowestPay.oecdMinimumWage.of(0.905, 2025),
    fullTimeHours: estimatedBy(method.fullTimeHoursByBands),
    agreementsCover: by.work.agreementsCover.oecdAgreements.of(0.157, 2016),
    workplaces: by.work.workplaces.iloWorkplaceSize.of(
      { large: 0.2541, middle: 0.1143, small: 0.6316 },
      2025,
      {
        at: 'EMP_TEMP_SEX_ECO_EST_NB, BA:358, making, building, mines and power, and market services, 2025',
      },
    ),
    payWhereTheyCameFrom: estimatedBy(method.migrantsHome),
    workWhereTheyCameFrom: estimatedBy(method.migrantsHome),
    yearsInTheJob: estimatedBy(method.tenureBands),
  },

  jobs: {
    workers: withRest(
      by.jobs.workers.of({ doctors: 0.005199 }, 2023),
      estimatedBy(method.occupationSplitOwn, method.detailPublishedNurses, method.detailSplitUs),
    ),
    pay: withRest(
      by.jobs.pay.of({ doctors: 1.825 }, 2023, {
        at: 'OECD DF_REMUN, factor of average annual wage, employees: mean of general practitioners and specialists',
        note: note.payByOccupation2,
      }),
      estimatedBy(method.payByOccupationUsSpread, method.healthPayRelation),
    ),
    hours: withRest(table.jobs.hours.COL, estimatedBy(method.hoursOfGroup)),
    byIsco: by.jobs.byIsco.of(
      {
        '1': 1_462_637,
        '2': 2_834_043,
        '3': 1_777_283,
        '4': 1_527_367,
        '5': 5_523_681,
        '7': 2_686_050,
        '8': 2_256_242,
        '96': 7_442_226,
      },
      2025,
    ),
    informalByIsco: by.jobs.informalByIsco.of(
      {
        '1': 0.2099,
        '2': 0.0475,
        '3': 0.0903,
        '4': 0.0996,
        '5': 0.4289,
        '6': 0.5437,
        '7': 0.4158,
        '8': 0.2521,
        '9': 0.5921,
      },
      2025,
      {
        at: 'EES_TEES_SEX_IFL_OCU_NB_A, COL, BA:358, both sexes, informal over all, ISCO-08 major groups',
      },
    ),
    stateByIsic: table.jobs.stateByIsic.COL,
    byIsic: table.jobs.byIsic.COL,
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
    benefitPaidMonths: estimatedBy(method.lastPayment),
    benefitReaches: by.jobLoss.benefitReaches.of(0.05, 2024, { note: '' }),
    assistance: estimatedBy(method.assistancePoorestPeers),
    assistanceReaches: estimatedBy(method.assistanceCoverage),
    haveARight: estimatedBy(method.benefitRightAfterJobLoss),
    benefitSteps: withRest(
      measured(
        share({ m5: 0 }),
        from.benefitLawCol.at(
          '"40% de 1.5 salarios m"; "30% de 1.5 salarios m"; "20% de 1.5 salarios m"; "10% de 1.5 salarios m"',
          2024,
          'One and a half minimum wages in four falling parts, for members of the two lower classes of the family funds, as long as the fund has money. Minimum wage and average pay both of 2024. The same at five years',
        ),
        method.benefitLaws,
      ),
      estimatedBy(method.benefitLaws),
    ),
    notice: by.jobLoss.notice.of({ y1: 0, y5: 0, y10: 0 }, 2019, {
      at: words(
        'Panel 2003-2019, EW2020, Colombia, Notice period for redundancy dismissal, ',
        { y1: '1 year', y5: '5 years', y10: '10 years' },
        ' of tenure: 0 weeks',
      ),
    }),
    severance: by.jobLoss.severance.of({ y1: 0.989, y5: 3.626, y10: 6.923 }, 2019, {
      at: words(
        'Panel 2003-2019, EW2020, Colombia, Severance pay for redundancy dismissal, ',
        {
          y1: '1 year of tenure: 4.29',
          y5: '5 years of tenure: 15.71',
          y10: '10 years of tenure: 30',
        },
        ' weeks',
      ),
    }),
    temporary: by.jobLoss.temporary.oecdTemporary.of(0.2303, 2025),
    temporaryByGroup: estimatedBy(method.temporaryByBranch),
    temporaryLasts: estimatedBy(method.fillMedian),
    shortTimeMonths: estimatedBy(method.lawNotRead),
  },

  leavingWork: {
    pensionAge: by.leavingWork.pensionAge.of(59.5, 2024, {
      note: 'The current age at which someone who began work at 22 gets a full pension: men 62, women 57',
    }),
    pension: by.leavingWork.pension.of(0.748, 2024),
    pensionReaches: by.leavingWork.pensionReaches.of(0.596, 2025),
    disabilityReaches: by.leavingWork.disabilityReaches.of(0.11, 2025),
    retireEarly: estimatedBy(method.earlyExitAgeMix),
    retireEarlyYears: estimatedBy(method.earlyExitYears),
    leaveIll: estimatedBy(method.earlyExitAgeMix),
    leaveIllYears: estimatedBy(method.earlyExitYears),
  },

  // The state

  state: {
    income: by.state.income.oecdTaxes.of(0.142704, 2025, {
      at: 'OECD Global Revenue Statistics (DF_RSGLOBAL), sector S1311, 2024, 14.66% of GDP; over IMF WoRLD revenue G1 2024 (28.19% of GDP): 52.0% of the state income; times the state income of the WEO, 27.44% of GDP (2025)',
      note: note.taxRevenue2,
    }),
    spends: by.state.spends.imfOutlook.of(0.33189364, 2025),
    onWelfare: estimatedBy(method.fillMedian),
    onUnemployment: estimatedBy(method.unemploymentSpending),
    onHealth: by.state.onHealth.of(0.0568002081, 2024),
    onPolice: estimatedBy(method.fillMedian),
    onPrisons: estimatedBy(method.fillMedian),
    balance: by.state.balance.imfOutlook.of(-0.05750833, 2025),
    debt: by.state.debt.imfOutlook.of(0.59909096, 2025),
    interestPaid: by.state.interestPaid.worldBank.of(0.067124, 2024, {
      note: "Interest paid by the central government, 4.1% of GDP over all gross debt. Taken because it is higher than the IMF's bill after interest received (3.83% in 2025), which hides what debt costs where the state earns interest itself. What regions and towns pay is not in it",
    }),
    yearsUntilRepaid: by.state.yearsUntilRepaid.of(10.3, 2026),
    rateOnNewDebt: by.state.rateOnNewDebt.of(0.125117, 2025),
    trusted: by.state.trusted.of(0.321, 2023),
    assetsAbroad: by.state.assetsAbroad.of(0.01634, 2025, {
      note: 'End of 2025. loans and deposits 5.7, bonds 1.5, shares 0.3 billion dollars. A fund that the country counts outside the state is not in it, nor are the reserves of the central bank.',
    }),
    stateOwesTo: by.state.stateOwesTo.imfMfs.of(
      { abroad: 0.4223, banks: 0.1468, central_bank: 0.03337, funds: 0.3588, others: 0.03873 },
      2025,
      {
        at: 'IMF MFS_CBS, MFS_ODC, MFS_OFC, COL, 2025, claims on central (S1311MIXED) and on state and local government (S13M1), over WEO GGXWDG_NGDP x NGDP. Abroad: World Bank external debt statistics DT.DOD.DECT.CD.GG.AR.US over WEO debt, end of 2025',
        note: {
          abroad:
            'What the state owes abroad at the end of 2025, from external debt statistics, over all its debt.',
          others: 'What is left of the debt.',
          rest: '',
        },
      },
    ),
    invests: by.state.invests.oecdGovernmentAccounts.of(0.02371, 2024),
    stateOwesIn: by.state.stateOwesIn.wbPublicDebtCurrency.of(
      { other: 0.22682, own: 0.77318 },
      2026,
    ),
    budgetRule: by.state.budgetRule.imfFiscalRulesWb.of({ unread: 1 }, 2021, {
      at: 'LU_Fiscal_Rules_Thru_2022.dta, colombia, 2021',
      note: note.budgetRuleState6,
    }),
  },

  taxation: normalTaxation.adjusted({
    brings: by.taxation.brings.oecdTaxes.of(
      {
        other: 0.0039387,
        consumption: 0.059926,
        income: 0.0145135,
        profit: 0.0520775,
        property: 0.00882739,
        social: 0,
        trade: 0.003421,
      },
      2025,
      {
        at: words(
          'OECD Global Revenue Statistics (DF_RSGLOBAL), sector S1311, 2024, 14.66% of GDP; this kind is ',
          {
            other: '2.8%',
            consumption: '42.0%',
            income: '10.2%',
            profit: '36.5%',
            property: '6.2%',
            social: '0.0%',
            trade: '2.4%',
          },
          ' of the taxes, applied to tax_revenue',
        ),
        note: {
          other:
            'Income tax without a known payer: the OECD has no row for it (heading 1300) for 2024, which is not a zero',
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
      at: 'DSD_TAX_SSC@DF_SSC_EMPLOYEE has no rate, DF_PIT_AV has 0, COL, 2025, over the average wage 31542293',
      note: 'No contribution to the state. Payments that the law asks for into private funds are not counted by the OECD',
    }),
    workerPays: by.taxLaw.workerPays.of({ s1: 0 }, 2025, {
      at: 'DSD_TAX_SSC@DF_SSC_EMPLOYEE has no rate, DF_PIT_AV has 0, COL, 2025, over the average wage 31542293',
      note: 'No contribution to the state. Payments that the law asks for into private funds are not counted by the OECD',
    }),
    companyPaysFrom: by.taxLaw.companyPaysFrom.of({ s1: 0 }, 2025, {
      at: 'DSD_TAX_SSC@DF_SSC_EMPLOYER has no rate, DF_PIT_AV has 0, COL, 2025, over the average wage 31542293',
      note: 'No contribution to the state. Payments that the law asks for into private funds are not counted by the OECD',
    }),
    companyPays: by.taxLaw.companyPays.of({ s1: 0 }, 2025, {
      at: 'DSD_TAX_SSC@DF_SSC_EMPLOYER has no rate, DF_PIT_AV has 0, COL, 2025, over the average wage 31542293',
      note: 'No contribution to the state. Payments that the law asks for into private funds are not counted by the OECD',
    }),
  },

  // Money and banks

  currency: floatingCurrency({
    name: 'Colombian peso',
    bank: {
      rate: by.currency.rate.policyRates.of(0.1225, 2026, {
        at: 'BIS WS_CBPOL, monthly, end of period, 2026-11, CO Colombia',
      }),
    },
    seen: from.imfAr2026.at(
      'Appendix II.9, pp. 19-23: Colombia, row "Floating", column "Inflation-targeting framework"',
      2026,
      note.monetaryRegime,
    ),
  }),

  money: {
    arrangement: by.money.arrangement.of({ floating: 1 }, 2026),
    loansFollowTheRate: estimatedBy(method.loanRateFollows),
    inflationThisYear: by.money.inflationThisYear.of(0.05998, 2026, {
      note: 'From December to December: 6.7%',
    }),
    aim: measured(
      share({ calm: 1 }),
      from.banrepFx.at(
        '“is not intended to set or target a specific exchange rate level”',
        2026,
        'It may also buy to build up its reserves, and act when the rate does not go with how the economy does',
      ),
      method.moneyAim,
    ),
  },

  banks: {
    paysTimeSavers: by.banks.paysTimeSavers.wbDepositRate.of(0.0896, 2025),
    paysTimeSaversFollowsTheRate: estimatedBy(method.bankSavingsFollow),
    moneyKeptForTime: by.banks.moneyKeptForTime.of(0.238, 2025, {
      note: 'Of companies’ money 2%, of people’s 40%',
    }),
    capital: by.banks.capital.of(0.1014, 2025),
    capitalForRisk: by.banks.capitalForRisk.of(0.1994, 2020),
    badLoans: by.banks.badLoans.of(0.02964673835, 2025),
    officeLoans: estimatedBy(method.officeLoansFromBankCredit),
    officesEmpty: estimatedBy(method.officeVacancyNatural),
    countryOwesBanksAbroad: by.banks.countryOwesBanksAbroad.of(34_570_000_000, 2025, {
      at: 'WS_LBS_D_PUB, 2025-Q4, stocks, claims, loans and deposits (G), all reporting countries (5A), counterparty CO',
    }),
    countryOwesAbroadWithinAYear: by.banks.countryOwesAbroadWithinAYear.wbQeds.of(0.04408, 2025),
  },

  // Trade, and what is owned abroad

  abroad: {
    inWhatHouseholdsBuy: by.abroad.inWhatHouseholdsBuy.oecdTiva2026.of(0.2378, 2022),
    fuel: by.abroad.fuel.of(0.0255, 2025, {
      note: 'Exports of fuel 3.8% of GDP, imports 1.3%. Positive: the country loses when the price falls.',
    }),
    metals: by.abroad.metals.of(0.0008, 2025, {
      note: 'Exports of ores and metals 0.4% of GDP, imports 0.3%. Positive: the country loses when the price falls.',
    }),
    food: by.abroad.food.of(0.0063, 2025, {
      note: 'Exports of food 2.8% of GDP, imports 2.1%. Positive: the country loses when the price falls.',
    }),
    visitorsSpend: by.abroad.visitorsSpend.of(0.021109, 2025),
    travellersSpend: by.abroad.travellersSpend.of(0.0138006, 2025),
    sentHome: by.abroad.sentHome.of(0.0289567, 2025),
    sentAway: by.abroad.sentAway.of(0.000938882, 2025),
    exportsBilledIn: by.abroad.exportsBilledIn.of(
      { other: 0.001181, EUR: 0.006481, own: 0.0274, USD: 0.9649 },
      2023,
    ),
    importsBilledIn: estimatedBy(method.billedFill),
    soldAtWorldPrice: by.abroad.soldAtWorldPrice.of(
      { food: 0.1402, fuel: 0.3117, metals: 0.0163 },
      2025,
    ),
    boughtAtWorldPrice: by.abroad.boughtAtWorldPrice.of(
      { food: 0.1146, fuel: 0.0768, metals: 0.0141 },
      2025,
    ),
    countryOwnsAbroad: by.abroad.countryOwnsAbroad.imfIipKinds.of(
      {
        all: 0.6751,
        bonds: 0.1137,
        derivatives: 0.002856,
        direct: 0.1843,
        loans: 0.09051,
        reserves: 0.1438,
        shares: 0.1399,
      },
      2025,
    ),
    countryOwesAbroad: by.abroad.countryOwesAbroad.of(
      {
        all: 1.113,
        bonds: 0.2413,
        derivatives: 0.00001038,
        direct: 0.6272,
        loans: 0.2314,
        shares: 0.01313,
      },
      2025,
    ),
    earns: by.abroad.earns.of(
      {
        all: 0.02108,
        bonds: 0.002431,
        direct: 0.009487,
        loans: 0.00254,
        reserves: 0.00501,
        shares: 0.001615,
      },
      2025,
    ),
    pays: by.abroad.pays.of(
      { all: 0.04876, bonds: 0.01468, direct: 0.01908, loans: 0.0144, shares: 0.0005916 },
      2025,
    ),
    rateOfOtherBanks: estimatedBy(method.policyRateAbroad),
    sellsMachines: estimatedBy(method.machineExportSplit),
    stateDebtAbroadIn: by.abroad.stateDebtAbroadIn.of(
      { other: 0.009367, EUR: 0.07734, USD: 0.9133 },
      2025,
    ),
    countryOwnsAbroadIn: estimatedBy(method.currencySharesFilled),
    countryOwesAbroadIn: estimatedBy(method.currencySharesFilled),
    agreements: joined(
      by.abroad.agreements.ecTradeAgreements.of({ eu_colombia_ecuador_and_peru: 2013 }, 2026, {
        at: 'Table "Agreements in place"; policy.trade.ec.europa.eu/eu-trade-relationships-country-and-region/countries-and-regions/andean-community_en, "with Colombia since 1 August 2013"; policy.trade.ec.europa.eu/eu-trade-relationships-country-and-region/countries-and-regions/andean-community_en, "has been provisionally applied since 1 January 2017"; policy.trade.ec.europa.eu/eu-trade-relationships-country-and-region/countries-and-regions/andean-community_en, "with Peru since 1 March 2013"',
        note: 'EU - Colombia, Ecuador and Peru: free trade in goods. The first pair applied from March 2013. For each partner use the later of the two dates. Peru joined on 1 March 2013, Colombia on 1 August 2013 and Ecuador on 1 January 2017.',
      }),
      by.abroad.agreements.ukPreferentialTariffs.of({ uk_colombia_ecuador_and_peru: 2021 }, 2026, {
        note: 'United Kingdom - Colombia, Ecuador and Peru: free trade in goods. Lower customs that began on 1 January 2021 are in the law since the evening before.',
      }),
      by.abroad.agreements.usaCustomsAgreements.of({ usa_colombia: 2012 }, 2026, {
        at: 'www.cbp.gov/trade/free-trade-agreements/colombia, "went into effect on May 15, 2012"',
      }),
    ),
  },

  links: {
    sellsTo: table.links.sellsTo.COL,
    holdsStateBondsOf: by.links.holdsStateBondsOf.usTicHolders.of({ USA: 44_170_000_000 }, 2025, {
      at: 'US Treasury TIC, table 3, column for_treas_pos, Colombia, 2025-12: 44170 million dollars',
    }),
    holdsBondsOf: joined(
      by.links.holdsBondsOf.imfHoldings.of({ other: 2_212_000_000 }, 2025, {
        at: 'Sum of 221 smaller pairs of the same source',
        note: 'All partners each below 0.1% of the GDP of COL, 221 of them, added up.',
      }),
      by.links.holdsBondsOf.imfHoldingsMeasured.of(
        {
          CAN: 680_100_000,
          FRA: 1_326_000_000,
          JPN: 460_200_000,
          PAN: 468_600_000,
          USA: 12_380_000_000,
        },
        2025,
        {
          note: words('Bonds of the state, banks and companies of ', {
            CAN: 'CAN held by residents of COL as portfolio (stakes under 10%), end of 2025.',
            FRA: 'FRA held by residents of COL as portfolio (stakes under 10%), end of 2025.',
            JPN: 'JPN held by residents of COL as portfolio (stakes under 10%), end of 2025.',
            PAN: 'PAN held by residents of COL as portfolio (stakes under 10%), end of 2025. Many of the companies and funds of PAN only pass the money on to other countries.',
            USA: 'USA held by residents of COL as portfolio (stakes under 10%), end of 2025.',
          }),
        },
      ),
    ),
    holdsSharesOf: joined(
      by.links.holdsSharesOf.imfHoldings.of({ other: 1_152_000_000 }, 2025, {
        at: 'Sum of 220 smaller pairs of the same source',
        note: 'All partners each below 0.1% of the GDP of COL, 220 of them, added up.',
      }),
      by.links.holdsSharesOf.imfHoldingsMeasured.of(
        {
          CYM: 706_200_000,
          DEU: 584_600_000,
          GBR: 1_521_000_000,
          IRL: 9_394_000_000,
          LUX: 3_261_000_000,
          USA: 53_650_000_000,
        },
        2025,
        {
          note: words('Shares of companies and funds of ', {
            CYM: 'CYM held by residents of COL as portfolio (stakes under 10%), end of 2025. Many of the companies and funds of CYM only pass the money on to other countries.',
            DEU: 'DEU held by residents of COL as portfolio (stakes under 10%), end of 2025.',
            GBR: 'GBR held by residents of COL as portfolio (stakes under 10%), end of 2025.',
            IRL: 'IRL held by residents of COL as portfolio (stakes under 10%), end of 2025. Many of the companies and funds of IRL only pass the money on to other countries.',
            LUX: 'LUX held by residents of COL as portfolio (stakes under 10%), end of 2025. Many of the companies and funds of LUX only pass the money on to other countries.',
            USA: 'USA held by residents of COL as portfolio (stakes under 10%), end of 2025.',
          }),
        },
      ),
    ),
    ownsCompaniesIn: joined(
      by.links.ownsCompaniesIn.imfDip.of({ other: 1_384_000_000 }, 2025, {
        at: 'IMF DIP, reported by partners, INWD_D_NETLA_FALL_ALL, counterpart COL, sum of 73 small pairs',
        note: 'All pairs come to 34.1 billion dollars, and the total of direct investment abroad in the record by kind to 84.2 billion dollars (2025), a difference of -50.1 billion dollars. Two things make that total larger: it leaves in the loans that companies abroad gave to their owners here, which this table takes off, and some countries value companies there at market prices and here by the books, as the USA does.',
      }),
      by.links.ownsCompaniesIn.imfDipMeasured.of(
        {
          BRA: 2_240_000_000,
          CHL: 3_741_000_000,
          CRI: 2_620_000_000,
          ESP: 5_272_000_000,
          GTM: 1_760_000_000,
          HND: 849_300_000,
          MEX: 1_579_000_000,
          PAN: 10_840_000_000,
          SLV: 977_600_000,
          USA: 1_959_000_000,
        },
        2025,
        {
          note: words('COL does not report, so this is what ', {
            BRA: 'BRA reports.',
            CHL: 'CHL reports.',
            CRI: 'CRI reports.',
            ESP: 'ESP reports.',
            GTM: 'GTM reports.',
            HND: 'HND reports.',
            MEX: 'MEX reports.',
            PAN: 'PAN reports. Many companies there only pass the money on to other countries.',
            SLV: 'SLV reports.',
            USA: 'USA reports.',
          }),
        },
      ),
      by.links.ownsCompaniesIn.imfDipMeasured.of({ LUX: 895_000_000 }, 2023, {
        at: 'IMF DIP, LUX, reported, INWD_D_NETLA_FALL_ALL, counterpart COL, 2023',
        note: 'COL does not report, so this is what LUX reports. Many companies there only pass the money on to other countries.',
      }),
    ),
  },

  // What the country makes

  economy: {
    gdp: by.economy.gdp.worldBank.of(457_095_462_900, 2025),
    gdpAtHomePrices: by.economy.gdpAtHomePrices.of(1_208_747_092_000, 2025),
    growth: by.economy.growth.of(0.02569890205, 2025),
    usualGrowth: by.economy.usualGrowth.of(0.0278, 2031, {
      note: 'Middle of the last three years of the forecast: 2.6, 2.8, 2.9%',
    }),
    usualRiseOfPrices: by.economy.usualRiseOfPrices.of(0.032, 2031, {
      note: 'Middle of the last three years of the forecast: 3.4, 3.2, 3.1%',
    }),
    inflation: by.economy.inflation.of(0.05142229119, 2025),
    inflationExpected: by.economy.inflationExpected.of(0.0414441, 2031, {
      note: 'Yearly projections: 2026 6.0%, 2027 5.7%, 2028 3.9%, 2029 3.3%, 2030 3.0%, 2031 3.0%',
    }),
    inflationByYear: joined(
      by.economy.inflationByYear.of({ '2026': 0.059979 }, 2026, {
        note: note.inflationExpectedByYear,
      }),
      by.economy.inflationByYear.of({ '2027': 0.056916 }, 2027),
      by.economy.inflationByYear.of({ '2028': 0.039182 }, 2028),
      by.economy.inflationByYear.of({ '2029': 0.033277 }, 2029),
      by.economy.inflationByYear.of({ '2030': 0.029876 }, 2030),
      by.economy.inflationByYear.of({ '2031': 0.029876 }, 2031),
    ),
    householdsBuy: by.economy.householdsBuy.worldBank.of(0.7324013451, 2025),
    investment: by.economy.investment.worldBank.of(0.1605925502, 2025),
    stateBuys: by.economy.stateBuys.worldBank.of(0.1569129958, 2025),
    exports: by.economy.exports.worldBank.of(0.1501152391, 2025),
    imports: by.economy.imports.worldBank.of(0.2041621012, 2025),
    goesToWorkers: by.economy.goesToWorkers.of(0.50537, 2025, { note: note.labourShare }),
    capitalPerGdp: by.economy.capitalPerGdp.of(3.3525, 2023),
    wearOfCapital: by.economy.wearOfCapital.of(0.038, 2023),
    wearsOutWithoutHomes: estimatedBy(method.wearWithoutHomes),
    homes: estimatedBy(method.banksFill),
    wearOfHomes: estimatedBy(method.banksFill),
    resourceRents: by.economy.resourceRents.of(0.0532, 2021),
    slumpsLast: estimatedBy(method.slumpMonths),
    miningIsFuel: by.economy.miningIsFuel.of(0.825, 2024),
    miningIsTheStates: estimatedBy(method.miningStateShare),
  },

  industries: {
    valueAdded: withRest(
      table.industries.valueAdded.COL,
      estimatedBy(method.foodFactories, method.sectorSplit),
    ),
    paysEmployees: withRest(table.industries.paysEmployees.COL, estimatedBy(method.kindPayGroup)),
    workForThemselves: table.industries.workForThemselves.COL,
    workers: estimatedBy(method.sectorSplitOwn),
    soldToHouseholds: estimatedBy(method.fillMedian),
    soldAbroad: table.industries.soldAbroad.COL,
    groups: estimatedBy(method.groupBySector),
    buildsFor: estimatedBy(method.constructionShareFill),
    capital: estimatedBy(method.capitalFill),
    /** Nobody publishes what its industries buy from each other, so it has the table of the world. */
    buysFrom: worldSupply,
  },

  companies: {
    debt: by.companies.debt.of(0.2919, 2024),
    bankLoans: estimatedBy(method.bankLoansCompaniesCredit),
    bankLoansOfSmall: by.companies.bankLoansOfSmall.of(0.2298, 2025),
    loanRate: by.companies.loanRate.wbLendingRate.of(0.1431, 2025),
    cash: by.companies.cash.oecdFinBs.of(0.1225, 2025),
    profitsOwnedAbroad: by.companies.profitsOwnedAbroad.of(0.0653, 2023, {
      at: 'IMF BOP, debit: D_F5_D4S (direct investment income on equity, with reinvested earnings) + P_F5_D4S (portfolio equity income) when reported for every year, 2021, 2022, 2023, 0.0323 of GDP (World Bank NY.GDP.MKTP.CD); over GDP times one minus the labour share (0.4946 of GDP)',
    }),
    profitsFromAbroad: by.companies.profitsFromAbroad.of(0.013, 2023),
    machinesFromAbroad: estimatedBy(method.machineImportFill),
    marketValue: by.companies.marketValue.of(0.289891, 2025),
    pricePerProfit: by.companies.pricePerProfit.of(10.88, 2026, {
      note: 'Median of the trailing price-to-earnings ratios of 20 listed companies; a median of companies, not the price of the whole market over its profits',
    }),
    safeReturn: estimatedBy(method.safeReturn),
    ownersAskForRisk: by.companies.ownersAskForRisk.of(0.0708, 2026),
    lendersAskForRisk: estimatedBy(method.lendersAskRisk),
    lostToCrime: estimatedBy(method.gapMedianPeers),
    theftInsured: estimatedBy(method.gapMedianPeers),
    capital: estimatedBy(method.capitalFill),
    borrowed: by.companies.borrowed.of(0.249, 2024),
    profitTax: by.companies.profitTax.of(0.35, 2025),
    newCapitalTax: by.companies.newCapitalTax.of(0.32592, 2025),
    employersCloseBySize: estimatedBy(method.largeClosingElsewhere),
    staffInClosingBySize: estimatedBy(method.largeClosingElsewhere),
  },

  farms: {
    capitalPerWorker: estimatedBy(method.farmCapital),
    workers: by.farms.workers.of(
      { alone: 0.5621, employees: 0.3665, employers: 0.02745, helping: 0.04394 },
      2025,
      { at: 'EMP_TEMP_SEX_STE_ECO_NB, BA:358, ECO_AGGREGATE_AGR, 2025' },
    ),
  },

  // Households and homes

  households: {
    income: by.households.income.of(
      {
        d1: 0.0103,
        d2: 0.0216,
        d3: 0.0307,
        d4: 0.0401,
        d5: 0.0508,
        d6: 0.0646,
        d7: 0.0828,
        d8: 0.1104,
        d9: 0.1613,
        d10: 0.4275,
      },
      2024,
      {
        at: words('PIP pip endpoint, survey GEIH 2024, welfare_type=income; ', {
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
    inequality: by.households.inequality.of(0.5438, 2024, {
      at: 'PIP pip endpoint, survey GEIH 2024, welfare_type=income; gini',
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
    owns: estimatedBy(method.wealthLargeHomes),
    holds: estimatedBy(method.wealthLargeHomes),
    rent: estimatedBy(method.actualRentTotal),
    rentByIncome: estimatedBy(method.actualRentFilled),
    homes: table.households.homes.COL,
    tenantsMove: estimatedBy(method.tenantsMovedFilled),
    runningRents: estimatedBy(method.rentRunningRule),
    rentContract: by.households.rentContract.of(12, 2023),
    povertyLine: by.households.povertyLine.of(1317, 2025, {
      at: 'PIP pip endpoint, year 2025, fill_gaps, column spl: 7.036 international dollars of 2021 a day',
      note: '7.04 a day in international dollars of 2021. The newest survey is of 2024, and the World Bank carries it on to 2025. What one person lives on, after taxes and help from the state; pay is before tax, and one pay often feeds a family.',
    }),
    belowPovertyLine: by.households.belowPovertyLine.of(0.2992, 2025, {
      note: note.belowPovertyLine9,
    }),
    livesAs: by.households.livesAs.of(
      {
        alone: 0.08942,
        couple_children: 0.4298,
        couple: 0.103,
        parent_alone: 0.1041,
        wider: 0.2736,
      },
      2025,
      {
        at: words(
          'GED_TWAP_HHT_NB, BA:358, ',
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
          alone: 0.9148,
          couple_children: 0.9347,
          couple: 0.9251,
          parent_alone: 0.9192,
          wider: 0.8601,
        },
        women: {
          alone: 0.845,
          couple_children: 0.5397,
          couple: 0.652,
          parent_alone: 0.7679,
          wider: 0.6301,
        },
      },
      2025,
      {
        at: words(
          'GED_PEPR_SEX_HHT_CHL_RT, BA:358, ',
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
    online: by.households.online.of(0.7935, 2024),
    electricity: by.households.electricity.of(0.989, 2024),
  },

  homes: {
    tenure: by.homes.tenure.oecdHm13.of(
      { other: 0.2342, own_mortgage: 0.04853, own_outright: 0.3106, rent_market: 0.4067 },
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
      note: 'The OECD adds: "Rent readjusted based on the CPI, upon the expiration of the contract."',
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
    murders: by.crime.murders.of(24.913, 2023),
    thefts: estimatedBy(method.gapMedianPeers),
  },
});
