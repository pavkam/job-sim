import { countryModel } from '../kit/country';
import { estimatedBy, withRest } from '../kit/estimate';
import { calendarYear, dollars, joined, measured, ofGdp, share, words } from '../kit/number';
import * as method from '../methods';
import { floatingCurrency } from '../money/currency';
import * as note from '../notes';
import * as by from '../series';
import * as from from '../sources';
import * as table from '../tables';
import { normalTaxation } from '../taxation/normal';

export const russianFederation = countryModel({
  name: 'Russian Federation',
  code: 'RUS',
  region: 'Europe and Central Asia',
  incomeLevel: 'High income',

  // Who lives there

  population: {
    size: by.population.size.of(143_513_328, 2025),
    ages: by.population.ages.of(
      { '0_14': 0.1702748466, '15_64': 0.6518072796, '65_plus': 0.1779178738 },
      2025,
    ),
    yearsOfLife: by.population.yearsOfLife.of(73.44, 2024),
    middleAgeOfAdults: by.population.middleAgeOfAdults.of(48.2, 2026),
    yearsLeftAtMiddleAge: by.population.yearsLeftAtMiddleAge.of(29.3, 2026, {
      note: 'At the age of 48.2, if people of each age go on dying as often as now',
    }),
    deathsOfWorkingAge: estimatedBy(method.workingAgeDeathsFromAdultMortality),
    suicides: by.population.suicides.of(21.37, 2021),
    beliefs: by.population.beliefs.of({ christian: 0.195, muslim: 0.125 }, 2006, {
      at: 'The World Factbook, edition of January 2026, central-asia/rs, People and Society: Religions',
      note: 'The Factbook lists: Russian Orthodox 15-20%, Muslim 10-15%, other Christian 2% (2006 est.). We add up the groups it names into seven.',
    }),
    cameFrom: table.population.cameFrom.RUS,
    netMigration: by.population.netMigration.of(0.00219, 2024),
  },

  // Work and pay

  work: {
    force: by.work.force.of(74_148_918, 2025),
    employed: by.work.employed.of(72_565_838, 2025),
    unemployed: by.work.unemployed.of(0.02135, 2025),
    outForAYear: by.work.outForAYear.of(0.186875, 2025, {
      at: 'UNE_TUNE_SEX_AGE_DUR_NB_A; sex=SEX_T; DUR_AGGREGATE_MGE12 / the sum of all durations given; survey BA:120',
      note: note.longTermUnemployedShare4,
    }),
    findWorkInAMonth: estimatedBy(method.jobFindingFromLongTerm),
    takePart: by.work.takePart.of(0.62061, 2025),
    forTheState: estimatedBy(method.fillClusterMedian),
    selfEmployed: by.work.selfEmployed.of(0.076837, 2025),
    informal: by.work.informal.of(0.19226, 2025, {
      at: 'EMP_NIFL_SEX_RT_A; sex=SEX_T; survey BA:120',
    }),
    informalOutsideFarms: by.work.informalOutsideFarms.of(0.17657, 2025, {
      at: 'SDG_0831_SEX_ECO_RT_A; sex=SEX_T; classif1=ECO_SECTOR_NAG; survey BA:120',
    }),
    averagePay: by.work.averagePay.of(9325.728, 2021, {
      at: 'EAR_EMTA_SEX_ECO_CUR_NB_A; ECO_SECTOR_TOTAL; CUR_TYPE_USD; survey DA:122 (monthly average of employees times 12)',
    }),
    readyForAi: by.work.readyForAi.of(0.559, 2023),
    groups: estimatedBy(method.groupSplitOwn),
    payOfGroups: estimatedBy(method.payByGroup),
    payMedian: estimatedBy(method.payFromTenths),
    bestPaidTenthFrom: estimatedBy(method.payFromTenths),
    paySpreadWithin: estimatedBy(method.paySpreadWithin),
    payOfTenths: by.work.payOfTenths.of(
      {
        d1: 0.02183,
        d2: 0.04224,
        d3: 0.05625,
        d4: 0.06803,
        d5: 0.07899,
        d6: 0.09105,
        d7: 0.1051,
        d8: 0.1238,
        d9: 0.1551,
        d10: 0.2576,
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
    bornAbroad: by.work.bornAbroad.of(0.0063, 2024, {
      at: 'ILOSTAT EMP_TEMP_SEX_OCU_CBR_NB_A, 2024, survey BA:120, by skill level (OCU_SKILL_*), OCU_SKILL_TOTAL, CBR_BIR_FOREIGN / CBR_BIR_TOTAL',
    }),
    withoutCitizenship: by.work.withoutCitizenship.of(0.0023, 2025, {
      at: 'ILOSTAT EMP_TEMP_SEX_OCU_CCT_NB_A, 2025, survey BA:120, OCU_ISCO08_TOTAL, CCT_CIT_NONCIT / CCT_CIT_TOTAL',
    }),
    bornAbroadByGroup: estimatedBy(method.migrantsByGroup),
    withoutCitizenshipByGroup: estimatedBy(method.migrantsByGroup),
    ageWithoutCitizenship: estimatedBy(method.noncitizenAge),
    lowestPay: estimatedBy(method.minimumFromAverage),
    fullTimeHours: estimatedBy(method.fullTimeHoursByBands),
    agreementsCover: by.work.agreementsCover.ilostatAgreements.of(0.285, 2019, {
      at: 'ILR_CBCT_NOC_RT_A (XX:8298), 2019',
    }),
    payWhereTheyCameFrom: estimatedBy(method.migrantsHome),
    workWhereTheyCameFrom: estimatedBy(method.migrantsHome),
  },

  jobs: {
    workers: withRest(
      by.jobs.workers.of({ doctors: 0.010159 }, 2022),
      estimatedBy(method.occupationSplitOwn, method.detailPublishedNurses, method.detailSplitUs),
    ),
    pay: estimatedBy(method.payByOccupationUsSpread, method.healthPayRelation),
    hours: withRest(table.jobs.hours.RUS, estimatedBy(method.hoursFill, method.hoursOfGroup)),
    byIsco: by.jobs.byIsco.of(
      {
        '1': 3_429_701,
        '2': 20_480_132,
        '3': 10_787_135,
        '4': 2_622_832,
        '5': 11_084_099,
        '7': 9_101_072,
        '8': 8_783_999,
        '96': 6_276_868,
      },
      2025,
    ),
    informalByIsco: by.jobs.informalByIsco.of(
      {
        '1': 0.0557,
        '2': 0.0412,
        '3': 0.088,
        '4': 0.0684,
        '5': 0.2718,
        '6': 0.3037,
        '7': 0.1753,
        '8': 0.1623,
        '9': 0.1877,
      },
      2025,
      {
        at: 'EES_TEES_SEX_IFL_OCU_NB_A, RUS, BA:120, both sexes, informal over all, ISCO-08 major groups',
      },
    ),
    byIsic: table.jobs.byIsic.RUS,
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
    benefitReaches: by.jobLoss.benefitReaches.of(0.827, 2017, {
      note: 'ILO also has 2021 (61.9%), a pandemic year, not used',
    }),
    assistance: by.jobLoss.assistance.of(0.11, 2018),
    assistanceReaches: estimatedBy(method.assistanceCoverage),
    haveARight: estimatedBy(method.benefitRightAfterJobLoss),
    benefitSteps: withRest(
      measured(
        share({ m7: 0 }),
        from.benefitLawRus.at(
          '"в первые три месяца — 75 процентов от его размера; еще три месяца — 60 процентов"; "максимальная — 12 792 рубля"; "5000 рублей в месяц"',
          2023,
          'The paper of the Russian parliament. The limits of June 2023 decide, not the shares. Set against average pay of 2021, the newest at the ILO, so rather too high. The same at five years',
        ),
        method.benefitLaws,
      ),
      estimatedBy(method.benefitLaws),
    ),
    notice: by.jobLoss.notice.of({ y1: 2, y5: 2, y10: 2 }, 2019, {
      at: words(
        'Panel 2003-2019, EW2020, Russian Federation Moscow, Notice period for redundancy dismissal, ',
        { y1: '1 year', y5: '5 years', y10: '10 years' },
        ' of tenure: 8.67 weeks',
      ),
    }),
    severance: by.jobLoss.severance.of({ y1: 2, y5: 2, y10: 2 }, 2019, {
      at: words(
        'Panel 2003-2019, EW2020, Russian Federation Moscow, Severance pay for redundancy dismissal, ',
        { y1: '1 year', y5: '5 years', y10: '10 years' },
        ' of tenure: 8.67 weeks',
      ),
    }),
    temporary: by.jobLoss.temporary.oecdTemporary.of(0.0745, 2020),
    temporaryByGroup: estimatedBy(method.temporaryFill),
    temporaryLasts: estimatedBy(method.fillMedian),
    shortTimeMonths: estimatedBy(method.lawNotRead),
  },

  leavingWork: {
    pensionAge: estimatedBy(method.pensionAgeFill),
    pension: estimatedBy(method.fillMedian),
    pensionReaches: by.leavingWork.pensionReaches.of(1, 2022),
    disabilityReaches: by.leavingWork.disabilityReaches.of(0.959, 2022),
    retireEarly: estimatedBy(method.earlyExitAgeMix),
    retireEarlyYears: estimatedBy(method.earlyExitYears),
    leaveIll: estimatedBy(method.earlyExitAgeMix),
    leaveIllYears: estimatedBy(method.earlyExitYears),
  },

  // The state

  state: {
    income: by.state.income.imfWorld.of(0.254881, 2025, {
      at: 'IMF WoRLD, sector S13, 2024: taxes G11 + social security contributions G121, 25.52% of GDP; over IMF WoRLD revenue G1 2024 (35.31% of GDP): 72.3% of the state income; times the state income of the WEO, 35.27% of GDP (2025)',
      note: note.taxRevenue3,
    }),
    spends: by.state.spends.imfOutlook.of(0.39142142, 2025),
    onWelfare: by.state.onWelfare.of(0.141033, 2020),
    onUnemployment: by.state.onUnemployment.imfStateBooks.of(0, 2020, {
      note: 'The country itself reports 0 to the IMF, although 62% of the unemployed get benefits there. The money is probably booked under another heading, so read this as not shown separately',
    }),
    onHealth: by.state.onHealth.of(0.0493410778, 2023),
    onPolice: by.state.onPolice.of(0.0101015, 2020),
    onPrisons: by.state.onPrisons.of(0.00196435, 2020),
    balance: by.state.balance.imfOutlook.of(-0.03870119, 2025),
    debt: by.state.debt.imfOutlook.of(0.1658712, 2025),
    interestPaid: by.state.interestPaid.worldBank.of(0.043365, 2020, {
      note: "Interest paid by the central government, 0.8% of GDP over all gross debt. Taken because it is higher than the IMF's bill after interest received (1.34% in 2025), which hides what debt costs where the state earns interest itself. What regions and towns pay is not in it",
    }),
    yearsUntilRepaid: by.state.yearsUntilRepaid.of(8, 2026),
    trusted: estimatedBy(method.gapMedianPeers),
    fund: measured(
      ofGdp(0.05461),
      from.rusNwf.at(
        'row 2, volume at the end of the period, last month and billion roubles: "2026-11 12889.05"',
        2026,
        'National Wealth Fund. Roubles, end of November 2026, over the GDP that the IMF expects for 2026. Of it 9,405 billion is lent or invested, most of it in roubles, and the rest is yuan and gold at the central bank.',
      ),
      method.swfShareGdp,
    ),
    assetsAbroad: by.state.assetsAbroad.of(0.00127, 2025, {
      at: 'IMF IIP, assets, RUS, 2025: P_F3_S13_MV + P_F5_S13_MV',
      note: 'End of 2025. bonds 3.3, shares 0.0 billion dollars. Not reported: loans and deposits, so the whole may be larger. A fund that the country counts outside the state is not in it, nor are the reserves of the central bank.',
    }),
    stateOwesTo: estimatedBy(method.debtHoldersFill),
    invests: by.state.invests.oecdGovernmentAccounts.of(0.04514, 2019),
    stateOwesIn: by.state.stateOwesIn.wbPublicDebtCurrency.of(
      { other: 0.28209, own: 0.71791 },
      2021,
      {
        at: 'Quarterly Public Sector Debt, DP.DOD.DECN.CR.CG.CD and DP.DOD.DECF.CR.CG.CD, 2021Q3',
        note: words(
          '',
          { other: 'All foreign money together: the source does not split it. Debt', own: 'Debt' },
          ' of the central government only.',
        ),
      },
    ),
    budgetRule: by.state.budgetRule.imfFiscalRulesWb.of({ unread: 1 }, 2021, {
      at: 'LU_Fiscal_Rules_Thru_2022.dta, russia, 2021',
      note: note.budgetRuleState5,
    }),
    fundTakesIn: measured(
      share({ above_price: 1 }),
      from.rusRule2026.at(
        'Text: "above which excess revenues are saved"',
        2026,
        'The price is 59 dollars a barrel in 2026.',
      ),
      method.fundRule,
    ),
    fundGivesOut: measured(
      share({ shortfall: 1 }),
      from.rusRule2026.at(
        'Text: "below which reserves are used to cover budget shortfalls"',
        2026,
        'All that is missing below that price, as long as the part of the fund that can be sold lasts.',
      ),
      method.fundRule,
    ),
  },

  taxation: normalTaxation.adjusted({
    brings: by.taxation.brings.imfWorld.of(
      {
        other: 0.00843355,
        consumption: 0.0818178,
        income: 0.0415801,
        profit: 0.0399806,
        property: 0.00915147,
        social: 0.0635765,
        trade: 0.0103409,
      },
      2025,
      {
        at: words(
          'IMF WoRLD, sector S13, 2024: taxes G11 + social security contributions G121, 25.52% of GDP; this kind is ',
          {
            other: '3.3%',
            consumption: '32.1%',
            income: '16.3%',
            profit: '15.7%',
            property: '3.6%',
            social: '24.9%',
            trade: '4.1%',
          },
          ' of the taxes, applied to tax_revenue',
        ),
      },
    ),
  }),

  // Money and banks

  currency: floatingCurrency({
    name: 'Russian ruble',
    bank: {
      rate: by.currency.rate.policyRates.of(0.14, 2026, {
        at: 'BIS WS_CBPOL, monthly, end of period, 2026-11, RU Russia',
      }),
      target: measured(
        share(0.04),
        from.cbTargetRus.at(
          'Central bank page: "The Bank of Russia maintains inflation close to the target of 4%"',
          2026,
          'CPI against the same month a year earlier.',
        ),
      ),
    },
    seen: from.imfAr2026.at(
      'Appendix II.9, pp. 19-23: Russia, row "Free floating", column "Inflation-targeting framework"',
      2026,
      note.monetaryRegime,
    ),
  }),

  money: {
    arrangement: by.money.arrangement.of({ free: 1 }, 2026, {
      at: 'Appendix II.9, pp. 19-23: Russia, row "Free floating", column "Inflation-targeting framework"',
    }),
    loansFollowTheRate: estimatedBy(method.loanRateFollows),
    inflationThisYear: by.money.inflationThisYear.of(0.06066, 2026, {
      note: 'From December to December: 6.4%',
    }),
    targetSince: measured(
      calendarYear(2013),
      from.aimCbr.at(
        '"Last year, the Guidelines for the Single State Monetary Policy set the inflation target of 5.0% for 2014"',
        2013,
        'Said in September 2014 of the guidelines of the year before',
      ),
    ),
  },

  banks: {
    paysTimeSavers: by.banks.paysTimeSavers.wbDepositRate.of(0.146, 2024),
    paysTimeSaversFollowsTheRate: estimatedBy(method.bankSavingsFollow),
    capital: by.banks.capital.of(0.0808, 2023),
    capitalForRisk: by.banks.capitalForRisk.of(0.1247, 2020),
    badLoans: by.banks.badLoans.of(0.0450692607, 2023),
    officeLoans: estimatedBy(method.officeLoansFromBankCredit),
    officesEmpty: estimatedBy(method.officeVacancyNatural),
    countryOwesBanksAbroad: by.banks.countryOwesBanksAbroad.of(29_360_000_000, 2025, {
      at: 'WS_LBS_D_PUB, 2025-Q4, stocks, claims, loans and deposits (G), all reporting countries (5A), counterparty RU',
    }),
    countryOwesAbroadWithinAYear: by.banks.countryOwesAbroadWithinAYear.wbQeds.of(0.052, 2025),
  },

  // Trade, and what is owned abroad

  abroad: {
    inWhatHouseholdsBuy: by.abroad.inWhatHouseholdsBuy.figaro.of(0.1366, 2024, {
      at: 'FIGARO naio_10_fcp_ii4, 2024, c_dest RU, column P3_S14 (households), with the imports of every industry for the content of home-made products',
      note: 'Of what households buy, 7.4% is imported as it is or bought abroad and 6.3% is the imported part of things made at home. At basic prices, without taxes on products.',
    }),
    fuel: by.abroad.fuel.of(0.1153, 2021, {
      note: 'Exports of fuel 11.7% of GDP, imports 0.1%. Positive: the country loses when the price falls.',
    }),
    metals: by.abroad.metals.of(0.0152, 2021, {
      note: 'Exports of ores and metals 2.0% of GDP, imports 0.5%. Positive: the country loses when the price falls.',
    }),
    food: by.abroad.food.of(-0.0001, 2021, {
      note: 'Exports of food 1.8% of GDP, imports 1.8%. Positive: the country loses when the price falls.',
    }),
    visitorsSpend: by.abroad.visitorsSpend.of(0.00349652, 2025),
    travellersSpend: by.abroad.travellersSpend.of(0.0192239, 2025),
    sentHome: by.abroad.sentHome.of(0.00062919, 2025),
    sentAway: by.abroad.sentAway.of(0.00346405, 2025),
    exportsBilledIn: by.abroad.exportsBilledIn.of(
      { other: 0.2969, EUR: 0.08586, own: 0.3881, USD: 0.2291 },
      2023,
      { note: 'Trade in goods. The Chinese yuan has 26%, inside other.' },
    ),
    importsBilledIn: by.abroad.importsBilledIn.of(
      { other: 0.3708, EUR: 0.1623, own: 0.2992, USD: 0.1677 },
      2023,
      { note: 'Trade in goods. The Chinese yuan has 32%, inside other.' },
    ),
    soldAtWorldPrice: by.abroad.soldAtWorldPrice.of(
      { food: 0.0607, fuel: 0.4029, metals: 0.0653 },
      2021,
      {
        at: words(
          'World Bank ',
          { food: 'TX.VAL.FOOD.ZS.UN', fuel: 'TX.VAL.FUEL.ZS.UN', metals: 'TX.VAL.MMTL.ZS.UN' },
          ' x TX.VAL.MRCH.CD.WT / BX.GSR.GNFS.CD, mean of 2019, 2020, 2021',
        ),
      },
    ),
    boughtAtWorldPrice: by.abroad.boughtAtWorldPrice.of(
      { food: 0.0887, fuel: 0.0059, metals: 0.0229 },
      2021,
      {
        at: words(
          'World Bank ',
          { food: 'TM.VAL.FOOD.ZS.UN', fuel: 'TM.VAL.FUEL.ZS.UN', metals: 'TM.VAL.MMTL.ZS.UN' },
          ' x TM.VAL.MRCH.CD.WT / BM.GSR.GNFS.CD, mean of 2019, 2020, 2021',
        ),
      },
    ),
    countryOwnsAbroad: by.abroad.countryOwnsAbroad.imfIipKinds.of(
      {
        all: 0.6869,
        bonds: 0.008105,
        derivatives: 0.0000314,
        direct: 0.1074,
        loans: 0.2654,
        reserves: 0.2935,
        shares: 0.01244,
      },
      2025,
    ),
    countryOwesAbroad: by.abroad.countryOwesAbroad.of(
      {
        all: 0.2605,
        bonds: 0.009441,
        derivatives: 0.00002081,
        direct: 0.1163,
        loans: 0.08942,
        shares: 0.04527,
      },
      2025,
    ),
    earns: by.abroad.earns.of({ all: 0.009247, direct: 0.003132, loans: 0.005808 }, 2025, {
      at: words(
        'IMF BOP, RUS, CD_T, ',
        { all: '_T_F_D4P,', direct: 'D_F_D4P,', loans: 'O_F_D4P,' },
        ' US dollars, 2025',
      ),
    }),
    pays: by.abroad.pays.of({ all: 0.0133, direct: 0.006962, loans: 0.001983 }, 2025, {
      at: words(
        'IMF BOP, RUS, DB_T, ',
        { all: '_T_F_D4P,', direct: 'D_F_D4P,', loans: 'O_F_D4P,' },
        ' US dollars, 2025',
      ),
      note: { all: 'The kinds given leave 0.4% of GDP without a name.', rest: '' },
    }),
    rateOfOtherBanks: estimatedBy(method.policyRateAbroad),
    sellsMachines: by.abroad.sellsMachines.of(0.003116, 2023, {
      at: 'naio_10_fcp_ii4; c_orig=RU; all c_dest but its own; ind_ava=J62_63+C26+C28; all ind_use; 2023',
    }),
    countryDebtAbroadIn: by.abroad.countryDebtAbroadIn.of(
      { other: 0.09203, EUR: 0.2039, own: 0.2694, USD: 0.4346 },
      2021,
    ),
    countryOwnsAbroadIn: estimatedBy(method.currencySharesFilled),
    countryOwesAbroadIn: estimatedBy(method.currencySharesFilled),
    agreements: by.abroad.agreements.wtoRta.of(
      {
        cis_free_trade: 2012,
        eaeu_iran: 2025,
        eaeu_serbia: 2021,
        eaeu_vietnam: 2016,
        eaeu: 2015,
        georgia_russia: 1994,
        russia_azerbaijan: 1993,
        russia_serbia: 2006,
        russia_turkmenistan: 1993,
        russia_uzbekistan: 1993,
      },
      2026,
      {
        at: words(
          'Export of all agreements, sheet 1, RTA ID ',
          {
            cis_free_trade: '762,',
            eaeu_iran: '1316,',
            eaeu_serbia: '1149,',
            eaeu_vietnam: '973,',
            eaeu: '909,',
            georgia_russia: '85,',
            russia_azerbaijan: '830,',
            russia_serbia: '858,',
            russia_turkmenistan: '862,',
            russia_uzbekistan: '861,',
          },
          ' columns Current signatories, Type and Entry into Force',
        ),
        note: {
          cis_free_trade:
            'Treaty on a Free Trade Area between members of the Commonwealth of Independent States (CIS): free trade in goods.',
          eaeu_iran: 'EAEU - Iran: free trade in goods.',
          eaeu_serbia: 'EAEU - Serbia: free trade in goods.',
          eaeu_vietnam: 'EAEU - Viet Nam: free trade in goods.',
          eaeu: 'Eurasian Economic Union (EAEU): a customs union.',
          georgia_russia: 'Georgia - Russian Federation: free trade in goods.',
          russia_azerbaijan: 'Russian Federation - Azerbaijan: free trade in goods.',
          russia_serbia: 'Russian Federation - Serbia: free trade in goods.',
          russia_turkmenistan: 'Russian Federation - Turkmenistan: free trade in goods.',
          russia_uzbekistan: 'Russian Federation - Uzbekistan: free trade in goods.',
        },
      },
    ),
  },

  links: {
    sellsTo: table.links.sellsTo.RUS,
    holdsStateBondsOf: measured(
      dollars({ other: 29_000_000 }),
      from.usTicHolders.at(
        'Sum of 1 smaller pairs of the same source',
        2025,
        'All partners each below 0.1% of the GDP of RUS, 1 of them, added up.',
      ),
      method.pairsFloor,
    ),
    ownsCompaniesIn: table.links.ownsCompaniesIn.RUS,
  },

  // What the country makes

  economy: {
    gdp: by.economy.gdp.worldBank.of(2_561_310_169_000, 2025),
    gdpAtHomePrices: by.economy.gdpAtHomePrices.of(7_235_550_376_000, 2025),
    growth: by.economy.growth.of(0.01001176569, 2025),
    usualGrowth: by.economy.usualGrowth.of(0.01, 2031, {
      note: 'Middle of the last three years of the forecast: 1.0, 1.0, 1.0%',
    }),
    usualRiseOfPrices: by.economy.usualRiseOfPrices.of(0.03477, 2031, {
      note: 'Middle of the last three years of the forecast: 2.7, 3.5, 3.8%',
    }),
    inflation: by.economy.inflation.of(0.08719869394, 2025),
    inflationExpected: by.economy.inflationExpected.of(0.0446666, 2031, {
      note: 'Yearly projections: 2026 6.1%, 2027 4.8%, 2028 4.0%, 2029 4.0%, 2030 4.0%, 2031 4.0%',
    }),
    inflationByYear: joined(
      by.economy.inflationByYear.of({ '2026': 0.060664 }, 2026, {
        note: note.inflationExpectedByYear,
      }),
      by.economy.inflationByYear.of({ '2027': 0.047503 }, 2027),
      by.economy.inflationByYear.of({ '2028': 0.04 }, 2028),
      by.economy.inflationByYear.of({ '2029': 0.04 }, 2029),
      by.economy.inflationByYear.of({ '2030': 0.04 }, 2030),
      by.economy.inflationByYear.of({ '2031': 0.04 }, 2031),
    ),
    householdsBuy: by.economy.householdsBuy.worldBank.of(0.5126490027, 2025),
    investment: by.economy.investment.worldBank.of(0.230895938, 2025),
    stateBuys: by.economy.stateBuys.worldBank.of(0.1910076753, 2025),
    exports: by.economy.exports.worldBank.of(0.1820307743, 2025),
    imports: by.economy.imports.worldBank.of(0.1550697344, 2025),
    goesToWorkers: by.economy.goesToWorkers.of(0.48307, 2025),
    capitalPerGdp: by.economy.capitalPerGdp.of(7.0507, 2023),
    wearOfCapital: by.economy.wearOfCapital.of(0.0367, 2023),
    wearsOutWithoutHomes: estimatedBy(method.wearWithoutHomes),
    homes: estimatedBy(method.banksFill),
    wearOfHomes: estimatedBy(method.banksFill),
    resourceRents: by.economy.resourceRents.of(0.1851, 2021),
    slumpsLast: estimatedBy(method.slumpMonths),
    miningIsFuel: by.economy.miningIsFuel.of(0.903, 2024),
    miningIsTheStates: estimatedBy(method.miningStateShare),
  },

  industries: {
    valueAdded: withRest(
      measured(
        ofGdp({
          agri: 0.037002,
          construction: 0.051116,
          info_comms: 0.025026,
          real_estate: 0.094095,
        }),
        from.oecdNamain10.at(
          words(
            'OECD DF_TABLE1_OUTPUT (T0101), value added of ISIC group ',
            { agri: 'A,', construction: 'F,', info_comms: 'J,', real_estate: 'L,' },
            ' current prices, divided by GDP',
          ),
          2020,
          {
            real_estate:
              'Includes imputed rent: the rent owners are taken to pay themselves for their own homes is counted as output of real estate (see CSO Ireland, National Accounts Explained: Imputed Rent, https://www.cso.ie/en/interactivezone/statisticsexplained/nationalaccountsexplained/imputedrent/)',
            rest: '',
          },
        ),
      ),
      estimatedBy(method.sectorUn, method.foodFactories, method.sectorSplit),
    ),
    paysEmployees: estimatedBy(method.fillMedian),
    workForThemselves: withRest(
      joined(
        by.industries.workForThemselves.ilostatStatusKind.of(
          {
            agri: 0.297,
            mining: 0.002448,
            utilities: 0.005669,
            construction: 0.1087,
            info_comms: 0.0509,
            real_estate: 0.05014,
            admin_support: 0.04074,
            education: 0.01467,
            arts_sport: 0.03998,
          },
          2025,
          {
            at: words(
              'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 ',
              {
                agri: 'A,',
                mining: 'B,',
                utilities: 'D E,',
                construction: 'F,',
                info_comms: 'J,',
                real_estate: 'L,',
                admin_support: 'N,',
                education: 'P,',
                arts_sport: 'R,',
              },
              ' 2025',
            ),
          },
        ),
        by.industries.workForThemselves.ilostatStatusKindStatusByRest.of(
          { public_admin: 0, personal_household: 0.4227 },
          2025,
          {
            at: words(
              'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 ',
              { public_admin: 'O,', personal_household: 'S T,' },
              ' 2025',
            ),
          },
        ),
      ),
      estimatedBy(method.kindPayGroup),
    ),
    workers: estimatedBy(method.sectorSplitCluster, method.timSplit),
    buysFrom: table.industries.buysFrom.RUS,
    soldToHouseholds: table.industries.soldToHouseholds.RUS,
    soldToTheState: table.industries.soldToTheState.RUS,
    soldAsInvestment: table.industries.soldAsInvestment.RUS,
    soldAbroad: table.industries.soldAbroad.RUS,
    groups: estimatedBy(method.groupBySectorCluster),
    buildsFor: estimatedBy(method.constructionShareFill),
    capital: estimatedBy(method.capitalFill),
    householdsBuy: table.industries.householdsBuy.RUS,
    householdsBuyAbroad: table.industries.householdsBuyAbroad.RUS,
  },

  companies: {
    debt: by.companies.debt.of(0.7652, 2024),
    bankLoans: estimatedBy(method.bankLoansCompaniesCredit),
    bankLoansWithMovingRate: measured(
      share(0.667),
      from.cbrStability20261.at(
        'Page 3: two thirds of the loans of companies were made at a floating rate',
        2026,
        'The central bank gives no decimals. It writes that a lower key rate therefore cuts what companies pay without anything else being done',
      ),
    ),
    bankLoansOfSmall: by.companies.bankLoansOfSmall.of(0.156, 2020),
    loanRate: by.companies.loanRate.wbLendingRate.of(0.1709, 2024),
    cash: estimatedBy(method.banksFill),
    profitsOwnedAbroad: estimatedBy(method.profitOwnedAbroadIncome),
    profitsFromAbroad: estimatedBy(method.profitReceivedAbroadIncome),
    machinesFromAbroad: by.companies.machinesFromAbroad.of(0.5261, 2023, {
      at: 'naio_10_fcp_ii4; c_dest=RU; ind_ava=J62_63+C26+C28; all ind_use; 2023',
      note: 'Imported over all use of software and computer services, computers and electronics, and machinery (J62_63 0.16, C26 0.69, C28 0.62)',
    }),
    marketValue: by.companies.marketValue.of(0.317887, 2023),
    pricePerProfit: estimatedBy(method.fillMedian),
    safeReturn: estimatedBy(method.safeReturn),
    ownersAskForRisk: by.companies.ownersAskForRisk.of(0.0813, 2026, {
      at: 'Damodaran, Country Default Spreads and Risk Premiums, January 5, 2026, column Equity Risk Premium, row Russia',
    }),
    lendersAskForRisk: estimatedBy(method.lendersAskRisk),
    lostToCrime: estimatedBy(method.gapMedianPeers),
    theftInsured: estimatedBy(method.gapMedianPeers),
    capital: estimatedBy(method.capitalFill),
    borrowed: estimatedBy(method.fillMedian),
    profitTax: estimatedBy(method.fillMedian),
    newCapitalTax: estimatedBy(method.newCapitalTaxFill),
    employersCloseBySize: estimatedBy(method.largeClosingElsewhere),
    staffInClosingBySize: estimatedBy(method.largeClosingElsewhere),
  },

  farms: {
    capitalPerWorker: estimatedBy(method.farmCapital),
    workers: by.farms.workers.of(
      { alone: 0.2611, employees: 0.703, employers: 0.01893, helping: 0.0169 },
      2025,
      { at: 'EMP_TEMP_SEX_STE_ECO_NB, BA:120, ECO_AGGREGATE_AGR, 2025' },
    ),
  },

  // Households and homes

  households: {
    income: by.households.income.of(
      {
        d1: 0.0313,
        d2: 0.0454,
        d3: 0.0554,
        d4: 0.0658,
        d5: 0.0764,
        d6: 0.0883,
        d7: 0.1032,
        d8: 0.1243,
        d9: 0.159,
        d10: 0.251,
      },
      2023,
      {
        at: words('PIP pip endpoint, survey VNDN 2023, welfare_type=income; ', {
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
    inequality: by.households.inequality.of(0.3301, 2023, {
      at: 'PIP pip endpoint, survey VNDN 2023, welfare_type=income; gini',
      note: note.gini3,
    }),
    wealth: estimatedBy(method.fillMedian),
    spend: estimatedBy(method.fillMedian),
    save: estimatedBy(method.fillMedian),
    payTaxes: estimatedBy(method.taxProgressivity),
    savingsLast: estimatedBy(method.gapMedianPeers),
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
    homes: estimatedBy(method.tenantsFilled),
    tenantsMove: estimatedBy(method.tenantsMovedFilled),
    runningRents: estimatedBy(method.rentRuleFilled),
    povertyLine: by.households.povertyLine.of(3066, 2025, {
      at: 'PIP pip endpoint, year 2025, fill_gaps, column spl: 19.223 international dollars of 2021 a day',
      note: '19.22 a day in international dollars of 2021. The newest survey is of 2023, and the World Bank carries it on to 2025. What one person lives on, after taxes and help from the state; pay is before tax, and one pay often feeds a family.',
    }),
    belowPovertyLine: by.households.belowPovertyLine.of(0.1358, 2025),
    otherEarner: estimatedBy(method.otherEarnerFilled),
    online: by.households.online.of(0.9557, 2025),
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
    murders: by.crime.murders.of(6.765, 2021),
    thefts: estimatedBy(method.gapMedianPeers),
  },
});
