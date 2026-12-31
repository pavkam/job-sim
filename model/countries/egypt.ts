import { countryModel } from '../kit/country';
import { estimatedBy, withRest } from '../kit/estimate';
import { joined, measured, months, share, words } from '../kit/number';
import * as method from '../methods';
import { floatingCurrency } from '../money/currency';
import * as note from '../notes';
import * as by from '../series';
import * as from from '../sources';
import * as table from '../tables';
import { normalTaxation } from '../taxation/normal';
import { worldSupply } from '../work/supply';

export const egypt = countryModel({
  name: 'Egypt',
  code: 'EGY',
  region: 'Africa',
  incomeLevel: 'Lower-middle income',

  // Who lives there

  population: {
    size: by.population.size.of(118_365_995, 2025),
    ages: by.population.ages.of(
      { '0_14': 0.3155626171, '15_64': 0.6317254319, '65_plus': 0.05271195098 },
      2025,
    ),
    births: by.population.births.of(0.020915, 2024),
    boysPerGirl: by.population.boysPerGirl.of(1.055, 2024),
    girlsLostInFirstYear: by.population.girlsLostInFirstYear.of(0.0192, 2024),
    boysLostInFirstYear: by.population.boysLostInFirstYear.of(0.0223, 2024),
    yearsOfLife: by.population.yearsOfLife.of(71.806, 2024),
    middleAgeOfAdults: by.population.middleAgeOfAdults.of(38.2, 2026),
    yearsLeftAtMiddleAge: by.population.yearsLeftAtMiddleAge.of(36.1, 2026, {
      note: 'At the age of 38.2, if people of each age go on dying as often as now',
    }),
    deathsOfWorkingAge: estimatedBy(method.workingAgeDeathsFromAdultMortality),
    suicides: by.population.suicides.of(0.63, 2021),
    beliefs: by.population.beliefs.of({ christian: 0.1, muslim: 0.9 }, 2026, {
      at: 'The World Factbook, edition of January 2026, africa/eg, People and Society: Religions',
      note: 'The Factbook lists: Muslim (predominantly Sunni) 90%, Christian (majority Coptic Orthodox, other Christians include Armenian Apostolic, Catholic, Maronite, Orthodox, and Anglican) 10%. We add up the groups it names into seven. The Factbook gives no year for these shares; 2026 is the year of its last edition.',
    }),
    cameFrom: table.population.cameFrom.EGY,
    netMigration: by.population.netMigration.of(0.00013, 2024),
  },

  // Work and pay

  work: {
    force: by.work.force.of(38_764_124, 2025),
    employed: by.work.employed.of(36_399_259, 2025),
    unemployed: by.work.unemployed.of(0.061007, 2025),
    outForAYear: by.work.outForAYear.of(0.181113, 2025, {
      at: 'UNE_TUNE_SEX_AGE_DUR_NB_A; sex=SEX_T; DUR_AGGREGATE_MGE12 / the sum of all durations given; survey BA:582',
    }),
    findWorkInAMonth: estimatedBy(method.jobFindingFromLongTerm),
    takePart: by.work.takePart.of(0.47849, 2025),
    forTheState: by.work.forTheState.workSurveys.of(0.159712, 2025, {
      at: 'EMP_TEMP_SEX_AGE_INS_NB_A; sex=SEX_T; survey BA:582',
    }),
    selfEmployed: by.work.selfEmployed.of(0.275645, 2025),
    informal: by.work.informal.of(0.7774, 2025, {
      at: 'EMP_NIFL_SEX_RT_A; sex=SEX_T; survey BA:582',
    }),
    informalOutsideFarms: by.work.informalOutsideFarms.of(0.65528, 2024, {
      at: 'SDG_0831_SEX_ECO_RT_A; sex=SEX_T; classif1=ECO_SECTOR_NAG; survey BA:582',
    }),
    averagePay: estimatedBy(method.averagePayFromCostRatio),
    readyForAi: by.work.readyForAi.of(0.394, 2023),
    groups: estimatedBy(method.groupSplitOwn),
    payOfGroups: estimatedBy(method.payByGroup),
    payMedian: by.work.payMedian.of(0.9655, 2025, {
      at: 'EAR_EMTM_SEX_NB_A / EAR_EMTA_SEX_NB_A; SEX_T; survey BA:582',
    }),
    bestPaidTenthFrom: estimatedBy(method.payTopTenth),
    paySpreadWithin: estimatedBy(method.paySpreadWithin),
    payOfTenths: by.work.payOfTenths.of(
      {
        d1: 0.02148,
        d2: 0.05724,
        d3: 0.07242,
        d4: 0.08425,
        d5: 0.09126,
        d6: 0.1024,
        d7: 0.1119,
        d8: 0.1258,
        d9: 0.1392,
        d10: 0.1941,
      },
      2025,
    ),
    bornAbroad: estimatedBy(method.migrantsFill),
    withoutCitizenship: estimatedBy(method.migrantsFill),
    bornAbroadByGroup: estimatedBy(method.migrantsFill),
    withoutCitizenshipByGroup: estimatedBy(method.migrantsFill),
    ageWithoutCitizenship: estimatedBy(method.noncitizenAge),
    lowestPay: estimatedBy(method.minimumToMiddle),
    fullTimeHours: estimatedBy(method.fullTimeHoursByBands),
    payWhereTheyCameFrom: estimatedBy(method.migrantsHome),
    workWhereTheyCameFrom: estimatedBy(method.migrantsHome),
  },

  jobs: {
    workers: withRest(
      joined(
        by.jobs.workers.of({ doctors: 0.002015 }, 2020),
        by.jobs.workers.of({ primary_teach: 0.014909 }, 2024, {
          at: 'SE.PRM.TCHR 2024 + SE.PRE.TCHR 2019 Teachers in primary and pre-primary education (number, World Bank WDI from UNESCO)',
          note: 'The newest count of each, from two different years: 483,053 primary teachers in 2024 and 59,630 pre-primary teachers in 2019, divided by all workers. The year of this record is the newer one. Teaching assistants and private-school teachers are counted differently between countries.',
        }),
      ),
      estimatedBy(method.occupationSplitOwn, method.detailPublishedNurses, method.detailSplitUs),
    ),
    pay: estimatedBy(method.payByOccupationUsSpread, method.healthPayRelation),
    hours: withRest(table.jobs.hours.EGY, estimatedBy(method.hoursFill, method.hoursOfGroup)),
    byIsco: by.jobs.byIsco.of(
      {
        '1': 1_331_732,
        '2': 4_418_734,
        '3': 2_420_128,
        '4': 1_707_919,
        '5': 6_710_692,
        '7': 7_024_315,
        '8': 4_636_190,
        '96': 8_149_547,
      },
      2025,
    ),
    informalByIsco: by.jobs.informalByIsco.of(
      {
        '1': 0.1146,
        '2': 0.1944,
        '3': 0.2383,
        '4': 0.2492,
        '5': 0.6912,
        '6': 0.9827,
        '7': 0.9235,
        '8': 0.5621,
        '9': 0.7773,
      },
      2024,
      {
        at: 'EES_TEES_SEX_IFL_OCU_NB_A, EGY, BA:582, both sexes, informal over all, ISCO-08 major groups',
      },
    ),
    stateByIsic: table.jobs.stateByIsic.EGY,
    byIsic: table.jobs.byIsic.EGY,
    payShare: estimatedBy(method.payShareByGroup),
    gdpShare: estimatedBy(method.gdpShareByGroup),
    spendingShare: estimatedBy(method.consumptionShareByGroup),
    investmentShare: estimatedBy(method.investmentShareByGroup),
    incomeFrom: estimatedBy(method.incomeSourceByGroup),
  },

  // Who loses a job, and who leaves work

  jobLoss: {
    benefit: measured(
      share(0.6341),
      from.benefitLawEgy.at(
        '"(65%) for the second four weeks"; "(75%) for the first four weeks"; "(55%) for the third four weeks"; "(45%) for the remaining weeks"; "This period shall be extended to 28 weeks if the insured is unemployed for the first time"',
        2019,
        'A translation by a law firm. First claim after more than 36 months of insurance, so the same at five years; else 12 weeks. Weeks turned into the mean of each month. Counted on insured pay, whose upper limit we have not read',
      ),
      method.benefitLaws,
    ),
    benefitMonths: measured(
      months(2),
      from.benefitLawEgy.at(
        '"(65%) for the second four weeks"; "(75%) for the first four weeks"; "(55%) for the third four weeks"; "(45%) for the remaining weeks"; "This period shall be extended to 28 weeks if the insured is unemployed for the first time"',
        2019,
        'A translation by a law firm. First claim after more than 36 months of insurance, so the same at five years; else 12 weeks. Weeks turned into the mean of each month. Counted on insured pay, whose upper limit we have not read',
      ),
      method.benefitLaws,
    ),
    benefitReaches: by.jobLoss.benefitReaches.of(0, 2022),
    assistance: estimatedBy(method.assistancePoorestPeers),
    assistanceReaches: estimatedBy(method.assistanceCoverage),
    haveARight: estimatedBy(method.benefitRightAfterJobLoss),
    benefitSteps: measured(
      share({ m1: 0.7421, m2: 0.6341, m3: 0.5262, m4: 0.45, m7: 0.1997, m8: 0 }),
      from.benefitLawEgy.at(
        '"(65%) for the second four weeks"; "(75%) for the first four weeks"; "(55%) for the third four weeks"; "(45%) for the remaining weeks"; "This period shall be extended to 28 weeks if the insured is unemployed for the first time"',
        2019,
        'A translation by a law firm. First claim after more than 36 months of insurance, so the same at five years; else 12 weeks. Weeks turned into the mean of each month. Counted on insured pay, whose upper limit we have not read',
      ),
      method.benefitLaws,
    ),
    notice: by.jobLoss.notice.of({ y1: 2, y5: 2, y10: 3 }, 2019, {
      at: words(
        'Panel 2003-2019, EW2020, Egypt, Arab Rep., Notice period for redundancy dismissal, ',
        {
          y1: '1 year of tenure: 8.67',
          y5: '5 years of tenure: 8.67',
          y10: '10 years of tenure: 13',
        },
        ' weeks',
      ),
    }),
    severance: by.jobLoss.severance.of({ y1: 1, y5: 5, y10: 12.5 }, 2019, {
      at: words(
        'Panel 2003-2019, EW2020, Egypt, Arab Rep., Severance pay for redundancy dismissal, ',
        {
          y1: '1 year of tenure: 4.33',
          y5: '5 years of tenure: 21.67',
          y10: '10 years of tenure: 54.17',
        },
        ' weeks',
      ),
    }),
    temporary: by.jobLoss.temporary.ilostatContracts.of(0.1718, 2024, {
      at: 'EES_TEES_SEX_IND_JBC_NB_A, survey BA:582, 2024: 2925.234 with an end date, 14103.041 without, thousand',
    }),
    temporaryByGroup: estimatedBy(method.temporaryByBranch),
    temporaryLasts: estimatedBy(method.fillMedian),
    shortTimeMonths: estimatedBy(method.lawNotRead),
  },

  leavingWork: {
    pensionAge: estimatedBy(method.pensionAgeFill),
    pension: estimatedBy(method.fillMedian),
    pensionReaches: by.leavingWork.pensionReaches.of(0.585, 2022),
    disabilityReaches: by.leavingWork.disabilityReaches.of(0.323, 2022),
    retireEarly: estimatedBy(method.earlyExitAgeMix),
    retireEarlyYears: estimatedBy(method.earlyExitYears),
    leaveIll: estimatedBy(method.earlyExitAgeMix),
    leaveIllYears: estimatedBy(method.earlyExitYears),
  },

  // The state

  state: {
    income: by.state.income.oecdTaxes.of(0.129949, 2025, {
      at: 'OECD Global Revenue Statistics (DF_RSGLOBAL), sector S1311, 2024, 11.53% of GDP; over IMF WoRLD revenue G1 2024 (14.30% of GDP): 80.6% of the state income; times the state income of the WEO, 16.12% of GDP (2025)',
      note: note.taxRevenue2,
    }),
    spends: by.state.spends.imfOutlook.of(0.22670008, 2025),
    onWelfare: by.state.onWelfare.of(0.0949955, 2015),
    onUnemployment: estimatedBy(method.unemploymentSpending),
    onHealth: by.state.onHealth.of(0.0157523489, 2023),
    onPolice: estimatedBy(method.fillMedian),
    onPrisons: estimatedBy(method.fillMedian),
    balance: by.state.balance.imfOutlook.of(-0.06554989, 2025),
    debt: by.state.debt.imfOutlook.of(0.86833479, 2025),
    interestPaid: by.state.interestPaid.imfOutlook.of(0.11309, 2025, {
      note: 'Interest bill 9.8% of GDP over gross debt, general government, after the interest the state receives. The World Bank has no interest payments for this country since 2019 to compare it with',
    }),
    yearsUntilRepaid: by.state.yearsUntilRepaid.of(3.6, 2026),
    trusted: estimatedBy(method.gapMedianPeers),
    stateOwesTo: estimatedBy(method.debtHoldersFill),
    invests: by.state.invests.wbInvestmentByOwner.of(0.05095, 2025),
  },

  taxation: normalTaxation.adjusted({
    brings: by.taxation.brings.oecdTaxes.of(
      {
        other: 0.000944544,
        consumption: 0.0524132,
        income: 0.0229951,
        profit: 0.0450317,
        property: 0.00262083,
        social: 0,
        trade: 0.00594343,
      },
      2025,
      {
        at: words(
          'OECD Global Revenue Statistics (DF_RSGLOBAL), sector S1311, 2024, 11.53% of GDP; this kind is ',
          {
            other: '0.7%',
            consumption: '40.3%',
            income: '17.7%',
            profit: '34.7%',
            property: '2.0%',
            social: '0.0%',
            trade: '4.6%',
          },
          ' of the taxes, applied to tax_revenue',
        ),
      },
    ),
  }),

  // Money and banks

  currency: floatingCurrency({
    name: 'Egyptian pound',
    bank: {
      rate: by.currency.rate.imfMfsIrMonthly.of(0.225, 2025, {
        at: 'IMF MFS_IR, MFS166_RT_PT_A_PT (monetary policy-related interest rate), monthly, 2025-M08',
      }),
    },
    seen: from.imfAr2026.at(
      'Appendix II.9, pp. 19-23: Egypt, row "Floating", column "Inflation-targeting framework"',
      2026,
      note.monetaryRegime,
    ),
  }),

  money: {
    arrangement: by.money.arrangement.of({ floating: 1 }, 2026),
    loansFollowTheRate: estimatedBy(method.loanRateFollows),
    inflationThisYear: by.money.inflationThisYear.of(0.13276, 2026, {
      note: 'From December to December: 14.3%',
    }),
  },

  banks: {
    paysTimeSavers: by.banks.paysTimeSavers.wbDepositRate.of(0.192, 2024),
    capital: estimatedBy(method.banksFill),
    capitalForRisk: by.banks.capitalForRisk.of(0.132, 2015),
    badLoans: estimatedBy(method.fillMedian),
    officeLoans: estimatedBy(method.officeLoansFromBankCredit),
    officesEmpty: estimatedBy(method.officeVacancyNatural),
    countryOwesBanksAbroad: by.banks.countryOwesBanksAbroad.of(56_270_000_000, 2025, {
      at: 'WS_LBS_D_PUB, 2025-Q4, stocks, claims, loans and deposits (G), all reporting countries (5A), counterparty EG',
    }),
    loansInForeignMoney: estimatedBy(method.loansForeignMoneyParts),
    countryOwesAbroadWithinAYear: by.banks.countryOwesAbroadWithinAYear.wbQeds.of(0.09424, 2025),
  },

  // Trade, and what is owned abroad

  abroad: {
    inWhatHouseholdsBuy: by.abroad.inWhatHouseholdsBuy.oecdTiva2026.of(0.1734, 2022),
    fuel: by.abroad.fuel.of(-0.0435, 2025, {
      note: 'Exports of fuel 1.4% of GDP, imports 5.7%. Positive: the country loses when the price falls.',
    }),
    metals: by.abroad.metals.of(-0.0086, 2025, {
      note: 'Exports of ores and metals 0.7% of GDP, imports 1.6%. Positive: the country loses when the price falls.',
    }),
    food: by.abroad.food.of(-0.0204, 2025, {
      note: 'Exports of food 3.1% of GDP, imports 5.1%. Positive: the country loses when the price falls.',
    }),
    visitorsSpend: by.abroad.visitorsSpend.of(0.0499257, 2025),
    travellersSpend: by.abroad.travellersSpend.of(0.0117318, 2025),
    sentHome: by.abroad.sentHome.of(0.113667, 2025),
    sentAway: by.abroad.sentAway.of(0.00206678, 2025),
    exportsBilledIn: estimatedBy(method.billedFill),
    importsBilledIn: estimatedBy(method.billedFill),
    soldAtWorldPrice: by.abroad.soldAtWorldPrice.of(
      { food: 0.1374, fuel: 0.0866, metals: 0.0327 },
      2025,
    ),
    boughtAtWorldPrice: by.abroad.boughtAtWorldPrice.of(
      { food: 0.1847, fuel: 0.1619, metals: 0.0605 },
      2025,
    ),
    countryOwnsAbroad: by.abroad.countryOwnsAbroad.imfIipKinds.of(
      {
        all: 0.3108,
        bonds: 0.01112,
        direct: 0.02958,
        loans: 0.1339,
        reserves: 0.134,
        shares: 0.002115,
      },
      2025,
      {
        at: words(
          'IMF IIP, EGY, A_P, ',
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
      { all: 1.138, direct: 0.6052, loans: 0.3627 },
      2025,
      {
        at: words(
          'IMF IIP, EGY, L_P, ',
          { all: 'IIP,', direct: 'D,', loans: 'O,' },
          ' US dollars, 2025',
        ),
        note: { all: 'The kinds given leave 17.0% of GDP without a name.', rest: '' },
      },
    ),
    earns: by.abroad.earns.of(
      { all: 0.008155, bonds: 0.001283, direct: 0.001548, loans: 0.005323 },
      2025,
      {
        at: words(
          'IMF BOP, EGY, CD_T, ',
          { all: '_T_F_D4P,', bonds: 'P_F3_D41,', direct: 'D_F_D4P,', loans: 'O_F_D4P,' },
          ' US dollars, 2025',
        ),
      },
    ),
    pays: by.abroad.pays.of(
      { all: 0.05335, bonds: 0.007789, direct: 0.02541, loans: 0.02015 },
      2025,
      {
        at: words(
          'IMF BOP, EGY, DB_T, ',
          { all: '_T_F_D4P,', bonds: 'P_F3_D41,', direct: 'D_F_D4P,', loans: 'O_F_D4P,' },
          ' US dollars, 2025',
        ),
      },
    ),
    rateOfOtherBanks: estimatedBy(method.policyRateAbroad),
    sellsMachines: estimatedBy(method.machineExportSplit),
    stateDebtAbroadIn: by.abroad.stateDebtAbroadIn.of(
      { other: 0.1344, EUR: 0.1758, USD: 0.6898 },
      2025,
      {
        note: words(
          'Long-term debt abroad of the state and public companies, and what the state ',
          {
            other:
              'guarantees. 3% is in yen. Debt in its own money, if any, is in here: the source has no line for it.',
            rest: 'guarantees.',
          },
        ),
      },
    ),
    countryOwnsAbroadIn: estimatedBy(method.currencySharesFilled),
    countryOwesAbroadIn: estimatedBy(method.currencySharesFilled),
    agreements: joined(
      by.abroad.agreements.wtoRta.of(
        {
          afcfta: 2019,
          agadir_agreement: 2007,
          comesa: 1999,
          efta_egypt: 2007,
          egypt_turkey: 2007,
          gstp: 1989,
          mercosur_egypt: 2017,
          pafta: 1998,
          ptn: 1973,
        },
        2026,
        {
          at: words(
            'Export of all agreements, sheet 1, RTA ID ',
            {
              afcfta: '1086,',
              agadir_agreement: '583,',
              comesa: '121,',
              efta_egypt: '5,',
              egypt_turkey: '2,',
              gstp: '146,',
              mercosur_egypt: '722,',
              pafta: '16,',
              ptn: '147,',
            },
            ' columns Current signatories, Type and Entry into Force',
          ),
          note: {
            afcfta: 'African Continental Free Trade Area (AfCFTA): free trade in goods.',
            agadir_agreement: 'Agadir Agreement: free trade in goods.',
            comesa: 'Common Market for Eastern and Southern Africa (COMESA): a customs union.',
            efta_egypt: 'EFTA - Egypt: free trade in goods.',
            egypt_turkey: 'Egypt - Türkiye: free trade in goods.',
            gstp: 'Global System of Trade Preferences among Developing Countries (GSTP): lower customs on some goods.',
            mercosur_egypt: 'MERCOSUR - Egypt: free trade in goods.',
            pafta: 'Pan-Arab Free Trade Area (PAFTA): free trade in goods.',
            ptn: 'Protocol on Trade Negotiations (PTN): lower customs on some goods.',
          },
        },
      ),
      by.abroad.agreements.ecTradeAgreements.of({ eu_egypt: 2004 }, 2026),
      by.abroad.agreements.ukPreferentialTariffs.of({ uk_egypt: 2021 }, 2026),
    ),
  },

  links: {
    sellsTo: table.links.sellsTo.EGY,
    holdsBondsOf: joined(
      by.links.holdsBondsOf.imfHoldings.of({ other: 1_830_000_000 }, 2025, {
        at: 'Sum of 32 smaller pairs of the same source',
        note: 'All partners each below 0.1% of the GDP of EGY, 32 of them, added up.',
      }),
      by.links.holdsBondsOf.imfHoldingsMeasured.of({ SAU: 381_900_000, USA: 1_841_000_000 }, 2025, {
        note: 'Bonds of the state, banks and companies of {cell} held by residents of EGY as portfolio (stakes under 10%), end of 2025.',
      }),
    ),
    holdsSharesOf: by.links.holdsSharesOf.imfHoldings.of({ other: 273_900_000 }, 2025, {
      at: 'Sum of 15 smaller pairs of the same source',
      note: 'All partners each below 0.1% of the GDP of EGY, 15 of them, added up.',
    }),
    ownsCompaniesIn: joined(
      by.links.ownsCompaniesIn.imfDip.of({ other: 915_300_000 }, 2025, {
        at: 'IMF DIP, reported by partners, INWD_D_NETLA_FALL_ALL, counterpart EGY, sum of 79 small pairs',
        note: 'All pairs come to 8.3 billion dollars, and the total of direct investment abroad in the record by kind to 10.8 billion dollars (2025), a difference of -2.5 billion dollars. Two things make that total larger: it leaves in the loans that companies abroad gave to their owners here, which this table takes off, and some countries value companies there at market prices and here by the books, as the USA does.',
      }),
      by.links.ownsCompaniesIn.imfDipMeasured.of(
        { DZA: 660_800_000, FRA: 438_500_000, MUS: 1_163_000_000, NLD: 609_800_000 },
        2025,
        {
          note: words('EGY does not report, so this is what ', {
            DZA: 'DZA reports.',
            FRA: 'FRA reports.',
            MUS: 'MUS reports. Many companies there only pass the money on to other countries.',
            NLD: 'NLD reports. Many companies there only pass the money on to other countries.',
          }),
        },
      ),
      by.links.ownsCompaniesIn.imfDipMeasured.of({ SAU: 4_531_000_000 }, 2023, {
        at: 'IMF DIP, SAU, reported, INWD_D_NETLA_FALL_ALL, counterpart EGY, 2023',
        note: 'EGY does not report, so this is what SAU reports.',
      }),
    ),
  },

  // What the country makes

  economy: {
    gdp: by.economy.gdp.worldBank.of(365_254_631_400, 2025),
    gdpAtHomePrices: by.economy.gdpAtHomePrices.of(2_391_468_108_000, 2025),
    growth: by.economy.growth.of(0.04392010686, 2025),
    usualGrowth: by.economy.usualGrowth.of(0.04844, 2031, {
      note: 'Middle of the last three years of the forecast: 5.5, 4.8, 4.8%',
    }),
    usualRiseOfPrices: by.economy.usualRiseOfPrices.of(0.049, 2031, {
      note: 'Middle of the last three years of the forecast: 5.9, 4.7, 4.9%',
    }),
    inflation: by.economy.inflation.of(0.1407351366, 2025),
    inflationExpected: by.economy.inflationExpected.of(0.0906957, 2031, {
      note: 'Yearly projections: 2026 13.3%, 2027 14.8%, 2028 8.9%, 2029 6.5%, 2030 5.8%, 2031 5.4%',
    }),
    inflationByYear: joined(
      by.economy.inflationByYear.of({ '2026': 0.13276 }, 2026, {
        note: note.inflationExpectedByYear,
      }),
      by.economy.inflationByYear.of({ '2027': 0.14828 }, 2027),
      by.economy.inflationByYear.of({ '2028': 0.089439 }, 2028),
      by.economy.inflationByYear.of({ '2029': 0.065185 }, 2029),
      by.economy.inflationByYear.of({ '2030': 0.057794 }, 2030),
      by.economy.inflationByYear.of({ '2031': 0.054409 }, 2031),
    ),
    householdsBuy: by.economy.householdsBuy.worldBank.of(0.9148443445, 2025),
    investment: by.economy.investment.worldBank.of(0.1170531864, 2025),
    stateBuys: by.economy.stateBuys.worldBank.of(0.05445462666, 2025),
    exports: by.economy.exports.worldBank.of(0.198216826, 2025),
    imports: by.economy.imports.worldBank.of(0.296429241, 2025),
    goesToWorkers: by.economy.goesToWorkers.of(0.38242, 2025, { note: note.labourShare }),
    capitalPerGdp: by.economy.capitalPerGdp.of(1.605, 2023),
    wearOfCapital: by.economy.wearOfCapital.of(0.0496, 2023),
    wearsOutWithoutHomes: estimatedBy(method.wearWithoutHomes),
    homes: estimatedBy(method.banksFill),
    wearOfHomes: estimatedBy(method.banksFill),
    resourceRents: by.economy.resourceRents.of(0.0514, 2021),
    slumpsLast: estimatedBy(method.slumpMonths),
    miningIsFuel: by.economy.miningIsFuel.of(0.916, 2024),
    miningIsTheStates: estimatedBy(method.miningStateShareFill),
  },

  industries: {
    valueAdded: withRest(table.industries.valueAdded.EGY, estimatedBy(method.tivaSplit)),
    paysEmployees: estimatedBy(method.fillMedian),
    workForThemselves: table.industries.workForThemselves.EGY,
    workers: estimatedBy(method.sectorSplitOwn),
    soldToHouseholds: estimatedBy(method.fillMedian),
    soldAbroad: table.industries.soldAbroad.EGY,
    groups: estimatedBy(method.groupBySector),
    buildsFor: estimatedBy(method.constructionShareFill),
    capital: estimatedBy(method.capitalFill),
    /** Nobody publishes what its industries buy from each other, so it has the table of the world. */
    buysFrom: worldSupply,
  },

  companies: {
    debt: estimatedBy(method.companyDebtFill),
    bankLoans: estimatedBy(method.bankLoansCompaniesCredit),
    loanRate: by.companies.loanRate.wbLendingRate.of(0.2429, 2024),
    cash: estimatedBy(method.banksFill),
    profitsOwnedAbroad: by.companies.profitsOwnedAbroad.of(0.0385, 2023, {
      at: 'IMF BOP, debit: D_F5_D4S (direct investment income on equity, with reinvested earnings) + P_F5_D4S (portfolio equity income), 2021, 2022, 2023, 0.0238 of GDP (World Bank NY.GDP.MKTP.CD); over GDP times one minus the labour share (0.6176 of GDP)',
    }),
    profitsFromAbroad: by.companies.profitsFromAbroad.of(0.0009, 2023, {
      at: 'IMF BOP, credit (CD_T): D_F5_D4S (direct investment income on equity, with reinvested earnings), 2021, 2022, 2023, over World Bank NY.GDP.MKTP.CD of the same years',
      note: note.profitReceivedAbroad,
    }),
    machinesFromAbroad: estimatedBy(method.machineImportFill),
    marketValue: by.companies.marketValue.of(0.172147, 2025),
    pricePerProfit: by.companies.pricePerProfit.of(12.45, 2026, {
      note: 'Median of the trailing price-to-earnings ratios of 162 listed companies; a median of companies, not the price of the whole market over its profits',
    }),
    safeReturn: estimatedBy(method.safeReturn),
    ownersAskForRisk: by.companies.ownersAskForRisk.of(0.139, 2026),
    lendersAskForRisk: estimatedBy(method.lendersAskRisk),
    lostToCrime: estimatedBy(method.gapMedianPeers),
    theftInsured: estimatedBy(method.gapMedianPeers),
    capital: estimatedBy(method.capitalFill),
    borrowed: estimatedBy(method.fillMedian),
    profitTax: by.companies.profitTax.of(0.225, 2026),
    newCapitalTax: by.companies.newCapitalTax.of(0.1338, 2025),
    employersCloseBySize: estimatedBy(method.largeClosingElsewhere),
    staffInClosingBySize: estimatedBy(method.largeClosingElsewhere),
  },

  farms: {
    capitalPerWorker: estimatedBy(method.farmCapital),
    workers: by.farms.workers.of(
      { alone: 0.3124, employees: 0.4734, employers: 0.04435, helping: 0.1698 },
      2024,
      { at: 'EMP_TEMP_SEX_STE_ECO_NB, BA:582, ECO_AGGREGATE_AGR, 2024' },
    ),
  },

  // Households and homes

  households: {
    /** The survey asked what people spend. */
    surveyCounts: 'spending',
    income: by.households.income.of(
      {
        d1: 0.0417,
        d2: 0.0552,
        d3: 0.0637,
        d4: 0.0716,
        d5: 0.08,
        d6: 0.0886,
        d7: 0.0992,
        d8: 0.1144,
        d9: 0.1399,
        d10: 0.2457,
      },
      2021,
      {
        at: words('PIP pip endpoint, survey HIECS 2021.77, welfare_type=consumption; ', {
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
    inequality: by.households.inequality.of(0.2848, 2021, {
      at: 'PIP pip endpoint, survey HIECS 2021.77, welfare_type=consumption; gini',
    }),
    wealth: estimatedBy(method.fillMedian),
    spend: by.households.spend.incomeSurveys.of(
      {
        d1: 0.0417,
        d2: 0.0552,
        d3: 0.0637,
        d4: 0.0716,
        d5: 0.08,
        d6: 0.0886,
        d7: 0.0992,
        d8: 0.1144,
        d9: 0.1399,
        d10: 0.2457,
      },
      2021,
      {
        at: words(
          'PIP pip endpoint, survey HIECS 2021.77, welfare_type=consumption; ',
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
    mortgagesUnpaid: estimatedBy(method.gapMedianPeers),
    eatOutCheaply: estimatedBy(method.eatingOutCheapFill),
    rent: estimatedBy(method.actualRentTotal),
    rentByIncome: estimatedBy(method.actualRentFilled),
    homes: estimatedBy(method.tenantsFilled),
    tenantsMove: estimatedBy(method.tenantsMovedFilled),
    runningRents: estimatedBy(method.rentRuleFilled),
    povertyLine: by.households.povertyLine.of(423.9, 2025, {
      at: 'PIP pip endpoint, year 2025, fill_gaps, column spl: 5.233 international dollars of 2021 a day',
      note: '5.23 a day in international dollars of 2021. The newest survey is of 2021, and the World Bank carries it on to 2025. What one person lives on, after taxes and help from the state; pay is before tax, and one pay often feeds a family.',
    }),
    belowPovertyLine: by.households.belowPovertyLine.of(0.1577, 2025, {
      note: note.belowPovertyLine6,
    }),
    livesAs: by.households.livesAs.of(
      {
        alone: 0.01882,
        couple_children: 0.8109,
        couple: 0.04069,
        parent_alone: 0.0606,
        wider: 0.06901,
      },
      2024,
      {
        at: words(
          'GED_TWAP_HHT_NB, BA:582, ',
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
          alone: 0.8428,
          couple_children: 0.9612,
          couple: 0.9436,
          parent_alone: 0.9181,
          wider: 0.8738,
        },
        women: {
          alone: 0.265,
          couple_children: 0.2628,
          couple: 0.2659,
          parent_alone: 0.2624,
          wider: 0.3195,
        },
      },
      2024,
      {
        at: words(
          'GED_PEPR_SEX_HHT_CHL_RT, BA:582, ',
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
    online: by.households.online.of(0.7465, 2024),
    electricity: by.households.electricity.of(1, 2024),
  },

  homes: {
    tenure: by.homes.tenure.undataCensusHomes.of({ rent_market: 0.1329 }, 2017),
    taxOfGdp: estimatedBy(method.homeTaxGdp),
  },

  baskets: {
    spending: estimatedBy(method.spendingShareFill),
    byIndustry: estimatedBy(method.spendingRatioFill),
    incomeFrom: estimatedBy(method.fillMedian),
  },

  // Crime

  crime: {
    murders: by.crime.murders.of(1.312, 2017),
    thefts: estimatedBy(method.gapMedianPeers),
  },
});
