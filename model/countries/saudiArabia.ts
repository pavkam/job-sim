import { countryModel } from '../kit/country';
import { estimatedBy, withRest } from '../kit/estimate';
import { dollars, joined, measured, months, ofGdp, share, words } from '../kit/number';
import * as method from '../methods';
import { peggedCurrency } from '../money/currency';
import * as note from '../notes';
import * as by from '../series';
import * as from from '../sources';
import * as table from '../tables';
import { normalTaxation } from '../taxation/normal';
import { worldSupply } from '../work/supply';
import { dollar } from '../money/dollar';

export const saudiArabia = countryModel({
  name: 'Saudi Arabia',
  code: 'SAU',
  region: 'Arab States',
  incomeLevel: 'High income',

  // Who lives there

  population: {
    size: by.population.size.of(36_973_555, 2025),
    ages: by.population.ages.of(
      { '0_14': 0.2362108003, '15_64': 0.7332213882, '65_plus': 0.03056781154 },
      2025,
    ),
    yearsOfLife: by.population.yearsOfLife.of(78.982, 2024),
    middleAgeOfAdults: by.population.middleAgeOfAdults.of(36.8, 2026),
    yearsLeftAtMiddleAge: by.population.yearsLeftAtMiddleAge.of(44.2, 2026, {
      note: note.yearsLeftAtMiddleAge3,
    }),
    deathsOfWorkingAge: estimatedBy(method.workingAgeDeathsFromAdultMortality),
    suicides: by.population.suicides.of(0.95, 2021),
    beliefs: by.population.beliefs.of({ muslim: 0.875 }, 2020, {
      at: 'The World Factbook, edition of January 2026, middle-east/sa, People and Society: Religions',
      note: 'The Factbook lists: Muslim (official; citizens are 85-90% Sunni and 10-12% Shia), other (includes Eastern Orthodox, Protestant, Roman Catholic, Jewish, Hindu, Buddhist, and Sikh) (2020 est.). We add up the groups it names into seven.',
    }),
    cameFrom: table.population.cameFrom.SAU,
    netMigration: by.population.netMigration.of(-0.00011, 2024),
  },

  // Work and pay

  work: {
    force: by.work.force.of(17_796_384, 2025),
    employed: by.work.employed.of(17_220_137, 2025),
    unemployed: by.work.unemployed.of(0.03238, 2025),
    outForAYear: estimatedBy(method.fillClusterMedian),
    findWorkInAMonth: estimatedBy(method.jobFindingFromLongTerm),
    takePart: by.work.takePart.of(0.67407, 2025),
    forTheState: estimatedBy(method.fillClusterMedian),
    selfEmployed: by.work.selfEmployed.of(0.054719, 2025),
    informal: estimatedBy(method.fillClusterMedian),
    averagePay: by.work.averagePay.of(21593.604, 2022, {
      at: 'EAR_EMTA_SEX_ECO_CUR_NB_A; ECO_SECTOR_TOTAL; CUR_TYPE_USD; survey BA:627 (monthly average of employees times 12)',
    }),
    readyForAi: by.work.readyForAi.of(0.577, 2023),
    groups: estimatedBy(method.groupSplitCluster),
    payOfGroups: estimatedBy(method.payByGroup),
    payMedian: estimatedBy(method.payFromTenths),
    bestPaidTenthFrom: estimatedBy(method.payFromTenths),
    paySpreadWithin: estimatedBy(method.paySpreadFill),
    payOfTenths: by.work.payOfTenths.of(
      {
        d1: 0.01428,
        d2: 0.03377,
        d3: 0.05179,
        d4: 0.06971,
        d5: 0.08489,
        d6: 0.09901,
        d7: 0.1122,
        d8: 0.1303,
        d9: 0.1651,
        d10: 0.2389,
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
    fromAbroad: measured(
      share(0.7813),
      from.gastatRegistersQ22026.at(
        'Register-based Labour Market Statistics, Q2 2026, table 2-2: non-Saudis 15203237, all 19459402',
        2026,
        'Register counts: social insurance, civil service and domestic workers. Military and security staff and workers in no register are left out. Of the non-Saudis, 10820468 are in social insurance, 4346173 work in homes and 36596 in the civil service.',
      ),
      method.foreignWorkerShareSau,
    ),
    bornAbroad: estimatedBy(method.migrantsFill),
    withoutCitizenship: measured(
      share(0.7813),
      from.gastatRegisters.at(
        'Register-based Labour Market Statistics, Q2 2026, table 2-2: non-Saudis 15203237, all 19459402',
        2026,
        'Share of all people at work who are without citizenship. Social insurance, civil service and homes. Soldiers, security staff and workers in no register are left out',
      ),
    ),
    bornAbroadByGroup: estimatedBy(method.migrantsFill),
    withoutCitizenshipByGroup: estimatedBy(method.migrantsByGroup),
    tiedToTheirJob: estimatedBy(method.jobTiedStay),
    mustLeaveWithin: measured(
      months(1.97),
      from.ajelQiwa.at(
        "What the ministry's platform Qiwa says, as quoted by Ajel: 60 days after the contract ends",
        2025,
        "To find another employer, leave or sign again. The ministry's own text could not be opened",
      ),
      method.mustLeave,
    ),
    fullTimeHours: estimatedBy(method.hoursFill),
    payWhereTheyCameFrom: estimatedBy(method.migrantsHome),
    workWhereTheyCameFrom: estimatedBy(method.migrantsHome),
  },

  jobs: {
    workers: withRest(
      joined(
        by.jobs.workers.of({ doctors: 0.006666 }, 2023),
        by.jobs.workers.of({ primary_teach: 0.015571 }, 2024, {
          at: 'SE.PRM.TCHR 2024 + SE.PRE.TCHR 2019 Teachers in primary and pre-primary education (number, World Bank WDI from UNESCO)',
          note: 'The newest count of each, from two different years: 244,652 primary teachers in 2024 and 23,483 pre-primary teachers in 2019, divided by all workers. The year of this record is the newer one. Teaching assistants and private-school teachers are counted differently between countries.',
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
        '1': 786_346,
        '2': 3_394_352,
        '3': 2_164_597,
        '4': 976_470,
        '5': 3_145_022,
        '7': 1_261_650,
        '8': 2_654_428,
        '96': 2_837_272,
      },
      2025,
    ),
    byIsic: table.jobs.byIsic.SAU,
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
    benefitReaches: by.jobLoss.benefitReaches.of(0.03, 2022, { note: '' }),
    supportMonthsByLaw: measured(
      months(12),
      from.sauSil2024.at(
        'Social Insurance Law, Article 47: at most 12 months for each claim',
        2024,
        'Saudis only, after at least 12 months of work in the last 36, not when they resigned or were dismissed for their own fault. Pays 60% of the average wage of the last 24 months for three months, then 50% (Article 48).',
      ),
    ),
    severanceMonthsPerYear: measured(
      months(0.5),
      from.hrsdEos.at(
        'End-of-service award regulations: a half-month wage for each of the first five years, a one-month wage for each later year',
        2020,
        'One month a year after five years. Paid on the last wage, for parts of a year too. A worker who resigns gets none before two years, a third from two to five, two thirds from five to ten.',
      ),
    ),
    assistance: estimatedBy(method.assistancePoorestPeers),
    assistanceReaches: estimatedBy(method.assistanceCoverage),
    supportCap: measured(
      dollars(25_200),
      from.sauSil2024.at(
        'Social Insurance Law, Article 48 (3): at most SAR 9000 a month for three months and SAR 7500 for nine more, SAR 94500 in all',
        2025,
        'SAR 94500 at the 2025 average rate of the World Bank (PA.NUS.FCRF), 3.75 riyals a dollar.',
      ),
      method.sanedCapTotal,
    ),
    notice: by.jobLoss.notice.of({ y1: 1.978, y5: 1.978, y10: 1.978 }, 2019, {
      at: words(
        'Panel 2003-2019, EW2020, Saudi Arabia, Notice period for redundancy dismissal, ',
        { y1: '1 year', y5: '5 years', y10: '10 years' },
        ' of tenure: 8.57 weeks',
      ),
    }),
    severance: by.jobLoss.severance.of({ y1: 0.5, y5: 2.5, y10: 7.5 }, 2019, {
      at: words(
        'Panel 2003-2019, EW2020, Saudi Arabia, Severance pay for redundancy dismissal, ',
        {
          y1: '1 year of tenure: 2.17',
          y5: '5 years of tenure: 10.83',
          y10: '10 years of tenure: 32.5',
        },
        ' weeks',
      ),
    }),
    temporary: estimatedBy(method.fillMedian),
    temporaryLasts: estimatedBy(method.fillMedian),
    shortTimeMonths: estimatedBy(method.lawNotRead),
  },

  leavingWork: {
    pension: by.leavingWork.pension.of(0.702, 2024),
    pensionReaches: by.leavingWork.pensionReaches.of(0.245, 2022),
    disabilityReaches: by.leavingWork.disabilityReaches.of(0.057, 2022),
    retireEarly: estimatedBy(method.fillMedian),
    retireEarlyYears: estimatedBy(method.fillMedian),
    leaveIll: estimatedBy(method.fillMedian),
    leaveIllYears: estimatedBy(method.fillMedian),
  },

  // The state

  state: {
    income: by.state.income.imfWorld.of(0.0629457, 2025, {
      at: 'IMF WoRLD, sector S1311MIXED, 2024: taxes G11 + social security contributions G121, 7.24% of GDP; over IMF WoRLD revenue G1 2024 (26.77% of GDP): 27.0% of the state income; times the state income of the WEO, 23.27% of GDP (2025)',
    }),
    spends: by.state.spends.imfOutlook.of(0.2907203, 2025),
    onWelfare: estimatedBy(method.fillMedian),
    onUnemployment: estimatedBy(method.unemploymentSpending),
    onHealth: by.state.onHealth.of(0.0442276096, 2023),
    onPolice: estimatedBy(method.fillMedian),
    onPrisons: estimatedBy(method.fillMedian),
    balance: by.state.balance.imfOutlook.of(-0.05799326, 2025),
    debt: by.state.debt.imfOutlook.of(0.31806109, 2025),
    interestPaid: by.state.interestPaid.worldBank.of(0.03665, 2024, {
      note: "Interest paid by the central government, 0.9% of GDP over all gross debt. Taken because it is higher than the IMF's bill after interest received (0.69% in 2025), which hides what debt costs where the state earns interest itself. What regions and towns pay is not in it",
    }),
    yearsUntilRepaid: by.state.yearsUntilRepaid.of(8.6, 2026),
    trusted: estimatedBy(method.gapMedianPeers),
    fund: measured(
      ofGdp(0.7067),
      from.pifAr2025.at(
        'PIF release on its 2025 annual report, as filed with the US FARA register on 17 August 2026: "Assets under management exceed $900 billion"',
        2025,
        'Public Investment Fund: 900 billion US dollars against a GDP of 1,274. The fund gives only a lower bound, "more than 900 billion dollars". Most of it is invested in Saudi Arabia; the share abroad is not published.',
      ),
      method.swfShareGdp,
    ),
    fromResources: measured(
      share(0.546),
      from.samaFsr2026.at(
        'Financial Stability Report 2026, section on public finance: non-oil revenues 45.4 percent of total revenue in 2025',
        2025,
        'Oil revenues fell 19.8% in 2025 and the deficit was SAR 276.6 billion, 5.8% of GDP. In the third quarter of 2026 oil was 45% of revenue (Ministry of Finance).',
      ),
      method.oilShareRevenue,
    ),
    stateOwesTo: estimatedBy(method.debtHoldersFill),
    invests: by.state.invests.wbInvestmentByOwner.of(0.03255, 2025),
  },

  taxation: normalTaxation.adjusted({
    brings: by.taxation.brings.imfWorld.of(
      {
        other: 0.00658903,
        consumption: 0.0459914,
        income: 0,
        profit: 0.00583671,
        property: 0,
        social: 0,
        trade: 0.00452855,
      },
      2025,
      {
        at: words(
          'IMF WoRLD, sector S1311MIXED, 2024: taxes G11 + social security contributions G121, 7.24% of GDP; this kind is ',
          { other: '10.5%', consumption: '73.1%', profit: '9.3%', trade: '7.2%', rest: '0.0%' },
          ' of the taxes, applied to tax_revenue',
        ),
      },
    ),
  }),

  // Money and banks

  currency: peggedCurrency({
    name: 'Saudi riyal',
    to: dollar,
    bank: {
      rate: by.currency.rate.policyRates.of(0.045, 2026, {
        at: 'BIS WS_CBPOL, monthly, end of period, 2026-11, SA Saudi Arabia',
      }),
    },
    seen: from.imfAr2026.at(
      'Appendix II.9, pp. 19-23: Saudi Arabia, row "Conventional peg", column "Exchange rate anchor, US dollar"',
      2026,
      note.monetaryRegime,
    ),
  }),

  money: {
    arrangement: by.money.arrangement.of({ peg: 1 }, 2026, {
      at: 'Appendix II.9, pp. 19-23: Saudi Arabia, row "Conventional peg", column "Exchange rate anchor, US dollar"',
    }),
    inflationThisYear: by.money.inflationThisYear.of(0.01913, 2026, {
      note: 'From December to December: 1.9%',
    }),
  },

  banks: {
    capital: by.banks.capital.of(0.1386, 2025),
    capitalForRisk: by.banks.capitalForRisk.of(0.2034, 2020),
    badLoans: by.banks.badLoans.of(0.01037816192, 2025),
    officeLoans: estimatedBy(method.officeLoansFromBankCredit),
    officesEmpty: estimatedBy(method.officeVacancyNatural),
    countryOwesBanksAbroad: by.banks.countryOwesBanksAbroad.of(137_700_000_000, 2025, {
      at: 'WS_LBS_D_PUB, 2025-Q4, stocks, claims, loans and deposits (G), all reporting countries (5A), counterparty SA',
    }),
    countryOwesAbroadWithinAYear: by.banks.countryOwesAbroadWithinAYear.wbQeds.of(0.07415, 2025),
  },

  // Trade, and what is owned abroad

  abroad: {
    inWhatHouseholdsBuy: by.abroad.inWhatHouseholdsBuy.figaro.of(0.2719, 2024, {
      at: 'FIGARO naio_10_fcp_ii4, 2024, c_dest SA, column P3_S14 (households), with the imports of every industry for the content of home-made products',
      note: 'Of what households buy, 24.4% is imported as it is or bought abroad and 2.8% is the imported part of things made at home. At basic prices, without taxes on products.',
    }),
    fuel: by.abroad.fuel.of(0.1839, 2025, {
      note: 'Exports of fuel 19.3% of GDP, imports 0.9%. Positive: the country loses when the price falls.',
    }),
    metals: by.abroad.metals.of(-0.0032, 2025, {
      note: 'Exports of ores and metals 0.3% of GDP, imports 0.6%. Positive: the country loses when the price falls.',
    }),
    food: by.abroad.food.of(-0.019, 2025, {
      note: 'Exports of food 0.6% of GDP, imports 2.4%. Positive: the country loses when the price falls.',
    }),
    visitorsSpend: by.abroad.visitorsSpend.of(0.0334719, 2025),
    travellersSpend: by.abroad.travellersSpend.of(0.0231214, 2025),
    sentHome: by.abroad.sentHome.of(0.000275268, 2025),
    sentAway: by.abroad.sentAway.of(0.0460831, 2025),
    exportsBilledIn: estimatedBy(method.billedFill),
    importsBilledIn: by.abroad.importsBilledIn.of(
      { other: 0.03793, EUR: 0.04619, own: 0.0441, USD: 0.8718 },
      2024,
    ),
    soldAtWorldPrice: by.abroad.soldAtWorldPrice.of(
      { food: 0.016, fuel: 0.6661, metals: 0.0129 },
      2025,
    ),
    boughtAtWorldPrice: by.abroad.boughtAtWorldPrice.of(
      { food: 0.089, fuel: 0.0402, metals: 0.021 },
      2025,
    ),
    countryOwnsAbroad: by.abroad.countryOwnsAbroad.imfIipKinds.of(
      {
        all: 1.263,
        bonds: 0.05818,
        direct: 0.2037,
        loans: 0.3001,
        reserves: 0.3614,
        shares: 0.3401,
      },
      2025,
      {
        at: words(
          'IMF IIP, SAU, A_P, ',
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
      { all: 0.6959, bonds: 0.192, direct: 0.2303, loans: 0.1901, shares: 0.08352 },
      2025,
      {
        at: words(
          'IMF IIP, SAU, L_P, ',
          { all: 'IIP,', bonds: 'P_F3_MV,', direct: 'D,', loans: 'O,', shares: 'P_F5_MV,' },
          ' US dollars, 2025',
        ),
      },
    ),
    earns: by.abroad.earns.of(
      { all: 0.03206, bonds: 0.00894, direct: 0.004707, loans: 0.006532, shares: 0.01188 },
      2025,
      {
        at: words(
          'IMF BOP, SAU, CD_T, ',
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
      { all: 0.0234, bonds: 0.007085, direct: 0.00668, loans: 0.004994, shares: 0.004643 },
      2025,
    ),
    rateOfOtherBanks: estimatedBy(method.policyRateAbroad),
    sellsMachines: by.abroad.sellsMachines.of(0.000422, 2023, {
      at: 'naio_10_fcp_ii4; c_orig=SA; all c_dest but its own; ind_ava=J62_63+C26+C28; all ind_use; 2023',
    }),
    countryOwnsAbroadIn: estimatedBy(method.currencySharesFilled),
    countryOwesAbroadIn: estimatedBy(method.currencySharesFilled),
    agreements: by.abroad.agreements.wtoRta.of(
      { efta_gcc: 2014, gcc_singapore: 2013, gcc: 2003, pafta: 1998 },
      2026,
      {
        at: words(
          'Export of all agreements, sheet 1, RTA ID ',
          { efta_gcc: '462,', gcc_singapore: '921,', gcc: '17,', pafta: '16,' },
          ' columns Current signatories, Type and Entry into Force',
        ),
        note: {
          efta_gcc: 'EFTA - GCC: free trade in goods.',
          gcc_singapore: 'GCC - Singapore: free trade in goods.',
          gcc: 'Gulf Cooperation Council (GCC): a customs union.',
          pafta: 'Pan-Arab Free Trade Area (PAFTA): free trade in goods.',
        },
      },
    ),
  },

  links: {
    sellsTo: table.links.sellsTo.SAU,
    holdsStateBondsOf: by.links.holdsStateBondsOf.usTicHolders.of({ USA: 149_500_000_000 }, 2025, {
      at: 'US Treasury TIC, table 3, column for_treas_pos, Saudi Arabia, 2025-12: 149549 million dollars',
    }),
    holdsBondsOf: joined(
      by.links.holdsBondsOf.imfHoldings.of({ other: 15_550_000_000 }, 2025, {
        at: 'Sum of 218 smaller pairs of the same source',
        note: 'All partners each below 0.1% of the GDP of SAU, 218 of them, added up.',
      }),
      by.links.holdsBondsOf.imfHoldingsMeasured.of(
        {
          ARE: 7_900_000_000,
          BHR: 2_779_000_000,
          CYM: 3_806_000_000,
          FRA: 2_730_000_000,
          GBR: 5_894_000_000,
          PAK: 4_731_000_000,
          QAT: 2_013_000_000,
          USA: 28_520_000_000,
        },
        2025,
        {
          note: words('Bonds of the state, banks and companies of ', {
            ARE: 'ARE held by residents of SAU as portfolio (stakes under 10%), end of 2025.',
            BHR: 'BHR held by residents of SAU as portfolio (stakes under 10%), end of 2025.',
            CYM: 'CYM held by residents of SAU as portfolio (stakes under 10%), end of 2025. Many of the companies and funds of CYM only pass the money on to other countries.',
            FRA: 'FRA held by residents of SAU as portfolio (stakes under 10%), end of 2025.',
            GBR: 'GBR held by residents of SAU as portfolio (stakes under 10%), end of 2025.',
            PAK: 'PAK held by residents of SAU as portfolio (stakes under 10%), end of 2025.',
            QAT: 'QAT held by residents of SAU as portfolio (stakes under 10%), end of 2025.',
            USA: 'USA held by residents of SAU as portfolio (stakes under 10%), end of 2025.',
          }),
        },
      ),
    ),
    holdsSharesOf: table.links.holdsSharesOf.SAU,
    ownsCompaniesIn: joined(
      by.links.ownsCompaniesIn.imfDip.of({ other: 7_519_000_000 }, 2025, {
        at: 'IMF DIP, reported by partners, INWD_D_NETLA_FALL_ALL, counterpart SAU, sum of 82 small pairs',
        note: 'All pairs come to 112.1 billion dollars, and the total of direct investment abroad in the record by kind to 259.4 billion dollars (2025), a difference of -147.3 billion dollars. Two things make that total larger: it leaves in the loans that companies abroad gave to their owners here, which this table takes off, and some countries value companies there at market prices and here by the books, as the USA does.',
      }),
      by.links.ownsCompaniesIn.imfDipMeasured.of(
        {
          BHR: 10_060_000_000,
          CAN: 2_322_000_000,
          CHN: 1_924_000_000,
          DEU: 2_771_000_000,
          KOR: 5_691_000_000,
          MAR: 1_701_000_000,
          NLD: 40_630_000_000,
          SGP: 25_000_000_000,
          USA: 15_980_000_000,
        },
        2025,
        {
          note: words('SAU does not report, so this is what ', {
            BHR: 'BHR reports.',
            CAN: 'CAN reports.',
            CHN: 'CHN reports.',
            DEU: 'DEU reports.',
            KOR: 'KOR reports.',
            MAR: 'MAR reports.',
            NLD: 'NLD reports. Many companies there only pass the money on to other countries.',
            SGP: 'SGP reports. Many companies there only pass the money on to other countries.',
            USA: 'USA reports.',
          }),
        },
      ),
      by.links.ownsCompaniesIn.imfDipMeasured.of({ IRL: -1490000000 }, 2024, {
        at: 'IMF DIP, IRL, reported, INWD_D_NETLA_FALL_ALL, counterpart SAU, 2024',
        note: 'SAU does not report, so this is what IRL reports. Below zero: the companies there lent more to their owners than the stake is worth. Many companies there only pass the money on to other countries.',
      }),
    ),
    banksLendTo: estimatedBy(method.bankLoansRest),
  },

  // What the country makes

  economy: {
    gdp: by.economy.gdp.worldBank.of(1_273_554_667_000, 2025),
    gdpAtHomePrices: by.economy.gdpAtHomePrices.of(2_730_445_856_000, 2025),
    growth: by.economy.growth.of(0.04594604562, 2025),
    usualGrowth: by.economy.usualGrowth.of(0.03505, 2031, {
      note: 'Middle of the last three years of the forecast: 3.4, 3.5, 3.6%',
    }),
    usualRiseOfPrices: by.economy.usualRiseOfPrices.of(0.00861, 2031, {
      note: 'Middle of the last three years of the forecast: 0.5, 0.9, 1.0%',
    }),
    inflation: by.economy.inflation.of(0.02035599448, 2025),
    inflationExpected: by.economy.inflationExpected.of(0.0202237, 2031, {
      note: 'Yearly projections: 2026 1.9%, 2027 2.2%, 2028 2.0%, 2029 2.0%, 2030 2.0%, 2031 2.0%',
    }),
    inflationByYear: joined(
      by.economy.inflationByYear.of({ '2026': 0.019132 }, 2026, {
        note: note.inflationExpectedByYear,
      }),
      by.economy.inflationByYear.of({ '2027': 0.022213 }, 2027),
      by.economy.inflationByYear.of({ '2028': 0.02 }, 2028),
      by.economy.inflationByYear.of({ '2029': 0.02 }, 2029),
      by.economy.inflationByYear.of({ '2030': 0.02 }, 2030),
      by.economy.inflationByYear.of({ '2031': 0.02 }, 2031),
    ),
    householdsBuy: by.economy.householdsBuy.worldBank.of(0.4626661753, 2025),
    investment: by.economy.investment.worldBank.of(0.2836221139, 2025),
    stateBuys: by.economy.stateBuys.worldBank.of(0.2069887328, 2025),
    exports: by.economy.exports.worldBank.of(0.2986678755, 2025),
    imports: by.economy.imports.worldBank.of(0.2812656648, 2025),
    goesToWorkers: by.economy.goesToWorkers.of(0.30227, 2025),
    capitalPerGdp: by.economy.capitalPerGdp.of(4.3031, 2023),
    wearOfCapital: by.economy.wearOfCapital.of(0.063, 2023),
    wearsOutWithoutHomes: estimatedBy(method.wearWithoutHomes),
    homes: estimatedBy(method.banksFill),
    wearOfHomes: estimatedBy(method.banksFill),
    resourceRents: by.economy.resourceRents.of(0.2557, 2021),
    slumpsLast: estimatedBy(method.slumpMonths),
    miningIsFuel: by.economy.miningIsFuel.of(0.986, 2024),
    miningIsTheStates: estimatedBy(method.miningStateShareImf),
  },

  industries: {
    valueAdded: withRest(
      measured(
        ofGdp({
          agri: 0.025067,
          construction: 0.077103,
          info_comms: 0.026336,
          real_estate: 0.056161,
        }),
        from.oecdNamain10.at(
          words(
            'OECD DF_TABLE1_OUTPUT (T0101), value added of ISIC group ',
            { agri: 'A,', construction: 'F,', info_comms: 'J,', real_estate: 'L,' },
            ' current prices, divided by GDP',
          ),
          2024,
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
    workForThemselves: estimatedBy(method.fillMedian),
    workers: estimatedBy(method.sectorSplitCluster, method.timSplit),
    soldToHouseholds: estimatedBy(method.fillMedian),
    soldToTheState: table.industries.soldToTheState.SAU,
    soldAsInvestment: table.industries.soldAsInvestment.SAU,
    soldAbroad: table.industries.soldAbroad.SAU,
    groups: estimatedBy(method.groupBySectorCluster),
    buildsFor: estimatedBy(method.constructionShareFill),
    capital: estimatedBy(method.capitalFill),
    householdsBuy: table.industries.householdsBuy.SAU,
    householdsBuyAbroad: table.industries.householdsBuyAbroad.SAU,
    /** Nobody publishes what its industries buy from each other, so it has the table of the world. */
    buysFrom: worldSupply,
  },

  companies: {
    debt: by.companies.debt.of(0.4603, 2024),
    bankLoans: estimatedBy(method.bankLoansCompaniesCredit),
    loanRate: estimatedBy(method.banksFill),
    cash: estimatedBy(method.banksFill),
    profitsOwnedAbroad: estimatedBy(method.profitOwnedAbroadIncome),
    profitsFromAbroad: estimatedBy(method.profitReceivedAbroadIncome),
    machinesFromAbroad: by.companies.machinesFromAbroad.of(0.6978, 2023, {
      at: 'naio_10_fcp_ii4; c_dest=SA; ind_ava=J62_63+C26+C28; all ind_use; 2023',
      note: 'Imported over all use of software and computer services, computers and electronics, and machinery (J62_63 0.24, C26 0.98, C28 0.83)',
    }),
    marketValue: by.companies.marketValue.of(1.852, 2025),
    pricePerProfit: by.companies.pricePerProfit.of(18.05, 2026, {
      note: 'Median of the trailing price-to-earnings ratios of 326 listed companies; a median of companies, not the price of the whole market over its profits',
    }),
    safeReturn: estimatedBy(method.safeReturn),
    ownersAskForRisk: by.companies.ownersAskForRisk.of(0.0501, 2026),
    lendersAskForRisk: estimatedBy(method.lendersAskRisk),
    lostToCrime: estimatedBy(method.gapMedianPeers),
    theftInsured: estimatedBy(method.gapMedianPeers),
    capital: estimatedBy(method.capitalFill),
    borrowed: estimatedBy(method.fillMedian),
    profitTax: by.companies.profitTax.of(0.2, 2026),
    newCapitalTax: by.companies.newCapitalTax.of(0.25899, 2025),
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
    ownTheirHome: measured(
      share(0.654),
      from.sgzHousing2024.at(
        'Saudi household ownership rate 65.4 percent by the end of 2024, from the Housing Program annual report 2024',
        2024,
        'Saudi households only, about half of all households. Foreign households are not counted and no ownership figure for them was found. The central bank gives over 66% for the end of 2025.',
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
    povertyLine: by.households.povertyLine.of(5823, 2025, {
      at: 'PIP pip endpoint, year 2025, fill_gaps, column spl: 26.898 international dollars of 2021 a day',
      note: '26.90 a day in international dollars of 2021. There is no household survey of this country: the World Bank predicts how its people live from GDP per person, child mortality, life expectancy and how many live in the countryside, so this is rough. What one person lives on, after taxes and help from the state; pay is before tax, and one pay often feeds a family.',
    }),
    belowPovertyLine: by.households.belowPovertyLine.of(0.135, 2025, {
      note: note.belowPovertyLine10,
    }),
    online: by.households.online.of(1, 2024),
    electricity: by.households.electricity.of(1, 2024),
  },

  homes: {
    tenure: by.homes.tenure.undataCensusHomes.of({ rent_market: 0.4617 }, 2010),
  },

  baskets: {
    spending: estimatedBy(method.spendingShareFill),
    byIndustry: estimatedBy(method.spendingRatioFill),
    incomeFrom: estimatedBy(method.fillMedian),
  },

  // Crime

  crime: {
    murders: by.crime.murders.of(0.935, 2019),
    thefts: estimatedBy(method.gapMedianPeers),
  },
});
