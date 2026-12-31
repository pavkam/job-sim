import { countryModel } from '../kit/country';
import { estimatedBy } from '../kit/estimate';
import { calendarYear, joined, measured, ofGdp, ratio, share, words } from '../kit/number';
import * as method from '../methods';
import { floatingCurrency } from '../money/currency';
import * as note from '../notes';
import * as by from '../series';
import * as from from '../sources';
import * as table from '../tables';
import { normalTaxation } from '../taxation/normal';

export const kazakhstan = countryModel({
  name: 'Kazakhstan',
  code: 'KAZ',
  region: 'Europe and Central Asia',
  incomeLevel: 'Upper-middle income',

  // Who lives there

  population: {
    size: by.population.size.of(20_843_754, 2025),
    ages: by.population.ages.of(
      { '0_14': 0.2913739461, '15_64': 0.6185990389, '65_plus': 0.09002701505 },
      2025,
    ),
    births: by.population.births.of(0.019521, 2024),
    boysPerGirl: by.population.boysPerGirl.of(1.064, 2024),
    girlsLostInFirstYear: by.population.girlsLostInFirstYear.of(0.0065, 2024),
    boysLostInFirstYear: by.population.boysLostInFirstYear.of(0.0083, 2024),
    yearsOfLife: by.population.yearsOfLife.of(74.531, 2024),
    middleAgeOfAdults: by.population.middleAgeOfAdults.of(42.5, 2026),
    yearsLeftAtMiddleAge: by.population.yearsLeftAtMiddleAge.of(34.9, 2026, {
      note: 'At the age of 42.5, if people of each age go on dying as often as now',
    }),
    deathsOfWorkingAge: estimatedBy(method.workingAgeDeathsFromAdultMortality),
    suicides: by.population.suicides.of(14.6, 2021),
    beliefs: by.population.beliefs.of(
      { other: 0.134, buddhist: 0.001, christian: 0.172, muslim: 0.693 },
      2021,
      {
        at: 'The World Factbook, edition of January 2026, central-asia/kz, People and Society: Religions',
        note: 'The Factbook lists: Muslim 69.3%, Christian 17.2% (Orthodox 17%, other 0.2%), Buddhism 0.1%, other 0.1%, non-believers 2.3%, unspecified 11% (2021 est.). We add up the groups it names into seven.',
      },
    ),
    cameFrom: table.population.cameFrom.KAZ,
    netMigration: by.population.netMigration.of(0.00021, 2024),
  },

  // Work and pay

  work: {
    force: by.work.force.of(10_009_919, 2025),
    employed: by.work.employed.of(9_523_855, 2025),
    unemployed: by.work.unemployed.of(0.048558, 2025),
    outForAYear: by.work.outForAYear.of(0.257883, 2022, {
      at: 'UNE_TUNE_SEX_AGE_DUR_NB_A; sex=SEX_T; DUR_AGGREGATE_MGE12 / the sum of all durations given; survey BA:632',
      note: 'Unemployed for 12 months or more, divided by all unemployed whose duration is known, national labour-force survey. The duration is unknown for 33% of them.',
    }),
    findWorkInAMonth: estimatedBy(method.jobFindingFromLongTerm),
    takePart: by.work.takePart.of(0.6777, 2025),
    forTheState: estimatedBy(method.fillClusterMedian),
    selfEmployed: by.work.selfEmployed.of(0.233013, 2025),
    informal: estimatedBy(method.fillClusterMedian),
    averagePay: by.work.averagePay.of(8080.584, 2022, {
      at: 'EAR_EMTA_SEX_ECO_CUR_NB_A; ECO_SECTOR_TOTAL; CUR_TYPE_USD; survey FK:613 (monthly average of employees times 12)',
    }),
    readyForAi: by.work.readyForAi.of(0.552, 2023),
    groups: estimatedBy(method.groupSplitCluster),
    payOfGroups: estimatedBy(method.payByGroup),
    payMedian: estimatedBy(method.payFromTenths),
    bestPaidTenthFrom: estimatedBy(method.payFromTenths),
    paySpreadWithin: estimatedBy(method.paySpreadWithin),
    payOfTenths: by.work.payOfTenths.of(
      {
        d1: 0.02128,
        d2: 0.04067,
        d3: 0.05396,
        d4: 0.06509,
        d5: 0.0757,
        d6: 0.08741,
        d7: 0.1009,
        d8: 0.1196,
        d9: 0.152,
        d10: 0.2834,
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
    withoutCitizenship: estimatedBy(method.migrantsFill),
    bornAbroadByGroup: estimatedBy(method.migrantsFill),
    withoutCitizenshipByGroup: estimatedBy(method.migrantsFill),
    ageWithoutCitizenship: estimatedBy(method.noncitizenAge),
    lowestPay: estimatedBy(method.minimumFromAverage),
    fullTimeHours: estimatedBy(method.fullTimeHoursByBands),
    agreementsCover: by.work.agreementsCover.ilostatAgreements.of(0.747, 2012, {
      at: 'ILR_CBCT_NOC_RT_A (BA:632), 2012',
    }),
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
    hours: estimatedBy(method.hoursOfGroup),
    byIsco: by.jobs.byIsco.of(
      {
        '1': 519_108,
        '2': 1_703_568,
        '3': 1_116_440,
        '4': 385_064,
        '5': 1_548_775,
        '7': 894_943,
        '8': 608_505,
        '96': 2_747_453,
      },
      2025,
    ),
    byIsic: table.jobs.byIsic.KAZ,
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
    benefitReaches: by.jobLoss.benefitReaches.of(0.232, 2022, { note: '' }),
    assistance: estimatedBy(method.assistancePoorestPeers),
    assistanceReaches: estimatedBy(method.assistanceCoverage),
    notice: by.jobLoss.notice.of({ y1: 1, y5: 1, y10: 1 }, 2019),
    severance: by.jobLoss.severance.of({ y1: 1, y5: 1, y10: 1 }, 2019, {
      at: words(
        'Panel 2003-2019, EW2020, Kazakhstan, Severance pay for redundancy dismissal, ',
        { y1: '1 year', y5: '5 years', y10: '10 years' },
        ' of tenure: 4.33 weeks',
      ),
    }),
    temporary: estimatedBy(method.fillMedian),
    temporaryLasts: estimatedBy(method.fillMedian),
    shortTimeMonths: estimatedBy(method.lawNotRead),
  },

  leavingWork: {
    pensionAge: estimatedBy(method.pensionAgeFill),
    pension: estimatedBy(method.fillMedian),
    pensionReaches: by.leavingWork.pensionReaches.of(0.957, 2023),
    disabilityReaches: by.leavingWork.disabilityReaches.of(1, 2022),
    retireEarly: estimatedBy(method.earlyExitAgeMix),
    retireEarlyYears: estimatedBy(method.earlyExitYears),
    leaveIll: estimatedBy(method.earlyExitAgeMix),
    leaveIllYears: estimatedBy(method.earlyExitYears),
  },

  // The state

  state: {
    income: by.state.income.oecdTaxes.of(0.169496, 2025, {
      at: 'OECD Global Revenue Statistics (DF_RSGLOBAL), sector S13, 2024, 17.47% of GDP; over IMF WoRLD revenue G1 2024 (19.09% of GDP): 91.6% of the state income; times the state income of the WEO, 18.51% of GDP (2025)',
    }),
    spends: by.state.spends.imfOutlookModelled.of(0.21592249, 2025),
    onWelfare: by.state.onWelfare.of(0.055185, 2023),
    onUnemployment: by.state.onUnemployment.imfStateBooks.of(0.00421187, 2023),
    onHealth: by.state.onHealth.of(0.0247987461, 2023),
    onPolice: by.state.onPolice.of(0.0073357, 2023),
    onPrisons: by.state.onPrisons.of(0.000662719, 2023),
    balance: by.state.balance.imfOutlookModelled.of(-0.03079328, 2025),
    debt: by.state.debt.imfOutlookModelled.of(0.24273849, 2025),
    debtHeldAbroad: by.state.debtHeldAbroad.wbQpsd.of(0.226817, 2026, {
      at: 'World Bank Quarterly Public Sector Debt, DP.DOD.DECX.CR.CG.CD / (DP.DOD.DECX.CR.CG.CD + DP.DOD.DECD.CR.CG.CD), central government, 2026Q2',
      note: note.publicDebtHeldAbroad2,
    }),
    interestPaid: by.state.interestPaid.worldBank.of(0.06587, 2023, {
      note: "Interest paid by the central government, 1.5% of GDP over all gross debt. Taken because it is higher than the IMF's bill after interest received (3.95% in 2025), which hides what debt costs where the state earns interest itself. What regions and towns pay is not in it",
    }),
    yearsUntilRepaid: by.state.yearsUntilRepaid.of(5.3, 2026),
    trusted: estimatedBy(method.gapMedianPeers),
    fund: measured(
      ofGdp(0.1681),
      from.nbkNationalFund.at(
        'National Bank of Kazakhstan, 10 November 2026: "USD 66.9 billion in assets of the National Fund", end of October 2026',
        2026,
        "National Fund of the Republic of Kazakhstan: 66.9 billion US dollars against a GDP of 398. End of October 2026 over the IMF's GDP for 2026, an estimate of the IMF.",
      ),
      method.swfShareGdp,
    ),
    fundAbroad: estimatedBy(method.fundAbroadRead),
    assetsAbroad: by.state.assetsAbroad.of(0.206, 2025, {
      note: 'End of 2025. loans and deposits 3.3, bonds 35.9, shares 23.9 billion dollars. A fund that the country counts outside the state is not in it, nor are the reserves of the central bank.',
    }),
    stateOwesTo: by.state.stateOwesTo.imfMfs.of(
      { abroad: 0.2268, banks: 0.2001, central_bank: 0.009566, funds: 0.3744, others: 0.1892 },
      2025,
    ),
    invests: estimatedBy(method.fillMedian),
    stateOwesIn: by.state.stateOwesIn.wbPublicDebtCurrency.of(
      { other: 0.22687, own: 0.77313 },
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
      at: 'LU_Fiscal_Rules_Thru_2022.dta, kazakhstan, 2021',
    }),
    fundTakesIn: measured(
      share({ all: 1 }),
      from.kazTransfers.at(
        'Text: "the primary beneficiary of rising oil prices was the National Fund, which collects taxes from oil companies"; "The state budget itself received only export duties"',
        2026,
        'Duties on exports go to the budget and not to the fund.',
      ),
      method.fundRule,
    ),
    fundGivesOut: measured(
      share({ budget: 1 }),
      from.kazPlan2027.at(
        'Text: "The amount of the guaranteed transfer to the republican budget has been determined in accordance with the applicable budget rules"; "a targeted transfer from the National Fund is envisaged"',
        2026,
        'One transfer follows a rule tied to a careful oil price, and one for projects comes on top.',
      ),
      method.fundRule,
    ),
    fundGivesPerIncome: measured(
      ratio(1.164),
      from.kazPlan2027.at(
        'Text: "will amount to KZT 2.4 trillion annually in 2027 and 2028"; "in the amount of KZT 2 trillion in 2027"; The Astana Times: "expects to receive nearly 3.78 trillion tenge"',
        2027,
        'Trillion tenge, planned.',
      ),
      method.fundOutIn,
    ),
  },

  taxation: normalTaxation.adjusted({
    brings: by.taxation.brings.oecdTaxes.of(
      {
        other: 0.0120891,
        consumption: 0.0569073,
        income: 0.0173971,
        profit: 0.0462573,
        property: 0.00418401,
        social: 0.0134522,
        trade: 0.0192089,
      },
      2025,
      {
        at: words(
          'OECD Global Revenue Statistics (DF_RSGLOBAL), sector S13, 2024, 17.47% of GDP; this kind is ',
          {
            other: '7.1%',
            consumption: '33.6%',
            income: '10.3%',
            profit: '27.3%',
            property: '2.5%',
            social: '7.9%',
            trade: '11.3%',
          },
          ' of the taxes, applied to tax_revenue',
        ),
      },
    ),
  }),

  // Money and banks

  currency: floatingCurrency({
    name: 'Kazakhstani tenge',
    bank: {
      rate: measured(
        share(0.1575),
        from.cbNbkKazakhstan.at(
          'National Bank of Kazakhstan, list of press releases, 04.12.2026',
          2026,
        ),
      ),
      target: measured(
        share(0.05),
        from.cbTargetKaz.at(
          'Central bank page: "to maintain annual inflation near 5% in the medium term"',
          2026,
          'Medium term, since 2023 (Monetary Policy Strategy 2030).',
        ),
      ),
    },
    seen: from.imfAr2026.at(
      'Appendix II.9, pp. 19-23: Kazakhstan, row "Floating", column "Inflation-targeting framework"',
      2026,
      note.monetaryRegime,
    ),
  }),

  money: {
    arrangement: by.money.arrangement.of({ floating: 1 }, 2026),
    inflationThisYear: by.money.inflationThisYear.of(0.10316, 2026, {
      note: 'From December to December: 9.4%',
    }),
    targetSince: measured(
      calendarYear(2015),
      from.aimNbk.at(
        '"In 2015, the National Bank of Kazakhstan started to implement a set of measures to adopt the inflation targeting regime"',
        2015,
      ),
    ),
  },

  banks: {
    capital: by.banks.capital.of(0.1447, 2025),
    capitalForRisk: by.banks.capitalForRisk.of(0.2525, 2020),
    badLoans: by.banks.badLoans.of(0.03625291988, 2025),
    officeLoans: estimatedBy(method.officeLoansFromBankCredit),
    officesEmpty: estimatedBy(method.officeVacancyNatural),
    countryOwesBanksAbroad: by.banks.countryOwesBanksAbroad.of(14_480_000_000, 2025, {
      at: 'WS_LBS_D_PUB, 2025-Q4, stocks, claims, loans and deposits (G), all reporting countries (5A), counterparty KZ',
    }),
    loansInForeignMoney: estimatedBy(method.loansForeignMoneyParts),
    countryOwesAbroadWithinAYear: by.banks.countryOwesAbroadWithinAYear.wbQeds.of(0.07464, 2025),
  },

  // Trade, and what is owned abroad

  abroad: {
    inWhatHouseholdsBuy: by.abroad.inWhatHouseholdsBuy.oecdTiva2026.of(0.2582, 2022),
    fuel: by.abroad.fuel.of(0.1309, 2025, {
      note: 'Exports of fuel 14.0% of GDP, imports 0.9%. Positive: the country loses when the price falls.',
    }),
    metals: by.abroad.metals.of(0.0368, 2025, {
      note: 'Exports of ores and metals 4.1% of GDP, imports 0.4%. Positive: the country loses when the price falls.',
    }),
    food: by.abroad.food.of(-0.0004, 2025, {
      note: 'Exports of food 2.3% of GDP, imports 2.3%. Positive: the country loses when the price falls.',
    }),
    visitorsSpend: by.abroad.visitorsSpend.of(0.00943189, 2025),
    travellersSpend: by.abroad.travellersSpend.of(0.0125578, 2025),
    sentHome: by.abroad.sentHome.of(0.000772897, 2025),
    sentAway: by.abroad.sentAway.of(0.0090255, 2025),
    exportsBilledIn: by.abroad.exportsBilledIn.of(
      { other: 0.1539, EUR: 0.047, own: 0.00007299, USD: 0.799 },
      2023,
    ),
    importsBilledIn: by.abroad.importsBilledIn.of(
      { other: 0.2978, EUR: 0.1918, own: 0.00006966, USD: 0.5103 },
      2023,
    ),
    soldAtWorldPrice: by.abroad.soldAtWorldPrice.of(
      { food: 0.0639, fuel: 0.502, metals: 0.1354 },
      2025,
    ),
    boughtAtWorldPrice: by.abroad.boughtAtWorldPrice.of(
      { food: 0.0859, fuel: 0.0301, metals: 0.0198 },
      2025,
    ),
    countryOwnsAbroad: by.abroad.countryOwnsAbroad.imfIipKinds.of(
      {
        all: 0.7803,
        bonds: 0.205,
        derivatives: 0.0004541,
        direct: 0.1055,
        loans: 0.1289,
        reserves: 0.2138,
        shares: 0.1267,
      },
      2025,
    ),
    countryOwesAbroad: by.abroad.countryOwesAbroad.of(
      {
        all: 0.8967,
        bonds: 0.0722,
        derivatives: 0.0002248,
        direct: 0.5554,
        loans: 0.2323,
        shares: 0.03664,
      },
      2025,
    ),
    earns: by.abroad.earns.of(
      {
        all: 0.01519,
        bonds: 0.006713,
        direct: 0.001834,
        loans: 0.002325,
        reserves: 0.002667,
        shares: 0.001655,
      },
      2025,
    ),
    pays: by.abroad.pays.of(
      { all: 0.08137, bonds: 0.003505, direct: 0.06926, loans: 0.007819, shares: 0.0007841 },
      2025,
    ),
    rateOfOtherBanks: estimatedBy(method.policyRateAbroad),
    sellsMachines: estimatedBy(method.machineExportSplit),
    stateDebtAbroadIn: by.abroad.stateDebtAbroadIn.of(
      { other: 0.03982, EUR: 0.05568, USD: 0.9045 },
      2025,
      {
        note: words(
          'Long-term debt abroad of the state and public companies, and what the state ',
          {
            other:
              'guarantees. 1% is in yen. Debt in its own money, if any, is in here: the source has no line for it.',
            rest: 'guarantees.',
          },
        ),
      },
    ),
    countryOwnsAbroadIn: estimatedBy(method.currencySharesFilled),
    countryOwesAbroadIn: estimatedBy(method.currencySharesFilled),
    agreements: by.abroad.agreements.wtoRta.of(
      {
        armenia_kazakhstan: 2002,
        cis_free_trade: 2012,
        eaeu_iran: 2025,
        eaeu_serbia: 2021,
        eaeu_vietnam: 2016,
        eaeu: 2015,
        georgia_kazakhstan: 1999,
        kazakhstan_azerbaijan: 1999,
        kazakhstan_serbia: 2012,
        kazakhstan_uzbekistan: 1998,
        kyrgyzstan_kazakhstan: 1995,
        ukraine_kazakhstan: 1998,
      },
      2026,
      {
        at: words(
          'Export of all agreements, sheet 1, RTA ID ',
          {
            armenia_kazakhstan: '50,',
            cis_free_trade: '762,',
            eaeu_iran: '1316,',
            eaeu_serbia: '1149,',
            eaeu_vietnam: '973,',
            eaeu: '909,',
            georgia_kazakhstan: '84,',
            kazakhstan_azerbaijan: '1071,',
            kazakhstan_serbia: '1248,',
            kazakhstan_uzbekistan: '1249,',
            kyrgyzstan_kazakhstan: '100,',
            ukraine_kazakhstan: '572,',
          },
          ' columns Current signatories, Type and Entry into Force',
        ),
        note: {
          armenia_kazakhstan: 'Armenia - Kazakhstan: free trade in goods.',
          cis_free_trade:
            'Treaty on a Free Trade Area between members of the Commonwealth of Independent States (CIS): free trade in goods.',
          eaeu_iran: 'EAEU - Iran: free trade in goods.',
          eaeu_serbia: 'EAEU - Serbia: free trade in goods.',
          eaeu_vietnam: 'EAEU - Viet Nam: free trade in goods.',
          eaeu: 'Eurasian Economic Union (EAEU): a customs union.',
          georgia_kazakhstan: 'Georgia - Kazakhstan: free trade in goods.',
          kazakhstan_azerbaijan: 'Kazakhstan - Azerbaijan: free trade in goods.',
          kazakhstan_serbia: 'Kazakhstan - Serbia: free trade in goods.',
          kazakhstan_uzbekistan: 'Kazakhstan - Uzbekistan: free trade in goods.',
          kyrgyzstan_kazakhstan: 'Kyrgyz Republic - Kazakhstan: free trade in goods.',
          ukraine_kazakhstan: 'Ukraine - Kazakhstan: free trade in goods.',
        },
      },
    ),
  },

  links: {
    sellsTo: table.links.sellsTo.KAZ,
    holdsStateBondsOf: by.links.holdsStateBondsOf.usTicHolders.of({ USA: 7_885_000_000 }, 2025, {
      at: 'US Treasury TIC, table 3, column for_treas_pos, Kazakhstan, 2025-12: 7885 million dollars',
    }),
    holdsBondsOf: table.links.holdsBondsOf.KAZ,
    holdsSharesOf: joined(
      by.links.holdsSharesOf.imfHoldings.of({ other: 2_450_000_000 }, 2025, {
        at: 'Sum of 216 smaller pairs of the same source',
        note: 'All partners each below 0.1% of the GDP of KAZ, 216 of them, added up.',
      }),
      by.links.holdsSharesOf.imfHoldingsMeasured.of(
        {
          CAN: 805_600_000,
          CHE: 739_400_000,
          DEU: 602_600_000,
          FRA: 800_900_000,
          GBR: 2_099_000_000,
          IRL: 561_600_000,
          JPN: 1_686_000_000,
          NLD: 642_600_000,
          RUS: 1_173_000_000,
          USA: 27_070_000_000,
        },
        2025,
        {
          note: words('Shares of companies and funds of ', {
            CAN: 'CAN held by residents of KAZ as portfolio (stakes under 10%), end of 2025.',
            CHE: 'CHE held by residents of KAZ as portfolio (stakes under 10%), end of 2025. Many of the companies and funds of CHE only pass the money on to other countries.',
            DEU: 'DEU held by residents of KAZ as portfolio (stakes under 10%), end of 2025.',
            FRA: 'FRA held by residents of KAZ as portfolio (stakes under 10%), end of 2025.',
            GBR: 'GBR held by residents of KAZ as portfolio (stakes under 10%), end of 2025.',
            IRL: 'IRL held by residents of KAZ as portfolio (stakes under 10%), end of 2025. Many of the companies and funds of IRL only pass the money on to other countries.',
            JPN: 'JPN held by residents of KAZ as portfolio (stakes under 10%), end of 2025.',
            NLD: 'NLD held by residents of KAZ as portfolio (stakes under 10%), end of 2025. Many of the companies and funds of NLD only pass the money on to other countries.',
            RUS: 'RUS held by residents of KAZ as portfolio (stakes under 10%), end of 2025.',
            USA: 'USA held by residents of KAZ as portfolio (stakes under 10%), end of 2025.',
          }),
        },
      ),
    ),
    ownsCompaniesIn: table.links.ownsCompaniesIn.KAZ,
  },

  // What the country makes

  economy: {
    gdp: by.economy.gdp.worldBank.of(306_329_810_700, 2025),
    gdpAtHomePrices: by.economy.gdpAtHomePrices.of(923_242_483_500, 2025),
    growth: by.economy.growth.of(0.065, 2025),
    usualGrowth: by.economy.usualGrowth.of(0.03721, 2031, {
      note: 'Middle of the last three years of the forecast: 3.8, 3.7, 3.6%',
    }),
    usualRiseOfPrices: by.economy.usualRiseOfPrices.of(0.05753, 2031, {
      note: 'Middle of the last three years of the forecast: 5.9, 5.8, 5.2%',
    }),
    inflation: by.economy.inflation.of(0.1137894561, 2025),
    inflationExpected: by.economy.inflationExpected.of(0.0690594, 2031, {
      note: 'Yearly projections: 2026 10.3%, 2027 8.2%, 2028 7.1%, 2029 5.8%, 2030 5.1%, 2031 5.0%',
    }),
    inflationByYear: joined(
      by.economy.inflationByYear.of({ '2026': 0.10316 }, 2026, {
        note: note.inflationExpectedByYear,
      }),
      by.economy.inflationByYear.of({ '2027': 0.08151 }, 2027),
      by.economy.inflationByYear.of({ '2028': 0.071054 }, 2028),
      by.economy.inflationByYear.of({ '2029': 0.05819 }, 2029),
      by.economy.inflationByYear.of({ '2030': 0.051421 }, 2030),
      by.economy.inflationByYear.of({ '2031': 0.05 }, 2031),
    ),
    householdsBuy: by.economy.householdsBuy.worldBank.of(0.5547780905, 2025),
    investment: by.economy.investment.worldBank.of(0.2454135483, 2025),
    stateBuys: by.economy.stateBuys.worldBank.of(0.1033656493, 2025),
    exports: by.economy.exports.worldBank.of(0.2950516125, 2025),
    imports: by.economy.imports.worldBank.of(0.2626348459, 2025),
    goesToWorkers: by.economy.goesToWorkers.of(0.41333, 2025),
    capitalPerGdp: by.economy.capitalPerGdp.of(3.3227, 2023),
    wearOfCapital: by.economy.wearOfCapital.of(0.0656, 2023),
    wearsOutWithoutHomes: estimatedBy(method.wearWithoutHomes),
    homes: estimatedBy(method.banksFill),
    wearOfHomes: estimatedBy(method.banksFill),
    resourceRents: by.economy.resourceRents.of(0.2684, 2021),
    slumpsLast: estimatedBy(method.slumpMonths),
    miningIsFuel: by.economy.miningIsFuel.of(0.718, 2024),
    miningIsTheStates: estimatedBy(method.miningStateShareImf),
  },

  industries: {
    valueAdded: table.industries.valueAdded.KAZ,
    paysEmployees: table.industries.paysEmployees.KAZ,
    workForThemselves: estimatedBy(method.fillMedian),
    workers: estimatedBy(method.sectorSplitCluster, method.timSplit),
    buysFrom: table.industries.buysFrom.KAZ,
    soldToHouseholds: table.industries.soldToHouseholds.KAZ,
    soldAbroad: table.industries.soldAbroad.KAZ,
    groups: estimatedBy(method.groupBySectorCluster),
    buildsFor: estimatedBy(method.constructionShareFill),
    capital: estimatedBy(method.capitalFill),
  },

  companies: {
    debt: by.companies.debt.of(0.1547, 2024),
    bankLoans: estimatedBy(method.bankLoansCompaniesCredit),
    bankLoansOfSmall: by.companies.bankLoansOfSmall.of(0.5986, 2025),
    loanRate: estimatedBy(method.banksFill),
    cash: estimatedBy(method.banksFill),
    profitsOwnedAbroad: by.companies.profitsOwnedAbroad.of(0.1517, 2023, {
      at: 'IMF BOP, debit: D_F5_D4S (direct investment income on equity, with reinvested earnings) + P_F5_D4S (portfolio equity income), 2021, 2022, 2023, 0.089 of GDP (World Bank NY.GDP.MKTP.CD); over GDP times one minus the labour share (0.5867 of GDP)',
    }),
    profitsFromAbroad: by.companies.profitsFromAbroad.of(0.0047, 2023),
    machinesFromAbroad: estimatedBy(method.machineImportFill),
    marketValue: by.companies.marketValue.of(0.517113, 2025),
    pricePerProfit: by.companies.pricePerProfit.of(12.07, 2026, {
      note: 'Median of the trailing price-to-earnings ratios of 15 listed companies; a median of companies, not the price of the whole market over its profits',
    }),
    safeReturn: estimatedBy(method.safeReturn),
    ownersAskForRisk: by.companies.ownersAskForRisk.of(0.063, 2026),
    lendersAskForRisk: estimatedBy(method.lendersAskRisk),
    lostToCrime: estimatedBy(method.gapMedianPeers),
    theftInsured: estimatedBy(method.gapMedianPeers),
    capital: estimatedBy(method.capitalFill),
    borrowed: estimatedBy(method.fillMedian),
    profitTax: by.companies.profitTax.of(0.2, 2026),
    newCapitalTax: estimatedBy(method.newCapitalTaxFill),
    employersCloseBySize: estimatedBy(method.largeClosingElsewhere),
    staffInClosingBySize: estimatedBy(method.largeClosingElsewhere),
  },

  farms: {
    capitalPerWorker: estimatedBy(method.farmCapital),
  },

  // Households and homes

  households: {
    /** The survey asked what people spend. */
    surveyCounts: 'spending',
    income: by.households.income.of(
      {
        d1: 0.043,
        d2: 0.0548,
        d3: 0.0618,
        d4: 0.0689,
        d5: 0.0767,
        d6: 0.0864,
        d7: 0.0989,
        d8: 0.1162,
        d9: 0.1452,
        d10: 0.248,
      },
      2021,
      {
        at: words('PIP pip endpoint, survey HBS 2021, welfare_type=consumption; ', {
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
    inequality: by.households.inequality.of(0.2919, 2021, {
      at: 'PIP pip endpoint, survey HBS 2021, welfare_type=consumption; gini',
    }),
    wealth: estimatedBy(method.fillMedian),
    spend: by.households.spend.incomeSurveys.of(
      {
        d1: 0.043,
        d2: 0.0548,
        d3: 0.0618,
        d4: 0.0689,
        d5: 0.0767,
        d6: 0.0864,
        d7: 0.0989,
        d8: 0.1162,
        d9: 0.1452,
        d10: 0.248,
      },
      2021,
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
    povertyLine: by.households.povertyLine.of(1311, 2025, {
      at: 'PIP pip endpoint, year 2025, fill_gaps, column spl: 8.249 international dollars of 2021 a day',
      note: '8.25 a day in international dollars of 2021. The newest survey is of 2021, and the World Bank carries it on to 2025. What one person lives on, after taxes and help from the state; pay is before tax, and one pay often feeds a family.',
    }),
    belowPovertyLine: by.households.belowPovertyLine.of(0.0737, 2025, {
      note: note.belowPovertyLine6,
    }),
    otherEarner: estimatedBy(method.otherEarnerFilled),
    online: by.households.online.of(0.9339, 2024),
    electricity: by.households.electricity.of(1, 2024),
  },

  homes: {
    tenure: by.homes.tenure.undataCensusHomes.of({ rent_market: 0.1301 }, 2021),
    taxOfGdp: by.homes.taxOfGdp.of(0.0002698, 2024),
  },

  baskets: {
    spending: estimatedBy(method.spendingShareFill),
    byIndustry: estimatedBy(method.spendingRatioFill),
    incomeFrom: estimatedBy(method.fillMedian),
  },

  // Crime

  crime: {
    murders: by.crime.murders.of(2.551, 2022),
    thefts: estimatedBy(method.gapMedianPeers),
  },
});
