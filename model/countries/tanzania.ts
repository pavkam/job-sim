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

export const tanzania = countryModel({
  name: 'Tanzania',
  code: 'TZA',
  region: 'Africa',
  incomeLevel: 'Lower-middle income',

  // Who lives there

  population: {
    size: by.population.size.of(70_545_865, 2025),
    ages: by.population.ages.of(
      { '0_14': 0.4234049225, '15_64': 0.5461774407, '65_plus': 0.03041763681 },
      2025,
    ),
    births: by.population.births.of(0.034801, 2024),
    boysPerGirl: by.population.boysPerGirl.of(1.031, 2024),
    girlsLostInFirstYear: by.population.girlsLostInFirstYear.of(0.0257, 2024),
    boysLostInFirstYear: by.population.boysLostInFirstYear.of(0.0315, 2024),
    yearsOfLife: by.population.yearsOfLife.of(67.212, 2024),
    middleAgeOfAdults: by.population.middleAgeOfAdults.of(33.2, 2026),
    yearsLeftAtMiddleAge: by.population.yearsLeftAtMiddleAge.of(39.1, 2026, {
      note: 'At the age of 33.2, if people of each age go on dying as often as now',
    }),
    deathsOfWorkingAge: estimatedBy(method.workingAgeDeathsFromAdultMortality),
    suicides: by.population.suicides.of(5.1, 2021),
    beliefs: by.population.beliefs.of(
      {
        other: 0.032,
        buddhist: 0.005,
        christian: 0.631,
        hindu: 0.005,
        jewish: 0.005,
        muslim: 0.341,
      },
      2020,
      {
        at: 'The World Factbook, edition of January 2026, africa/tz, People and Society: Religions',
        note: 'The Factbook lists: Christian 63.1%, Muslim 34.1%, folk religion 1.1%, Buddhist <1%, Hindu <1%, Jewish <1%, other <1%, unspecified 1.6% (2020 est.). We add up the groups it names into seven.',
      },
    ),
    cameFrom: table.population.cameFrom.TZA,
    netMigration: by.population.netMigration.of(0.00037, 2024),
  },

  // Work and pay

  work: {
    force: by.work.force.of(34_575_821, 2025),
    employed: by.work.employed.of(33_615_996, 2025),
    unemployed: by.work.unemployed.of(0.02776, 2025),
    outForAYear: by.work.outForAYear.of(0.248379, 2025, {
      at: 'UNE_TUNE_SEX_AGE_DUR_NB_A; sex=SEX_T; DUR_AGGREGATE_MGE12 / the sum of all durations given; survey BA:1743',
    }),
    findWorkInAMonth: estimatedBy(method.jobFindingFromLongTerm),
    takePart: by.work.takePart.of(0.85002, 2025),
    forTheState: by.work.forTheState.workSurveys.of(0.037039, 2025, {
      at: 'EMP_TEMP_SEX_AGE_INS_NB_A; sex=SEX_T; survey BA:1743',
    }),
    selfEmployed: by.work.selfEmployed.of(0.848886, 2025),
    informal: by.work.informal.of(0.91421, 2025, {
      at: 'EMP_NIFL_SEX_RT_A; sex=SEX_T; survey BA:1743',
    }),
    informalOutsideFarms: by.work.informalOutsideFarms.of(0.8028, 2025, {
      at: 'SDG_0831_SEX_ECO_RT_A; sex=SEX_T; classif1=ECO_SECTOR_NAG; survey BA:1743',
    }),
    averagePay: estimatedBy(method.averagePayFromCostRatio),
    readyForAi: by.work.readyForAi.of(0.352, 2023),
    groups: estimatedBy(method.groupSplitOwn),
    payOfGroups: estimatedBy(method.payByGroup),
    payMedian: by.work.payMedian.of(0.5722, 2025, {
      at: 'EAR_EMTM_SEX_NB_A / EAR_EMTA_SEX_NB_A; SEX_T; survey BA:1743',
    }),
    bestPaidTenthFrom: estimatedBy(method.payTopTenth),
    paySpreadWithin: estimatedBy(method.paySpreadWithin),
    payOfTenths: by.work.payOfTenths.of(
      {
        d1: 0.00815,
        d2: 0.01688,
        d3: 0.02459,
        d4: 0.03249,
        d5: 0.04174,
        d6: 0.05354,
        d7: 0.06997,
        d8: 0.09655,
        d9: 0.1506,
        d10: 0.5055,
      },
      2025,
    ),
    bornAbroad: by.work.bornAbroad.of(0.0022, 2025, {
      at: 'ILOSTAT EMP_TEMP_SEX_OCU_CBR_NB_A, 2025, survey BA:1743, OCU_ISCO08_TOTAL, CBR_BIR_FOREIGN / CBR_BIR_TOTAL',
    }),
    withoutCitizenship: by.work.withoutCitizenship.of(0.0017, 2025, {
      at: 'ILOSTAT EMP_TEMP_SEX_OCU_CCT_NB_A, 2025, survey BA:1743, OCU_ISCO08_TOTAL, CCT_CIT_NONCIT / CCT_CIT_TOTAL',
    }),
    bornAbroadByGroup: estimatedBy(method.migrantsByGroup),
    withoutCitizenshipByGroup: estimatedBy(method.migrantsByGroup),
    ageWithoutCitizenship: estimatedBy(method.noncitizenAge),
    lowestPay: estimatedBy(method.minimumToMiddle),
    fullTimeHours: estimatedBy(method.fullTimeHoursByBands),
    payWhereTheyCameFrom: estimatedBy(method.migrantsHome),
    workWhereTheyCameFrom: estimatedBy(method.migrantsHome),
  },

  jobs: {
    workers: withRest(
      by.jobs.workers.of({ doctors: 0.000258 }, 2022),
      estimatedBy(
        method.occupationSplitOwn,
        method.detailPublishedNurses,
        method.detailSplitUs,
        method.detailPublishedLowered,
      ),
    ),
    pay: estimatedBy(method.payByOccupationUsSpread, method.healthPayRelation),
    hours: withRest(table.jobs.hours.TZA, estimatedBy(method.hoursOfGroup, method.hoursFill)),
    byIsco: by.jobs.byIsco.of(
      {
        '1': 103_207,
        '2': 464_586,
        '3': 544_571,
        '4': 128_593,
        '5': 4_994_056,
        '7': 2_311_389,
        '8': 1_319_102,
        '96': 23_750_492,
      },
      2025,
    ),
    informalByIsco: by.jobs.informalByIsco.of(
      {
        '1': 0.4082,
        '2': 0.1452,
        '3': 0.1868,
        '4': 0.4596,
        '5': 0.8611,
        '6': 0.9471,
        '7': 0.8859,
        '8': 0.7667,
        '9': 0.8953,
      },
      2025,
      {
        at: 'EES_TEES_SEX_IFL_OCU_NB_A, TZA, BA:1743, both sexes, informal over all, ISCO-08 major groups',
      },
    ),
    stateByIsic: table.jobs.stateByIsic.TZA,
    byIsic: table.jobs.byIsic.TZA,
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
    benefitReaches: by.jobLoss.benefitReaches.of(0.086, 2019, {
      note: 'ILO also has 2021 (10.7%), a pandemic year, not used',
    }),
    assistance: estimatedBy(method.assistancePoorestPeers),
    assistanceReaches: estimatedBy(method.assistanceCoverage),
    haveARight: estimatedBy(method.benefitRightAfterJobLoss),
    notice: by.jobLoss.notice.of({ y1: 0.923, y5: 0.923, y10: 0.923 }, 2019, {
      at: words(
        'Panel 2003-2019, EW2020, Tanzania, Notice period for redundancy dismissal, ',
        { y1: '1 year', y5: '5 years', y10: '10 years' },
        ' of tenure: 4 weeks',
      ),
    }),
    severance: by.jobLoss.severance.of({ y1: 0.231, y5: 1.154, y10: 2.308 }, 2019, {
      at: words('Panel 2003-2019, EW2020, Tanzania, Severance pay for redundancy dismissal, ', {
        y1: '1 year of tenure: 1 week',
        y5: '5 years of tenure: 5 weeks',
        y10: '10 years of tenure: 10 weeks',
      }),
    }),
    temporary: by.jobLoss.temporary.ilostatContracts.of(0.7705, 2025, {
      at: 'EES_TEES_SEX_IND_JBC_NB_A, survey BA:1743, 2025: 3526.115 with an end date, 1050.537 without, thousand',
    }),
    temporaryByGroup: estimatedBy(method.temporaryByBranch),
    temporaryLasts: estimatedBy(method.fillMedian),
    shortTimeMonths: estimatedBy(method.lawNotRead),
  },

  leavingWork: {
    pensionAge: estimatedBy(method.pensionAgeFill),
    pension: estimatedBy(method.fillMedian),
    pensionReaches: by.leavingWork.pensionReaches.of(0.06, 2021),
    disabilityReaches: by.leavingWork.disabilityReaches.of(0.006, 2019),
    retireEarly: estimatedBy(method.earlyExitAgeMix),
    retireEarlyYears: estimatedBy(method.earlyExitYears),
    leaveIll: estimatedBy(method.earlyExitAgeMix),
    leaveIllYears: estimatedBy(method.earlyExitYears),
  },

  // The state

  state: {
    income: by.state.income.imfWorld.of(0.146808, 2025, {
      at: 'IMF WoRLD, sector S13, 2024: taxes G11 + social security contributions G121, 11.87% of GDP; over IMF WoRLD revenue G1 2024 (13.97% of GDP): 85.0% of the state income; times the state income of the WEO, 17.28% of GDP (2025)',
      note: note.taxRevenue3,
    }),
    spends: by.state.spends.imfOutlookModelled.of(0.19907155, 2025),
    onWelfare: estimatedBy(method.fillMedian),
    onUnemployment: estimatedBy(method.unemploymentSpending),
    onHealth: by.state.onHealth.of(0.0096664101, 2023),
    onPolice: estimatedBy(method.fillMedian),
    onPrisons: estimatedBy(method.fillMedian),
    balance: by.state.balance.imfOutlookModelled.of(-0.02628738, 2025),
    debt: by.state.debt.imfOutlookModelled.of(0.49817991, 2025),
    interestPaid: by.state.interestPaid.imfOutlook.of(0.047593, 2025, {
      note: "Interest bill 2.4% of GDP over gross debt, general government, after the interest the state receives. The World Bank's interest payments of the central government give less (4.11% in 2024)",
    }),
    yearsUntilRepaid: estimatedBy(method.fillMedian),
    trusted: estimatedBy(method.gapMedianPeers),
    fund: by.state.fund.usIcs2025Measured.of(0, 2025),
    assetsAbroad: by.state.assetsAbroad.of(0, 2025),
    stateOwesTo: estimatedBy(method.debtHoldersBooks),
    invests: estimatedBy(method.fillMedian),
    budgetRule: by.state.budgetRule.imfFiscalRulesWb.of({ unread: 1 }, 2021, {
      note: note.budgetRuleState4,
    }),
  },

  taxation: normalTaxation.adjusted({
    brings: by.taxation.brings.imfWorld.of(
      {
        other: 0.0125166,
        consumption: 0.0747068,
        income: 0.0216562,
        profit: 0.0214691,
        property: 0.00109473,
        social: 0,
        trade: 0.0153641,
      },
      2025,
      {
        at: words(
          'IMF WoRLD, sector S13, 2024: taxes G11 + social security contributions G121, 11.87% of GDP; this kind is ',
          {
            other: '8.5%',
            consumption: '50.9%',
            income: '14.8%',
            profit: '14.6%',
            property: '0.7%',
            social: '0.0%',
            trade: '10.5%',
          },
          ' of the taxes, applied to tax_revenue',
        ),
      },
    ),
  }),

  // Money and banks

  currency: floatingCurrency({
    name: 'Tanzanian shilling',
    bank: {
      target: measured(
        share(0.04),
        from.cbTargetTza.at(
          'Central bank page: "In the medium term (up to 5 years), the inflation target is 3-5 percent"',
          2026,
          'Range 3% to 5%. Annual change in the CPI, medium term. PDF, October 2026 report. No centre stated.',
        ),
        method.targetMidpoint,
      ),
    },
    seen: from.imfAr2026.at(
      'Appendix II.9, pp. 19-23: Tanzania, row "Floating", column "Inflation-targeting framework"',
      2026,
      note.monetaryRegime,
    ),
  }),

  money: {
    arrangement: by.money.arrangement.of({ floating: 1 }, 2026),
    loansFollowTheRate: estimatedBy(method.loanRateFollows),
    inflationThisYear: by.money.inflationThisYear.of(0.03971, 2026, {
      note: 'From December to December: 4.6%',
    }),
  },

  banks: {
    capital: by.banks.capital.of(0.1245, 2025),
    capitalForRisk: by.banks.capitalForRisk.of(0.1792, 2020),
    badLoans: by.banks.badLoans.of(0.02475199864, 2025),
    officeLoans: estimatedBy(method.officeLoansFromBankCredit),
    officesEmpty: estimatedBy(method.officeVacancyNatural),
    countryOwesBanksAbroad: by.banks.countryOwesBanksAbroad.of(6_252_000_000, 2025, {
      at: 'WS_LBS_D_PUB, 2025-Q4, stocks, claims, loans and deposits (G), all reporting countries (5A), counterparty TZ',
    }),
    loansInForeignMoney: estimatedBy(method.loansForeignMoneyFilled),
    countryOwesAbroadWithinAYear: by.banks.countryOwesAbroadWithinAYear.wbIdsShort.of(
      0.03062,
      2025,
    ),
  },

  // Trade, and what is owned abroad

  abroad: {
    inWhatHouseholdsBuy: estimatedBy(method.fillMedian),
    fuel: by.abroad.fuel.of(-0.024, 2025, {
      note: 'Exports of fuel 0.1% of GDP, imports 2.5%. Positive: the country loses when the price falls.',
    }),
    metals: by.abroad.metals.of(0.0024, 2025, {
      note: 'Exports of ores and metals 0.6% of GDP, imports 0.3%. Positive: the country loses when the price falls.',
    }),
    food: by.abroad.food.of(0.0183, 2025, {
      note: 'Exports of food 3.2% of GDP, imports 1.4%. Positive: the country loses when the price falls.',
    }),
    visitorsSpend: by.abroad.visitorsSpend.of(0.0459929, 2025),
    travellersSpend: by.abroad.travellersSpend.of(0.00746063, 2025),
    sentHome: by.abroad.sentHome.of(0.0117629, 2025),
    sentAway: by.abroad.sentAway.of(0.00758296, 2025),
    exportsBilledIn: by.abroad.exportsBilledIn.of(
      { other: 0.004298, EUR: 0.01168, own: 0.1011, USD: 0.8829 },
      2019,
    ),
    importsBilledIn: by.abroad.importsBilledIn.of(
      { other: 0.04994, EUR: 0.05774, own: 0.003134, USD: 0.8892 },
      2019,
    ),
    soldAtWorldPrice: by.abroad.soldAtWorldPrice.of(
      { food: 0.1837, fuel: 0.0127, metals: 0.0291 },
      2025,
    ),
    boughtAtWorldPrice: by.abroad.boughtAtWorldPrice.of(
      { food: 0.0803, fuel: 0.1733, metals: 0.0149 },
      2025,
    ),
    countryOwnsAbroad: by.abroad.countryOwnsAbroad.imfIipKinds.of(
      {
        all: 0.124,
        bonds: 0.0001729,
        derivatives: 0,
        direct: 0,
        loans: 0.0485,
        reserves: 0.07529,
        shares: 0,
      },
      2025,
    ),
    countryOwesAbroad: by.abroad.countryOwesAbroad.of(
      {
        all: 0.6958,
        bonds: 0.00178,
        derivatives: 0,
        direct: 0.2542,
        loans: 0.4366,
        shares: 0.003195,
      },
      2025,
    ),
    earns: by.abroad.earns.of({ all: 0.002421, loans: 0.0004763, reserves: 0.001945 }, 2025, {
      at: words(
        'IMF BOP, TZA, CD_T, ',
        { all: '_T_F_D4P,', loans: 'O_F_D4P,', reserves: 'R_F_D4P,' },
        ' US dollars, 2025',
      ),
    }),
    pays: by.abroad.pays.of(
      { all: 0.0269, bonds: 0.0007865, direct: 0.01548, loans: 0.01044, shares: 0.0001942 },
      2025,
    ),
    rateOfOtherBanks: estimatedBy(method.policyRateAbroad),
    stateDebtAbroadIn: by.abroad.stateDebtAbroadIn.of(
      { other: 0.2227, EUR: 0.05399, USD: 0.7233 },
      2025,
      {
        note: words(
          'Long-term debt abroad of the state and public companies, and what the state ',
          {
            other:
              'guarantees. 2% is in yen. Debt in its own money, if any, is in here: the source has no line for it.',
            rest: 'guarantees.',
          },
        ),
      },
    ),
    countryOwnsAbroadIn: estimatedBy(method.currencySharesFilled),
    countryOwesAbroadIn: estimatedBy(method.currencySharesFilled),
    agreements: by.abroad.agreements.wtoRta.of(
      { afcfta: 2019, eac: 2000, gstp: 1989, sadc: 2000 },
      2026,
      {
        at: words(
          'Export of all agreements, sheet 1, RTA ID ',
          { afcfta: '1086,', eac: '94,', gstp: '146,', sadc: '45,' },
          ' columns Current signatories, Type and Entry into Force',
        ),
        note: {
          afcfta: 'African Continental Free Trade Area (AfCFTA): free trade in goods.',
          eac: 'East African Community (EAC): a customs union.',
          gstp: 'Global System of Trade Preferences among Developing Countries (GSTP): lower customs on some goods.',
          sadc: 'Southern African Development Community (SADC): free trade in goods.',
        },
      },
    ),
  },

  links: {
    sellsTo: table.links.sellsTo.TZA,
  },

  // What the country makes

  economy: {
    gdp: by.economy.gdp.worldBank.of(95_897_488_050, 2025),
    gdpAtHomePrices: by.economy.gdpAtHomePrices.of(318_366_742_200, 2025),
    growth: by.economy.growth.of(0.05943494908, 2025),
    usualGrowth: by.economy.usualGrowth.of(0.05985, 2031, {
      note: 'Middle of the last three years of the forecast: 6.0, 5.9, 6.0%',
    }),
    usualRiseOfPrices: by.economy.usualRiseOfPrices.of(0.0501, 2031, {
      note: 'Middle of the last three years of the forecast: 5.0, 5.0, 6.0%',
    }),
    inflation: by.economy.inflation.of(0.03326973613, 2025),
    inflationExpected: by.economy.inflationExpected.of(0.0404273, 2031, {
      note: 'Yearly projections: 2026 4.0%, 2027 4.2%, 2028 4.0%, 2029 4.0%, 2030 4.0%, 2031 4.0%',
    }),
    inflationByYear: joined(
      by.economy.inflationByYear.of({ '2026': 0.039713 }, 2026, {
        note: note.inflationExpectedByYear,
      }),
      by.economy.inflationByYear.of({ '2027': 0.042128 }, 2027),
      by.economy.inflationByYear.of({ '2028': 0.040432 }, 2028),
      by.economy.inflationByYear.of({ '2029': 0.040098 }, 2029),
      by.economy.inflationByYear.of({ '2030': 0.040098 }, 2030),
      by.economy.inflationByYear.of({ '2031': 0.040098 }, 2031),
    ),
    householdsBuy: by.economy.householdsBuy.worldBank.of(0.5275036467, 2025),
    investment: by.economy.investment.worldBank.of(0.3179931498, 2025),
    stateBuys: by.economy.stateBuys.worldBank.of(0.0963515986, 2025),
    exports: by.economy.exports.worldBank.of(0.1841968606, 2025),
    imports: by.economy.imports.worldBank.of(0.1875001896, 2025),
    goesToWorkers: by.economy.goesToWorkers.of(0.54186, 2025, { note: note.labourShare }),
    capitalPerGdp: by.economy.capitalPerGdp.of(3.8302, 2023),
    wearOfCapital: by.economy.wearOfCapital.of(0.0391, 2023),
    wearsOutWithoutHomes: estimatedBy(method.wearWithoutHomes),
    homes: estimatedBy(method.banksFill),
    wearOfHomes: estimatedBy(method.banksFill),
    resourceRents: by.economy.resourceRents.of(0.0669, 2021),
    slumpsLast: estimatedBy(method.slumpMonths),
    miningIsFuel: estimatedBy(method.miningFuelShareRents),
    miningIsTheStates: estimatedBy(method.miningStateShare),
  },

  industries: {
    valueAdded: withRest(
      by.industries.valueAdded.undataAccounts.of(
        {
          agri: 0.24274,
          mining: 0.10303,
          utilities: 0.0070677,
          construction: 0.119,
          info_comms: 0.01596,
          real_estate: 0.023366,
          admin_support: 0.016665,
          public_admin: 0.045369,
          education: 0.022894,
        },
        2025,
        {
          at: words(
            'UNdata, National Accounts Official Country Data, Table 2.4, series 1100, ISIC rev. 4 ',
            {
              agri: 'A',
              mining: 'B',
              utilities: 'D+E',
              construction: 'F',
              info_comms: 'J',
              real_estate: 'L',
              admin_support: 'N',
              public_admin: 'O',
              education: 'P',
            },
            ' over B.1*g, 2025',
          ),
        },
      ),
      estimatedBy(method.foodFactories, method.sectorAccounts),
    ),
    paysEmployees: estimatedBy(method.fillMedian),
    workForThemselves: withRest(
      table.industries.workForThemselves.TZA,
      estimatedBy(method.kindPayGroup),
    ),
    workers: estimatedBy(method.sectorSplitOwn),
    soldToHouseholds: estimatedBy(method.fillMedian),
    soldAbroad: estimatedBy(method.fillMedian, method.miningExportShare),
    groups: estimatedBy(method.groupBySector, method.groupBySectorCluster),
    buildsFor: estimatedBy(method.constructionShareFill),
    capital: estimatedBy(method.capitalFill),
    /** Nobody publishes what its industries buy from each other, so it has the table of the world. */
    buysFrom: worldSupply,
  },

  companies: {
    debt: estimatedBy(method.companyDebtFill),
    bankLoans: estimatedBy(method.bankLoansCompaniesCredit),
    loanRate: by.companies.loanRate.wbLendingRate.of(0.1668, 2020),
    cash: estimatedBy(method.banksFill),
    profitsOwnedAbroad: by.companies.profitsOwnedAbroad.of(0.0268, 2023, {
      at: 'IMF BOP, debit: D_F5_D4S (direct investment income on equity, with reinvested earnings) + P_F5_D4S (portfolio equity income), 2021, 2022, 2023, 0.0123 of GDP (World Bank NY.GDP.MKTP.CD); over GDP times one minus the labour share (0.4581 of GDP)',
    }),
    profitsFromAbroad: estimatedBy(method.profitReceivedAbroadIncome),
    machinesFromAbroad: estimatedBy(method.machineImportFill),
    marketValue: by.companies.marketValue.of(0.101977, 2025),
    pricePerProfit: estimatedBy(method.fillMedian),
    safeReturn: estimatedBy(method.safeReturn),
    ownersAskForRisk: by.companies.ownersAskForRisk.of(0.101, 2026),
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
      { alone: 0.5074, employees: 0.0319, employers: 0.07208, helping: 0.3887 },
      2025,
      { at: 'EMP_TEMP_SEX_STE_ECO_NB, BA:1743, ECO_AGGREGATE_AGR, 2025' },
    ),
    eatenAtHome: by.farms.eatenAtHome.of(0.589, 2019, {
      at: 'Value of crop used for own consumption, share of total value of crop production, United Republic of Tanzania - 2019, National',
    }),
  },

  // Households and homes

  households: {
    /** The survey asked what people spend. */
    surveyCounts: 'spending',
    income: by.households.income.of(
      {
        d1: 0.0288,
        d2: 0.04,
        d3: 0.0483,
        d4: 0.0563,
        d5: 0.0653,
        d6: 0.0763,
        d7: 0.0912,
        d8: 0.113,
        d9: 0.1497,
        d10: 0.3312,
      },
      2018,
      {
        at: words('PIP pip endpoint, survey HBS 2017.92, welfare_type=consumption; ', {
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
    inequality: by.households.inequality.of(0.4049, 2018, {
      at: 'PIP pip endpoint, survey HBS 2017.92, welfare_type=consumption; gini',
    }),
    wealth: estimatedBy(method.fillMedian),
    spend: by.households.spend.incomeSurveys.of(
      {
        d1: 0.0288,
        d2: 0.04,
        d3: 0.0483,
        d4: 0.0563,
        d5: 0.0653,
        d6: 0.0763,
        d7: 0.0912,
        d8: 0.113,
        d9: 0.1497,
        d10: 0.3312,
      },
      2018,
      {
        at: words(
          'PIP pip endpoint, survey HBS 2017.92, welfare_type=consumption; ',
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
    povertyLine: by.households.povertyLine.of(339.4, 2025, {
      note: '3.00 a day in international dollars of 2021, the lowest line used anywhere. The newest survey is of 2018, and the World Bank carries it on to 2025. What one person lives on, after taxes and help from the state; pay is before tax, and one pay often feeds a family.',
    }),
    belowPovertyLine: by.households.belowPovertyLine.of(0.457, 2025, {
      note: note.belowPovertyLine3,
    }),
    livesAs: by.households.livesAs.of(
      {
        alone: 0.03268,
        couple_children: 0.5585,
        couple: 0.02359,
        parent_alone: 0.06653,
        wider: 0.3187,
      },
      2020,
      {
        at: words(
          'GED_TWAP_HHT_NB, BB:2542, ',
          {
            alone: 'HHT_AGGREGATE_O,',
            couple_children: 'HHT_AGGREGATE_K,',
            couple: 'HHT_AGGREGATE_C,',
            parent_alone: 'HHT_AGGREGATE_L,',
            wider: 'HHT_AGGREGATE_E,',
          },
          ' 2020',
        ),
      },
    ),
    atWorkByHousehold: by.households.atWorkByHousehold.of(
      {
        men: {
          alone: 0.779,
          couple_children: 0.9115,
          couple: 0.8908,
          parent_alone: 0.8638,
          wider: 0.7781,
        },
        women: {
          alone: 0.9057,
          couple_children: 0.7593,
          couple: 0.6187,
          parent_alone: 0.9328,
          wider: 0.7449,
        },
      },
      2020,
      {
        at: words(
          'GED_PEPR_SEX_HHT_CHL_RT, BB:2542, ',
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
          ' 2020',
        ),
      },
    ),
    otherEarner: estimatedBy(method.otherEarner),
    online: by.households.online.of(0.3116, 2024),
    electricity: by.households.electricity.of(0.524, 2024),
  },

  homes: {
    tenure: by.homes.tenure.undataCensusHomes.of({ rent_market: 0.1999 }, 2022),
  },

  baskets: {
    spending: estimatedBy(method.spendingShareFill),
    byIndustry: estimatedBy(method.spendingRatioFill),
    incomeFrom: estimatedBy(method.fillMedian),
  },

  // Crime

  crime: {
    murders: by.crime.murders.of(3.749, 2020),
    thefts: estimatedBy(method.gapMedianPeers),
  },
});
