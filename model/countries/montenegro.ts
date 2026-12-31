import { countryModel } from '../kit/country';
import { estimatedBy, withRest } from '../kit/estimate';
import { joined, measured, ratio, share, words } from '../kit/number';
import * as method from '../methods';
import { foreignMoney } from '../money/currency';
import * as note from '../notes';
import * as by from '../series';
import * as from from '../sources';
import * as table from '../tables';
import { normalTaxation } from '../taxation/normal';
import { worldSupply } from '../work/supply';
import { euro } from '../money/euro';

export const montenegro = countryModel({
  name: 'Montenegro',
  code: 'MNE',
  region: 'Europe and Central Asia',
  incomeLevel: 'Upper-middle income',

  // Who lives there

  population: {
    size: by.population.size.of(623_115, 2025),
    ages: by.population.ages.of(
      { '0_14': 0.178804828, '15_64': 0.6382550823, '65_plus': 0.1829400897 },
      2025,
    ),
    yearsOfLife: by.population.yearsOfLife.of(77.89, 2024),
    middleAgeOfAdults: by.population.middleAgeOfAdults.of(49.1, 2026),
    yearsLeftAtMiddleAge: by.population.yearsLeftAtMiddleAge.of(30.3, 2026, {
      note: 'At the age of 49.1, if people of each age go on dying as often as now',
    }),
    deathsOfWorkingAge: estimatedBy(method.workingAgeDeathsFromAdultMortality),
    suicides: by.population.suicides.of(11.31, 2021),
    beliefs: by.population.beliefs.of(
      { other: 0.041, christian: 0.755, muslim: 0.191, unaffiliated: 0.012 },
      2011,
      {
        at: 'The World Factbook, edition of January 2026, europe/mj, People and Society: Religions',
        note: 'The Factbook lists: Orthodox 72.1%, Muslim 19.1%, Catholic 3.4%, atheist 1.2%, other 1.5%, unspecified 2.6% (2011 est.). We add up the groups it names into seven.',
      },
    ),
    cameFrom: table.population.cameFrom.MNE,
    netMigration: by.population.netMigration.of(0.00108, 2024),
  },

  // Work and pay

  work: {
    force: by.work.force.of(331_689, 2025),
    employed: by.work.employed.of(293_338, 2025),
    unemployed: by.work.unemployed.of(0.115623, 2025),
    outForAYear: by.work.outForAYear.of(0.684262, 2025, {
      at: 'UNE_TUNE_SEX_AGE_DUR_NB_A; sex=SEX_T; DUR_AGGREGATE_MGE12 / the sum of all durations given; survey BA:14129',
    }),
    findWorkInAMonth: by.work.findWorkInAMonth.of(0.0377, 2025, {
      at: 'Eurostat lfsi_long_q, wstatus=UNE_EMP, unit=PC_UNE, s_adj=SA, sex=T, mean of last 2 quarters (quarterly 10.9%)',
    }),
    takePart: by.work.takePart.of(0.63836, 2025),
    forTheState: measured(
      share(0.3114),
      from.ilostatStateEmploys.at(
        'EMP_TEMP_SEX_ECO_INS_NB_A, MNE, BA:14129, both sexes, public over all',
        2020,
        'The surveys of 2022 to 2024 have the state as the employer of more than 80% of all at work, also in shops. That can’t be, so this is the last one before',
      ),
    ),
    selfEmployed: by.work.selfEmployed.of(0.173997, 2025),
    informal: estimatedBy(method.fillClusterMedian),
    averagePay: by.work.averagePay.of(11157.588, 2022, {
      at: 'EAR_EMTA_SEX_ECO_CUR_NB_A; ECO_SECTOR_TOTAL; CUR_TYPE_USD; survey DA:470 (monthly average of employees times 12)',
    }),
    readyForAi: by.work.readyForAi.of(0.504, 2023),
    groups: estimatedBy(method.groupSplitOwn),
    payOfGroups: estimatedBy(method.payByGroup),
    payMedian: estimatedBy(method.payFromTenths),
    bestPaidTenthFrom: estimatedBy(method.payFromTenths),
    paySpreadWithin: estimatedBy(method.paySpreadWithin),
    payOfTenths: by.work.payOfTenths.of(
      {
        d1: 0.02105,
        d2: 0.03976,
        d3: 0.0526,
        d4: 0.06363,
        d5: 0.07443,
        d6: 0.08705,
        d7: 0.1021,
        d8: 0.1215,
        d9: 0.1552,
        d10: 0.2827,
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
    bornAbroad: by.work.bornAbroad.of(0.0802, 2024, {
      at: 'ILOSTAT EMP_TEMP_SEX_OCU_CBR_NB_A, 2024, survey BA:14129, OCU_ISCO08_TOTAL, CBR_BIR_FOREIGN / CBR_BIR_TOTAL',
    }),
    withoutCitizenship: by.work.withoutCitizenship.of(0.0298, 2024, {
      at: 'ILOSTAT EMP_TEMP_SEX_OCU_CCT_NB_A, 2024, survey BA:14129, OCU_ISCO08_TOTAL, CCT_CIT_NONCIT / CCT_CIT_TOTAL',
    }),
    bornAbroadByGroup: estimatedBy(method.migrantsByGroup),
    withoutCitizenshipByGroup: estimatedBy(method.migrantsByGroup),
    ageWithoutCitizenship: estimatedBy(method.noncitizenAge),
    lowestPay: estimatedBy(method.minimumFromAverage),
    fullTimeHours: by.work.fullTimeHours.of(1.007, 2025, {
      at: 'lfsa_ewhuis, ME, 2025, employees, all occupations: full-time 42.7 over all 42.4 hours',
    }),
    payWhereTheyCameFrom: estimatedBy(method.migrantsHome),
    workWhereTheyCameFrom: estimatedBy(method.migrantsHome),
  },

  jobs: {
    workers: estimatedBy(
      method.occupationSplitOwn,
      method.detailPublishedLowered,
      method.detailPublishedNurses,
      method.detailSplitUs,
    ),
    pay: estimatedBy(method.payByOccupationUsSpread, method.healthPayRelation),
    hours: withRest(table.jobs.hours.MNE, estimatedBy(method.hoursOfGroup)),
    byIsco: by.jobs.byIsco.of(
      {
        '1': 13_900,
        '2': 58_361,
        '3': 40_017,
        '4': 30_426,
        '5': 70_103,
        '7': 25_073,
        '8': 24_040,
        '96': 31_418,
      },
      2025,
    ),
    stateByIsic: table.jobs.stateByIsic.MNE,
    byIsic: table.jobs.byIsic.MNE,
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
    benefitReaches: by.jobLoss.benefitReaches.of(0.233, 2022, { note: '' }),
    assistance: estimatedBy(method.assistancePoorestPeers),
    assistanceReaches: estimatedBy(method.assistanceCoverage),
    haveARight: estimatedBy(method.benefitRightAfterJobLoss),
    notice: by.jobLoss.notice.of({ y1: 0.989, y5: 0.989, y10: 0.989 }, 2019, {
      at: words(
        'Panel 2003-2019, EW2020, Montenegro, Notice period for redundancy dismissal, ',
        { y1: '1 year', y5: '5 years', y10: '10 years' },
        ' of tenure: 4.29 weeks',
      ),
    }),
    severance: by.jobLoss.severance.of({ y1: 0.3, y5: 1.5, y10: 3 }, 2019, {
      at: words(
        'Panel 2003-2019, EW2020, Montenegro, Severance pay for redundancy dismissal, ',
        {
          y1: '1 year of tenure: 1.3',
          y5: '5 years of tenure: 6.5',
          y10: '10 years of tenure: 13',
        },
        ' weeks',
      ),
    }),
    temporary: by.jobLoss.temporary.eurostatTemporary.of(0.23, 2025, {
      at: 'lfsa_etgais / lfsa_eegais, 2025, 15 to 74 years: 51.3 of 223 thousand',
    }),
    temporaryByGroup: estimatedBy(method.temporaryByGroup),
    temporaryLasts: estimatedBy(method.fillMedian),
    shortTimeMonths: estimatedBy(method.lawNotRead),
  },

  leavingWork: {
    pensionAge: estimatedBy(method.pensionAgeFill),
    pension: estimatedBy(method.fillMedian),
    pensionReaches: by.leavingWork.pensionReaches.of(0.78, 2020),
    disabilityReaches: by.leavingWork.disabilityReaches.of(1, 2021),
    retireEarly: estimatedBy(method.earlyExitAgeMix),
    retireEarlyYears: estimatedBy(method.earlyExitYears),
    leaveIll: estimatedBy(method.earlyExitAgeMix),
    leaveIllYears: estimatedBy(method.earlyExitYears),
  },

  // The state

  state: {
    income: by.state.income.imfWorld.of(0.356724, 2025, {
      at: 'IMF WoRLD, sector S13, 2024: taxes G11 + social security contributions G121, 35.64% of GDP; over IMF WoRLD revenue G1 2024 (40.67% of GDP): 87.6% of the state income; times the state income of the WEO, 40.70% of GDP (2025)',
      note: note.taxRevenue3,
    }),
    spends: by.state.spends.imfOutlook.of(0.44973873, 2025),
    onWelfare: estimatedBy(method.fillMedian),
    onUnemployment: estimatedBy(method.unemploymentSpending),
    onHealth: by.state.onHealth.of(0.0669406366, 2023),
    onPolice: estimatedBy(method.fillMedian),
    onPrisons: estimatedBy(method.fillMedian),
    balance: by.state.balance.imfOutlook.of(-0.04273785, 2025),
    debt: by.state.debt.imfOutlook.of(0.63499725, 2025),
    interestPaid: by.state.interestPaid.imfOutlook.of(0.031455, 2025, {
      note: 'Interest bill 2.0% of GDP over gross debt, general government, after the interest the state receives. The World Bank has no interest payments for this country since 2019 to compare it with',
    }),
    yearsUntilRepaid: estimatedBy(method.fillMedian),
    trusted: estimatedBy(method.gapMedianPeers),
    fund: by.state.fund.usIcs2025Measured.of(0, 2025, {
      at: 'section 6, Sovereign Wealth Funds, MNE: "There are no sovereign wealth funds in Montenegro."',
    }),
    assetsAbroad: by.state.assetsAbroad.of(0, 2025),
    stateOwesTo: estimatedBy(method.debtHoldersFill),
    invests: estimatedBy(method.fillMedian),
    budgetRule: by.state.budgetRule.imfFiscalRulesWb.of({ unread: 1 }, 2021, {
      at: 'LU_Fiscal_Rules_Thru_2022.dta, Montenegro, Rep. of, 2021',
    }),
  },

  taxation: normalTaxation.adjusted({
    brings: by.taxation.brings.imfWorld.of(
      {
        other: 0.00561045,
        consumption: 0.208158,
        income: 0.0249555,
        profit: 0.0280162,
        property: 0.0159791,
        social: 0.0660978,
        trade: 0.00790737,
      },
      2025,
      {
        at: words(
          'IMF WoRLD, sector S13, 2024: taxes G11 + social security contributions G121, 35.64% of GDP; this kind is ',
          {
            other: '1.6%',
            consumption: '58.4%',
            income: '7.0%',
            profit: '7.9%',
            property: '4.5%',
            social: '18.5%',
            trade: '2.2%',
          },
          ' of the taxes, applied to tax_revenue',
        ),
      },
    ),
  }),

  // Money and banks

  currency: foreignMoney(
    euro,
    from.imfAr2026.at(
      'Appendix II.9, pp. 19-23: Montenegro, row "No separate legal tender", column "Exchange rate anchor, euro"',
      2026,
      note.monetaryRegime,
    ),
  ),

  money: {
    arrangement: by.money.arrangement.of({ foreign: 1 }, 2026, {
      at: 'Appendix II.9, pp. 19-23: Montenegro, row "No separate legal tender", column "Exchange rate anchor, euro"',
    }),
    inflationThisYear: by.money.inflationThisYear.of(0.03478, 2026, {
      note: note.inflationThisYear4,
    }),
  },

  banks: {
    paysTimeSavers: by.banks.paysTimeSavers.wbDepositRate.of(0.0027, 2025),
    capital: by.banks.capital.of(0.099, 2025),
    capitalForRisk: estimatedBy(method.banksFill),
    badLoans: by.banks.badLoans.of(0.03044853178, 2025),
    officeLoans: estimatedBy(method.officeLoansFromBankCredit),
    officesEmpty: estimatedBy(method.officeVacancyNatural),
    countryOwesBanksAbroad: by.banks.countryOwesBanksAbroad.of(1_676_000_000, 2025, {
      at: 'WS_LBS_D_PUB, 2025-Q4, stocks, claims, loans and deposits (G), all reporting countries (5A), counterparty ME',
    }),
    countryOwesAbroadWithinAYear: by.banks.countryOwesAbroadWithinAYear.wbIdsShort.of(
      0.04418,
      2025,
    ),
  },

  // Trade, and what is owned abroad

  abroad: {
    inWhatHouseholdsBuy: by.abroad.inWhatHouseholdsBuy.figaro.of(0.5348, 2024, {
      at: 'FIGARO naio_10_fcp_ii4, 2024, c_dest ME, column P3_S14 (households), with the imports of every industry for the content of home-made products',
      note: 'Of what households buy, 39.4% is imported as it is or bought abroad and 14.1% is the imported part of things made at home. At basic prices, without taxes on products.',
    }),
    fuel: by.abroad.fuel.of(-0.041, 2025, {
      note: 'Exports of fuel 1.6% of GDP, imports 5.8%. Positive: the country loses when the price falls.',
    }),
    metals: by.abroad.metals.of(0.003, 2025, {
      note: 'Exports of ores and metals 1.0% of GDP, imports 0.7%. Positive: the country loses when the price falls.',
    }),
    food: by.abroad.food.of(-0.115, 2025, {
      note: 'Exports of food 1.3% of GDP, imports 12.8%. Positive: the country loses when the price falls.',
    }),
    visitorsSpend: by.abroad.visitorsSpend.of(0.182749, 2025),
    travellersSpend: by.abroad.travellersSpend.of(0.0110266, 2025),
    sentHome: by.abroad.sentHome.of(0.0959996, 2025),
    sentAway: by.abroad.sentAway.of(0.0258451, 2025),
    exportsBilledIn: by.abroad.exportsBilledIn.of(
      { other: 0.001919, EUR: 0.8218, USD: 0.1763 },
      2023,
      { note: note.exportsBilledIn2 },
    ),
    importsBilledIn: by.abroad.importsBilledIn.of(
      { other: 0.008838, EUR: 0.928, USD: 0.06318 },
      2023,
      { note: note.importsBilledIn2 },
    ),
    soldAtWorldPrice: by.abroad.soldAtWorldPrice.of(
      { food: 0.0298, fuel: 0.0528, metals: 0.029 },
      2025,
    ),
    boughtAtWorldPrice: by.abroad.boughtAtWorldPrice.of(
      { food: 0.1921, fuel: 0.0847, metals: 0.0137 },
      2025,
    ),
    countryOwnsAbroad: by.abroad.countryOwnsAbroad.imfIipKinds.of(
      {
        all: 0.8122,
        bonds: 0.1595,
        derivatives: 3.82e-7,
        direct: 0.04524,
        loans: 0.3126,
        reserves: 0.238,
        shares: 0.05687,
      },
      2025,
    ),
    countryOwesAbroad: by.abroad.countryOwesAbroad.of(
      {
        all: 1.958,
        bonds: 0.3559,
        derivatives: 0.0001952,
        direct: 0.8955,
        loans: 0.7066,
        shares: 0,
      },
      2025,
    ),
    earns: by.abroad.earns.of(
      { all: 0.01868, bonds: 0.003805, direct: 0.00675, loans: 0.006706, shares: 0.001415 },
      2025,
      {
        at: words(
          'IMF BOP, MNE, CD_T, ',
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
      { all: 0.0407, bonds: 0.0122, direct: 0.01618, loans: 0.01229, shares: 0.00001993 },
      2025,
    ),
    rateOfOtherBanks: estimatedBy(method.policyRateAbroad),
    sellsMachines: by.abroad.sellsMachines.of(0.000018, 2023, {
      at: 'naio_10_fcp_ii4; c_orig=ME; all c_dest but its own; ind_ava=J62_63+C26+C28; all ind_use; 2023',
    }),
    stateDebtAbroadIn: by.abroad.stateDebtAbroadIn.of(
      { other: 0.000001, EUR: 0.7015, USD: 0.2985 },
      2025,
      {
        note: words(
          'Long-term debt abroad of the state and public companies, and what the state ',
          { EUR: 'guarantees. This is its own money.', rest: 'guarantees.' },
        ),
      },
    ),
    countryOwnsAbroadIn: estimatedBy(method.currencySharesFilled),
    countryOwesAbroadIn: estimatedBy(method.currencySharesFilled),
    agreements: joined(
      by.abroad.agreements.wtoRta.of(
        { cefta: 2007, efta_montenegro: 2012, turkey_montenegro: 2010, ukraine_montenegro: 2013 },
        2026,
        {
          at: words(
            'Export of all agreements, sheet 1, RTA ID ',
            {
              cefta: '4,',
              efta_montenegro: '765,',
              turkey_montenegro: '708,',
              ukraine_montenegro: '868,',
            },
            ' columns Current signatories, Type and Entry into Force',
          ),
          note: words(
            '',
            {
              cefta: 'Central European Free Trade Agreement (CEFTA) 2006:',
              efta_montenegro: 'EFTA - Montenegro:',
              turkey_montenegro: 'Türkiye - Montenegro:',
              ukraine_montenegro: 'Ukraine - Montenegro:',
            },
            ' free trade in goods.',
          ),
        },
      ),
      by.abroad.agreements.ecTradeAgreements.of({ eu_montenegro: 2010 }, 2026),
    ),
  },

  links: {
    sellsTo: table.links.sellsTo.MNE,
    ownsCompaniesIn: table.links.ownsCompaniesIn.MNE,
  },

  // What the country makes

  economy: {
    gdp: by.economy.gdp.worldBank.of(9_343_898_474, 2025),
    gdpAtHomePrices: by.economy.gdpAtHomePrices.of(22_338_477_190, 2025),
    growth: by.economy.growth.of(0.03328592781, 2025),
    usualGrowth: by.economy.usualGrowth.of(0.03, 2031, { note: note.trendGrowthReal3 }),
    usualRiseOfPrices: by.economy.usualRiseOfPrices.of(0.022, 2031, {
      note: 'Middle of the last three years of the forecast: 2.3, 2.2, 2.2%',
    }),
    inflation: by.economy.inflation.of(0.03899210457, 2025),
    inflationExpected: by.economy.inflationExpected.of(0.0261043, 2031, {
      note: 'Yearly projections: 2026 3.5%, 2027 3.3%, 2028 2.3%, 2029 2.2%, 2030 2.2%, 2031 2.2%',
    }),
    inflationByYear: joined(
      by.economy.inflationByYear.of({ '2026': 0.034778 }, 2026, {
        note: note.inflationExpectedByYear,
      }),
      by.economy.inflationByYear.of({ '2027': 0.032731 }, 2027),
      by.economy.inflationByYear.of({ '2028': 0.022758 }, 2028),
      by.economy.inflationByYear.of({ '2029': 0.022085 }, 2029),
      by.economy.inflationByYear.of({ '2030': 0.02218 }, 2030),
      by.economy.inflationByYear.of({ '2031': 0.02218 }, 2031),
    ),
    householdsBuy: by.economy.householdsBuy.worldBank.of(0.8227996553, 2025),
    investment: by.economy.investment.worldBank.of(0.2282326984, 2025),
    stateBuys: by.economy.stateBuys.worldBank.of(0.1715309216, 2025),
    exports: by.economy.exports.worldBank.of(0.3959771679, 2025),
    imports: by.economy.imports.worldBank.of(0.6561508, 2025),
    goesToWorkers: by.economy.goesToWorkers.of(0.51373, 2025),
    capitalPerGdp: by.economy.capitalPerGdp.of(3.5004, 2023),
    wearOfCapital: by.economy.wearOfCapital.of(0.0423, 2023),
    wearsOutWithoutHomes: estimatedBy(method.wearWithoutHomes),
    homes: estimatedBy(method.banksFill),
    wearOfHomes: estimatedBy(method.banksFill),
    resourceRents: by.economy.resourceRents.of(0.0064, 2021),
    slumpsLast: estimatedBy(method.slumpMonths),
    miningIsFuel: estimatedBy(method.miningFuelShareRents),
    miningIsTheStates: estimatedBy(method.miningStateShareFill),
  },

  industries: {
    valueAdded: withRest(
      by.industries.valueAdded.undataAccounts.of(
        { agri: 0.033669, construction: 0.037769, info_comms: 0.039507, real_estate: 0.06352 },
        2025,
        {
          at: words(
            'UNdata, National Accounts Official Country Data, Table 2.4, series 1000, ISIC rev. 4 ',
            { agri: 'A', construction: 'F', info_comms: 'J', real_estate: 'L' },
            ' over B.1*g, 2025',
          ),
        },
      ),
      estimatedBy(method.sectorAccounts, method.foodFactories),
    ),
    paysEmployees: withRest(
      measured(
        ratio({
          agri: 0.09819,
          mining: 0.7026,
          utilities: 0.7479,
          construction: 0.7576,
          info_comms: 0.5496,
          real_estate: 0.09147,
          admin_support: 0.8409,
          public_admin: 0.8551,
          education: 0.8833,
          arts_sport: 0.6168,
          personal_household: 0.6015,
        }),
        from.eurostatNamaPay.at(
          words(
            'Eurostat nama_10_a64, D1 over B1G at current prices, NACE ',
            {
              agri: 'A,',
              mining: 'B,',
              utilities: 'D E,',
              construction: 'F,',
              info_comms: 'J,',
              real_estate: 'L,',
              admin_support: 'N,',
              public_admin: 'O U,',
              education: 'P,',
              arts_sport: 'R,',
              personal_household: 'S T,',
            },
            ' 2025',
          ),
          2025,
        ),
      ),
      estimatedBy(method.kindPayGroup),
    ),
    workForThemselves: withRest(
      joined(
        by.industries.workForThemselves.ilostatStatusKind.of(
          {
            agri: 0.8903,
            construction: 0.36,
            info_comms: 0.0501,
            real_estate: 0.378,
            admin_support: 0.1526,
            education: 0.01815,
            arts_sport: 0.0464,
            personal_household: 0.4422,
          },
          2025,
        ),
        by.industries.workForThemselves.ilostatStatusKindStatusByRest.of(
          { mining: 0, utilities: 0.01538, public_admin: 0 },
          2025,
          {
            at: words(
              'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 ',
              { mining: 'B,', utilities: 'D E,', public_admin: 'O U,' },
              ' 2025',
            ),
          },
        ),
      ),
      estimatedBy(method.kindPayGroup),
    ),
    workers: estimatedBy(method.sectorSplitCluster),
    soldToHouseholds: estimatedBy(method.fillMedian),
    soldToTheState: table.industries.soldToTheState.MNE,
    soldAsInvestment: table.industries.soldAsInvestment.MNE,
    soldAbroad: estimatedBy(method.fillMedian),
    groups: estimatedBy(method.groupBySectorCluster),
    buildsFor: estimatedBy(method.constructionShareFill),
    capital: estimatedBy(method.capitalFill),
    householdsBuy: table.industries.householdsBuy.MNE,
    householdsBuyAbroad: table.industries.householdsBuyAbroad.MNE,
    /** Nobody publishes what its industries buy from each other, so it has the table of the world. */
    buysFrom: worldSupply,
  },

  companies: {
    debt: estimatedBy(method.companyDebtFill),
    bankLoans: estimatedBy(method.bankLoansCompaniesCredit),
    loanRate: by.companies.loanRate.wbLendingRate.of(0.0632, 2025),
    cash: estimatedBy(method.banksFill),
    profitsOwnedAbroad: by.companies.profitsOwnedAbroad.of(0.0221, 2023, {
      at: 'IMF BOP, debit: D_F5_D4S (direct investment income on equity, with reinvested earnings) + P_F5_D4S (portfolio equity income), 2021, 2022, 2023, 0.0107 of GDP (World Bank NY.GDP.MKTP.CD); over GDP times one minus the labour share (0.4863 of GDP)',
    }),
    profitsFromAbroad: by.companies.profitsFromAbroad.of(0.0013, 2023),
    machinesFromAbroad: by.companies.machinesFromAbroad.of(0.7826, 2023, {
      at: 'naio_10_fcp_ii4; c_dest=ME; ind_ava=J62_63+C26+C28; all ind_use; 2023',
      note: 'Imported over all use of software and computer services, computers and electronics, and machinery (J62_63 0.45, C26 1.00, C28 1.00)',
    }),
    pricePerProfit: estimatedBy(method.fillMedian),
    safeReturn: estimatedBy(method.safeReturn),
    ownersAskForRisk: by.companies.ownersAskForRisk.of(0.101, 2026),
    lendersAskForRisk: estimatedBy(method.lendersAskRisk),
    lostToCrime: estimatedBy(method.businessCrimeScaled),
    theftInsured: estimatedBy(method.insuredTheftScaled),
    capital: estimatedBy(method.capitalFill),
    borrowed: estimatedBy(method.fillMedian),
    profitTax: by.companies.profitTax.of(0.15, 2026),
    newCapitalTax: estimatedBy(method.newCapitalTaxFill),
    employersCloseBySize: estimatedBy(method.largeClosingElsewhere),
    staffInClosingBySize: estimatedBy(method.largeClosingElsewhere),
  },

  farms: {
    capitalPerWorker: estimatedBy(method.farmCapital),
    workers: by.farms.workers.of({ alone: 0.5977, employees: 0.1097, helping: 0.2927 }, 2025, {
      at: 'EMP_TEMP_SEX_STE_ECO_NB, BA:14129, ECO_AGGREGATE_AGR, 2025',
      note: note.farmWorkersByStatus2,
    }),
  },

  // Households and homes

  households: {
    income: by.households.income.of(
      {
        d1: 0.0214,
        d2: 0.041,
        d3: 0.0549,
        d4: 0.0665,
        d5: 0.079,
        d6: 0.0929,
        d7: 0.1109,
        d8: 0.1293,
        d9: 0.1571,
        d10: 0.2469,
      },
      2021,
      {
        at: words('PIP pip endpoint, survey SILC-C 2021, welfare_type=income; ', {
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
    inequality: by.households.inequality.of(0.343, 2021, {
      at: 'PIP pip endpoint, survey SILC-C 2021, welfare_type=income; gini',
      note: note.gini3,
    }),
    wealth: estimatedBy(method.fillMedian),
    spend: estimatedBy(method.fillMedian),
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
    cannotPayAMonthOfBasics: by.households.cannotPayAMonthOfBasics.of(0.48, 2024),
    mortgagesUnpaid: estimatedBy(method.mortgageNplFromBankNpl),
    eatOutCheaply: estimatedBy(method.eatingOutCheapFill),
    rent: estimatedBy(method.actualRentTotal),
    rentByIncome: by.households.rentByIncome.of(
      { q1: 0.024, q2: 0.012, q3: 0.009, q4: 0.008, q5: 0.004 },
      2020,
    ),
    homes: estimatedBy(method.tenantsFilled),
    tenantsMove: estimatedBy(method.tenantsMovedFilled),
    runningRents: estimatedBy(method.rentRuleFilled),
    povertyLine: by.households.povertyLine.of(2979, 2025, {
      at: 'PIP pip endpoint, year 2025, fill_gaps, column spl: 13.624 international dollars of 2021 a day',
      note: '13.62 a day in international dollars of 2021. The newest survey is of 2021, and the World Bank carries it on to 2025. What one person lives on, after taxes and help from the state; pay is before tax, and one pay often feeds a family.',
    }),
    belowPovertyLine: by.households.belowPovertyLine.of(0.1947, 2025, {
      note: note.belowPovertyLine6,
    }),
    livesAs: by.households.livesAs.of(
      {
        alone: 0.125,
        couple_children: 0.5514,
        couple: 0.072,
        parent_alone: 0.04442,
        wider: 0.2072,
      },
      2024,
      {
        at: words(
          'GED_TWAP_HHT_NB, BA:14129, ',
          {
            alone: 'HHT_AGGREGATE_O,',
            couple_children: 'HHT_AGGREGATE_K,',
            couple: 'HHT_AGGREGATE_C,',
            parent_alone: 'HHT_AGGREGATE_L,',
            wider: 'HHT_AGGREGATE_E,',
          },
          ' 2024',
        ),
      },
    ),
    atWorkByHousehold: by.households.atWorkByHousehold.of(
      {
        men: {
          alone: 0.7984,
          couple_children: 0.8782,
          couple: 0.8856,
          parent_alone: 0.8883,
          wider: 0.8139,
        },
        women: {
          alone: 0.7653,
          couple_children: 0.5819,
          couple: 0.551,
          parent_alone: 0.6869,
          wider: 0.5677,
        },
      },
      2024,
      {
        at: words(
          'GED_PEPR_SEX_HHT_CHL_RT, BA:14129, ',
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
          ' 2024',
        ),
      },
    ),
    otherEarner: estimatedBy(method.otherEarner),
    online: by.households.online.of(0.9411, 2025),
    electricity: by.households.electricity.of(1, 2024),
  },

  homes: {
    tenure: estimatedBy(method.tenantsFilled),
  },

  baskets: {
    spending: table.baskets.spending.MNE,
    byIndustry: table.baskets.byIndustry.MNE,
    incomeFrom: estimatedBy(method.fillMedian),
  },

  // Crime

  crime: {
    murders: by.crime.murders.of(0.789, 2023),
    thefts: by.crime.thefts.of(114, 2024),
    police: by.crime.police.of(561.7, 2024),
  },
});
