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

export const oman = countryModel({
  name: 'Oman',
  code: 'OMN',
  region: 'Arab States',
  incomeLevel: 'High income',

  // Who lives there

  population: {
    size: by.population.size.of(5_494_691, 2025),
    ages: by.population.ages.of(
      { '0_14': 0.243203303, '15_64': 0.7299263052, '65_plus': 0.0268703918 },
      2025,
    ),
    yearsOfLife: by.population.yearsOfLife.of(80.246, 2024),
    middleAgeOfAdults: by.population.middleAgeOfAdults.of(36.4, 2026),
    yearsLeftAtMiddleAge: by.population.yearsLeftAtMiddleAge.of(45.8, 2026, {
      note: 'At the age of 36.4, if people of each age go on dying as often as now',
    }),
    deathsOfWorkingAge: estimatedBy(method.workingAgeDeathsFromAdultMortality),
    suicides: by.population.suicides.of(0.91, 2021),
    beliefs: by.population.beliefs.of(
      { christian: 0.064, hindu: 0.057, muslim: 0.859, unaffiliated: 0.02 },
      2020,
      {
        at: 'The World Factbook, edition of January 2026, middle-east/mu, People and Society: Religions',
        note: 'The Factbook lists: Muslim 85.9%, Christian 6.4%, Hindu 5.7%, other and unaffiliated 2% (2020 est.). We add up the groups it names into seven.',
      },
    ),
    cameFrom: by.population.cameFrom.of(
      {
        BGD: 0.3228,
        EGY: 0.0372,
        IND: 0.3517,
        JOR: 0.0067,
        LKA: 0.0134,
        NPL: 0.0079,
        PAK: 0.1228,
        PHL: 0.0269,
        SDN: 0.0098,
        TZA: 0.0091,
      },
      2024,
    ),
    netMigration: by.population.netMigration.of(0.01195, 2024),
  },

  // Work and pay

  work: {
    force: by.work.force.of(2_748_408, 2025),
    employed: by.work.employed.of(2_653_103, 2025),
    unemployed: by.work.unemployed.of(0.034676, 2025),
    outForAYear: estimatedBy(method.fillClusterMedian),
    findWorkInAMonth: estimatedBy(method.jobFindingFromLongTerm),
    takePart: by.work.takePart.of(0.66093, 2025),
    forTheState: estimatedBy(method.fillClusterMedian),
    selfEmployed: by.work.selfEmployed.of(0.069458, 2025),
    informal: estimatedBy(method.fillClusterMedian),
    averagePay: estimatedBy(method.averagePayFromCostRatio),
    readyForAi: by.work.readyForAi.of(0.533, 2023),
    groups: estimatedBy(method.groupSplitCluster),
    payOfGroups: estimatedBy(method.payByGroupGulf),
    payMedian: estimatedBy(method.payFromTenths),
    bestPaidTenthFrom: estimatedBy(method.payFromTenths),
    paySpreadWithin: estimatedBy(method.paySpreadFill),
    payOfTenths: by.work.payOfTenths.of(
      {
        d1: 0.01365,
        d2: 0.0319,
        d3: 0.0492,
        d4: 0.06681,
        d5: 0.08207,
        d6: 0.09723,
        d7: 0.1124,
        d8: 0.1315,
        d9: 0.1685,
        d10: 0.2468,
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
      share(0.6713),
      from.ncsiOmnBulletin.at(
        'Monthly Statistical Bulletin, December 2026, tables 17 and 18, November 2026: expatriates 1876448, Omanis 918668',
        2026,
        'Share of all people at work who are without citizenship. State, companies, homes and other',
      ),
    ),
    bornAbroadByGroup: estimatedBy(method.migrantsFill),
    withoutCitizenshipByGroup: estimatedBy(method.migrantsByGroup),
    tiedToTheirJob: estimatedBy(method.jobTiedStay),
    mustLeaveWithin: measured(
      months(1.97),
      from.omnLabourLaw.at(
        'Royal Decree 53/2023, Labour Law, Article 14: 60 days',
        2023,
        'The employer has to send the worker home within 60 days after the contract ends',
      ),
      method.mustLeave,
    ),
    fullTimeHours: estimatedBy(method.hoursFill),
    payWhereTheyCameFrom: estimatedBy(method.migrantsHome),
    workWhereTheyCameFrom: estimatedBy(method.migrantsHome),
    yearsInTheJob: estimatedBy(method.fillMedian),
  },

  jobs: {
    workers: withRest(
      joined(
        by.jobs.workers.of({ doctors: 0.003552 }, 2022),
        by.jobs.workers.of({ primary_teach: 0.01473 }, 2024, {
          at: 'SE.PRM.TCHR 2024 + SE.PRE.TCHR 2019 Teachers in primary and pre-primary education (number, World Bank WDI from UNESCO)',
          note: 'The newest count of each, from two different years: 34,743 primary teachers in 2024 and 4,338 pre-primary teachers in 2019, divided by all workers. The year of this record is the newer one. Teaching assistants and private-school teachers are counted differently between countries.',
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
        '1': 165_363,
        '2': 377_632,
        '3': 325_348,
        '4': 56_815,
        '5': 708_614,
        '7': 63_001,
        '8': 102_309,
        '96': 854_021,
      },
      2025,
    ),
    stateByIsic: estimatedBy(method.fillMedian),
    byIsic: table.jobs.byIsic.OMN,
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
      from.benefitLawOmn.at(
        '"for a maximum period of 6 (six) consecutive or intermittent months at the rate of 60% (sixty percent) of the average of the wages for the last 2 (two) years"; "apply compulsorily to all Omanis working in the Sultanate of Oman"',
        2023,
        'Omanis only. At least 115 rials. How long one has to be insured is left to a regulation that we have not read',
      ),
      method.benefitLaws,
    ),
    benefitMonths: measured(
      months(6),
      from.benefitLawOmn.at(
        '"for a maximum period of 6 (six) consecutive or intermittent months at the rate of 60% (sixty percent) of the average of the wages for the last 2 (two) years"; "apply compulsorily to all Omanis working in the Sultanate of Oman"',
        2023,
        'Omanis only. At least 115 rials. How long one has to be insured is left to a regulation that we have not read',
      ),
      method.benefitLaws,
    ),
    benefitReaches: by.jobLoss.benefitReaches.of(0.258, 2022, { note: '' }),
    assistance: estimatedBy(method.assistanceNone),
    assistanceReaches: estimatedBy(method.assistanceCoverage),
    benefitSteps: measured(
      share({ m1: 0.6, m7: 0 }),
      from.benefitLawOmn.at(
        '"for a maximum period of 6 (six) consecutive or intermittent months at the rate of 60% (sixty percent) of the average of the wages for the last 2 (two) years"; "apply compulsorily to all Omanis working in the Sultanate of Oman"',
        2023,
        'Omanis only. At least 115 rials. How long one has to be insured is left to a regulation that we have not read',
      ),
      method.benefitLaws,
    ),
    notice: estimatedBy(method.highestOfSimilar),
    severance: estimatedBy(method.highestOfSimilar),
    temporary: estimatedBy(method.fillMedian),
    temporaryLasts: estimatedBy(method.fillMedian),
    shortTimeMonths: estimatedBy(method.lawNotRead),
  },

  leavingWork: {
    pension: estimatedBy(method.fillMedian),
    pensionReaches: by.leavingWork.pensionReaches.of(0.466, 2022),
    disabilityReaches: by.leavingWork.disabilityReaches.of(0.356, 2022),
    retireEarly: estimatedBy(method.fillMedian),
    retireEarlyYears: estimatedBy(method.fillMedian),
    leaveIll: estimatedBy(method.fillMedian),
    leaveIllYears: estimatedBy(method.fillMedian),
  },

  // The state

  state: {
    income: by.state.income.imfWorld.of(0.0572038, 2025, {
      at: 'IMF WoRLD, sector S1311MIXED, 2024: taxes G11 + social security contributions G121, 6.24% of GDP; over IMF WoRLD revenue G1 2024 (31.95% of GDP): 19.5% of the state income; times the state income of the WEO, 29.28% of GDP (2025)',
    }),
    spends: by.state.spends.imfOutlook.of(0.28713071, 2025),
    onWelfare: estimatedBy(method.fillMedian),
    onUnemployment: estimatedBy(method.unemploymentSpending),
    onHealth: by.state.onHealth.of(0.0297877407, 2023),
    onPolice: estimatedBy(method.fillMedian),
    onPrisons: estimatedBy(method.fillMedian),
    balance: by.state.balance.imfOutlook.of(0.00570567, 2025),
    debt: by.state.debt.imfOutlook.of(0.34674265, 2025),
    interestPaid: by.state.interestPaid.imfOutlook.of(0.0051063, 2025),
    yearsUntilRepaid: by.state.yearsUntilRepaid.of(6.1, 2026),
    trusted: estimatedBy(method.gapMedianPeers),
    fund: by.state.fund.usIcs2025.of(0.4803, 2023, {
      at: 'section 6, Sovereign Wealth Funds, OMN: "OIA held combined assets totaling $51 billion"',
      note: 'Oman Investment Authority. As the US State Department reports it.',
    }),
    fundAbroad: measured(
      share(0.3726),
      from.omnOia2025.at(
        'Text: "assets reached about OMR23 billion"; "The portfolio\'s value reached OMR8.57 billion"',
        2025,
        'Generations Portfolio, all outside Oman. The rest is in companies at home.',
      ),
      method.fundAbroadPart,
    ),
    stateOwesTo: estimatedBy(method.debtHoldersFill),
    invests: estimatedBy(method.fillMedian),
    fundTakesIn: measured(
      share({ surplus: 1 }),
      from.ifswfOmn.at(
        'Principle 4: "Surplus realized at the end of any fiscal year in the state\'s general budget"',
        2025,
        'And what the budget of the year gives it.',
      ),
      method.fundRule,
    ),
    fundGivesOut: measured(
      share({ budget: 1 }),
      from.ifswfOmn.at(
        'Principle 4: "The withdrawals from OIA are dictated by the government and outlined in the National Budget"',
        2025,
        'In 2025 it was 800 million rials.',
      ),
      method.fundRule,
    ),
  },

  taxation: normalTaxation.adjusted({
    brings: by.taxation.brings.imfWorld.of(
      {
        other: 0.00520716,
        consumption: 0.0152209,
        income: 0,
        profit: 0.0150874,
        property: 0,
        social: 0.0164477,
        trade: 0.00524067,
      },
      2025,
      {
        at: words(
          'IMF WoRLD, sector S1311MIXED, 2024: taxes G11 + social security contributions G121, 6.24% of GDP; this kind is ',
          {
            other: '9.1%',
            consumption: '26.6%',
            profit: '26.4%',
            social: '28.8%',
            trade: '9.2%',
            rest: '0.0%',
          },
          ' of the taxes, applied to tax_revenue',
        ),
      },
    ),
  }),

  // Money and banks

  currency: peggedCurrency({
    name: 'Omani rial',
    to: dollar,
    bank: { rate: by.currency.rate.policyRatesPolicyRateAnchor.of(0.03875, 2026) },
    seen: from.imfAr2026.at(
      'Appendix II.9, pp. 19-23: Oman, row "Conventional peg", column "Exchange rate anchor, US dollar"',
      2026,
      note.monetaryRegime,
    ),
  }),

  money: {
    arrangement: by.money.arrangement.of({ peg: 1 }, 2026, {
      at: 'Appendix II.9, pp. 19-23: Oman, row "Conventional peg", column "Exchange rate anchor, US dollar"',
    }),
    inflationThisYear: by.money.inflationThisYear.of(0.032, 2026, {
      note: note.inflationThisYear2,
    }),
    aim: measured(
      share({ promise: 1 }),
      from.cboPeg.at(
        '“the fixed peg has remained unchanged at USD 2.6008 per RO”',
        2026,
        note.moneyAim4,
      ),
      method.moneyAim,
    ),
  },

  banks: {
    capital: estimatedBy(method.banksFill),
    capitalForRisk: by.banks.capitalForRisk.of(0.162, 2015),
    badLoans: estimatedBy(method.fillMedian),
    officeLoans: estimatedBy(method.officeLoansFromBankCredit),
    officesEmpty: estimatedBy(method.officeVacancyNatural),
    countryOwesBanksAbroad: by.banks.countryOwesBanksAbroad.of(15_210_000_000, 2025, {
      at: 'WS_LBS_D_PUB, 2025-Q4, stocks, claims, loans and deposits (G), all reporting countries (5A), counterparty OM',
    }),
  },

  // Trade, and what is owned abroad

  abroad: {
    inWhatHouseholdsBuy: estimatedBy(method.fillMedian),
    fuel: by.abroad.fuel.of(0.2785, 2025, {
      note: 'Exports of fuel 36.6% of GDP, imports 8.7%. Positive: the country loses when the price falls.',
    }),
    metals: by.abroad.metals.of(0.0049, 2025, {
      note: 'Exports of ores and metals 3.0% of GDP, imports 2.5%. Positive: the country loses when the price falls.',
    }),
    food: by.abroad.food.of(-0.0387, 2025, {
      note: 'Exports of food 2.2% of GDP, imports 6.0%. Positive: the country loses when the price falls.',
    }),
    visitorsSpend: by.abroad.visitorsSpend.of(0.0257216, 2025),
    travellersSpend: by.abroad.travellersSpend.of(0.0266131, 2025),
    sentHome: by.abroad.sentHome.of(0.000355534, 2025),
    sentAway: by.abroad.sentAway.of(0.0862674, 2025),
    exportsBilledIn: estimatedBy(method.billedFill),
    importsBilledIn: estimatedBy(method.billedFill),
    soldAtWorldPrice: by.abroad.soldAtWorldPrice.of(
      { food: 0.0334, fuel: 0.6619, metals: 0.0511 },
      2025,
    ),
    boughtAtWorldPrice: by.abroad.boughtAtWorldPrice.of(
      { food: 0.1174, fuel: 0.1912, metals: 0.0539 },
      2025,
    ),
    countryOwnsAbroad: by.abroad.countryOwnsAbroad.imfIipKinds.of(
      {
        all: 1.144,
        bonds: 0.1018,
        direct: 0.09479,
        loans: 0.457,
        reserves: 0.2893,
        shares: 0.2007,
      },
      2025,
      {
        at: words(
          'IMF IIP, OMN, A_P, ',
          {
            all: 'IIP,',
            bonds: 'P_F3_MV,',
            direct: 'D,',
            loans: 'O,',
            reserves: 'R,',
            shares: 'P_F5_MV,',
          },
          ' US dollars, 2025',
        ),
      },
    ),
    countryOwesAbroad: by.abroad.countryOwesAbroad.of(
      { all: 1.384, bonds: 0.2716, direct: 0.7491, loans: 0.2641, shares: 0.09935 },
      2025,
      {
        at: words(
          'IMF IIP, OMN, L_P, ',
          { all: 'IIP,', bonds: 'P_F3_MV,', direct: 'D,', loans: 'O,', shares: 'P_F5_MV,' },
          ' US dollars, 2025',
        ),
      },
    ),
    earns: by.abroad.earns.of(
      { all: 0.01341, bonds: 0.005793, direct: 0.002482, loans: 0.003685, shares: 0.001451 },
      2025,
      {
        at: words(
          'IMF BOP, OMN, CD_T, ',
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
      { all: 0.05678, bonds: 0.01691, direct: 0.02497, loans: 0.01473, shares: 0.00017 },
      2025,
    ),
    rateOfOtherBanks: estimatedBy(method.policyRateAbroad),
    countryOwnsAbroadIn: estimatedBy(method.currencySharesFilled),
    countryOwesAbroadIn: estimatedBy(method.currencySharesFilled),
    agreements: by.abroad.agreements.usaCustomsAgreements.of({ usa_oman: 2009 }, 2026, {
      at: 'www.cbp.gov/trade/free-trade-agreements/oman, "went into effect on January 1, 2009"',
    }),
  },

  links: {
    sellsTo: table.links.sellsTo.OMN,
    ownsCompaniesIn: joined(
      by.links.ownsCompaniesIn.imfDip.of({ other: 319_300_000 }, 2025, {
        at: 'IMF DIP, reported by partners, INWD_D_NETLA_FALL_ALL, counterpart OMN, sum of 71 small pairs',
        note: 'All pairs come to 7.5 billion dollars, and the total of direct investment abroad in the record by kind to 10.4 billion dollars (2025), a difference of -2.9 billion dollars. Two things make that total larger: it leaves in the loans that companies abroad gave to their owners here, which this table takes off, and some countries value companies there at market prices and here by the books, as the USA does.',
      }),
      by.links.ownsCompaniesIn.imfDipMeasured.of(
        {
          BHR: 847_700_000,
          DZA: 221_700_000,
          IND: 1_919_000_000,
          KAZ: 1_501_000_000,
          KOR: 274_000_000,
          KWT: 479_300_000,
          MUS: 748_000_000,
          NLD: 184_500_000,
          SGP: 124_400_000,
        },
        2025,
        {
          note: words('OMN does not report, so this is what ', {
            BHR: 'BHR reports.',
            DZA: 'DZA reports.',
            IND: 'IND reports.',
            KAZ: 'KAZ reports.',
            KOR: 'KOR reports.',
            KWT: 'KWT reports.',
            MUS: 'MUS reports. Many companies there only pass the money on to other countries.',
            NLD: 'NLD reports. Many companies there only pass the money on to other countries.',
            SGP: 'SGP reports. Many companies there only pass the money on to other countries.',
          }),
        },
      ),
      by.links.ownsCompaniesIn.imfDipMeasured.of({ SAU: 898_500_000 }, 2023, {
        at: 'IMF DIP, SAU, reported, INWD_D_NETLA_FALL_ALL, counterpart OMN, 2023',
        note: 'OMN does not report, so this is what SAU reports.',
      }),
    ),
  },

  // What the country makes

  economy: {
    gdp: by.economy.gdp.worldBank.of(109_726_984_300, 2025),
    gdpAtHomePrices: by.economy.gdpAtHomePrices.of(232_140_229_500, 2025),
    growth: by.economy.growth.of(0.02315677085, 2025),
    usualGrowth: by.economy.usualGrowth.of(0.02894, 2031, {
      note: 'Middle of the last three years of the forecast: 2.9, 3.0, 2.6%',
    }),
    usualRiseOfPrices: by.economy.usualRiseOfPrices.of(0.00398, 2031, {
      note: 'Middle of the last three years of the forecast: -0.1, 0.4, 0.7%',
    }),
    inflation: by.economy.inflation.of(0.009677419355, 2025),
    inflationExpected: by.economy.inflationExpected.of(0.02349, 2031, {
      note: 'Yearly projections: 2026 3.2%, 2027 2.7%, 2028 2.2%, 2029 2.0%, 2030 2.0%, 2031 2.0%',
    }),
    inflationByYear: joined(
      by.economy.inflationByYear.of({ '2026': 0.032 }, 2026, {
        note: note.inflationExpectedByYear,
      }),
      by.economy.inflationByYear.of({ '2027': 0.027 }, 2027),
      by.economy.inflationByYear.of({ '2028': 0.022 }, 2028),
      by.economy.inflationByYear.of({ '2029': 0.02 }, 2029),
      by.economy.inflationByYear.of({ '2030': 0.02 }, 2030),
      by.economy.inflationByYear.of({ '2031': 0.02 }, 2031),
    ),
    householdsBuy: by.economy.householdsBuy.worldBank.of(0.4001229311, 2025),
    investment: by.economy.investment.worldBank.of(0.2660908348, 2025),
    stateBuys: by.economy.stateBuys.worldBank.of(0.1935659084, 2025),
    exports: by.economy.exports.worldBank.of(0.6037545746, 2025),
    imports: by.economy.imports.worldBank.of(0.4848938615, 2025),
    goesToWorkers: by.economy.goesToWorkers.of(0.3086, 2025),
    capitalPerGdp: by.economy.capitalPerGdp.of(6.7193, 2023),
    wearOfCapital: by.economy.wearOfCapital.of(0.0343, 2023),
    wearsOutWithoutHomes: estimatedBy(method.fillMedian),
    homes: estimatedBy(method.banksFill),
    wearOfHomes: estimatedBy(method.banksFill),
    resourceRents: by.economy.resourceRents.of(0.2921, 2021),
    slumpsLast: estimatedBy(method.slumpMonths),
    miningIsFuel: estimatedBy(method.miningFuelShareRents),
    miningIsTheStates: estimatedBy(method.miningStateShareImf),
  },

  industries: {
    valueAdded: withRest(
      by.industries.valueAdded.undataAccounts.of(
        {
          agri: 0.0260311077029303,
          mining: 0.3501777443547555,
          utilities: 0.02455796596925907,
          construction: 0.06688673061260297,
          info_comms: 0.0153122643270983,
          public_admin: 0.09087071730683191,
          education: 0.047401288518797144,
        },
        2024,
        {
          at: words(
            'UNdata, National Accounts Official Country Data, Table 2.4, series 400, 2024, ISIC Rev. 4 ',
            {
              agri: 'A',
              mining: 'B',
              utilities: 'D',
              construction: 'F',
              info_comms: 'J',
              public_admin: 'O',
              education: 'P',
            },
            ' over B.1*g.',
          ),
          note: words('These figures are ', {
            utilities: 'provisional. Electricity and gas include water and waste.',
            rest: 'provisional.',
          }),
        },
      ),
      estimatedBy(method.industryAccounts),
    ),
    paysEmployees: withRest(
      by.industries.paysEmployees.of(
        {
          agri: 0.1278,
          mining: 0.06047,
          construction: 0.3706,
          info_comms: 0.3338,
          real_estate: 0.07636,
          public_admin: 0.9559,
          education: 0.842,
          personal_household: 0.3415,
        },
        2024,
        {
          at: words(
            'UNdata, National Accounts Official Country Data, Table 2.6, D.1 over B.1g, ISIC rev. 4 ',
            {
              agri: 'A,',
              mining: 'B,',
              construction: 'F,',
              info_comms: 'J,',
              real_estate: 'L,',
              public_admin: 'O,',
              education: 'P,',
              personal_household: 'S,',
            },
            ' 2024',
          ),
        },
      ),
      estimatedBy(method.kindPayGroup),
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
    loanRate: estimatedBy(method.loanRateUsualGap),
    cash: estimatedBy(method.banksFill),
    profitsOwnedAbroad: by.companies.profitsOwnedAbroad.of(0.0579, 2023, {
      at: 'IMF BOP, debit: D_F5_D4S (direct investment income on equity, with reinvested earnings) + P_F5_D4S (portfolio equity income), 2021, 2022, 2023, 0.04 of GDP (World Bank NY.GDP.MKTP.CD); over GDP times one minus the labour share (0.6914 of GDP)',
    }),
    profitsFromAbroad: by.companies.profitsFromAbroad.of(0.0073, 2023),
    machinesFromAbroad: estimatedBy(method.machineImportFill),
    marketValue: by.companies.marketValue.of(0.376421, 2025),
    pricePerProfit: by.companies.pricePerProfit.of(11.11, 2026, {
      note: 'Median of the trailing price-to-earnings ratios of 56 listed companies; a median of companies, not the price of the whole market over its profits',
    }),
    safeReturn: estimatedBy(method.safeReturn),
    ownersAskForRisk: by.companies.ownersAskForRisk.of(0.0708, 2026),
    lendersAskForRisk: estimatedBy(method.lendersAskRisk),
    lostToCrime: estimatedBy(method.gapMedianPeers),
    theftInsured: estimatedBy(method.gapMedianPeers),
    capital: estimatedBy(method.capitalFill),
    borrowed: estimatedBy(method.fillMedian),
    profitTax: by.companies.profitTax.of(0.15, 2026),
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
    mortgagesUnpaid: estimatedBy(method.gapMedianPeers),
    eatOutCheaply: estimatedBy(method.eatingOutCheapFill),
    rent: estimatedBy(method.actualRentTotal),
    rentByIncome: estimatedBy(method.actualRentFilled),
    homes: estimatedBy(method.tenantsFilled),
    tenantsMove: estimatedBy(method.tenantsMovedFilled),
    runningRents: estimatedBy(method.rentRuleFilled),
    povertyLine: by.households.povertyLine.of(3337, 2025, {
      at: 'PIP pip endpoint, year 2025, fill_gaps, column spl: 16.255 international dollars of 2021 a day',
      note: '16.25 a day in international dollars of 2021. There is no household survey of this country: the World Bank predicts how its people live from GDP per person, child mortality, life expectancy and how many live in the countryside, so this is rough. What one person lives on, after taxes and help from the state; pay is before tax, and one pay often feeds a family.',
    }),
    belowPovertyLine: by.households.belowPovertyLine.of(0.1468, 2025, {
      note: note.belowPovertyLine10,
    }),
    online: by.households.online.of(0.9525, 2024),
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
    murders: by.crime.murders.of(0.139, 2023),
    thefts: estimatedBy(method.gapMedianPeers),
  },
});
