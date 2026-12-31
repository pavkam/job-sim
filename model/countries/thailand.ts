import { countryModel } from '../kit/country';
import { estimatedBy, withRest } from '../kit/estimate';
import { joined, measured, months, share, words, years } from '../kit/number';
import * as method from '../methods';
import { floatingCurrency } from '../money/currency';
import * as note from '../notes';
import * as by from '../series';
import * as from from '../sources';
import * as table from '../tables';
import { normalTaxation } from '../taxation/normal';
import { worldSupply } from '../work/supply';

export const thailand = countryModel({
  name: 'Thailand',
  code: 'THA',
  region: 'Asia and the Pacific',
  incomeLevel: 'Upper-middle income',

  // Who lives there

  population: {
    size: by.population.size.of(71_619_863, 2025),
    ages: by.population.ages.of(
      { '0_14': 0.1441418772, '15_64': 0.6956839124, '65_plus': 0.1601742103 },
      2025,
    ),
    births: by.population.births.of(0.008116, 2024),
    boysPerGirl: by.population.boysPerGirl.of(1.064, 2024),
    girlsLostInFirstYear: by.population.girlsLostInFirstYear.of(0.0069, 2024),
    boysLostInFirstYear: by.population.boysLostInFirstYear.of(0.0086, 2024),
    yearsOfLife: by.population.yearsOfLife.of(76.564, 2024),
    middleAgeOfAdults: by.population.middleAgeOfAdults.of(48, 2026),
    yearsLeftAtMiddleAge: by.population.yearsLeftAtMiddleAge.of(33.4, 2026, {
      note: 'At the age of 48.0, if people of each age go on dying as often as now',
    }),
    deathsOfWorkingAge: estimatedBy(method.workingAgeDeathsFromAdultMortality),
    suicides: by.population.suicides.of(16.59, 2021),
    beliefs: by.population.beliefs.of(
      { other: 0.009, buddhist: 0.925, christian: 0.012, muslim: 0.054 },
      2021,
      {
        at: 'The World Factbook, edition of January 2026, east-n-southeast-asia/th, People and Society: Religions',
        note: 'The Factbook lists: Buddhist 92.5%, Muslim 5.4%, Christian 1.2%, other 0.9% (includes animist, Confucian, Hindu, Jewish, Sikh, and Taoist) (2021 est.). We add up the groups it names into seven.',
      },
    ),
    cameFrom: table.population.cameFrom.THA,
    netMigration: by.population.netMigration.of(0.00045, 2024),
  },

  // Work and pay

  work: {
    force: by.work.force.of(40_627_837, 2025, {
      at: 'EAP_2EAP_SEX_AGE_NB_A; sex=SEX_T; classif1=AGE_YTHADULT_YGE15',
    }),
    employed: by.work.employed.of(40_382_445, 2025, {
      at: 'EMP_2EMP_SEX_AGE_NB_A; sex=SEX_T; classif1=AGE_YTHADULT_YGE15',
    }),
    unemployed: by.work.unemployed.of(0.00604, 2025, {
      at: 'EAP_2EAP_SEX_AGE_NB_A and EMP_2EMP_SEX_AGE_NB_A; sex=SEX_T; AGE_YTHADULT_YGE15',
    }),
    outForAYear: by.work.outForAYear.of(0.100515, 2025, {
      at: 'UNE_TUNE_SEX_AGE_DUR_NB_A; sex=SEX_T; DUR_AGGREGATE_MGE12 / the sum of all durations given; survey BA:741',
      note: note.longTermUnemployedShare8,
    }),
    findWorkInAMonth: estimatedBy(method.jobFindingFromLongTerm),
    takePart: by.work.takePart.of(0.66281, 2025, {
      at: 'EAP_2WAP_SEX_AGE_RT_A; sex=SEX_T; classif1=AGE_YTHADULT_YGE15',
    }),
    forTheState: by.work.forTheState.workSurveys.of(0.092735, 2025, {
      at: 'EMP_TEMP_SEX_AGE_INS_NB_A; sex=SEX_T; survey BA:741',
    }),
    selfEmployed: by.work.selfEmployed.of(0.50444, 2025),
    informal: by.work.informal.of(0.63168, 2024, {
      at: 'EMP_NIFL_SEX_RT_A; sex=SEX_T; survey BX:14100',
    }),
    informalOutsideFarms: by.work.informalOutsideFarms.of(0.51191, 2024, {
      at: 'SDG_0831_SEX_ECO_RT_A; sex=SEX_T; classif1=ECO_SECTOR_NAG; survey BX:14100',
    }),
    averagePay: by.work.averagePay.of(6093.828, 2025, {
      at: 'EAR_EMTA_SEX_ECO_CUR_NB_A; ECO_SECTOR_TOTAL; CUR_TYPE_USD; survey BA:741 (monthly average of employees times 12)',
    }),
    readyForAi: by.work.readyForAi.of(0.536, 2023),
    groups: estimatedBy(method.groupSplitOwn),
    payOfGroups: estimatedBy(method.payByGroup),
    payMedian: by.work.payMedian.of(0.7785, 2025, {
      at: 'EAR_EMTM_SEX_NB_A / EAR_EMTA_SEX_NB_A; SEX_T; survey BA:741',
    }),
    bestPaidTenthFrom: estimatedBy(method.payTopTenth),
    paySpreadWithin: estimatedBy(method.paySpreadWithin),
    payOfTenths: by.work.payOfTenths.of(
      {
        d1: 0.01343,
        d2: 0.02164,
        d3: 0.02963,
        d4: 0.04063,
        d5: 0.05814,
        d6: 0.08186,
        d7: 0.1025,
        d8: 0.1308,
        d9: 0.1747,
        d10: 0.3467,
      },
      2025,
    ),
    fromAbroad: measured(
      share(0.07629),
      from.iloTriangleTha2024q1.at(
        '"Thailand at a glance", p. 6: 3021143 documented migrant workers; labour force 39.6 million (ILOSTAT 2023)',
        2024,
        'Documented workers only, mostly from Myanmar, Cambodia and Laos, in fishing, farming, building, factories and homes. Workers without papers are not counted, so the true share is higher.',
      ),
      method.foreignWorkerShareTha,
    ),
    bornAbroad: by.work.bornAbroad.of(0.0462, 2024, {
      at: 'ILOSTAT EMP_TEMP_SEX_OCU_CBR_NB_A, 2024, survey BA:6649, by skill level (OCU_SKILL_*), OCU_SKILL_TOTAL, CBR_BIR_FOREIGN / CBR_BIR_TOTAL',
    }),
    withoutCitizenship: by.work.withoutCitizenship.of(0.0457, 2024, {
      at: 'ILOSTAT EMP_TEMP_SEX_OCU_CCT_NB_A, 2024, survey BA:741, OCU_ISCO08_TOTAL, CCT_CIT_NONCIT / CCT_CIT_TOTAL',
    }),
    bornAbroadByGroup: estimatedBy(method.migrantsByGroup),
    withoutCitizenshipByGroup: estimatedBy(method.migrantsByGroup),
    ageWithoutCitizenship: estimatedBy(method.noncitizenAge),
    lowestPay: estimatedBy(method.minimumToMiddle),
    fullTimeHours: estimatedBy(method.fullTimeHoursByBands),
    agreementsCover: by.work.agreementsCover.ilostatAgreements.of(0.011, 2020, {
      at: 'ILR_CBCT_NOC_RT_A (EB:1704), 2020',
    }),
    payWhereTheyCameFrom: estimatedBy(method.migrantsHome),
    workWhereTheyCameFrom: estimatedBy(method.migrantsHome),
    yearsInTheJob: estimatedBy(method.fillMedian),
  },

  jobs: {
    workers: withRest(
      by.jobs.workers.of({ doctors: 0.000961 }, 2021),
      estimatedBy(method.occupationSplitOwn, method.detailPublishedNurses, method.detailSplitUs),
    ),
    pay: estimatedBy(method.payByOccupationUsSpread, method.healthPayRelation),
    hours: withRest(table.jobs.hours.THA, estimatedBy(method.hoursOfGroup)),
    byIsco: by.jobs.byIsco.of(
      {
        '1': 1_337_637,
        '2': 2_283_613,
        '3': 1_898_923,
        '4': 1_894_696,
        '5': 8_836_570,
        '7': 4_206_047,
        '8': 4_476_251,
        '96': 15_448_707,
      },
      2025,
    ),
    informalByIsco: by.jobs.informalByIsco.of(
      {
        '0': 0.9873,
        '1': 0.4198,
        '2': 0.5483,
        '3': 0.2238,
        '4': 0.2771,
        '5': 0.4127,
        '6': 0.8274,
        '7': 0.44,
        '8': 0.1673,
        '9': 0.5997,
      },
      2024,
      {
        at: 'EES_TEES_SEX_IFL_OCU_NB_A, THA, BX:14100, both sexes, informal over all, ISCO-08 major groups',
      },
    ),
    stateByIsic: table.jobs.stateByIsic.THA,
    byIsic: table.jobs.byIsic.THA,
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
    benefitReaches: by.jobLoss.benefitReaches.of(0.628, 2019, { note: '' }),
    supportMonthsByLaw: measured(
      months(6),
      from.tillekeThaUi2025.at(
        'Paragraph 2: at most 180 days a year, 60% of the monthly wage, wage counted up to THB 15,000 a month',
        2025,
        'Social Security Fund pay for employees (Section 33) who are let go, under the Ministerial Regulation of 27 June 2025; 50% before. Read in a law firm summary, not in the Thai regulation.',
      ),
    ),
    assistance: estimatedBy(method.assistancePoorestPeers),
    assistanceReaches: estimatedBy(method.assistanceCoverage),
    haveARight: estimatedBy(method.benefitRightAfterJobLoss),
    severanceAfterYears: measured(
      years(0.329),
      from.thaLpa1998.at(
        'Section 118 (1), p. 24 of the translation: 120 days of work give 30 days of pay',
        1998,
        'Severance rises in steps, not per year: 30 days of pay after 120 days, 90 after 1 year, 180 after 3, 240 after 6, 300 after 10 (Section 118 of the 1998 Act; a 2019 amendment, not opened, adds a step for 20 years).',
      ),
    ),
    benefitSteps: withRest(
      measured(
        share({ m7: 0 }),
        from.benefitLawTha.at(
          '"ฐานเงินสมทบสูงสุดไม่เกิน 15,000 บาท"; "ไม่เกิน 180 วัน"',
          2025,
          'A public broadcaster on the regulation of June 2025. 60% of pay up to 15,000 baht, which is less than average pay. Newspapers report a higher limit from 2026 on, which we have not read in the law. The same at five years',
        ),
        method.benefitLaws,
      ),
      estimatedBy(method.benefitLaws),
    ),
    notice: by.jobLoss.notice.of({ y1: 1, y5: 1, y10: 1 }, 2019),
    severance: by.jobLoss.severance.of({ y1: 3.462, y5: 6.923, y10: 11.538 }, 2019, {
      at: words(
        'Panel 2003-2019, EW2020, Thailand, Severance pay for redundancy dismissal, ',
        { y1: '1 year of tenure: 15', y5: '5 years of tenure: 30', y10: '10 years of tenure: 50' },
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
    pensionReaches: by.leavingWork.pensionReaches.of(0.826, 2020),
    disabilityReaches: by.leavingWork.disabilityReaches.of(0.979, 2020),
    retireEarly: estimatedBy(method.earlyExitAgeMix),
    retireEarlyYears: estimatedBy(method.earlyExitYears),
    leaveIll: estimatedBy(method.earlyExitAgeMix),
    leaveIllYears: estimatedBy(method.earlyExitYears),
  },

  // The state

  state: {
    income: by.state.income.oecdTaxes.of(0.169476, 2025, {
      at: 'OECD Global Revenue Statistics (DF_RSGLOBAL), sector S13, 2024, 17.06% of GDP; over IMF WoRLD revenue G1 2024 (21.20% of GDP): 80.5% of the state income; times the state income of the WEO, 21.06% of GDP (2025)',
    }),
    spends: by.state.spends.imfOutlook.of(0.22782923, 2025),
    onWelfare: by.state.onWelfare.of(0.04294, 2024),
    onUnemployment: by.state.onUnemployment.imfStateBooks.of(7.72403e-9, 2024),
    onHealth: by.state.onHealth.of(0.035342176, 2023),
    onPolice: by.state.onPolice.of(0.00672785, 2024),
    onPrisons: by.state.onPrisons.of(0.000815324, 2024),
    balance: by.state.balance.imfOutlook.of(-0.01723678, 2025),
    debt: by.state.debt.imfOutlook.of(0.64685076, 2025),
    debtHeldAbroad: by.state.debtHeldAbroad.wbQpsd.of(0.0853842, 2026),
    interestPaid: by.state.interestPaid.worldBank.of(0.018533, 2024, {
      note: "Interest paid by the central government, 1.2% of GDP over all gross debt. Taken because it is higher than the IMF's bill after interest received (1.78% in 2025), which hides what debt costs where the state earns interest itself. What regions and towns pay is not in it",
    }),
    yearsUntilRepaid: by.state.yearsUntilRepaid.of(8.4, 2026),
    trusted: estimatedBy(method.gapMedianPeers),
    assetsAbroad: by.state.assetsAbroad.of(0.03829, 2025, {
      note: 'End of 2025. loans and deposits 2.9, bonds 0.0, shares 19.2 billion dollars. A fund that the country counts outside the state is not in it, nor are the reserves of the central bank.',
    }),
    stateOwesTo: by.state.stateOwesTo.imfMfs.of(
      { abroad: 0.08538, banks: 0.446, central_bank: 0.0369, funds: 0.3691, others: 0.06265 },
      2025,
    ),
    invests: by.state.invests.wbInvestmentByOwner.of(0.06133, 2025),
    stateOwesIn: by.state.stateOwesIn.wbPublicDebtCurrency.of(
      { other: 0.00707, own: 0.99293 },
      2026,
    ),
    budgetRule: by.state.budgetRule.imfFiscalRulesWb.of({ unread: 1 }, 2021, {
      note: 'It has rules on spending, debt. We have not read their numbers',
    }),
  },

  taxation: normalTaxation.adjusted({
    brings: by.taxation.brings.oecdTaxes.of(
      {
        other: 0.00106082,
        consumption: 0.0874887,
        income: 0.0198966,
        profit: 0.0408606,
        property: 0.00421526,
        social: 0.010228,
        trade: 0.00572596,
      },
      2025,
      {
        at: words(
          'OECD Global Revenue Statistics (DF_RSGLOBAL), sector S13, 2024, 17.06% of GDP; this kind is ',
          {
            other: '0.6%',
            consumption: '51.6%',
            income: '11.7%',
            profit: '24.1%',
            property: '2.5%',
            social: '6.0%',
            trade: '3.4%',
          },
          ' of the taxes, applied to tax_revenue',
        ),
      },
    ),
  }),

  // Money and banks

  currency: floatingCurrency({
    name: 'Thai baht',
    bank: {
      rate: by.currency.rate.policyRates.of(0.01, 2026, {
        at: 'BIS WS_CBPOL, monthly, end of period, 2026-11, TH Thailand',
      }),
      target: measured(
        share(0.02),
        from.cbTargetTha.at(
          'Central bank page: "the monetary policy target range for headline inflation over the medium-term horizon at 1.0 – 3.0 percent"',
          2026,
          'Range 1% to 3%. Headline inflation, medium term. Target for 2026, approved by the Cabinet 30 December 2025. No centre stated.',
        ),
        method.targetMidpoint,
      ),
    },
    seen: from.imfAr2026.at(
      'Appendix II.9, pp. 19-23: Thailand, row "Floating", column "Inflation-targeting framework"',
      2026,
      note.monetaryRegime,
    ),
  }),

  money: {
    arrangement: by.money.arrangement.of({ floating: 1 }, 2026),
    loansFollowTheRate: estimatedBy(method.loanRateFollows),
    inflationThisYear: by.money.inflationThisYear.of(0.02127, 2026, {
      note: note.inflationThisYear5,
    }),
    aim: measured(
      share({ calm: 1 }),
      from.botFx.at(
        '“the BOT may intervene in the foreign exchange market when the baht experiences excessive volatility”',
        2026,
        'It names no rate that it aims at',
      ),
      method.moneyAim,
    ),
    heldDown: by.money.heldDown.imfInterventionsMoneyHeldDown.of({ no: 1 }, 2022, {
      note: 'Its rate was near zero from 2020-05 to 2022-07. It bought -0.3% of GDP a year',
    }),
  },

  banks: {
    paysTimeSavers: by.banks.paysTimeSavers.wbDepositRate.of(0.0115, 2025),
    paysTimeSaversFollowsTheRate: estimatedBy(method.bankSavingsFollow),
    capital: by.banks.capital.of(0.1113, 2024),
    capitalForRisk: by.banks.capitalForRisk.of(0.1975, 2020),
    badLoans: by.banks.badLoans.of(0.02815416801, 2024),
    officeLoans: estimatedBy(method.officeLoansFromBankCredit),
    officesEmpty: estimatedBy(method.officeVacancyNatural),
    countryOwesBanksAbroad: by.banks.countryOwesBanksAbroad.of(50_580_000_000, 2025, {
      at: 'WS_LBS_D_PUB, 2025-Q4, stocks, claims, loans and deposits (G), all reporting countries (5A), counterparty TH',
    }),
    countryOwesAbroadWithinAYear: by.banks.countryOwesAbroadWithinAYear.wbQeds.of(0.1338, 2025),
  },

  // Trade, and what is owned abroad

  abroad: {
    inWhatHouseholdsBuy: by.abroad.inWhatHouseholdsBuy.oecdTiva2026.of(0.4165, 2022),
    fuel: by.abroad.fuel.of(-0.0606, 2025, {
      note: 'Exports of fuel 1.4% of GDP, imports 7.5%. Positive: the country loses when the price falls.',
    }),
    metals: by.abroad.metals.of(-0.0072, 2025, {
      note: 'Exports of ores and metals 2.1% of GDP, imports 2.8%. Positive: the country loses when the price falls.',
    }),
    food: by.abroad.food.of(0.0415, 2025, {
      note: 'Exports of food 7.8% of GDP, imports 3.7%. Positive: the country loses when the price falls.',
    }),
    visitorsSpend: by.abroad.visitorsSpend.of(0.0776422, 2025),
    travellersSpend: by.abroad.travellersSpend.of(0.0271834, 2025),
    sentHome: by.abroad.sentHome.of(0.0202803, 2025),
    sentAway: by.abroad.sentAway.of(0.0180721, 2025),
    exportsBilledIn: by.abroad.exportsBilledIn.of(
      { other: 0.058, EUR: 0.023, own: 0.158, USD: 0.761 },
      2023,
      { note: note.exportsBilledIn5 },
    ),
    importsBilledIn: by.abroad.importsBilledIn.of(
      { other: 0.093, EUR: 0.038, own: 0.083, USD: 0.786 },
      2023,
      { note: 'Trade in goods. The Chinese yuan has 3%, inside other.' },
    ),
    soldAtWorldPrice: by.abroad.soldAtWorldPrice.of(
      { food: 0.1188, fuel: 0.0267, metals: 0.0241 },
      2025,
    ),
    boughtAtWorldPrice: by.abroad.boughtAtWorldPrice.of(
      { food: 0.0596, fuel: 0.1419, metals: 0.0398 },
      2025,
    ),
    countryOwnsAbroad: by.abroad.countryOwnsAbroad.imfIipKinds.of(
      {
        all: 1.329,
        bonds: 0.07976,
        derivatives: 0.0101,
        direct: 0.3978,
        loans: 0.1712,
        reserves: 0.4885,
        shares: 0.1814,
      },
      2025,
    ),
    countryOwesAbroad: by.abroad.countryOwesAbroad.of(
      {
        all: 1.112,
        bonds: 0.0892,
        derivatives: 0.008366,
        direct: 0.6379,
        loans: 0.2294,
        shares: 0.1472,
      },
      2025,
    ),
    earns: by.abroad.earns.of(
      { all: 0.03169, bonds: 0.00202, direct: 0.01306, loans: 0.01439, shares: 0.002226 },
      2025,
      {
        at: words(
          'IMF BOP, THA, CD_T, ',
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
      { all: 0.05113, bonds: 0.001493, direct: 0.04114, loans: 0.003373, shares: 0.005123 },
      2025,
    ),
    rateOfOtherBanks: estimatedBy(method.policyRateAbroad),
    sellsMachines: estimatedBy(method.machineExportSplit),
    stateDebtAbroadIn: by.abroad.stateDebtAbroadIn.of(
      { other: 0.04915, EUR: 0.000075, USD: 0.9508 },
      2025,
      {
        note: words(
          'Long-term debt abroad of the state and public companies, and what the state ',
          {
            other:
              'guarantees. 5% is in yen. Debt in its own money, if any, is in here: the source has no line for it.',
            rest: 'guarantees.',
          },
        ),
      },
    ),
    countryOwnsAbroadIn: estimatedBy(method.currencySharesFilled),
    countryOwesAbroadIn: estimatedBy(method.currencySharesFilled),
    agreements: by.abroad.agreements.nzTradeAgreements.of({ thailand_new_zealand: 2005 }, 2026, {
      at: 'www.mfat.govt.nz/en/trade/free-trade-agreements/free-trade-agreements-in-force/nz-thailand-closer-economic-partnership, "The CEP came into force in July 2005"',
      note: 'Thailand - New Zealand: free trade in goods.',
    }),
  },

  links: {
    sellsTo: table.links.sellsTo.THA,
    holdsStateBondsOf: by.links.holdsStateBondsOf.usTicHolders.of({ USA: 82_760_000_000 }, 2025, {
      at: 'US Treasury TIC, table 3, column for_treas_pos, Thailand, 2025-12: 82759 million dollars',
    }),
    holdsBondsOf: table.links.holdsBondsOf.THA,
    holdsSharesOf: joined(
      by.links.holdsSharesOf.imfHoldings.of({ other: 5_161_000_000 }, 2025, {
        at: 'Sum of 82 smaller pairs of the same source',
        note: 'All partners each below 0.1% of the GDP of THA, 82 of them, added up.',
      }),
      by.links.holdsSharesOf.imfHoldingsMeasured.of(
        {
          CHN: 583_200_000,
          CYM: 3_087_000_000,
          DEU: 766_800_000,
          FRA: 624_100_000,
          GBR: 1_552_000_000,
          HKG: 1_588_000_000,
          IRL: 15_620_000_000,
          LUX: 25_200_000_000,
          SGP: 3_159_000_000,
          USA: 24_720_000_000,
          VNM: 2_092_000_000,
        },
        2025,
        {
          note: words('Shares of companies and funds of ', {
            CHN: 'CHN held by residents of THA as portfolio (stakes under 10%), end of 2025.',
            CYM: 'CYM held by residents of THA as portfolio (stakes under 10%), end of 2025. Many of the companies and funds of CYM only pass the money on to other countries.',
            DEU: 'DEU held by residents of THA as portfolio (stakes under 10%), end of 2025.',
            FRA: 'FRA held by residents of THA as portfolio (stakes under 10%), end of 2025.',
            GBR: 'GBR held by residents of THA as portfolio (stakes under 10%), end of 2025.',
            HKG: 'HKG held by residents of THA as portfolio (stakes under 10%), end of 2025. Many of the companies and funds of HKG only pass the money on to other countries.',
            IRL: 'IRL held by residents of THA as portfolio (stakes under 10%), end of 2025. Many of the companies and funds of IRL only pass the money on to other countries.',
            LUX: 'LUX held by residents of THA as portfolio (stakes under 10%), end of 2025. Many of the companies and funds of LUX only pass the money on to other countries.',
            SGP: 'SGP held by residents of THA as portfolio (stakes under 10%), end of 2025. Many of the companies and funds of SGP only pass the money on to other countries.',
            USA: 'USA held by residents of THA as portfolio (stakes under 10%), end of 2025.',
            VNM: 'VNM held by residents of THA as portfolio (stakes under 10%), end of 2025.',
          }),
        },
      ),
    ),
    ownsCompaniesIn: table.links.ownsCompaniesIn.THA,
  },

  // What the country makes

  economy: {
    gdp: by.economy.gdp.worldBank.of(576_949_980_200, 2025),
    gdpAtHomePrices: by.economy.gdpAtHomePrices.of(1_880_004_729_000, 2025),
    growth: by.economy.growth.of(0.02441283459, 2025),
    usualGrowth: by.economy.usualGrowth.of(0.02503, 2031),
    usualRiseOfPrices: by.economy.usualRiseOfPrices.of(0.01778, 2031, {
      note: 'Middle of the last three years of the forecast: 1.7, 1.8, 2.0%',
    }),
    inflation: by.economy.inflation.of(-0.001336343565, 2025),
    inflationExpected: by.economy.inflationExpected.of(0.0179824, 2031, {
      note: 'Yearly projections: 2026 2.1%, 2027 1.7%, 2028 1.5%, 2029 1.7%, 2030 1.8%, 2031 2.0%',
    }),
    inflationByYear: joined(
      by.economy.inflationByYear.of({ '2026': 0.021267 }, 2026, {
        note: note.inflationExpectedByYear,
      }),
      by.economy.inflationByYear.of({ '2027': 0.01664 }, 2027),
      by.economy.inflationByYear.of({ '2028': 0.015 }, 2028),
      by.economy.inflationByYear.of({ '2029': 0.017 }, 2029),
      by.economy.inflationByYear.of({ '2030': 0.018 }, 2030),
      by.economy.inflationByYear.of({ '2031': 0.02 }, 2031),
    ),
    householdsBuy: by.economy.householdsBuy.worldBank.of(0.5846368514, 2025),
    investment: by.economy.investment.worldBank.of(0.2266592788, 2025),
    stateBuys: by.economy.stateBuys.worldBank.of(0.1665483327, 2025),
    exports: by.economy.exports.worldBank.of(0.7120522339, 2025),
    imports: by.economy.imports.worldBank.of(0.6734776933, 2025),
    goesToWorkers: by.economy.goesToWorkers.of(0.47019, 2025, { note: note.labourShare }),
    capitalPerGdp: by.economy.capitalPerGdp.of(4.0718, 2023),
    wearOfCapital: by.economy.wearOfCapital.of(0.0696, 2023),
    wearsOutWithoutHomes: estimatedBy(method.wearWithoutHomes),
    homes: estimatedBy(method.banksFill),
    wearOfHomes: estimatedBy(method.banksFill),
    resourceRents: by.economy.resourceRents.of(0.0182, 2021),
    slumpsLast: estimatedBy(method.slumpMonths),
    miningIsFuel: by.economy.miningIsFuel.of(0.804, 2024),
    miningIsTheStates: estimatedBy(method.miningStateShareFill),
  },

  industries: {
    valueAdded: withRest(table.industries.valueAdded.THA, estimatedBy(method.tivaSplit)),
    paysEmployees: estimatedBy(method.fillMedian),
    workForThemselves: table.industries.workForThemselves.THA,
    workers: estimatedBy(method.sectorSplitOwn),
    soldToHouseholds: estimatedBy(method.fillMedian),
    soldAbroad: table.industries.soldAbroad.THA,
    groups: estimatedBy(method.groupBySector),
    buildsFor: estimatedBy(method.constructionShareFill),
    capital: estimatedBy(method.capitalFill),
    /** Nobody publishes what its industries buy from each other, so it has the table of the world. */
    buysFrom: worldSupply,
  },

  companies: {
    debt: by.companies.debt.of(0.913, 2023),
    bankLoans: estimatedBy(method.bankLoansCompaniesCredit),
    bankLoansOfSmall: by.companies.bankLoansOfSmall.of(0.1927, 2025, {
      note: 'Each country says for itself what a small or medium-sized company is, some by staff or sales, some by the size of the loan. So countries can’t be held against each other. Counted in another way since 2024',
    }),
    loanRate: by.companies.loanRate.wbLendingRate.of(0.0499, 2025),
    cash: estimatedBy(method.banksFill),
    profitsOwnedAbroad: by.companies.profitsOwnedAbroad.of(0.0961, 2023, {
      at: 'IMF BOP, debit: D_F5_D4S (direct investment income on equity, with reinvested earnings) + P_F5_D4S (portfolio equity income), 2021, 2022, 2023, 0.0509 of GDP (World Bank NY.GDP.MKTP.CD); over GDP times one minus the labour share (0.5298 of GDP)',
    }),
    profitsFromAbroad: by.companies.profitsFromAbroad.of(0.0109, 2023),
    machinesFromAbroad: estimatedBy(method.machineImportFill),
    marketValue: by.companies.marketValue.of(0.888083, 2025),
    pricePerProfit: by.companies.pricePerProfit.of(11.86, 2026, {
      note: 'Median of the trailing price-to-earnings ratios of 824 listed companies; a median of companies, not the price of the whole market over its profits',
    }),
    safeReturn: estimatedBy(method.safeReturn),
    ownersAskForRisk: by.companies.ownersAskForRisk.of(0.063, 2026),
    lendersAskForRisk: estimatedBy(method.lendersAskRisk),
    lostToCrime: estimatedBy(method.gapMedianPeers),
    theftInsured: estimatedBy(method.gapMedianPeers),
    capital: estimatedBy(method.capitalFill),
    borrowed: estimatedBy(method.fillMedian),
    profitTax: by.companies.profitTax.of(0.2, 2026),
    newCapitalTax: by.companies.newCapitalTax.of(0.12057, 2025),
    employersCloseBySize: estimatedBy(method.largeClosingElsewhere),
    staffInClosingBySize: estimatedBy(method.largeClosingElsewhere),
  },

  farms: {
    capitalPerWorker: estimatedBy(method.farmCapital),
    workers: by.farms.workers.of(
      { alone: 0.5753, employees: 0.08096, employers: 0.01722, helping: 0.3265 },
      2025,
      { at: 'EMP_TEMP_SEX_STE_ECO_NB, BA:741, ECO_AGGREGATE_AGR, 2025' },
    ),
  },

  // Households and homes

  households: {
    /** The survey asked what people spend. */
    surveyCounts: 'spending',
    income: by.households.income.of(
      {
        d1: 0.0337,
        d2: 0.0458,
        d3: 0.0552,
        d4: 0.0646,
        d5: 0.0749,
        d6: 0.0868,
        d7: 0.1019,
        d8: 0.1224,
        d9: 0.1542,
        d10: 0.2605,
      },
      2024,
      {
        at: words('PIP pip endpoint, survey SES 2024, welfare_type=consumption; ', {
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
    inequality: by.households.inequality.of(0.3332, 2024, {
      at: 'PIP pip endpoint, survey SES 2024, welfare_type=consumption; gini',
    }),
    wealth: estimatedBy(method.fillMedian),
    spend: by.households.spend.incomeSurveys.of(
      {
        d1: 0.0337,
        d2: 0.0458,
        d3: 0.0552,
        d4: 0.0646,
        d5: 0.0749,
        d6: 0.0868,
        d7: 0.1019,
        d8: 0.1224,
        d9: 0.1542,
        d10: 0.2605,
      },
      2024,
      {
        at: words(
          'PIP pip endpoint, survey SES 2024, welfare_type=consumption; ',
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
    ownTheirHome: measured(
      share(0.789),
      from.nsoCensus2010Tha.at(
        'English part, Housing, section 2, printed p. 50 (Thai text and Table 15, p. 23): about 78.9% own, hire-purchase included',
        2010,
        'Households that own their home, hire-purchase included. Outside municipalities 91.2% own, inside 65.1%; 16.5% of all households rent (28.5% inside municipalities). The censuses show 87.4%, 82.4% and 78.9% owning, falling. The 2020 census was not opened.',
      ),
    ),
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
    povertyLine: by.households.povertyLine.of(1297, 2025, {
      at: 'PIP pip endpoint, year 2025, fill_gaps, column spl: 9.264 international dollars of 2021 a day',
      note: '9.26 a day in international dollars of 2021. The newest survey is of 2024, and the World Bank carries it on to 2025. What one person lives on, after taxes and help from the state; pay is before tax, and one pay often feeds a family.',
    }),
    belowPovertyLine: by.households.belowPovertyLine.of(0.1593, 2025, {
      note: note.belowPovertyLine9,
    }),
    livesAs: by.households.livesAs.of(
      {
        alone: 0.1357,
        couple_children: 0.282,
        couple: 0.1815,
        parent_alone: 0.03521,
        wider: 0.3656,
      },
      2021,
      {
        at: words(
          'GED_TWAP_HHT_NB, BA:741, ',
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
          alone: 0.9433,
          couple_children: 0.9736,
          couple: 0.9674,
          parent_alone: 0.937,
          wider: 0.921,
        },
        women: {
          alone: 0.9046,
          couple_children: 0.7565,
          couple: 0.8232,
          parent_alone: 0.8148,
          wider: 0.7756,
        },
      },
      2021,
      {
        at: words(
          'GED_PEPR_SEX_HHT_CHL_RT, BA:741, ',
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
    online: by.households.online.of(0.9226, 2025),
    electricity: by.households.electricity.of(1, 2024),
  },

  homes: {
    tenure: by.homes.tenure.undataCensusHomes.of({ rent_market: 0.1739 }, 2010),
    taxOfGdp: estimatedBy(method.homeTaxGdp),
  },

  baskets: {
    spending: estimatedBy(method.spendingShareFill),
    byIndustry: estimatedBy(method.spendingRatioFill),
    incomeFrom: estimatedBy(method.fillMedian),
  },

  // Crime

  crime: {
    murders: by.crime.murders.of(4.792, 2011),
    thefts: estimatedBy(method.gapMedianPeers),
  },
});
