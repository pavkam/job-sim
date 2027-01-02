import { countryModel } from '../kit/country';
import { estimatedBy, withRest } from '../kit/estimate';
import { joined, measured, months, ofGdp, words } from '../kit/number';
import * as method from '../methods';
import * as note from '../notes';
import * as by from '../series';
import * as from from '../sources';
import * as table from '../tables';
import { normalTaxation } from '../taxation/normal';
import { australianDollar } from '../money/australianDollar';

export const australia = countryModel({
  name: 'Australia',
  code: 'AUS',
  region: 'Asia and the Pacific',
  incomeLevel: 'High income',

  // Who lives there

  population: {
    size: by.population.size.of(27_611_026, 2025),
    ages: by.population.ages.of(
      { '0_14': 0.1767960593, '15_64': 0.6422737933, '65_plus': 0.1809301474 },
      2025,
    ),
    yearsOfLife: by.population.yearsOfLife.of(83.051, 2024),
    middleAgeOfAdults: by.population.middleAgeOfAdults.of(47.3, 2026),
    yearsLeftAtMiddleAge: by.population.yearsLeftAtMiddleAge.of(38.3, 2026, {
      note: 'At the age of 47.3, if people of each age go on dying as often as now',
    }),
    deathsOfWorkingAge: estimatedBy(method.workingAgeDeathsFromAdultMortality),
    suicides: by.population.suicides.of(13.08, 2021),
    beliefs: by.population.beliefs.of(
      {
        other: 0.094,
        buddhist: 0.024,
        christian: 0.439,
        hindu: 0.027,
        muslim: 0.032,
        unaffiliated: 0.384,
      },
      2021,
      {
        at: 'The World Factbook, edition of January 2026, australia-oceania/as, People and Society: Religions',
        note: 'The Factbook lists: Roman Catholic 20%, Protestant 18.1% (Anglican 9.8%, Uniting Church 2.6%, Presbyterian and Reformed 1.6%, Baptist 1.4%, Pentecostal 1%, other Protestant 1.7%), other Christian 3.5%, Muslim 3.2%, Hindu 2.7%, Buddhist 2.4%, Orthodox 2.3% (Eastern Orthodox 2.1%, Oriental Orthodox 0.2%), other 2.1%, none 38.4%, unspecified 7.3% (2021 est.). We add up the groups it names into seven.',
      },
    ),
    cameFrom: table.population.cameFrom.AUS,
    netMigration: by.population.netMigration.of(0.00683, 2024),
  },

  // Work and pay

  work: {
    force: by.work.force.of(14_764_195, 2025),
    employed: by.work.employed.of(14_144_542, 2025),
    unemployed: by.work.unemployed.of(0.04197, 2025),
    outForAYear: by.work.outForAYear.of(0.218187, 2025, {
      at: 'UNE_TUNE_SEX_AGE_DUR_NB_A; sex=SEX_T; DUR_AGGREGATE_MGE12 / the sum of all durations given; survey BA:518',
    }),
    findWorkInAMonth: estimatedBy(method.jobFindingFromLongTerm),
    takePart: by.work.takePart.of(0.6649, 2025),
    forTheState: by.work.forTheState.workSurveys.of(0.289225, 2021, {
      at: 'EMP_TEMP_SEX_AGE_INS_NB_A; sex=SEX_T; survey BB:15747',
    }),
    selfEmployed: by.work.selfEmployed.of(0.150603, 2025),
    informal: estimatedBy(method.fillClusterMedian),
    averagePay: by.work.averagePay.of(53234.04, 2021, {
      at: 'EAR_EMTA_SEX_ECO_CUR_NB_A; ECO_SECTOR_TOTAL; CUR_TYPE_USD; survey BB:15747 (monthly average of employees times 12)',
    }),
    readyForAi: by.work.readyForAi.of(0.727, 2023),
    groups: estimatedBy(method.groupSplitOwn),
    payOfGroups: estimatedBy(method.payByGroupRich),
    payMedian: by.work.payMedian.of(0.8467, 2021, {
      at: 'EAR_EMTM_SEX_NB_A / EAR_EMTA_SEX_NB_A; SEX_T; survey BB:15747',
    }),
    bestPaidTenthFrom: estimatedBy(method.payTopTenth),
    paySpreadWithin: estimatedBy(method.paySpreadWithin),
    payOfTenths: by.work.payOfTenths.of(
      {
        d1: 0.01334,
        d2: 0.03504,
        d3: 0.05144,
        d4: 0.06498,
        d5: 0.07701,
        d6: 0.09096,
        d7: 0.1083,
        d8: 0.1315,
        d9: 0.1643,
        d10: 0.2631,
      },
      2025,
    ),
    bornAbroad: by.work.bornAbroad.of(0.3533, 2025, {
      at: 'ILOSTAT EMP_TEMP_SEX_OCU_CBR_NB_A, 2025, survey BA:518, OCU_ISCO08_TOTAL, CBR_BIR_FOREIGN / CBR_BIR_TOTAL',
    }),
    withoutCitizenship: by.work.withoutCitizenship.of(0.1321, 2021, {
      at: 'ILOSTAT EMP_TEMP_SEX_OCU_CCT_NB_A, 2021, survey AA:876, by skill level (OCU_SKILL_*), OCU_SKILL_TOTAL, CCT_CIT_NONCIT / CCT_CIT_TOTAL',
    }),
    bornAbroadByGroup: estimatedBy(method.migrantsByGroup),
    withoutCitizenshipByGroup: estimatedBy(method.migrantsByGroup),
    mustLeaveWithin: measured(
      months(5.91),
      from.ausF2024l00776.at(
        'F2024L00776, explanatory statement: 180 days in a row, 365 in all, for visas 457, 482 and 494',
        2024,
        'In this time they may also work for others. Before July 2024 it was 60 or 90 days',
      ),
      method.mustLeave,
    ),
    ageWithoutCitizenship: estimatedBy(method.noncitizenAge),
    lowestPay: by.work.lowestPay.oecdMinimumWage.of(0.545, 2025),
    fullTimeHours: estimatedBy(method.fullTimeHoursByBands),
    agreementsCover: by.work.agreementsCover.oecdAgreements.of(0.599, 2025),
    workplaces: by.work.workplaces.iloWorkplaceSize.of(
      { large: 0.3675, middle: 0.285, small: 0.3475 },
      2021,
      {
        at: 'EMP_TEMP_SEX_ECO_EST_NB, BB:15747, making, building, mines and power, and market services, 2021',
        note: 'Workers by the size of their workplace, outside farming and government. A branch of a large company can be small. We exclude 109,662 with unknown size. The shares cover 7,246,417 with a known size. In manufacturing the total differs from the counts shown by 4,671 people and the unknown group is blank. We leave that difference unassigned. ILO flags unknown size in construction as unreliable (U). In mining and utilities the total differs from the counts shown by 638 people and the unknown group is blank. We leave that difference unassigned. ILO flags 1, 2–4, 5–9, 10–19 in mining and utilities as unreliable (U).',
      },
    ),
    payWhereTheyCameFrom: estimatedBy(method.migrantsHome),
    workWhereTheyCameFrom: estimatedBy(method.migrantsHome),
    yearsInTheJob: estimatedBy(method.tenureBands),
  },

  jobs: {
    workers: withRest(
      by.jobs.workers.of({ doctors: 0.007516 }, 2022),
      estimatedBy(method.occupationSplitOwn, method.detailPublishedNurses, method.detailSplitUs),
    ),
    pay: withRest(
      by.jobs.pay.of({ nurses: 1.22 }, 2024, {
        at: 'OECD DF_REMUN, factor of average annual wage, employees: hospital nurses',
        note: note.payByOccupation3,
      }),
      estimatedBy(method.payByOccupationUsSpread, method.healthPayRelation),
    ),
    hours: estimatedBy(method.hoursOfGroup, method.hoursFill),
    byIsco: by.jobs.byIsco.of(
      {
        '1': 1_624_181,
        '2': 3_571_535,
        '3': 1_894_738,
        '4': 1_200_317,
        '5': 2_412_442,
        '7': 1_362_280,
        '8': 822_803,
        '96': 1_256_246,
      },
      2025,
    ),
    stateByIsic: estimatedBy(method.stateEmploysAccounts),
    byIsic: table.jobs.byIsic.AUS,
    payShare: estimatedBy(method.payShareByGroup),
    gdpShare: estimatedBy(method.gdpShareByGroup),
    spendingShare: estimatedBy(method.consumptionShareByGroup),
    investmentShare: estimatedBy(method.investmentShareByGroup),
    incomeFrom: estimatedBy(method.incomeSourceByGroup),
  },

  // Who loses a job, and who leaves work

  jobLoss: {
    benefit: by.jobLoss.benefit.of(0.25, 2025),
    benefitMonths: by.jobLoss.benefitMonths.of(60, 2025),
    benefitReaches: by.jobLoss.benefitReaches.of(1, 2022, { note: '' }),
    assistance: by.jobLoss.assistance.of(0.31, 2025),
    assistanceReaches: estimatedBy(method.assistanceCoverage),
    haveARight: estimatedBy(method.benefitRightAfterJobLoss),
    benefitSteps: by.jobLoss.benefitSteps.of({ m1: 0.25 }, 2025, {
      at: 'OECD DF_NRR, single person without children, previous earnings 100% of the average wage, no earnings while unemployed, without social assistance, month 1',
      note: note.benefitSteps,
    }),
    notice: by.jobLoss.notice.of({ y1: 0.462, y5: 0.923, y10: 0.923 }, 2019, {
      at: words(
        'Panel 2003-2019, EW2020, Australia, Notice period for redundancy dismissal, ',
        { y1: '1 year of tenure: 2', y5: '5 years of tenure: 4', y10: '10 years of tenure: 4' },
        ' weeks',
      ),
    }),
    severance: by.jobLoss.severance.of({ y1: 0.923, y5: 2.308, y10: 2.769 }, 2019, {
      at: words(
        'Panel 2003-2019, EW2020, Australia, Severance pay for redundancy dismissal, ',
        { y1: '1 year of tenure: 4', y5: '5 years of tenure: 10', y10: '10 years of tenure: 12' },
        ' weeks',
      ),
    }),
    temporary: by.jobLoss.temporary.oecdTemporary.of(0.0527, 2017),
    temporaryByGroup: estimatedBy(method.temporaryFill),
    temporaryLasts: estimatedBy(method.fillMedian),
    shortTimeMonths: estimatedBy(method.lawNotRead),
  },

  leavingWork: {
    pensionAge: by.leavingWork.pensionAge.of(67, 2024, { note: note.pensionAge3 }),
    pension: by.leavingWork.pension.of(0.408, 2024),
    pensionReaches: by.leavingWork.pensionReaches.of(0.744, 2022),
    disabilityReaches: by.leavingWork.disabilityReaches.of(1, 2022),
    retireEarly: estimatedBy(method.earlyExitAgeMix),
    retireEarlyYears: estimatedBy(method.earlyExitYears),
    leaveIll: estimatedBy(method.earlyExitAgeMix),
    leaveIllYears: estimatedBy(method.earlyExitYears),
  },

  // The state

  state: {
    income: by.state.income.oecdTaxes.of(0.307411, 2025, {
      at: 'OECD Global Revenue Statistics (DF_RSGLOBAL), sector S13, 2024, 30.09% of GDP; over IMF WoRLD revenue G1 2024 (35.90% of GDP): 83.8% of the state income; times the state income of the WEO, 36.67% of GDP (2025)',
    }),
    spends: by.state.spends.imfOutlook.of(0.39562074, 2025),
    onWelfare: by.state.onWelfare.of(0.100917, 2022),
    onUnemployment: by.state.onUnemployment.imfStateBooks.of(0.00650286, 2022),
    onHealth: by.state.onHealth.of(0.0765963793, 2023),
    onPolice: by.state.onPolice.of(0.00616883, 2022),
    onPrisons: by.state.onPrisons.of(0.00330308, 2022),
    balance: by.state.balance.imfOutlook.of(-0.0288838, 2025),
    debt: by.state.debt.imfOutlook.of(0.51908883, 2025),
    debtHeldAbroad: by.state.debtHeldAbroad.wbQpsd.of(0.219481, 2026),
    interestPaid: by.state.interestPaid.imfOutlook.of(0.018299, 2025, {
      note: "Interest bill 0.9% of GDP over gross debt, general government, after the interest the state receives. The World Bank's interest payments of the central government give less (1.54% in 2022)",
    }),
    yearsUntilRepaid: by.state.yearsUntilRepaid.of(6.3, 2026, {
      at: 'IMF Fiscal Monitor April 2026, Methodological and Statistical Appendix, Table A23, Average Term to Maturity, 2026 (years), Australia',
      note: note.debtMaturity,
    }),
    rateOnNewDebt: by.state.rateOnNewDebt.of(0.0436525, 2025),
    trusted: by.state.trusted.of(0.462, 2023),
    fund: measured(
      ofGdp(0.09682),
      from.ausFutureFund.at(
        'Future Fund portfolio update, 30 September 2026, A$289.9 billion. IMF WEO, Australia, NGDP, 2026 forecast, A$2,994,326,857,000.',
        2026,
        'We divided the value on 30 September by forecast GDP for the whole year. InvestorDaily reported the same fund value on 6 November 2026.',
      ),
      method.swfShareGdp,
    ),
    assetsAbroad: by.state.assetsAbroad.of(0.1258, 2025, {
      note: 'End of 2025. loans and deposits 29.9, bonds 21.4, shares 180.3 billion dollars. A fund that the country counts outside the state is not in it, nor are the reserves of the central bank.',
    }),
    stateOwesTo: by.state.stateOwesTo.imfMfs.of(
      { abroad: 0.2195, banks: 0.3275, central_bank: 0.1588, funds: 0.0002723, others: 0.2939 },
      2025,
    ),
    invests: by.state.invests.oecdGovernmentAccounts.of(0.04125, 2025),
    budgetRule: by.state.budgetRule.imfFiscalRulesWb.of({ unread: 1 }, 2021, {
      note: 'It has rules on spending, revenue, balance, debt. We have not read their numbers',
    }),
  },

  taxation: normalTaxation.adjusted({
    brings: by.taxation.brings.oecdTaxes.of(
      {
        other: 0.0159962,
        consumption: 0.066365,
        income: 0.127596,
        profit: 0.0619689,
        property: 0.031081,
        social: 0,
        trade: 0.00440346,
      },
      2025,
      {
        at: words(
          'OECD Global Revenue Statistics (DF_RSGLOBAL), sector S13, 2024, 30.09% of GDP; this kind is ',
          {
            other: '5.2%',
            consumption: '21.6%',
            income: '41.5%',
            profit: '20.2%',
            property: '10.1%',
            social: '0.0%',
            trade: '1.4%',
          },
          ' of the taxes, applied to tax_revenue',
        ),
      },
    ),
  }),

  taxLaw: {
    fullTimePay: estimatedBy(method.taxAveragePay),
    incomeTaxFrom: estimatedBy(method.taxStepsLaw),
    incomeTaxTakes: estimatedBy(method.taxStepsLaw),
    workerPaysFrom: by.taxLaw.workerPaysFrom.of({ s1: 0 }, 2025, {
      note: 'No contribution to the state. Payments that the law asks for into private funds are not counted by the OECD',
    }),
    workerPays: by.taxLaw.workerPays.of({ s1: 0 }, 2025, {
      note: 'No contribution to the state. Payments that the law asks for into private funds are not counted by the OECD',
    }),
    companyPaysFrom: estimatedBy(method.taxStepsPaid),
    companyPays: estimatedBy(method.taxStepsPaid),
  },

  // Money and banks

  currency: australianDollar,

  money: {
    arrangement: by.money.arrangement.of({ free: 1 }, 2026, {
      at: 'Appendix II.9, pp. 19-23: Australia, row "Free floating", column "Inflation-targeting framework"',
    }),
    loansFollowTheRate: estimatedBy(method.loanRateFollows),
    inflationThisYear: by.money.inflationThisYear.of(0.03862, 2026, {
      note: note.inflationThisYear4,
    }),
    heldDown: by.money.heldDown.imfInterventions.of({ no: 1 }, 2022),
  },

  banks: {
    capital: by.banks.capital.of(0.0557, 2025),
    capitalForRisk: by.banks.capitalForRisk.of(0.1756, 2020),
    badLoans: by.banks.badLoans.of(0.0100178399, 2025),
    officeLoans: estimatedBy(method.officeLoansFromBankCredit),
    officesEmpty: estimatedBy(method.officeVacancyNatural),
    countryOwesBanksAbroad: by.banks.countryOwesBanksAbroad.of(376_400_000_000, 2025, {
      at: 'WS_LBS_D_PUB, 2025-Q4, stocks, claims, loans and deposits (G), all reporting countries (5A), counterparty AU',
    }),
    countryOwesAbroadWithinAYear: by.banks.countryOwesAbroadWithinAYear.wbQeds.of(0.2148, 2025),
  },

  // Trade, and what is owned abroad

  abroad: {
    inWhatHouseholdsBuy: by.abroad.inWhatHouseholdsBuy.figaro.of(0.2485, 2024, {
      at: 'FIGARO naio_10_fcp_ii4, 2024, c_dest AU, column P3_S14 (households), with the imports of every industry for the content of home-made products',
      note: 'Of what households buy, 17.9% is imported as it is or bought abroad and 7.0% is the imported part of things made at home. At basic prices, without taxes on products.',
    }),
    fuel: by.abroad.fuel.of(0.0303, 2025, {
      note: 'Exports of fuel 5.0% of GDP, imports 2.0%. Positive: the country loses when the price falls.',
    }),
    metals: by.abroad.metals.of(0.0616, 2025, {
      note: 'Exports of ores and metals 6.5% of GDP, imports 0.3%. Positive: the country loses when the price falls.',
    }),
    food: by.abroad.food.of(0.0145, 2025, {
      note: 'Exports of food 2.6% of GDP, imports 1.1%. Positive: the country loses when the price falls.',
    }),
    visitorsSpend: by.abroad.visitorsSpend.of(0.0305858, 2025),
    travellersSpend: by.abroad.travellersSpend.of(0.0265341, 2025),
    sentHome: by.abroad.sentHome.of(0.00111143, 2025),
    sentAway: by.abroad.sentAway.of(0.00885536, 2025),
    exportsBilledIn: by.abroad.exportsBilledIn.of(
      { other: 0.01346, EUR: 0.008963, own: 0.08319, USD: 0.8944 },
      2023,
    ),
    importsBilledIn: by.abroad.importsBilledIn.of(
      { other: 0.05463, EUR: 0.06922, own: 0.3141, USD: 0.562 },
      2023,
      { note: note.importsBilledIn5 },
    ),
    soldAtWorldPrice: by.abroad.soldAtWorldPrice.of(
      { food: 0.1003, fuel: 0.2556, metals: 0.2793 },
      2025,
    ),
    boughtAtWorldPrice: by.abroad.boughtAtWorldPrice.of(
      { food: 0.0466, fuel: 0.0972, metals: 0.0112 },
      2025,
    ),
    countryOwnsAbroad: by.abroad.countryOwnsAbroad.imfIipKinds.of(
      {
        all: 1.636,
        bonds: 0.2057,
        derivatives: 0.1083,
        direct: 0.429,
        loans: 0.2033,
        reserves: 0.04089,
        shares: 0.6485,
      },
      2025,
    ),
    countryOwesAbroad: by.abroad.countryOwesAbroad.of(
      {
        all: 1.894,
        bonds: 0.6351,
        derivatives: 0.1135,
        direct: 0.5048,
        loans: 0.2787,
        shares: 0.3623,
      },
      2025,
    ),
    earns: by.abroad.earns.of(
      {
        all: 0.03908,
        bonds: 0.008011,
        direct: 0.01431,
        loans: 0.002552,
        reserves: 0.0005724,
        shares: 0.01363,
      },
      2025,
    ),
    pays: by.abroad.pays.of(
      { all: 0.06057, bonds: 0.0221, direct: 0.0241, loans: 0.004507, shares: 0.009854 },
      2025,
    ),
    rateOfOtherBanks: estimatedBy(method.policyRateAbroad),
    sellsMachines: by.abroad.sellsMachines.of(0.001286, 2023, {
      at: 'naio_10_fcp_ii4; c_orig=AU; all c_dest but its own; ind_ava=J62_63+C26+C28; all ind_use; 2023',
    }),
    countryOwnsAbroadIn: estimatedBy(method.currencySharesFilled),
    countryOwesAbroadIn: estimatedBy(method.currencySharesFilled),
    agreements: joined(
      by.abroad.agreements.nzTradeAgreements.of(
        { australia_new_zealand: 1983, cptpp: 2018 },
        2026,
        {
          at: {
            australia_new_zealand:
              'www.mfat.govt.nz/en/trade/free-trade-agreements/free-trade-agreements-in-force/nz-australia-closer-economic-relations-cer/the-pathway-to-cer, "comes in to force in March 1983"',
            cptpp:
              'www.mfat.govt.nz/en/trade/free-trade-agreements/free-trade-agreements-in-force/cptpp/information-for-exporters, "The agreement is in force for all Members"',
          },
          note: words(
            '',
            {
              australia_new_zealand:
                'Australia - New Zealand Closer Economic Relations Trade Agreement (ANZCERTA):',
              cptpp:
                'Comprehensive and Progressive Agreement for Trans-Pacific Partnership (CPTPP):',
            },
            ' free trade in goods.',
          ),
        },
      ),
      by.abroad.agreements.ukPreferentialTariffs.of({ uk_australia: 2023 }, 2026, {
        note: 'United Kingdom - Australia: free trade in goods.',
      }),
      by.abroad.agreements.usaTradeAgreements.of({ usa_australia: 2005 }, 2026, {
        at: 'www.trade.gov/australia-free-trade-agreement, "entered into force on January 1, 2005"',
        note: 'United States - Australia: free trade in goods.',
      }),
    ),
  },

  links: {
    sellsTo: table.links.sellsTo.AUS,
    holdsStateBondsOf: by.links.holdsStateBondsOf.usTicHolders.of({ USA: 72_320_000_000 }, 2025, {
      at: 'US Treasury TIC, table 3, column for_treas_pos, Australia, 2025-12: 72321 million dollars',
    }),
    holdsBondsOf: table.links.holdsBondsOf.AUS,
    holdsSharesOf: table.links.holdsSharesOf.AUS,
    ownsCompaniesIn: table.links.ownsCompaniesIn.AUS,
    banksLendTo: table.links.banksLendTo.AUS,
  },

  // What the country makes

  economy: {
    gdp: by.economy.gdp.worldBank.of(1_804_898_444_000, 2025),
    gdpAtHomePrices: by.economy.gdpAtHomePrices.of(1_993_472_214_000, 2025),
    growth: by.economy.growth.of(0.01579668578, 2025),
    usualGrowth: by.economy.usualGrowth.of(0.02089, 2031, {
      note: 'Middle of the last three years of the forecast: 2.0, 2.1, 2.2%',
    }),
    usualRiseOfPrices: by.economy.usualRiseOfPrices.of(0.02445, 2031, {
      note: 'Middle of the last three years of the forecast: 2.4, 2.4, 2.5%',
    }),
    inflation: by.economy.inflation.of(0.02874037917, 2025),
    inflationExpected: by.economy.inflationExpected.of(0.0281621, 2031, {
      note: 'Yearly projections: 2026 3.9%, 2027 3.1%, 2028 2.5%, 2029 2.5%, 2030 2.5%, 2031 2.5%',
    }),
    inflationByYear: joined(
      by.economy.inflationByYear.of({ '2026': 0.038617 }, 2026, {
        note: note.inflationExpectedByYear,
      }),
      by.economy.inflationByYear.of({ '2027': 0.030875 }, 2027),
      by.economy.inflationByYear.of({ '2028': 0.024968 }, 2028),
      by.economy.inflationByYear.of({ '2029': 0.024682 }, 2029),
      by.economy.inflationByYear.of({ '2030': 0.02536 }, 2030),
      by.economy.inflationByYear.of({ '2031': 0.024549 }, 2031),
    ),
    householdsBuy: by.economy.householdsBuy.worldBank.of(0.5239124713, 2025),
    investment: by.economy.investment.worldBank.of(0.2440996947, 2025),
    stateBuys: by.economy.stateBuys.worldBank.of(0.2307898079, 2025),
    exports: by.economy.exports.worldBank.of(0.2318601784, 2025),
    imports: by.economy.imports.worldBank.of(0.2314069294, 2025),
    goesToWorkers: by.economy.goesToWorkers.of(0.58322, 2025, { note: note.labourShare }),
    capitalPerGdp: by.economy.capitalPerGdp.of(4.6763, 2023),
    wearOfCapital: by.economy.wearOfCapital.of(0.0339, 2023),
    wearsOutWithoutHomes: estimatedBy(method.wearWithoutHomes),
    homes: estimatedBy(method.banksFill),
    wearOfHomes: estimatedBy(method.banksFill),
    resourceRents: by.economy.resourceRents.of(0.1336, 2021),
    slumpsLast: estimatedBy(method.slumpMonths),
    miningIsFuel: by.economy.miningIsFuel.of(0.557, 2024),
    miningIsTheStates: estimatedBy(method.miningStateShare),
  },

  industries: {
    valueAdded: withRest(
      table.industries.valueAdded.AUS,
      estimatedBy(method.foodFactories, method.sectorSplit),
    ),
    paysEmployees: withRest(table.industries.paysEmployees.AUS, estimatedBy(method.kindPayGroup)),
    workForThemselves: table.industries.workForThemselves.AUS,
    workers: estimatedBy(method.sectorSplitOwn),
    buysFrom: table.industries.buysFrom.AUS,
    soldToHouseholds: table.industries.soldToHouseholds.AUS,
    soldToTheState: table.industries.soldToTheState.AUS,
    soldAsInvestment: table.industries.soldAsInvestment.AUS,
    soldAbroad: table.industries.soldAbroad.AUS,
    groups: estimatedBy(method.groupBySector),
    buildsFor: estimatedBy(method.constructionShareFill),
    capital: withRest(table.industries.capital.AUS, estimatedBy(method.capitalFill)),
    householdsBuy: table.industries.householdsBuy.AUS,
    householdsBuyAbroad: table.industries.householdsBuyAbroad.AUS,
  },

  companies: {
    debt: by.companies.debt.of(0.6084, 2024),
    bankLoans: estimatedBy(method.bankLoansCompaniesCredit),
    bankLoansOfSmall: by.companies.bankLoansOfSmall.of(0.5138, 2025, {
      note: 'Each country says for itself what a small or medium-sized company is, some by staff or sales, some by the size of the loan. So countries can’t be held against each other. Counted in another way since 2024',
    }),
    loanRate: estimatedBy(method.loanRateOwnGap),
    cash: estimatedBy(method.banksFill),
    profitsOwnedAbroad: by.companies.profitsOwnedAbroad.of(0.1183, 2023, {
      at: 'IMF BOP, debit: D_F5_D4S (direct investment income on equity, with reinvested earnings) + P_F5_D4S (portfolio equity income) when reported for every year, 2021, 2022, 2023, 0.0493 of GDP (World Bank NY.GDP.MKTP.CD); over GDP times one minus the labour share (0.4168 of GDP)',
    }),
    profitsFromAbroad: by.companies.profitsFromAbroad.of(0.0276, 2023),
    machinesFromAbroad: by.companies.machinesFromAbroad.of(0.4167, 2023, {
      at: 'naio_10_fcp_ii4; c_dest=AU; ind_ava=J62_63+C26+C28; all ind_use; 2023',
      note: 'Imported over all use of software and computer services, computers and electronics, and machinery (J62_63 0.21, C26 0.76, C28 0.68)',
    }),
    marketValue: by.companies.marketValue.of(1.13464, 2025),
    pricePerProfit: by.companies.pricePerProfit.of(21.57, 2026, {
      note: 'Median of the trailing price-to-earnings ratios of 1454 listed companies; a median of companies, not the price of the whole market over its profits',
    }),
    safeReturn: estimatedBy(method.safeReturn),
    ownersAskForRisk: by.companies.ownersAskForRisk.of(0.0423, 2026),
    lendersAskForRisk: estimatedBy(method.lendersAskRisk),
    lostToCrime: estimatedBy(method.gapMedianPeers),
    theftInsured: estimatedBy(method.gapMedianPeers),
    capital: by.companies.capital.oecdFixedAssets.of(2.2219, 2023),
    borrowed: by.companies.borrowed.of(0.272, 2025),
    profitTax: by.companies.profitTax.of(0.3, 2026),
    newCapitalTax: by.companies.newCapitalTax.of(0.2856, 2025),
    debtService: by.companies.debtService.of(0.41, 2026),
    employersCloseBySize: estimatedBy(method.largeClosingElsewhere),
    staffInClosingBySize: estimatedBy(method.largeClosingElsewhere),
  },

  farms: {
    capitalPerWorker: estimatedBy(method.farmCapital),
    workers: by.farms.workers.of(
      { alone: 0.3222, employees: 0.4761, employers: 0.1713, helping: 0.03029 },
      2025,
      { at: 'EMP_TEMP_SEX_STE_ECO_NB, BA:518, ECO_AGGREGATE_AGR, 2025' },
    ),
  },

  // Households and homes

  households: {
    income: by.households.income.of(
      {
        d1: 0.0257,
        d2: 0.0464,
        d3: 0.0571,
        d4: 0.0664,
        d5: 0.0764,
        d6: 0.0889,
        d7: 0.1032,
        d8: 0.123,
        d9: 0.1535,
        d10: 0.2594,
      },
      2020,
      {
        at: words('PIP pip endpoint, survey SIH-LIS 2020, welfare_type=income; ', {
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
    inequality: by.households.inequality.of(0.3383, 2020, {
      at: 'PIP pip endpoint, survey SIH-LIS 2020, welfare_type=income; gini',
      note: note.gini3,
    }),
    wealth: withRest(
      by.households.wealth.of({ d10: 0.47431 }, 2020),
      estimatedBy(method.wealthDeciles),
    ),
    spend: by.households.spend.oecdDna.of(
      {
        d1: 0.04284,
        d2: 0.07735,
        d3: 0.06563,
        d4: 0.07632,
        d5: 0.08351,
        d6: 0.09718,
        d7: 0.10075,
        d8: 0.12007,
        d9: 0.12504,
        d10: 0.21131,
      },
      2017,
    ),
    save: by.households.save.of(
      {
        d1: -0.3679,
        d2: -0.3679,
        d3: 0.0383,
        d4: 0.0383,
        d5: 0.1081,
        d6: 0.1081,
        d7: 0.1627,
        d8: 0.1627,
        d9: 0.2955,
        d10: 0.2955,
      },
      2017,
    ),
    payTaxes: by.households.payTaxes.of(
      {
        d1: 0.0058837,
        d2: 0.010623,
        d3: 0.024961,
        d4: 0.029026,
        d5: 0.057807,
        d6: 0.067264,
        d7: 0.10058,
        d8: 0.11987,
        d9: 0.2171,
        d10: 0.36688,
      },
      2017,
    ),
    savingsLast: estimatedBy(method.savingsMonthsOecd),
    mortgages: by.households.mortgages.of(0.88978, 2024, {
      note: 'Loans for homes are 79.3% of all that households owe on loans, to every lender (OECD table 7HH, F4B long-term over F4), 2026-Q1',
    }),
    otherDebt: by.households.otherDebt.of(0.23172, 2024, {
      note: 'Loans for homes are 79.3% of all that households owe on loans, to every lender (OECD table 7HH, F4B long-term over F4), 2026-Q1',
    }),
    shortOfMoney: estimatedBy(method.shortOfMoneyLink),
    shortOfMoneyOweHomeLoans: estimatedBy(method.shortOfMoneyLoans),
    shortOfMoneyOweOtherLoans: estimatedBy(method.shortOfMoneyLoans),
    shortOfMoneyIncome: estimatedBy(method.shortOfMoneyLoans),
    shortOfMoneySpending: estimatedBy(method.shortOfMoneyLoans),
    shortOfMoneyOwns: estimatedBy(method.shortOfMoneyLoans),
    becomesShortOfMoney: estimatedBy(method.becomesShortElsewhere),
    mortgagesUnpaid: estimatedBy(method.mortgageNplFromBankNpl),
    eatOutCheaply: estimatedBy(method.eatingOutCheapFill),
    debtService: by.households.debtService.of(0.162, 2026),
    owns: by.households.owns.oecdHouseholdAccounts.of(7.3, 2024, {
      at: 'DSD_NASEC20@DF_T710R_A, AUS, S1M, assets, end of 2024; homes: DSD_NASEC10@DF_TABLE9B, over World Bank NY.GDP.MKTP.CN, 2024',
    }),
    holds: by.households.holds.oecdHouseholdAccounts.of(
      {
        bonds: 0.0003411,
        business_unlisted: 0.06202,
        deposits: 0.09358,
        equity_listed: 0.01792,
        housing: 0.6031,
        pensions: 0.223,
      },
      2024,
      {
        at: 'DSD_NASEC20@DF_T710R_A, AUS, S1M, assets, end of 2024; homes: DSD_NASEC10@DF_TABLE9B',
      },
    ),
    rent: by.households.rent.oecdRentsPaid.of(0.0479, 2025, {
      at: 'Actual rentals for housing (CP041, COICOP 1999), over final consumption of households and those that serve them (P3, S1M), current prices, 2025',
    }),
    rentByIncome: estimatedBy(method.actualRentFilled),
    homes: table.households.homes.AUS,
    tenantsMove: estimatedBy(method.tenantsMovedFilled),
    runningRents: estimatedBy(method.rentRunningRule),
    povertyLine: by.households.povertyLine.of(14_100, 2025, {
      at: 'PIP pip endpoint, year 2025, fill_gaps, column spl: 33.22 international dollars of 2021 a day',
      note: '33.22 a day in international dollars of 2021. The newest survey is of 2020, and the World Bank carries it on to 2025. What one person lives on, after taxes and help from the state; pay is before tax, and one pay often feeds a family.',
    }),
    belowPovertyLine: by.households.belowPovertyLine.of(0.1245, 2025, {
      note: note.belowPovertyLine5,
    }),
    otherEarner: estimatedBy(method.otherEarnerFilled),
    online: by.households.online.of(0.9613, 2024),
    electricity: by.households.electricity.of(1, 2024),
  },

  homes: {
    tenure: by.homes.tenure.oecdHm13.of(
      { other: 0.05604, own_mortgage: 0.3127, own_outright: 0.3139, rent_market: 0.3174 },
      2021,
      {
        note: {
          rent_market:
            'Share of households. Tenants who pay a reduced rent are in it too, as this country does not tell them apart.',
          rest: 'Share of households.',
        },
      },
    ),
    regularRises: by.homes.regularRises.of(0, 2023, {
      note: 'The OECD adds: "Rent control regulations apply to properties owned or operated by community housing providers and state governments. However, as tenancy law/regulations fall within the purview of State and Territory governments, other regulatory provisions can vary. Most state tenancy laws provide that landlords may increase the rent once every 6 or 12 months."',
    }),
    land: by.homes.land.of(0.7394, 2024),
    rentYield: by.homes.rentYield.of(0.02446, 2024),
    tax: estimatedBy(method.homeTaxSplit),
    taxOfGdp: estimatedBy(method.homeTaxGdp),
    sold: estimatedBy(method.homeLendingMedian),
    loanYears: estimatedBy(method.homeLendingMedian),
  },

  baskets: {
    spending: estimatedBy(method.spendingShareFill),
    byIndustry: estimatedBy(method.spendingRatioFill),
    incomeFrom: table.baskets.incomeFrom.AUS,
  },

  // Crime

  crime: {
    murders: by.crime.murders.of(0.854, 2023),
    thefts: estimatedBy(method.gapMedianPeers),
  },
});
