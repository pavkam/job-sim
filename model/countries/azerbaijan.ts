import { countryModel } from '../kit/country';
import { estimatedBy, withRest } from '../kit/estimate';
import { joined, measured, ofGdp, ratio, share, words } from '../kit/number';
import * as method from '../methods';
import { stillCurrency } from '../money/currency';
import * as note from '../notes';
import * as by from '../series';
import * as from from '../sources';
import * as table from '../tables';
import { normalTaxation } from '../taxation/normal';
import { worldSupply } from '../work/supply';

export const azerbaijan = countryModel({
  name: 'Azerbaijan',
  code: 'AZE',
  region: 'Europe and Central Asia',
  incomeLevel: 'Upper-middle income',

  // Who lives there

  population: {
    size: by.population.size.of(10_243_620, 2025),
    ages: by.population.ages.of(
      { '0_14': 0.2120047937, '15_64': 0.696311487, '65_plus': 0.09168371929 },
      2025,
    ),
    yearsOfLife: by.population.yearsOfLife.of(74.576, 2024),
    middleAgeOfAdults: by.population.middleAgeOfAdults.of(42.4, 2026),
    yearsLeftAtMiddleAge: by.population.yearsLeftAtMiddleAge.of(34.9, 2026, {
      note: 'At the age of 42.4, if people of each age go on dying as often as now',
    }),
    deathsOfWorkingAge: estimatedBy(method.workingAgeDeathsFromAdultMortality),
    suicides: by.population.suicides.of(1.56, 2021),
    beliefs: by.population.beliefs.of({ christian: 0.026, muslim: 0.973 }, 2020, {
      at: 'The World Factbook, edition of January 2026, central-asia/aj, People and Society: Religions',
      note: 'The Factbook lists: Muslim 97.3% (predominantly Shia), Christian 2.6%, other <0.1, unaffiliated <0.1 (2020 est.). We add up the groups it names into seven.',
    }),
    cameFrom: by.population.cameFrom.of(
      {
        AFG: 0.0065,
        ARM: 0.5339,
        BLR: 0.001,
        GEO: 0.0834,
        IRN: 0.0033,
        KAZ: 0.0091,
        KGZ: 0.006,
        RUS: 0.0902,
        TKM: 0.0034,
        TUR: 0.0073,
        UKR: 0.0371,
        UZB: 0.0372,
      },
      2024,
    ),
    netMigration: by.population.netMigration.of(-0.00105, 2024),
  },

  // Work and pay

  work: {
    force: by.work.force.of(5_401_227, 2025),
    employed: by.work.employed.of(5_093_530, 2025),
    unemployed: by.work.unemployed.of(0.056968, 2025),
    outForAYear: by.work.outForAYear.of(0.67, 2013, {
      at: 'UNE_TUNE_SEX_AGE_DUR_NB_A; sex=SEX_T; DUR_AGGREGATE_MGE12 / the sum of all durations given; survey BA:125',
      note: 'Unemployed for 12 months or more, divided by all unemployed whose duration is known, national labour-force survey. The newer surveys of 2014 to 2022 were passed over. In the newest, the duration is unknown for 52% of the unemployed.',
    }),
    findWorkInAMonth: estimatedBy(method.jobFindingFromLongTerm),
    takePart: by.work.takePart.of(0.65922, 2025),
    forTheState: estimatedBy(method.fillClusterMedian),
    selfEmployed: by.work.selfEmployed.of(0.668518, 2025),
    informal: estimatedBy(method.fillClusterMedian),
    averagePay: by.work.averagePay.of(5925.18, 2022, {
      at: 'EAR_EMTA_SEX_ECO_CUR_NB_A; ECO_SECTOR_TOTAL; CUR_TYPE_USD; survey DA:126 (monthly average of employees times 12)',
    }),
    readyForAi: by.work.readyForAi.of(0.471, 2023),
    groups: estimatedBy(method.groupSplitCluster),
    payOfGroups: estimatedBy(method.payByGroupCluster),
    payMedian: estimatedBy(method.payFromTenths),
    bestPaidTenthFrom: estimatedBy(method.payFromTenths),
    paySpreadWithin: estimatedBy(method.paySpreadWithin),
    payOfTenths: by.work.payOfTenths.of(
      {
        d1: 0.01916,
        d2: 0.03466,
        d3: 0.04531,
        d4: 0.05402,
        d5: 0.06329,
        d6: 0.07381,
        d7: 0.0858,
        d8: 0.104,
        d9: 0.1406,
        d10: 0.3794,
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
    fullTimeHours: estimatedBy(method.fullTimeHoursFill),
    payWhereTheyCameFrom: estimatedBy(method.migrantsHome),
    workWhereTheyCameFrom: estimatedBy(method.migrantsHome),
    yearsInTheJob: estimatedBy(method.fillMedian),
  },

  jobs: {
    workers: withRest(
      joined(
        by.jobs.workers.of({ doctors: 0.006342 }, 2022),
        by.jobs.workers.of({ primary_teach: 0.009809 }, 2024, {
          at: 'SE.PRM.TCHR 2024 + SE.PRE.TCHR 2019 Teachers in primary and pre-primary education (number, World Bank WDI from UNESCO)',
          note: 'The newest count of each, from two different years: 38,731 primary teachers in 2024 and 11,231 pre-primary teachers in 2019, divided by all workers. The year of this record is the newer one. Teaching assistants and private-school teachers are counted differently between countries.',
        }),
      ),
      estimatedBy(
        method.occupationSplitCluster,
        method.detailPublishedNurses,
        method.detailSplitUs,
      ),
    ),
    pay: estimatedBy(method.payByOccupationUsSpread, method.healthPayRelation),
    hours: estimatedBy(method.hoursFill),
    byIsco: by.jobs.byIsco.of(
      {
        '1': 67_207,
        '2': 732_462,
        '3': 507_192,
        '4': 249_670,
        '5': 658_235,
        '7': 301_670,
        '8': 344_132,
        '96': 2_232_962,
      },
      2025,
    ),
    stateByIsic: estimatedBy(method.fillMedian),
    byIsic: table.jobs.byIsic.AZE,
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
    benefitReaches: by.jobLoss.benefitReaches.of(0.016, 2016, { note: '' }),
    assistance: estimatedBy(method.assistancePoorestPeers),
    assistanceReaches: estimatedBy(method.assistanceCoverage),
    notice: by.jobLoss.notice.of({ y1: 0.923, y5: 1.385, y10: 2.077 }, 2019, {
      at: words(
        'Panel 2003-2019, EW2020, Azerbaijan, Notice period for redundancy dismissal, ',
        { y1: '1 year of tenure: 4', y5: '5 years of tenure: 6', y10: '10 years of tenure: 9' },
        ' weeks',
      ),
    }),
    severance: by.jobLoss.severance.of({ y1: 1.4, y5: 1.7, y10: 2 }, 2019, {
      at: words(
        'Panel 2003-2019, EW2020, Azerbaijan, Severance pay for redundancy dismissal, ',
        {
          y1: '1 year of tenure: 6.07',
          y5: '5 years of tenure: 7.37',
          y10: '10 years of tenure: 8.67',
        },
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
    pensionReaches: by.leavingWork.pensionReaches.of(0.97, 2023),
    disabilityReaches: by.leavingWork.disabilityReaches.of(1, 2023),
    retireEarly: estimatedBy(method.earlyExitAgeMix),
    retireEarlyYears: estimatedBy(method.earlyExitYears),
    leaveIll: estimatedBy(method.earlyExitAgeMix),
    leaveIllYears: estimatedBy(method.earlyExitYears),
  },

  // The state

  state: {
    income: by.state.income.oecdTaxes.of(0.174035, 2025, {
      at: 'OECD Global Revenue Statistics (DF_RSGLOBAL), sector S1311, 2024, 17.37% of GDP; over IMF WoRLD revenue G1 2024 (37.08% of GDP): 46.9% of the state income; times the state income of the WEO, 37.15% of GDP (2025)',
      note: note.taxRevenue2,
    }),
    spends: by.state.spends.imfOutlook.of(0.34588672, 2025),
    onWelfare: by.state.onWelfare.of(0.086, 2024),
    onUnemployment: by.state.onUnemployment.imfStateBooks.of(0.000764242, 2024),
    onHealth: by.state.onHealth.of(0.0139353979, 2023),
    onPolice: by.state.onPolice.of(0.0197326, 2024),
    onPrisons: estimatedBy(method.fillMedian),
    balance: by.state.balance.imfOutlook.of(0.02558504, 2025),
    debt: by.state.debt.imfOutlook.of(0.20130641, 2025),
    interestPaid: by.state.interestPaid.imfOutlook.of(0.038596, 2025, {
      note: "Interest bill 0.8% of GDP over gross debt, general government, after the interest the state receives. The World Bank's interest payments of the central government give less (1.63% in 2024)",
    }),
    yearsUntilRepaid: estimatedBy(method.fillMedian),
    trusted: estimatedBy(method.gapMedianPeers),
    fund: measured(
      ofGdp(0.8298),
      from.sofazFigures.at(
        'SOFAZ, Recent figures, as of 30 September 2026: assets USD 74 003.9 million',
        2026,
        "State Oil Fund of the Republic of Azerbaijan: 74 billion US dollars against a GDP of 89. End of September 2026 over the IMF's GDP for 2026, an estimate of the IMF.",
      ),
      method.swfShareGdp,
    ),
    fundAbroad: measured(
      share(1),
      from.ifswfAze.at(
        'Principle 2: "SOFAZ is not permitted to invest domestically"',
        2025,
        'State Oil Fund.',
      ),
      method.fundRule,
    ),
    stateOwesTo: estimatedBy(method.debtHoldersBooks),
    invests: estimatedBy(method.fillMedian),
    budgetRule: by.state.budgetRule.imfFiscalRulesWb.of({ unread: 1 }, 2021, {
      at: 'LU_Fiscal_Rules_Thru_2022.dta, azerbaijan, 2021',
      note: note.budgetRuleState6,
    }),
    fundTakesIn: measured(
      share({ all: 1 }),
      from.sofaz2025.at(
        'Budget revenues: "SOFAZ\'s revenue from oil and gas agreements totaled 10 266.3 million manats"',
        2025,
        "The state's part under the agreements with oil companies. Taxes that the state's own oil company pays go to the budget and are not in it.",
      ),
      method.fundRule,
    ),
    fundGivesOut: measured(
      share({ budget: 1 }),
      from.ifswfAze.at(
        'Principle 2: "within the framework of the fiscal rule the Ministry of Finance determines the upper expenditure limit for SOFAZ"',
        2025,
        'The limit is set anew each year.',
      ),
      method.fundRule,
    ),
    fundGivesPerIncome: measured(
      ratio(1.411),
      from.sofaz2025.at(
        'Budget revenues and expenditures: "revenue from oil and gas agreements totaled 10 266.3 million manats"; "a total of 14 481.0 million manats were transferred into the state budget"',
        2025,
        'More went out than oil brought in. What the fund earns covered the rest.',
      ),
      method.fundOutIn,
    ),
  },

  taxation: normalTaxation.adjusted({
    brings: by.taxation.brings.oecdTaxes.of(
      {
        other: 0.00158332,
        consumption: 0.0868555,
        income: 0.014564,
        profit: 0.0537419,
        property: 0.00311015,
        social: 0,
        trade: 0.0141801,
      },
      2025,
      {
        at: words(
          'OECD Global Revenue Statistics (DF_RSGLOBAL), sector S1311, 2024, 17.37% of GDP; this kind is ',
          {
            other: '0.9%',
            consumption: '49.9%',
            income: '8.4%',
            profit: '30.9%',
            property: '1.8%',
            social: '0.0%',
            trade: '8.1%',
          },
          ' of the taxes, applied to tax_revenue',
        ),
      },
    ),
  }),

  // Money and banks

  currency: stillCurrency({
    name: 'Azerbaijani manat',
    bank: {
      rate: by.currency.rate.imfMfsIrMonthly.of(0.065, 2026, {
        at: 'IMF MFS_IR, MFS166_RT_PT_A_PT (monetary policy-related interest rate), monthly, 2026-M10',
      }),
    },
    seen: from.imfAr2026.at(
      'Appendix II.9, pp. 19-23: Azerbaijan, row "Stabilized arrangement", column "Other"',
      2026,
      note.monetaryRegime,
    ),
  }),

  money: {
    arrangement: by.money.arrangement.of({ stabilised: 1 }, 2026, {
      at: 'Appendix II.9, pp. 19-23: Azerbaijan, row "Stabilized arrangement", column "Other"',
    }),
    steeredAgainst: by.money.steeredAgainst.of({ USD: 1 }, 2026, {
      at: 'Appendix II.9, pp. 19-23: Azerbaijan, row "Stabilized arrangement", column "Other"',
    }),
    bankSteers: by.money.bankSteers.of({ indicators: 1 }, 2026, {
      at: 'Appendix II.9, pp. 19-23: Azerbaijan, row "Stabilized arrangement", column "Other"',
      note: note.policySteers,
    }),
    loansFollowTheRate: estimatedBy(method.loanRateFollows),
    inflationThisYear: by.money.inflationThisYear.of(0.058, 2026, {
      note: 'From December to December: 6.0%',
    }),
    mayLeave: measured(
      share({ free: 1 }),
      from.usStateClimateAze.at(
        '“Azerbaijan does not impose any statutory restrictions on converting, transferring, or repatriating funds associated with investments”',
        2025,
        'Whoever sends money has to say where it comes from',
      ),
      method.moneyMayLeave,
    ),
  },

  banks: {
    paysTimeSavers: by.banks.paysTimeSavers.wbDepositRate.of(0.0936, 2025),
    capital: by.banks.capital.of(0.0866, 2025),
    capitalForRisk: by.banks.capitalForRisk.of(0.1808, 2015),
    badLoans: by.banks.badLoans.of(0.01983202922, 2025),
    officeLoans: estimatedBy(method.officeLoansFromBankCredit),
    officesEmpty: estimatedBy(method.officeVacancyNatural),
    countryOwesBanksAbroad: by.banks.countryOwesBanksAbroad.of(1_732_000_000, 2025, {
      at: 'WS_LBS_D_PUB, 2025-Q4, stocks, claims, loans and deposits (G), all reporting countries (5A), counterparty AZ',
    }),
    countryOwesAbroadWithinAYear: by.banks.countryOwesAbroadWithinAYear.wbIdsShort.of(
      0.002921,
      2025,
    ),
  },

  // Trade, and what is owned abroad

  abroad: {
    inWhatHouseholdsBuy: estimatedBy(method.fillMedian),
    fuel: by.abroad.fuel.of(0.2659, 2025, {
      note: 'Exports of fuel 28.3% of GDP, imports 1.8%. Positive: the country loses when the price falls.',
    }),
    metals: by.abroad.metals.of(0.0011, 2025, {
      note: 'Exports of ores and metals 0.5% of GDP, imports 0.4%. Positive: the country loses when the price falls.',
    }),
    food: by.abroad.food.of(-0.0227, 2025, {
      note: 'Exports of food 1.7% of GDP, imports 4.0%. Positive: the country loses when the price falls.',
    }),
    visitorsSpend: by.abroad.visitorsSpend.of(0.026125, 2025),
    travellersSpend: by.abroad.travellersSpend.of(0.0203575, 2025),
    sentHome: by.abroad.sentHome.of(0.0196501, 2025),
    sentAway: by.abroad.sentAway.of(0.00847265, 2025),
    exportsBilledIn: by.abroad.exportsBilledIn.of(
      { other: 0.005716, EUR: 0.03561, own: 0.00466, USD: 0.954 },
      2023,
    ),
    importsBilledIn: by.abroad.importsBilledIn.of(
      { other: 0.09679, EUR: 0.1584, own: 0.0004227, USD: 0.7444 },
      2023,
    ),
    soldAtWorldPrice: by.abroad.soldAtWorldPrice.of(
      { food: 0.0331, fuel: 0.7392, metals: 0.009 },
      2025,
    ),
    boughtAtWorldPrice: by.abroad.boughtAtWorldPrice.of(
      { food: 0.104, fuel: 0.0649, metals: 0.0087 },
      2025,
    ),
    countryOwnsAbroad: by.abroad.countryOwnsAbroad.wbReserves.of({ reserves: 0.1785 }, 2025),
    earns: by.abroad.earns.of(
      {
        all: 0.03396,
        bonds: 0.001303,
        direct: 0.0125,
        loans: 0.003126,
        reserves: 0.005301,
        shares: 0.01173,
      },
      2025,
    ),
    pays: by.abroad.pays.of(
      { all: 0.06053, bonds: 0.003286, direct: 0.05094, loans: 0.006307, shares: 0 },
      2025,
    ),
    rateOfOtherBanks: estimatedBy(method.policyRateAbroad),
    stateDebtAbroadIn: by.abroad.stateDebtAbroadIn.of(
      { other: 0.0518, EUR: 0.1397, USD: 0.8085 },
      2025,
      {
        note: words(
          'Long-term debt abroad of the state and public companies, and what the state ',
          {
            other:
              'guarantees. 4% is in yen. Debt in its own money, if any, is in here: the source has no line for it.',
            rest: 'guarantees.',
          },
        ),
      },
    ),
  },

  links: {
    sellsTo: table.links.sellsTo.AZE,
    ownsCompaniesIn: table.links.ownsCompaniesIn.AZE,
  },

  // What the country makes

  economy: {
    gdp: by.economy.gdp.worldBank.of(75_937_647_060, 2025),
    gdpAtHomePrices: by.economy.gdpAtHomePrices.of(267_574_997_500, 2025),
    growth: by.economy.growth.of(0.01449855911, 2025),
    usualGrowth: by.economy.usualGrowth.of(0.02486, 2031),
    usualRiseOfPrices: by.economy.usualRiseOfPrices.of(0.02468, 2031, {
      note: 'Middle of the last three years of the forecast: 1.9, 2.5, 2.6%',
    }),
    inflation: by.economy.inflation.of(0.05622087881, 2025),
    inflationExpected: by.economy.inflationExpected.of(0.0469722, 2031, {
      note: 'Yearly projections: 2026 5.8%, 2027 5.6%, 2028 4.8%, 2029 4.0%, 2030 4.0%, 2031 4.0%',
    }),
    inflationByYear: joined(
      by.economy.inflationByYear.of({ '2026': 0.058 }, 2026, {
        note: note.inflationExpectedByYear,
      }),
      by.economy.inflationByYear.of({ '2027': 0.056 }, 2027),
      by.economy.inflationByYear.of({ '2028': 0.048 }, 2028),
      by.economy.inflationByYear.of({ '2029': 0.04 }, 2029),
      by.economy.inflationByYear.of({ '2030': 0.04 }, 2030),
      by.economy.inflationByYear.of({ '2031': 0.04 }, 2031),
    ),
    householdsBuy: by.economy.householdsBuy.worldBank.of(0.59368753, 2025),
    investment: by.economy.investment.worldBank.of(0.1629161696, 2025),
    stateBuys: by.economy.stateBuys.worldBank.of(0.1552868452, 2025),
    exports: by.economy.exports.worldBank.of(0.4302221637, 2025),
    imports: by.economy.imports.worldBank.of(0.3680736518, 2025),
    goesToWorkers: by.economy.goesToWorkers.of(0.48225, 2025),
    capitalPerGdp: by.economy.capitalPerGdp.of(2.473, 2023),
    wearOfCapital: by.economy.wearOfCapital.of(0.0607, 2023),
    wearsOutWithoutHomes: estimatedBy(method.wearWithoutHomes),
    homes: estimatedBy(method.banksFill),
    wearOfHomes: estimatedBy(method.banksFill),
    resourceRents: by.economy.resourceRents.of(0.2994, 2021),
    slumpsLast: estimatedBy(method.slumpMonths),
    miningIsFuel: estimatedBy(method.miningFuelShareRents),
    miningIsTheStates: estimatedBy(method.miningStateShareImf),
  },

  industries: {
    valueAdded: withRest(
      by.industries.valueAdded.undataAccounts.of(
        {
          agri: 0.05925217283529831,
          mining: 0.2564673803584985,
          utilities: 0.013613336018715044,
          construction: 0.06527104280601732,
          info_comms: 0.02067175856352735,
          real_estate: 0.03850062744976529,
          admin_support: 0.008216493407904318,
          public_admin: 0.0462538925124328,
          education: 0.03479325142919113,
          arts_sport: 0.00790044463724108,
          personal_household: 0.012394069437774026,
        },
        2025,
        {
          at: words(
            'UNdata, National Accounts Official Country Data, Table 2.4, series 1000, 2025, ISIC Rev. 4 ',
            {
              agri: 'A',
              mining: 'B',
              utilities: 'D and E',
              construction: 'F',
              info_comms: 'J',
              real_estate: 'L',
              admin_support: 'N',
              public_admin: 'O',
              education: 'P',
              arts_sport: 'R',
              personal_household: 'S',
            },
            ' over B.1*g.',
          ),
          note: { personal_household: 'Household work has no separate line.', rest: '' },
        },
      ),
      estimatedBy(method.industryAccounts),
    ),
    paysEmployees: withRest(
      by.industries.paysEmployees.of(
        {
          agri: 0.2439,
          mining: 0.05418,
          construction: 0.3033,
          info_comms: 0.3326,
          real_estate: 0.08707,
          admin_support: 0.7803,
          public_admin: 0.9186,
          education: 0.8866,
          arts_sport: 0.7148,
          personal_household: 0.7318,
        },
        2024,
      ),
      estimatedBy(method.kindPayGroup, method.fillMedian),
    ),
    workForThemselves: estimatedBy(method.fillMedian),
    workers: estimatedBy(method.sectorSplitCluster),
    soldToHouseholds: estimatedBy(method.fillMedian),
    soldAbroad: estimatedBy(method.fillMedian, method.miningExportShare),
    groups: estimatedBy(method.groupBySectorCluster),
    buildsFor: estimatedBy(method.constructionShareFill),
    capital: estimatedBy(method.capitalFill),
    /** Nobody publishes what its industries buy from each other, so it has the table of the world. */
    buysFrom: worldSupply,
  },

  companies: {
    debt: estimatedBy(method.companyDebtFill),
    bankLoans: estimatedBy(method.bankLoansCompaniesCredit),
    loanRate: by.companies.loanRate.wbLendingRate.of(0.1534, 2025),
    cash: estimatedBy(method.banksFill),
    profitsOwnedAbroad: by.companies.profitsOwnedAbroad.of(0.1186, 2023, {
      at: 'IMF BOP, debit: D_F5_D4S (direct investment income on equity, with reinvested earnings) + P_F5_D4S (portfolio equity income) when reported for every year, 2021, 2022, 2023, 0.0614 of GDP (World Bank NY.GDP.MKTP.CD); over GDP times one minus the labour share (0.5177 of GDP)',
    }),
    profitsFromAbroad: by.companies.profitsFromAbroad.of(0.0162, 2023),
    machinesFromAbroad: estimatedBy(method.machineImportFill),
    marketValue: by.companies.marketValue.of(0.020715, 2025),
    pricePerProfit: estimatedBy(method.fillMedian),
    safeReturn: estimatedBy(method.safeReturn),
    ownersAskForRisk: by.companies.ownersAskForRisk.of(0.0708, 2026),
    lendersAskForRisk: estimatedBy(method.lendersAskRisk),
    lostToCrime: estimatedBy(method.gapMedianPeers),
    theftInsured: estimatedBy(method.gapMedianPeers),
    capital: estimatedBy(method.capitalFill),
    borrowed: estimatedBy(method.fillMedian),
    profitTax: by.companies.profitTax.of(0.2, 2026),
    newCapitalTax: by.companies.newCapitalTax.of(0.32934, 2025),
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
        d1: 0.0485,
        d2: 0.0593,
        d3: 0.0662,
        d4: 0.0729,
        d5: 0.0794,
        d6: 0.0872,
        d7: 0.0973,
        d8: 0.1112,
        d9: 0.1362,
        d10: 0.2418,
      },
      2005,
      {
        at: words('PIP pip endpoint, survey HBS 2005, welfare_type=consumption; ', {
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
        note: 'Survey measures consumption, not income: poor people spend almost all they get, so shares are more equal than income shares would be. The newest survey with tenths of the population is from 2005, 21 years old: it may no longer show how income is shared today',
      },
    ),
    inequality: by.households.inequality.of(0.2655, 2005, {
      at: 'PIP pip endpoint, survey HBS 2005, welfare_type=consumption; gini',
      note: 'Survey measures consumption, not income: poor people spend almost all they get, so shares are more equal than income shares would be. The newest survey with tenths of the population is from 2005, 21 years old: it may no longer show how income is shared today',
    }),
    wealth: estimatedBy(method.fillMedian),
    spend: by.households.spend.incomeSurveys.of(
      {
        d1: 0.0485,
        d2: 0.0593,
        d3: 0.0662,
        d4: 0.0729,
        d5: 0.0794,
        d6: 0.0872,
        d7: 0.0973,
        d8: 0.1112,
        d9: 0.1362,
        d10: 0.2418,
      },
      2005,
      {
        note: 'The survey measures consumption, so this is the share of household spending of each tenth, ranked by spending. The newest survey with tenths of the population is from 2005, 21 years old: it may no longer show how income is shared today',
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
    povertyLine: by.households.povertyLine.of(1336, 2025, {
      at: 'PIP pip endpoint, year 2025, fill_gaps, column spl: 9.635 international dollars of 2021 a day',
      note: '9.63 a day in international dollars of 2021. The newest survey is of 2005, and the World Bank carries it on to 2025. What one person lives on, after taxes and help from the state; pay is before tax, and one pay often feeds a family.',
    }),
    belowPovertyLine: by.households.belowPovertyLine.of(0.0399, 2025, {
      note: 'Share of all people whose household has less than the line for each of its members. The newest survey is of 2005, and the World Bank carries it on to 2025.',
    }),
    otherEarner: estimatedBy(method.otherEarnerFilled),
    online: by.households.online.of(0.908, 2025),
    electricity: by.households.electricity.of(1, 2024),
  },

  homes: {
    tenure: by.homes.tenure.undataCensusHomes.of({ rent_market: 0.0185 }, 2019),
    taxOfGdp: estimatedBy(method.homeTaxGdp),
  },

  baskets: {
    spending: estimatedBy(method.spendingShareFill),
    byIndustry: estimatedBy(method.spendingRatioFill),
    incomeFrom: estimatedBy(method.fillMedian),
  },

  // Crime

  crime: {
    murders: by.crime.murders.of(2.161, 2023),
    thefts: estimatedBy(method.gapMedianPeers),
  },
});
