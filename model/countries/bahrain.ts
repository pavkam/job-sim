import { countryModel } from '../kit/country';
import { estimatedBy, withRest } from '../kit/estimate';
import { joined, measured, months, share, words } from '../kit/number';
import * as method from '../methods';
import { peggedCurrency } from '../money/currency';
import * as note from '../notes';
import * as by from '../series';
import * as from from '../sources';
import * as table from '../tables';
import { normalTaxation } from '../taxation/normal';
import { worldSupply } from '../work/supply';
import { dollar } from '../money/dollar';

export const bahrain = countryModel({
  name: 'Bahrain',
  code: 'BHR',
  region: 'Arab States',
  incomeLevel: 'High income',

  // Who lives there

  population: {
    size: by.population.size.of(1_603_260, 2025),
    ages: by.population.ages.of(
      { '0_14': 0.1842038566, '15_64': 0.7756365651, '65_plus': 0.04015957827 },
      2025,
    ),
    yearsOfLife: by.population.yearsOfLife.of(81.423, 2024),
    middleAgeOfAdults: by.population.middleAgeOfAdults.of(38.5, 2026),
    yearsLeftAtMiddleAge: by.population.yearsLeftAtMiddleAge.of(44.4, 2026, {
      note: 'At the age of 38.5, if people of each age go on dying as often as now',
    }),
    deathsOfWorkingAge: estimatedBy(method.workingAgeDeathsFromAdultMortality),
    suicides: by.population.suicides.of(4.66, 2021),
    beliefs: by.population.beliefs.of({ other: 0.259, muslim: 0.742 }, 2020, {
      at: 'The World Factbook, edition of January 2026, middle-east/ba, People and Society: Religions',
      note: 'The Factbook lists: Muslim 74.2%, other 25.9% (2020 est). We add up the groups it names into seven.',
    }),
    cameFrom: table.population.cameFrom.BHR,
    netMigration: by.population.netMigration.of(0.00777, 2024),
  },

  // Work and pay

  work: {
    force: by.work.force.of(965_562, 2025),
    employed: by.work.employed.of(957_181, 2025),
    unemployed: by.work.unemployed.of(0.00868, 2025),
    outForAYear: estimatedBy(method.fillClusterMedian),
    findWorkInAMonth: estimatedBy(method.jobFindingFromLongTerm),
    takePart: by.work.takePart.of(0.72023, 2025),
    forTheState: estimatedBy(method.fillClusterMedian),
    selfEmployed: by.work.selfEmployed.of(0.024996, 2025),
    informal: estimatedBy(method.fillClusterMedian),
    averagePay: by.work.averagePay.of(11265.96, 2020, {
      at: 'EAR_EMTA_SEX_ECO_CUR_NB_A; ECO_SECTOR_TOTAL; CUR_TYPE_USD; survey FA:598 (monthly average of employees times 12)',
    }),
    readyForAi: by.work.readyForAi.of(0.515, 2023),
    groups: estimatedBy(method.groupSplitCluster),
    payOfGroups: estimatedBy(method.payByGroupGulf),
    payMedian: estimatedBy(method.payFromTenths),
    bestPaidTenthFrom: estimatedBy(method.payFromTenths),
    paySpreadWithin: estimatedBy(method.paySpreadFill),
    payOfTenths: by.work.payOfTenths.of(
      {
        d1: 0.01439,
        d2: 0.03409,
        d3: 0.05227,
        d4: 0.07032,
        d5: 0.08556,
        d6: 0.09973,
        d7: 0.113,
        d8: 0.131,
        d9: 0.1653,
        d10: 0.2343,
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
    withoutCitizenship: measured(
      share(0.7908),
      from.lmraTotalEmployment.at(
        'Table A, 2023 Q2: non-Bahrainis 609028, total employment 770129',
        2023,
        'Share of all people at work who are without citizenship. State, private companies and homes. The regulator stopped the table after this quarter',
      ),
    ),
    bornAbroadByGroup: estimatedBy(method.migrantsFill),
    withoutCitizenshipByGroup: estimatedBy(method.migrantsFill),
    mustLeaveWithin: measured(
      months(0.99),
      from.bhrPortal.at(
        'Decision 79/2009, arts 7–8. Eligible transfers after expiry or employer cancellation. Law 19/2006, art. 25, amended in 2011.',
        2009,
        'No work during the 30 days. Notify the authority at least 30 days before expiry or within five working days of notice of employer cancellation. Loss of permit conditions, a final conviction for a felony or offence against honour or honesty, or a permit violation excludes this route. Ordinary transfer without consent requires a year with the employer. The separate employer application in Decision 76/2008, art. 12, gives no worker entitlement.',
      ),
      method.mustLeave,
    ),
    fullTimeHours: estimatedBy(method.fullTimeHoursFill),
    payWhereTheyCameFrom: estimatedBy(method.migrantsHome),
    workWhereTheyCameFrom: estimatedBy(method.migrantsHome),
    yearsInTheJob: estimatedBy(method.fillMedian),
  },

  jobs: {
    workers: withRest(
      joined(
        by.jobs.workers.of({ doctors: 0.00114 }, 2020),
        by.jobs.workers.of({ primary_teach: 0.012386 }, 2024, {
          at: 'SE.PRM.TCHR 2024 + SE.PRE.TCHR 2019 Teachers in primary and pre-primary education (number, World Bank WDI from UNESCO)',
          note: 'The newest count of each, from two different years: 9,404 primary teachers in 2024 and 2,452 pre-primary teachers in 2019, divided by all workers. The year of this record is the newer one. Teaching assistants and private-school teachers are counted differently between countries.',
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
        '1': 114_073,
        '2': 76_898,
        '3': 80_851,
        '4': 31_811,
        '5': 120_926,
        '7': 219_770,
        '8': 144_744,
        '96': 168_109,
      },
      2025,
    ),
    stateByIsic: estimatedBy(method.fillMedian),
    byIsic: table.jobs.byIsic.BHR,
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
      from.benefitLawBhr.at(
        '"The compensation is paid monthly at the rate of 60% of the insured’s wages"; "shall be nine consecutive or intermittent months"; benefit_law_bhr_law: "An unemployed foreign worker shall be a legal resident of the Kingdom"',
        2019,
        'Between 200 and 1,000 dinars, which average pay does not touch. Workers from abroad may claim while they live there legally',
      ),
      method.benefitLaws,
    ),
    benefitMonths: measured(
      months(9),
      from.benefitLawBhr.at(
        '"The compensation is paid monthly at the rate of 60% of the insured’s wages"; "shall be nine consecutive or intermittent months"; benefit_law_bhr_law: "An unemployed foreign worker shall be a legal resident of the Kingdom"',
        2019,
        'Between 200 and 1,000 dinars, which average pay does not touch. Workers from abroad may claim while they live there legally',
      ),
      method.benefitLaws,
    ),
    benefitPaidMonths: estimatedBy(method.lastPayment),
    benefitReaches: by.jobLoss.benefitReaches.of(0.466, 2019, { note: '' }),
    assistance: estimatedBy(method.assistancePoorestPeers),
    assistanceReaches: estimatedBy(method.assistanceCoverage),
    benefitSteps: measured(
      share({ m1: 0.6, m10: 0 }),
      from.benefitLawBhr.at(
        '"The compensation is paid monthly at the rate of 60% of the insured’s wages"; "shall be nine consecutive or intermittent months"; benefit_law_bhr_law: "An unemployed foreign worker shall be a legal resident of the Kingdom"',
        2019,
        'Between 200 and 1,000 dinars, which average pay does not touch. Workers from abroad may claim while they live there legally',
      ),
      method.benefitLaws,
    ),
    notice: by.jobLoss.notice.of({ y1: 0.989, y5: 0.989, y10: 0.989 }, 2019, {
      at: words(
        'Panel 2003-2019, EW2020, Bahrain, Notice period for redundancy dismissal, ',
        { y1: '1 year', y5: '5 years', y10: '10 years' },
        ' of tenure: 4.29 weeks',
      ),
    }),
    severance: by.jobLoss.severance.of({ y1: 0.5, y5: 1.985, y10: 3.969 }, 2019, {
      at: words(
        'Panel 2003-2019, EW2020, Bahrain, Severance pay for redundancy dismissal, ',
        {
          y1: '1 year of tenure: 2.17',
          y5: '5 years of tenure: 8.6',
          y10: '10 years of tenure: 17.2',
        },
        ' weeks',
      ),
    }),
    temporary: estimatedBy(method.fillMedian),
    temporaryLasts: estimatedBy(method.fillMedian),
    shortTimeMonths: estimatedBy(method.lawNotRead),
  },

  leavingWork: {
    pension: estimatedBy(method.fillMedian),
    pensionReaches: by.leavingWork.pensionReaches.of(0.465, 2022),
    disabilityReaches: by.leavingWork.disabilityReaches.of(0.278, 2021),
    retireEarly: estimatedBy(method.fillMedian),
    retireEarlyYears: estimatedBy(method.fillMedian),
    leaveIll: estimatedBy(method.fillMedian),
    leaveIllYears: estimatedBy(method.fillMedian),
  },

  // The state

  state: {
    income: by.state.income.imfWorld.of(0.0368835, 2025, {
      at: 'IMF WoRLD, sector S1311MIXED, 2024: taxes G11 + social contributions as revenue G1 less taxes G11, grants G13 and other revenue G14, 4.40% of GDP; over IMF WoRLD revenue G1 2024 (17.95% of GDP): 24.5% of the state income; times the state income of the WEO, 15.04% of GDP (2025)',
    }),
    spends: by.state.spends.imfOutlookModelled.of(0.28199312, 2025),
    onWelfare: estimatedBy(method.fillMedian),
    onUnemployment: estimatedBy(method.unemploymentSpending),
    onHealth: by.state.onHealth.of(0.0236801171, 2023),
    onPolice: estimatedBy(method.fillMedian),
    onPrisons: estimatedBy(method.fillMedian),
    balance: by.state.balance.imfOutlookModelled.of(-0.13162197, 2025),
    debt: by.state.debt.imfOutlookModelled.of(1.4426413, 2025),
    interestPaid: by.state.interestPaid.imfOutlook.of(0.046305, 2025, {
      note: "Interest bill 6.7% of GDP over gross debt, general government, after the interest the state receives. The World Bank's interest payments of the central government give less (3.93% in 2020)",
    }),
    yearsUntilRepaid: by.state.yearsUntilRepaid.of(5.1, 2026),
    trusted: estimatedBy(method.gapMedianPeers),
    assetsAbroad: by.state.assetsAbroad.of(0.09983, 2024, {
      at: 'IMF IIP, assets, BHR, 2024: P_F3_S13_MV + P_F5_S13_MV',
      note: 'End of 2024. bonds 0.0, shares 4.7 billion dollars. Not reported: loans and deposits, so the whole may be larger. A fund that the country counts outside the state is not in it, nor are the reserves of the central bank.',
    }),
    stateOwesTo: estimatedBy(method.debtHoldersFill),
    invests: by.state.invests.wbInvestmentByOwner.of(0.02347, 2024),
  },

  taxation: normalTaxation.adjusted({
    brings: by.taxation.brings.imfWorld.of(
      {
        other: 0,
        consumption: 0.0321548,
        income: 0,
        profit: 0,
        property: 0,
        social: 0,
        trade: 0.00472865,
      },
      2025,
      {
        at: words(
          'IMF WoRLD, sector S1311MIXED, 2024: taxes G11 + social contributions as revenue G1 less taxes G11, grants G13 and other revenue G14, 4.40% of GDP; this kind is ',
          { consumption: '87.2%', trade: '12.8%', rest: '0.0%' },
          ' of the taxes, applied to tax_revenue',
        ),
      },
    ),
  }),

  // Money and banks

  currency: peggedCurrency({
    name: 'Bahraini dinar',
    to: dollar,
    bank: {
      rate: measured(
        share(0.05),
        from.cbbRate2026.at(
          'Standing facilities, 9 December 2026. One-week deposits rose from 4.75% to 5.00%.',
          2026,
          'The bank identifies one week as its key rate. Overnight deposits rose from 4.50% to 4.75%. The report dates the overnight change to 10 December.',
        ),
      ),
    },
    seen: from.imfAr2026.at(
      'Appendix II.9, pp. 19-23: Bahrain, row "Conventional peg", column "Exchange rate anchor, US dollar"',
      2026,
      note.monetaryRegime,
    ),
  }),

  money: {
    arrangement: by.money.arrangement.of({ peg: 1 }, 2026, {
      at: 'Appendix II.9, pp. 19-23: Bahrain, row "Conventional peg", column "Exchange rate anchor, US dollar"',
    }),
    inflationThisYear: by.money.inflationThisYear.of(0.022, 2026, {
      note: 'From December to December: 2.2%',
    }),
    aim: measured(
      share({ promise: 1 }),
      from.cbbPolicy.at(
        '“Bahrain maintains an exchange rate peg at 0.376 Bahraini dinars to the US dollar”',
        2026,
        note.moneyAim4,
      ),
      method.moneyAim,
    ),
  },

  banks: {
    capital: estimatedBy(method.banksFill),
    capitalForRisk: by.banks.capitalForRisk.of(0.1872, 2015),
    badLoans: estimatedBy(method.fillMedian),
    officeLoans: estimatedBy(method.officeLoansFromBankCredit),
    officesEmpty: estimatedBy(method.officeVacancyNatural),
    countryOwesBanksAbroad: by.banks.countryOwesBanksAbroad.of(61_250_000_000, 2025, {
      at: 'WS_LBS_D_PUB, 2025-Q4, stocks, claims, loans and deposits (G), all reporting countries (5A), counterparty BH',
    }),
  },

  // Trade, and what is owned abroad

  abroad: {
    inWhatHouseholdsBuy: estimatedBy(method.fillMedian),
    fuel: by.abroad.fuel.of(-0.0086, 2024, {
      note: 'Exports of fuel 0.0% of GDP, imports 0.9%. Positive: the country loses when the price falls.',
    }),
    metals: by.abroad.metals.of(0.2603, 2024, {
      note: 'Exports of ores and metals 33.3% of GDP, imports 7.3%. Positive: the country loses when the price falls.',
    }),
    food: by.abroad.food.of(-0.0051, 2024, {
      note: 'Exports of food 4.5% of GDP, imports 5.0%. Positive: the country loses when the price falls.',
    }),
    visitorsSpend: by.abroad.visitorsSpend.of(0.127825, 2025),
    travellersSpend: by.abroad.travellersSpend.of(0.030927, 2025),
    sentAway: by.abroad.sentAway.of(0.0519811, 2025),
    exportsBilledIn: by.abroad.exportsBilledIn.of(
      { other: 0.04713, EUR: 0.07399, own: 0.1146, USD: 0.7643 },
      2023,
    ),
    importsBilledIn: by.abroad.importsBilledIn.of(
      { other: 0.2193, EUR: 0.06536, own: 0.02232, USD: 0.693 },
      2023,
    ),
    soldAtWorldPrice: by.abroad.soldAtWorldPrice.of(
      { food: 0.0249, fuel: 0.2461, metals: 0.1504 },
      2020,
      {
        at: words(
          'World Bank ',
          { food: 'TX.VAL.FOOD.ZS.UN', fuel: 'TX.VAL.FUEL.ZS.UN', metals: 'TX.VAL.MMTL.ZS.UN' },
          ' x TX.VAL.MRCH.CD.WT / BX.GSR.GNFS.CD, mean of 2018, 2019, 2020',
        ),
      },
    ),
    boughtAtWorldPrice: by.abroad.boughtAtWorldPrice.of(
      { food: 0.0678, fuel: 0.0158, metals: 0.1038 },
      2024,
      {
        at: words(
          'World Bank ',
          { food: 'TM.VAL.FOOD.ZS.UN', fuel: 'TM.VAL.FUEL.ZS.UN', metals: 'TM.VAL.MMTL.ZS.UN' },
          ' x TM.VAL.MRCH.CD.WT / BM.GSR.GNFS.CD, mean of 2022, 2023, 2024',
        ),
      },
    ),
    countryOwnsAbroad: by.abroad.countryOwnsAbroad.imfIipKinds.of(
      { all: 3.716, bonds: 1.056, direct: 0.4788, loans: 1.899, reserves: 0.09685, shares: 0.1841 },
      2024,
      {
        at: words(
          'IMF IIP, BHR, A_P, ',
          {
            all: 'IIP,',
            bonds: 'P_F3_MV,',
            direct: 'D,',
            loans: 'O,',
            reserves: 'R,',
            shares: 'P_F5_MV,',
          },
          ' US dollars, 2024',
        ),
      },
    ),
    countryOwesAbroad: by.abroad.countryOwesAbroad.of(
      { all: 3.129, bonds: 0.7315, direct: 0.9816, loans: 1.415 },
      2024,
      {
        at: words(
          'IMF IIP, BHR, L_P, ',
          { all: 'IIP,', bonds: 'P_F3_MV,', direct: 'D,', loans: 'O,' },
          ' US dollars, 2024',
        ),
      },
    ),
    earns: by.abroad.earns.of(
      { all: 0.1178, bonds: 0.03018, direct: 0.1178, loans: 0.06467, shares: 0.007476 },
      2024,
      {
        at: words(
          'IMF BOP, BHR, CD_T, ',
          {
            all: '_T_F_D4P,',
            bonds: 'P_F3_D41,',
            direct: 'D_F_D4P,',
            loans: 'O_F_D4P,',
            shares: 'P_F5_D4S,',
          },
          ' US dollars, 2024',
        ),
        note: { all: 'The kinds given leave -10.2% of GDP without a name.', rest: '' },
      },
    ),
    pays: by.abroad.pays.of(
      { all: 0.1881, bonds: 0.05209, direct: 0.1881, loans: 0.0884, shares: 0 },
      2024,
      { note: { all: 'The kinds given leave -14.0% of GDP without a name.', rest: '' } },
    ),
    rateOfOtherBanks: estimatedBy(method.policyRateAbroad),
    countryOwnsAbroadIn: estimatedBy(method.currencySharesFilled),
    countryOwesAbroadIn: estimatedBy(method.currencySharesFilled),
    agreements: by.abroad.agreements.usaCustomsAgreements.of({ usa_bahrain: 2006 }, 2026, {
      at: 'www.cbp.gov/trade/free-trade-agreements/bahrain, "went into effect on August 1, 2006"',
    }),
  },

  links: {
    sellsTo: table.links.sellsTo.BHR,
    holdsBondsOf: table.links.holdsBondsOf.BHR,
    holdsSharesOf: table.links.holdsSharesOf.BHR,
    ownsCompaniesIn: table.links.ownsCompaniesIn.BHR,
    banksLendTo: by.links.banksLendTo.bisLbs.of({ other: 146_600_000_000 }, 2025),
  },

  // What the country makes

  economy: {
    gdp: by.economy.gdp.worldBank.of(48_965_725_530, 2025),
    gdpAtHomePrices: by.economy.gdpAtHomePrices.of(113_620_836_200, 2025),
    growth: by.economy.growth.of(0.03481375737, 2025),
    usualGrowth: by.economy.usualGrowth.of(0.02949, 2031, {
      note: 'Middle of the last three years of the forecast: 2.9, 2.9, 3.1%',
    }),
    usualRiseOfPrices: by.economy.usualRiseOfPrices.of(0.01302, 2031, {
      note: 'Middle of the last three years of the forecast: 1.2, 1.3, 1.6%',
    }),
    inflation: by.economy.inflation.of(-0.001377088554, 2025),
    inflationExpected: by.economy.inflationExpected.of(0.0184971, 2031, {
      note: 'Yearly projections: 2026 2.2%, 2027 1.5%, 2028 1.6%, 2029 1.8%, 2030 2.0%, 2031 2.0%',
    }),
    inflationByYear: joined(
      by.economy.inflationByYear.of({ '2026': 0.022 }, 2026, {
        note: note.inflationExpectedByYear,
      }),
      by.economy.inflationByYear.of({ '2027': 0.015 }, 2027),
      by.economy.inflationByYear.of({ '2028': 0.016 }, 2028),
      by.economy.inflationByYear.of({ '2029': 0.018 }, 2029),
      by.economy.inflationByYear.of({ '2030': 0.02 }, 2030),
      by.economy.inflationByYear.of({ '2031': 0.02 }, 2031),
    ),
    householdsBuy: by.economy.householdsBuy.worldBank.of(0.3984861899, 2024),
    investment: by.economy.investment.worldBank.of(0.2887649201, 2024),
    stateBuys: by.economy.stateBuys.worldBank.of(0.1408379997, 2024),
    exports: by.economy.exports.worldBank.of(0.8748743151, 2024),
    imports: by.economy.imports.worldBank.of(0.6999343792, 2024),
    goesToWorkers: by.economy.goesToWorkers.of(0.27479, 2025),
    capitalPerGdp: by.economy.capitalPerGdp.of(5.7019, 2023),
    wearOfCapital: by.economy.wearOfCapital.of(0.0335, 2023),
    wearsOutWithoutHomes: estimatedBy(method.wearWithoutHomes),
    homes: estimatedBy(method.banksFill),
    wearOfHomes: estimatedBy(method.banksFill),
    resourceRents: by.economy.resourceRents.of(0.1664, 2021),
    slumpsLast: estimatedBy(method.slumpMonths),
    miningIsFuel: estimatedBy(method.miningFuelShareRents),
    miningIsTheStates: estimatedBy(method.miningStateShareImf),
  },

  industries: {
    valueAdded: withRest(
      by.industries.valueAdded.undataAccounts.of(
        {
          agri: 0.0024505,
          mining: 0.14224,
          utilities: 0.014092,
          construction: 0.066776,
          info_comms: 0.036955,
          real_estate: 0.033983,
          admin_support: 0.011782,
          public_admin: 0.079848,
          education: 0.038889,
        },
        2024,
        {
          at: words(
            'UNdata, National Accounts Official Country Data, Table 2.4, series 100, ISIC rev. 4 ',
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
            ' over B.1*g, 2024',
          ),
        },
      ),
      estimatedBy(method.sectorAccounts),
    ),
    paysEmployees: withRest(
      by.industries.paysEmployees.of(
        {
          agri: 0.4186,
          mining: 0.01583,
          construction: 0.1693,
          info_comms: 0.2188,
          real_estate: 0.06526,
          admin_support: 0.3869,
          public_admin: 0.7639,
          education: 0.6345,
          arts_sport: 0.4079,
          personal_household: 0.4093,
        },
        2024,
      ),
      estimatedBy(method.kindPayGroup),
    ),
    workForThemselves: estimatedBy(method.fillMedian),
    workers: estimatedBy(method.sectorSplitCluster),
    soldToHouseholds: estimatedBy(method.fillMedian),
    soldAbroad: estimatedBy(method.fillMedian, method.miningExportShareFill),
    groups: estimatedBy(method.groupBySectorCluster),
    buildsFor: estimatedBy(method.constructionShareFill),
    capital: estimatedBy(method.capitalFill),
    /** Nobody publishes what its industries buy from each other, so it has the table of the world. */
    buysFrom: worldSupply,
  },

  companies: {
    debt: estimatedBy(method.companyDebtFill),
    bankLoans: estimatedBy(method.banksFill),
    loanRate: estimatedBy(method.loanRateUsualGap),
    cash: estimatedBy(method.banksFill),
    profitsOwnedAbroad: by.companies.profitsOwnedAbroad.of(0.136, 2023, {
      at: 'IMF BOP, debit: D_F5_D4S (direct investment income on equity, with reinvested earnings) + P_F5_D4S (portfolio equity income) when reported for every year, 2021, 2022, 2023, 0.0986 of GDP (World Bank NY.GDP.MKTP.CD); over GDP times one minus the labour share (0.7252 of GDP)',
    }),
    profitsFromAbroad: by.companies.profitsFromAbroad.of(0.0553, 2023, {
      at: 'IMF BOP, credit (CD_T): D_F5_D4S (direct investment income on equity, with reinvested earnings), 2021, 2022, 2023, over World Bank NY.GDP.MKTP.CD of the same years',
      note: note.profitReceivedAbroad,
    }),
    machinesFromAbroad: estimatedBy(method.machineImportFill),
    marketValue: by.companies.marketValue.of(0.435169, 2025),
    pricePerProfit: by.companies.pricePerProfit.of(10.65, 2026, {
      note: 'Median of the trailing price-to-earnings ratios of 13 listed companies; a median of companies, not the price of the whole market over its profits',
    }),
    safeReturn: estimatedBy(method.safeReturn),
    ownersAskForRisk: by.companies.ownersAskForRisk.of(0.113, 2026),
    lendersAskForRisk: estimatedBy(method.lendersAskRisk),
    lostToCrime: estimatedBy(method.gapMedianPeers),
    theftInsured: estimatedBy(method.gapMedianPeers),
    capital: estimatedBy(method.capitalFill),
    borrowed: estimatedBy(method.fillMedian),
    profitTax: by.companies.profitTax.of(0, 2026),
    newCapitalTax: estimatedBy(method.newCapitalTaxFill),
    employersCloseBySize: estimatedBy(method.largeClosingElsewhere),
    staffInClosingBySize: estimatedBy(method.largeClosingElsewhere),
  },

  farms: {
    capitalPerWorker: estimatedBy(method.farmCapital),
  },

  // Households and homes

  households: {
    income: estimatedBy(method.fillMedian),
    inequality: estimatedBy(method.fillMedian),
    wealth: estimatedBy(method.fillMedian),
    spend: estimatedBy(method.fillMedian),
    save: estimatedBy(method.fillMedian),
    payTaxes: estimatedBy(method.taxProgressivity),
    savingsLast: estimatedBy(method.gapMedianPeers),
    mortgages: estimatedBy(method.fillMedian),
    otherDebt: estimatedBy(method.fillMedian),
    shortOfMoney: estimatedBy(method.shortOfMoneyLink),
    shortOfMoneyOweHomeLoans: estimatedBy(method.shortOfMoneyLoans),
    shortOfMoneyOweOtherLoans: estimatedBy(method.shortOfMoneyLoans),
    shortOfMoneyIncome: estimatedBy(method.shortOfMoneyLoans),
    shortOfMoneySpending: estimatedBy(method.shortOfMoneyLoans),
    shortOfMoneyOwns: estimatedBy(method.shortOfMoneyLoans),
    becomesShortOfMoney: estimatedBy(method.becomesShortElsewhere),
    mortgagesUnpaid: estimatedBy(method.gapMedianPeers),
    eatOutCheaply: estimatedBy(method.eatingOutCheapFill),
    rent: estimatedBy(method.actualRentTotal),
    rentByIncome: estimatedBy(method.actualRentFilled),
    homes: estimatedBy(method.tenantsFilled),
    tenantsMove: estimatedBy(method.tenantsMovedFilled),
    runningRents: estimatedBy(method.rentRuleFilled),
    povertyLine: by.households.povertyLine.of(5953, 2025, {
      at: 'PIP pip endpoint, year 2025, fill_gaps, column spl: 28.114 international dollars of 2021 a day',
      note: '28.11 a day in international dollars of 2021. There is no household survey of this country: the World Bank predicts how its people live from GDP per person, child mortality, life expectancy and how many live in the countryside, so this is rough. What one person lives on, after taxes and help from the state; pay is before tax, and one pay often feeds a family.',
    }),
    belowPovertyLine: by.households.belowPovertyLine.of(0.1342, 2025, {
      note: note.belowPovertyLine10,
    }),
    online: by.households.online.of(1, 2024),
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
    murders: by.crime.murders.of(0.196, 2022),
    thefts: estimatedBy(method.gapMedianPeers),
  },
});
