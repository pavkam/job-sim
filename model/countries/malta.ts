import { countryModel } from '../kit/country';
import { estimatedBy, withRest } from '../kit/estimate';
import { joined, measured, share, words } from '../kit/number';
import * as method from '../methods';
import * as note from '../notes';
import * as by from '../series';
import * as from from '../sources';
import * as table from '../tables';
import { normalTaxation } from '../taxation/normal';
import { worldSupply } from '../work/supply';
import { euro } from '../money/euro';

export const malta = countryModel({
  name: 'Malta',
  code: 'MLT',
  region: 'Europe and Central Asia',
  incomeLevel: 'High income',

  // Who lives there

  population: {
    size: by.population.size.of(581_252, 2025),
    ages: by.population.ages.of(
      { '0_14': 0.1289922168, '15_64': 0.6655998753, '65_plus': 0.2054079079 },
      2025,
    ),
    yearsOfLife: by.population.yearsOfLife.of(82.956, 2024),
    middleAgeOfAdults: by.population.middleAgeOfAdults.of(47.3, 2026),
    yearsLeftAtMiddleAge: by.population.yearsLeftAtMiddleAge.of(37.8, 2026, {
      note: 'At the age of 47.3, if people of each age go on dying as often as now',
    }),
    deathsOfWorkingAge: estimatedBy(method.workingAgeDeathsFromAdultMortality),
    suicides: by.population.suicides.of(6.47, 2021),
    beliefs: by.population.beliefs.of({ christian: 0.9 }, 2006, {
      at: 'The World Factbook, edition of January 2026, europe/mt, People and Society: Religions',
      note: 'The Factbook lists: Roman Catholic (official) more than 90% (2006 est.). We add up the groups it names into seven.',
    }),
    cameFrom: table.population.cameFrom.MLT,
    netMigration: by.population.netMigration.of(0.0192, 2024),
  },

  // Work and pay

  work: {
    force: by.work.force.of(310_944, 2025),
    employed: by.work.employed.of(301_304, 2025),
    unemployed: by.work.unemployed.of(0.031002, 2025),
    outForAYear: by.work.outForAYear.of(0.200154, 2025, {
      at: 'UNE_TUNE_SEX_AGE_DUR_NB_A; sex=SEX_T; DUR_AGGREGATE_MGE12 / the sum of all durations given; survey BA:341',
    }),
    findWorkInAMonth: estimatedBy(method.jobFindingFromLongTerm),
    placeStaysEmpty: by.work.placeStaysEmpty.of(2.33, 2026, {
      at: 'jvs_q_r21, JOBVAC, NACE B-T, NSA, over lfsi_sta_q, THS, Y15-74, NSA, divided by 3; mean of 39 quarters, 2017 to 2026',
      note: '1.3 months in 2017, the shortest year, and 3.69 in 2025, the longest. Open places in all kinds of business but farms.',
    }),
    takePart: by.work.takePart.of(0.65455, 2025),
    forTheState: estimatedBy(method.fillClusterMedian),
    selfEmployed: by.work.selfEmployed.of(0.137506, 2025),
    informal: estimatedBy(method.fillClusterMedian),
    averagePay: estimatedBy(method.averagePayFromCostRatio),
    readyForAi: by.work.readyForAi.of(0.659, 2023),
    groups: estimatedBy(method.groupSplitCluster),
    payOfGroups: estimatedBy(method.payByGroup),
    worry: by.work.worry.of(0.047, 2026),
    payMedian: by.work.payMedian.of(0.7149, 2021, {
      at: 'EAR_EMTM_SEX_NB_A / EAR_EMTA_SEX_NB_A; SEX_T; survey BB:342',
      note: 'Employees, before tax. The ILO calls this survey unreliable.',
    }),
    bestPaidTenthFrom: estimatedBy(method.payTopTenth),
    paySpreadWithin: estimatedBy(method.paySpreadWithin),
    payOfTenths: by.work.payOfTenths.of(
      {
        d1: 0.03138,
        d2: 0.05108,
        d3: 0.06271,
        d4: 0.07207,
        d5: 0.08357,
        d6: 0.09599,
        d7: 0.109,
        d8: 0.1252,
        d9: 0.1479,
        d10: 0.2211,
      },
      2025,
    ),
    bornAbroad: by.work.bornAbroad.of(0.4187, 2025, {
      at: 'ILOSTAT EMP_TEMP_SEX_OCU_CBR_NB_A, 2025, survey BA:341, OCU_ISCO08_TOTAL, CBR_BIR_FOREIGN / CBR_BIR_TOTAL',
    }),
    withoutCitizenship: by.work.withoutCitizenship.of(0.3951, 2025, {
      at: 'ILOSTAT EMP_TEMP_SEX_OCU_CCT_NB_A, 2025, survey BA:341, OCU_ISCO08_TOTAL, CCT_CIT_NONCIT / CCT_CIT_TOTAL',
    }),
    bornAbroadByGroup: estimatedBy(method.migrantsByGroup),
    withoutCitizenshipByGroup: estimatedBy(method.migrantsByGroup),
    tiedToTheirJob: estimatedBy(method.jobTiedStay),
    mustLeaveWithin: estimatedBy(method.mustLeaveEu),
    ageWithoutCitizenship: estimatedBy(method.noncitizenAge),
    lowestPay: estimatedBy(method.minimumToMiddle),
    fullTimeHours: by.work.fullTimeHours.of(1.052, 2025, {
      at: 'lfsa_ewhuis, MT, 2025, employees, all occupations: full-time 40.7 over all 38.7 hours',
    }),
    agreementsCover: by.work.agreementsCover.ilostatAgreements.of(0.418, 2012, {
      at: 'ILR_CBCT_NOC_RT_A (FX:344), 2012',
    }),
    workplaces: by.work.workplaces.eurostatCompanySize.of(
      { large: 0.4765, middle: 0.2092, small: 0.3143 },
      2024,
      { at: 'sbs_sc_ovw, EMP_NR, B-S_X_O_S94, MT, 2024' },
    ),
    payWhereTheyCameFrom: estimatedBy(method.migrantsHome),
    workWhereTheyCameFrom: estimatedBy(method.migrantsHome),
    yearsInTheJob: by.work.yearsInTheJob.of(7.407, 2025),
  },

  jobs: {
    workers: withRest(
      joined(
        by.jobs.workers.of({ doctors: 0.007955 }, 2022),
        by.jobs.workers.of({ primary_teach: 0.009038 }, 2024, {
          at: 'SE.PRM.TCHR 2024 + SE.PRE.TCHR 2017 Teachers in primary and pre-primary education (number, World Bank WDI from UNESCO)',
          note: 'The newest count of each, from two different years: 1,941 primary teachers in 2024 and 783 pre-primary teachers in 2017, divided by all workers. The year of this record is the newer one. Teaching assistants and private-school teachers are counted differently between countries.',
        }),
      ),
      estimatedBy(
        method.occupationSplitCluster,
        method.detailPublishedNurses,
        method.detailSplitUs,
      ),
    ),
    pay: estimatedBy(method.payByOccupationUsSpread, method.healthPayRelation),
    hours: estimatedBy(method.hoursOfGroup),
    trainingByLaw: joined(
      by.jobs.trainingByLaw.euRegulatedProfessions.of({ teachers: 3, lawyers: 3 }, 2026, {
        at: words(
          'Search by profession: ',
          {
            teachers: 'Primary school teacher; Secondary school teacher;',
            lawyers: 'Lawyer/Barrister/Solicitor;',
          },
          ' column Qualification level',
        ),
        note: {
          teachers: 'The shorter of the two ways in. Teachers at universities are not in the list',
          lawyers: '',
        },
      }),
      by.jobs.trainingByLaw.euDirective200536.of({ doctors: 5, nurses: 3 }, 2026),
    ),
    byIsco: by.jobs.byIsco.of(
      {
        '1': 34_521,
        '2': 65_201,
        '3': 40_898,
        '4': 28_225,
        '5': 55_653,
        '7': 31_492,
        '8': 18_119,
        '96': 27_195,
      },
      2025,
    ),
    stateByIsic: estimatedBy(method.fillMedian),
    byIsic: table.jobs.byIsic.MLT,
    payShare: estimatedBy(method.payShareByGroup),
    gdpShare: estimatedBy(method.gdpShareByGroup),
    spendingShare: estimatedBy(method.consumptionShareByGroup),
    investmentShare: estimatedBy(method.investmentShareByGroup),
    incomeFrom: estimatedBy(method.incomeSourceByGroup),
  },

  // Who loses a job, and who leaves work

  jobLoss: {
    benefit: by.jobLoss.benefit.of(0.48, 2025),
    benefitMonths: by.jobLoss.benefitMonths.of(6, 2025),
    benefitReaches: by.jobLoss.benefitReaches.of(0.497, 2018, {
      note: 'ILO also has 2021 (61.6%), a pandemic year, not used',
    }),
    assistance: by.jobLoss.assistance.of(0.52, 2025),
    assistanceReaches: estimatedBy(method.assistanceCoverage),
    haveARight: estimatedBy(method.benefitRightAfterJobLoss),
    benefitSteps: by.jobLoss.benefitSteps.of({ m1: 0.46, m7: 0 }, 2025),
    notice: by.jobLoss.notice.of({ y1: 0.462, y5: 1.846, y10: 2.769 }, 2019, {
      at: words(
        'Panel 2003-2019, EW2020, Malta, Notice period for redundancy dismissal, ',
        { y1: '1 year of tenure: 2', y5: '5 years of tenure: 8', y10: '10 years of tenure: 12' },
        ' weeks',
      ),
    }),
    severance: by.jobLoss.severance.of({ y1: 0, y5: 0, y10: 0 }, 2019),
    temporary: by.jobLoss.temporary.eurostatTemporary.of(0.0943, 2025, {
      at: 'lfsa_etgais / lfsa_eegais, 2025, 15 to 74 years: 26.8 of 284.1 thousand',
    }),
    temporaryByGroup: estimatedBy(method.temporaryByGroup),
    temporaryLasts: by.jobLoss.temporaryLasts.of(6.97, 2025, {
      at: 'lfsa_etgadc, MT, 2025, 15 to 64 years, both sexes; 100% of them said how long',
    }),
    shortTimeMonths: by.jobLoss.shortTimeMonths.of(0, 2026),
  },

  leavingWork: {
    pensionAge: by.leavingWork.pensionAge.of(64, 2024, {
      note: 'The current age at which someone who began work at 22 gets a full pension: men 64, women 64',
    }),
    pension: by.leavingWork.pension.of(0.581, 2024),
    pensionReaches: by.leavingWork.pensionReaches.of(0.829, 2021),
    disabilityReaches: by.leavingWork.disabilityReaches.of(0.641, 2021),
    retireEarly: estimatedBy(method.earlyExitAgeMix),
    retireEarlyYears: estimatedBy(method.earlyExitYears),
    leaveIll: estimatedBy(method.earlyExitAgeMix),
    leaveIllYears: estimatedBy(method.earlyExitYears),
  },

  // The state

  state: {
    income: by.state.income.oecdTaxes.of(0.307448, 2025, {
      at: 'OECD Global Revenue Statistics (DF_RSGLOBAL), sector S13, 2024, 28.81% of GDP; over IMF WoRLD revenue G1 2024 (32.50% of GDP): 88.6% of the state income; times the state income of the WEO, 34.68% of GDP (2025)',
    }),
    spends: by.state.spends.imfOutlook.of(0.36891677, 2025),
    onWelfare: by.state.onWelfare.of(0.0978585, 2024),
    onUnemployment: by.state.onUnemployment.imfStateBooks.of(0.00090206, 2024),
    onHealth: by.state.onHealth.of(0.0583802271, 2023),
    onPolice: by.state.onPolice.of(0.00690659, 2024),
    onPrisons: by.state.onPrisons.of(0.0022381, 2024),
    balance: by.state.balance.imfOutlook.of(-0.02210095, 2025),
    debt: by.state.debt.imfOutlook.of(0.46209268, 2025),
    debtHeldAbroad: by.state.debtHeldAbroad.wbQpsd.of(0.23747, 2026),
    interestPaid: by.state.interestPaid.imfOutlook.of(0.02627, 2025, {
      note: "Interest bill 1.2% of GDP over gross debt, general government, after the interest the state receives. The World Bank's interest payments of the central government give less (2.53% in 2024)",
    }),
    yearsUntilRepaid: by.state.yearsUntilRepaid.of(6.3, 2026, {
      at: 'IMF Fiscal Monitor April 2026, Methodological and Statistical Appendix, Table A23, Average Term to Maturity, 2026 (years), Malta',
      note: note.debtMaturity,
    }),
    dueWithinYear: by.state.dueWithinYear.of(0.157649, 2025, {
      at: '2025 Q4, ECB GD.TS, provisional (P). Consolidated general government debt at face value, all original terms. Original and longer debt with at most a year left, as a share of the total.',
    }),
    rateOnNewDebt: measured(
      share(0.0343704),
      from.eurostatIrtLtMcbyA.at(
        'Eurostat irt_lt_mcby_a (EMU convergence criterion bond yields), 2025, divided by 100',
        2025,
        note.governmentBondYield10y,
      ),
    ),
    trusted: estimatedBy(method.gapMedianPeers),
    assetsAbroad: by.state.assetsAbroad.of(0.03677, 2025, {
      note: 'End of 2025. loans and deposits 0.6, bonds 0.0, shares 0.4 billion dollars. A fund that the country counts outside the state is not in it, nor are the reserves of the central bank.',
    }),
    stateOwesTo: by.state.stateOwesTo.eurostatGov10ddGgd.of(
      { abroad: 0.2158, banks: 0.3325, central_bank: 0.1619, funds: 0.04493, others: 0.2448 },
      2025,
      {
        at: 'gov_10dd_ggd, GD, S13, TOTAL, MIO_NAC, MT, 2025, sector2 S2, S121, S122_S123, S124-S129 over S1_S2',
      },
    ),
    invests: estimatedBy(method.fillMedian),
    stateOwesIn: by.state.stateOwesIn.eurostatDebtCurrency.of({ EUR: 1 }, 2025, {
      at: 'gov_10dd_dcur, S13, GD, MT, 2025, currency of issue NAC, FOR, EUR, USD',
    }),
    budgetRule: by.state.budgetRule.euProtocol12.of({ number: 1 }, 2026),
    ruleLimits: joined(
      by.state.ruleLimits.eu20241263.of(
        { union: { debt_fall_high: 0.01, debt_fall: 0.005 } },
        2026,
      ),
      by.state.ruleLimits.euProtocol12.of({ union: { debt: 0.6, deficit: 0.03 } }, 2026),
      by.state.ruleLimits.eu20241264.of({ union: { deficit_cut: 0.005 } }, 2026),
    ),
    ruleYears: by.state.ruleYears.of({ union: { plan_longest: 7, plan: 4 } }, 2026),
  },

  taxation: normalTaxation.adjusted({
    brings: by.taxation.brings.oecdTaxes.of(
      {
        other: 0,
        consumption: 0.100845,
        income: 0.081892,
        profit: 0.0658564,
        property: 0.00858729,
        social: 0.0490398,
        trade: 0.001227,
      },
      2025,
      {
        at: words(
          'OECD Global Revenue Statistics (DF_RSGLOBAL), sector S13, 2024, 28.81% of GDP; this kind is ',
          {
            other: '0.0%',
            consumption: '32.8%',
            income: '26.6%',
            profit: '21.4%',
            property: '2.8%',
            social: '16.0%',
            trade: '0.4%',
          },
          ' of the taxes, applied to tax_revenue',
        ),
      },
    ),
  }),

  // Money and banks

  currency: euro,

  money: {
    arrangement: by.money.arrangement.of({ free: 1 }, 2026, {
      at: 'Appendix II.9, pp. 19-23: Malta, row "Free floating", column "Other", EMU',
    }),
    inflationThisYear: by.money.inflationThisYear.of(0.02384, 2026, {
      note: 'From December to December: 2.4%',
    }),
    targetSince: by.money.targetSince.of(2008, 2008),
    aim: by.money.aim.ecbFx.of({ market: 1 }, 2026),
    heldDown: by.money.heldDown.ecbInterventions.of({ no: 1 }, 2022),
  },

  banks: {
    paysSavers: estimatedBy(method.bankSavingsEuro),
    paysTimeSavers: by.banks.paysTimeSavers.ecbMirSavings.of(0.0208, 2026, {
      at: 'MIR.M.MT.B.L22.A.R.A.2240 and 2250.EUR.O, weighted by BSI.M.MT.N.A.L22.A.1.U2, 2026-10',
    }),
    paysTimeSaversFollowsTheRate: estimatedBy(method.bankSavingsFollow),
    capital: by.banks.capital.of(0.0802, 2025),
    capitalForRisk: by.banks.capitalForRisk.of(0.2166, 2020),
    badLoans: by.banks.badLoans.of(0.0201161501, 2025),
    officeLoans: estimatedBy(method.officeLoansEba),
    officesEmpty: estimatedBy(method.officeVacancyNatural),
    countryOwesBanksAbroad: by.banks.countryOwesBanksAbroad.of(16_690_000_000, 2025, {
      at: 'WS_LBS_D_PUB, 2025-Q4, stocks, claims, loans and deposits (G), all reporting countries (5A), counterparty MT',
    }),
    loansInForeignMoney: by.banks.loansInForeignMoney.of(
      { companies: 0.01018, households: 0.0001357 },
      2026,
      {
        at: {
          companies:
            'BSI.M.MT.N.A.A20.A.1.U6.2240.Z06.E / BSI.M.MT.N.A.A20.A.1.U6.2240.Z01.E, 2026-11',
          households:
            'BSI.M.MT.N.A.A20.A.1.U6.2250.Z06.E / BSI.M.MT.N.A.A20.A.1.U6.2250.Z01.E, 2026-11',
        },
      },
    ),
    countryOwesAbroadWithinAYear: by.banks.countryOwesAbroadWithinAYear.wbQeds.of(1.412, 2025),
  },

  // Trade, and what is owned abroad

  abroad: {
    inWhatHouseholdsBuy: by.abroad.inWhatHouseholdsBuy.figaro.of(0.4756, 2024, {
      at: 'FIGARO naio_10_fcp_ii4, 2024, c_dest MT, column P3_S14 (households), with the imports of every industry for the content of home-made products',
      note: 'Of what households buy, 28.2% is imported as it is or bought abroad and 19.4% is the imported part of things made at home. At basic prices, without taxes on products.',
    }),
    fuel: by.abroad.fuel.of(-0.0544, 2025, {
      note: 'Exports of fuel 1.2% of GDP, imports 6.7%. Positive: the country loses when the price falls.',
    }),
    metals: by.abroad.metals.of(-0.0019, 2025, { note: note.netMetalExportsGdp3 }),
    food: by.abroad.food.of(-0.0323, 2025, {
      note: 'Exports of food 1.4% of GDP, imports 4.6%. Positive: the country loses when the price falls.',
    }),
    visitorsSpend: by.abroad.visitorsSpend.of(0.118577, 2025),
    travellersSpend: by.abroad.travellersSpend.of(0.0294537, 2025),
    sentHome: by.abroad.sentHome.of(0.000813845, 2025),
    sentAway: by.abroad.sentAway.of(0.0103865, 2025),
    exportsBilledIn: by.abroad.exportsBilledIn.of(
      { other: 0.09425, EUR: 0.6841, USD: 0.2217 },
      2023,
      { note: note.exportsBilledIn2 },
    ),
    importsBilledIn: by.abroad.importsBilledIn.of(
      { other: 0.04399, EUR: 0.8091, USD: 0.1469 },
      2023,
      { note: note.importsBilledIn2 },
    ),
    soldAtWorldPrice: by.abroad.soldAtWorldPrice.of(
      { food: 0.011, fuel: 0.0089, metals: 0.0008 },
      2025,
    ),
    boughtAtWorldPrice: by.abroad.boughtAtWorldPrice.of(
      { food: 0.0409, fuel: 0.0596, metals: 0.0025 },
      2025,
    ),
    countryOwnsAbroad: by.abroad.countryOwnsAbroad.imfIipKinds.of(
      {
        all: 30.24,
        bonds: 1.088,
        derivatives: 0.01233,
        direct: 24.55,
        loans: 3.363,
        reserves: 0.05578,
        shares: 1.177,
      },
      2025,
      {
        note: {
          all: 'A financial centre: much of this belongs to companies and funds that only pass money through.',
          rest: '',
        },
      },
    ),
    countryOwesAbroad: by.abroad.countryOwesAbroad.of(
      {
        all: 29.32,
        bonds: 0.09742,
        derivatives: 0.02101,
        direct: 25.78,
        loans: 2.534,
        shares: 0.8925,
      },
      2025,
      {
        note: {
          all: 'A financial centre: much of this belongs to companies and funds that only pass money through.',
          rest: '',
        },
      },
    ),
    earns: by.abroad.earns.of(
      {
        all: 1.503,
        bonds: 0.04982,
        direct: 1.404,
        loans: 0.02851,
        reserves: 0.001098,
        shares: 0.02028,
      },
      2025,
      {
        note: {
          all: 'A financial centre: much of this belongs to companies and funds that only pass money through.',
          rest: '',
        },
      },
    ),
    pays: by.abroad.pays.of(
      { all: 1.612, bonds: 0.002682, direct: 1.517, loans: 0.09031, shares: 0.002087 },
      2025,
      {
        note: {
          all: 'A financial centre: much of this belongs to companies and funds that only pass money through.',
          rest: '',
        },
      },
    ),
    rateOfOtherBanks: estimatedBy(method.policyRateAbroad),
    sellsMachines: by.abroad.sellsMachines.of(0.000638, 2023, {
      at: 'naio_10_fcp_ii4; c_orig=MT; all c_dest but its own; ind_ava=J62_63+C26+C28; all ind_use; 2023',
    }),
    countryOwnsAbroadIn: estimatedBy(method.currencySharesFilled),
    countryOwesAbroadIn: estimatedBy(method.currencySharesFilled),
    agreements: table.abroad.agreements.MLT,
  },

  links: {
    sellsTo: table.links.sellsTo.MLT,
    holdsBondsOf: table.links.holdsBondsOf.MLT,
    holdsSharesOf: table.links.holdsSharesOf.MLT,
    ownsCompaniesIn: table.links.ownsCompaniesIn.MLT,
    profitsControlledFrom: table.links.profitsControlledFrom.MLT,
  },

  // What the country makes

  economy: {
    gdp: by.economy.gdp.worldBank.of(27_898_853_470, 2025),
    gdpAtHomePrices: by.economy.gdpAtHomePrices.of(42_052_098_400, 2025),
    growth: by.economy.growth.of(0.04723383041, 2025),
    usualGrowth: by.economy.usualGrowth.of(0.04, 2031, {
      note: 'Middle of the last three years of the forecast: 4.0, 4.0, 4.0%',
    }),
    usualRiseOfPrices: by.economy.usualRiseOfPrices.of(0.02043, 2031, {
      note: 'Middle of the last three years of the forecast: 2.0, 2.0, 2.1%',
    }),
    inflation: by.economy.inflation.of(0.02363517523, 2025),
    inflationExpected: by.economy.inflationExpected.of(0.0209058, 2031, {
      note: 'Yearly projections: 2026 2.4%, 2027 2.2%, 2028 2.0%, 2029 2.0%, 2030 2.0%, 2031 2.0%',
    }),
    inflationByYear: joined(
      by.economy.inflationByYear.of({ '2026': 0.02384 }, 2026, {
        note: note.inflationExpectedByYear,
      }),
      by.economy.inflationByYear.of({ '2027': 0.022192 }, 2027),
      by.economy.inflationByYear.of({ '2028': 0.019806 }, 2028),
      by.economy.inflationByYear.of({ '2029': 0.01981 }, 2029),
      by.economy.inflationByYear.of({ '2030': 0.019702 }, 2030),
      by.economy.inflationByYear.of({ '2031': 0.020092 }, 2031),
    ),
    householdsBuy: by.economy.householdsBuy.worldBank.of(0.4496008494, 2025),
    investment: by.economy.investment.worldBank.of(0.1818655617, 2025),
    stateBuys: by.economy.stateBuys.worldBank.of(0.1708601044, 2025),
    exports: by.economy.exports.worldBank.of(1.3018548, 2025),
    imports: by.economy.imports.worldBank.of(1.113492626, 2025),
    goesToWorkers: by.economy.goesToWorkers.of(0.48506, 2025),
    capitalPerGdp: by.economy.capitalPerGdp.of(3.2797, 2023),
    wearOfCapital: by.economy.wearOfCapital.of(0.0656, 2023),
    wearsOutWithoutHomes: estimatedBy(method.wearWithoutHomes),
    homes: by.economy.homes.of(0.6336, 2024),
    wearOfHomes: by.economy.wearOfHomes.of(0.033, 2024),
    resourceRents: by.economy.resourceRents.of(0, 2021),
    slumpsLast: estimatedBy(method.slumpMonths),
    miningIsFuel: by.economy.miningIsFuel.of(0, 2024),
    miningIsTheStates: estimatedBy(method.miningStateShareFill),
  },

  industries: {
    valueAdded: withRest(
      by.industries.valueAdded.undataAccounts.of(
        {
          agri: 0.005519108929385975,
          construction: 0.03653546365351427,
          info_comms: 0.11910321004480144,
          real_estate: 0.07473950254260156,
          admin_support: 0.06941595918292282,
          public_admin: 0.0484222664491126,
          education: 0.040467038930248445,
          arts_sport: 0.06281785779238604,
          personal_household: 0.010585407138823739,
        },
        2025,
        {
          at: words(
            'UNdata, National Accounts Official Country Data, Table 2.4, series 1000, 2025, ISIC Rev. 4 ',
            {
              agri: 'A',
              construction: 'F',
              info_comms: 'J',
              real_estate: 'L',
              admin_support: 'N',
              public_admin: 'O',
              education: 'P',
              arts_sport: 'R',
              personal_household: 'S and T',
            },
            ' over B.1*g.',
          ),
        },
      ),
      estimatedBy(method.industryAccounts),
    ),
    paysEmployees: withRest(table.industries.paysEmployees.MLT, estimatedBy(method.kindPayGroup)),
    workForThemselves: withRest(
      joined(
        by.industries.workForThemselves.ilostatStatusKind.of(
          {
            agri: 0.5729,
            construction: 0.29,
            info_comms: 0.09485,
            real_estate: 0.3937,
            admin_support: 0.09192,
            education: 0.05595,
            arts_sport: 0.08649,
            personal_household: 0.5152,
          },
          2025,
          {
            at: words(
              'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 ',
              {
                agri: 'A,',
                construction: 'F,',
                info_comms: 'J,',
                real_estate: 'L,',
                admin_support: 'N,',
                education: 'P,',
                arts_sport: 'R,',
                personal_household: 'S T,',
              },
              ' 2025',
            ),
          },
        ),
        by.industries.workForThemselves.ilostatStatusKindStatusByRest.of({ mining: 0.431 }, 2020, {
          at: 'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 B, 2020',
        }),
        by.industries.workForThemselves.ilostatStatusKindStatusByRest.of(
          { utilities: 0.0497 },
          2025,
          {
            at: 'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 D E, 2025',
          },
        ),
        by.industries.workForThemselves.eurostatNamaEmp.of({ public_admin: 0 }, 2025, {
          note: 'Employment and pay both cover public administration and international bodies. The domestic accounts count 20,950 people at work and 20,950 employees in 2025. They report 0 people working for themselves. The labour survey gives 1.59% for O + U in 2025. It uses a different way of counting workers.',
        }),
      ),
      estimatedBy(method.kindPayGroup),
    ),
    peopleInLarge: table.industries.peopleInLarge.MLT,
    salesOfLarge: joined(
      by.industries.salesOfLarge.of(
        { mfg_metal: 0.1425, wholesale: 0.02644, retail: 0.1704 },
        2022,
        {
          at: words(
            'sbs_sc_ovw, MT, NETTUR_MEUR, ',
            { mfg_metal: 'C24 C25 C28 C33,', wholesale: 'G46,', retail: 'G45 G47,' },
            ' GE250 over TOTAL, 2022',
          ),
        },
      ),
      by.industries.salesOfLarge.of(
        {
          hotels: 0.3574,
          food_service: 0.1168,
          insurance: 0,
          admin_support: 0.1749,
          personal_household: 0,
        },
        2024,
        {
          at: words(
            'sbs_sc_ovw, MT, NETTUR_MEUR, ',
            {
              hotels: 'I55,',
              food_service: 'I56,',
              insurance: 'K65,',
              admin_support: 'N77 N78 N79 N80 N81 N82,',
              personal_household: 'S95 S96,',
            },
            ' GE250 over TOTAL, 2024',
          ),
          note: words('Companies with 250 people or ', {
            personal_household: 'more. Clubs, unions and home help are not in the survey',
            rest: 'more',
          }),
        },
      ),
      by.industries.salesOfLarge.of({ arts_sport: 0.4623 }, 2023, {
        at: 'sbs_sc_ovw, MT, NETTUR_MEUR, R90 R91 R92 R93, GE250 over TOTAL, 2023',
      }),
    ),
    workers: estimatedBy(method.sectorSplitOwn),
    soldToHouseholds: withRest(
      table.industries.soldToHouseholds.MLT,
      estimatedBy(method.fillMedian),
    ),
    soldToTheState: table.industries.soldToTheState.MLT,
    soldAsInvestment: table.industries.soldAsInvestment.MLT,
    soldAbroad: table.industries.soldAbroad.MLT,
    groups: estimatedBy(method.groupBySectorCluster),
    buildsFor: withRest(
      by.industries.buildsFor.of({ business: 0.339, state: 0.188 }, 2023),
      estimatedBy(method.constructionShareSplit),
    ),
    capital: withRest(table.industries.capital.MLT, estimatedBy(method.capitalFill)),
    householdsBuy: table.industries.householdsBuy.MLT,
    householdsBuyAbroad: table.industries.householdsBuyAbroad.MLT,
    /** Nobody publishes what its industries buy from each other, so it has the table of the world. */
    buysFrom: worldSupply,
  },

  companies: {
    debt: by.companies.debt.of(1.5809, 2024),
    bankLoans: by.companies.bankLoans.of(0.2478, 2025, {
      at: 'ECB BSI.M.MT.N.A.A20.A.1.U2.2240.Z01.E, loans to companies by banks, December 2025, over GDP (Eurostat nama_10_gdp, B1GQ, CP_MEUR)',
    }),
    loansFromMonetaryInstitutions: by.companies.loansFromMonetaryInstitutions.of(
      0.13070770422406422,
      2024,
      {
        at: 'Eurostat, MLT, 2024 Q4. Non-consolidated S11, nasq_10_f_bs and nasq_10_f_cp, million euros. Loans 36322.6 and bonds 859.6. Local monetary institutions lent 4860 in loans. Their holdings of bonds stay with other lenders.',
      },
    ),
    borrowingFromAbroad: by.companies.borrowingFromAbroad.of(0.0933968404236435, 2024, {
      at: 'Eurostat, MLT, 2024 Q4. Non-consolidated S11, nasq_10_f_bs and nasq_10_f_cp, million euros. Loans 36322.6 and bonds 859.6. Deduct loans of 32918.9 and bonds of 790.6 held here from the combined total.',
    }),
    bankLoansWithMovingRate: estimatedBy(method.loansMovingRate),
    loanRate: by.companies.loanRate.ecbMirCompanies.of(0.0438, 2025, {
      at: 'ECB MIR.M.MT.B.A2I.AM.R.A.2240.EUR.N, cost of borrowing for corporations, new business, mean of 12 months of 2025',
    }),
    cash: by.companies.cash.eurostatFinAccounts.of(0.2717, 2024),
    profitsOwnedAbroad: by.companies.profitsOwnedAbroad.of(1, 2023, {
      at: 'IMF BOP, debit: D_F5_D4S (direct investment income on equity, with reinvested earnings) + P_F5_D4S (portfolio equity income) when reported for every year, 2021, 2022, 2023, 1.4526 of GDP (World Bank NY.GDP.MKTP.CD); over GDP times one minus the labour share (0.5149 of GDP)',
      note: 'Capped at 1. A financial centre: much of this income only passes through holding companies on its way to owners elsewhere, so it is larger than the profit of the firms that work there. All income above pay, as the engine counts profits, includes the self-employed and owner-occupied homes. Over the operating surplus of corporations alone (Eurostat nasa_10_nf_tr B2A3G S11+S12, 0.3887 of GDP) it would be 1.',
    }),
    profitsFromAbroad: by.companies.profitsFromAbroad.of(1.1872, 2023),
    machinesFromAbroad: by.companies.machinesFromAbroad.of(0.4536, 2023, {
      at: 'naio_10_fcp_ii4; c_dest=MT; ind_ava=J62_63+C26+C28; all ind_use; 2023',
      note: 'Imported over all use of software and computer services, computers and electronics, and machinery (J62_63 0.39, C26 0.75, C28 0.90)',
    }),
    marketValue: by.companies.marketValue.of(0.191769, 2025),
    pricePerProfit: by.companies.pricePerProfit.of(14.78, 2026, {
      note: 'Median of the trailing price-to-earnings ratios of 30 listed companies; a median of companies, not the price of the whole market over its profits',
    }),
    safeReturn: estimatedBy(method.safeReturn),
    ownersAskForRisk: by.companies.ownersAskForRisk.of(0.0533, 2026),
    lendersAskForRisk: estimatedBy(method.lendersAskRisk),
    lostToCrime: estimatedBy(method.businessCrimeScaled),
    theftInsured: estimatedBy(method.insuredTheftScaled),
    capital: by.companies.capital.eurostatNfaIndustry.of(1.3824, 2023),
    borrowed: estimatedBy(method.fillMedian),
    profitTax: by.companies.profitTax.of(0.35, 2026),
    newCapitalTax: by.companies.newCapitalTax.of(-0.09747, 2025),
    businessesClose: table.companies.businessesClose.MLT,
    businessesOpen: table.companies.businessesOpen.MLT,
    businessesLeftAfter1: table.companies.businessesLeftAfter1.MLT,
    businessesLeftAfter3: table.companies.businessesLeftAfter3.MLT,
    businessesLeftAfter5: by.companies.businessesLeftAfter5.of(
      {
        construction: 0.4126,
        wholesale: 0.4013,
        retail: 0.4398,
        food_service: 0.3459,
        info_comms: 0.4069,
        real_estate: 0.4472,
        legal_account: 0.529,
        prof_other: 0.423,
        admin_support: 0.3621,
        arts_sport: 0.4154,
        personal_household: 0.5194,
      },
      2019,
      {
        at: words(
          'bd_9bd_sz_cl_r2, ',
          {
            construction: 'F,',
            wholesale: 'G46,',
            retail: 'G45 + G47,',
            food_service: 'I56,',
            info_comms: 'J,',
            real_estate: 'L,',
            legal_account: 'M69,',
            prof_other: 'M70 + M71 + M72 + M73 + M74 + M75,',
            admin_support: 'N,',
            arts_sport: 'R,',
            personal_household: 'S95 + S96,',
          },
          ' MT, opened 2014, counted 2019',
        ),
      },
    ),
    employersClose: table.companies.employersClose.MLT,
    employersCloseBySize: withRest(
      by.companies.employersCloseBySize.of(
        { '1_4': 0.07757, '5_9': 0.02239, '10_plus': 0.009433, all: 0.05732 },
        2023,
      ),
      estimatedBy(method.largeClosingElsewhere),
    ),
    staffInClosingBySize: withRest(
      by.companies.staffInClosingBySize.of(
        { '1_4': 0.07015, '5_9': 0.02197, '10_plus': 0.004481, all: 0.01488 },
        2023,
      ),
      estimatedBy(method.largeClosingElsewhere),
    ),
    employersOpen: table.companies.employersOpen.MLT,
    employersLeftAfter1: table.companies.employersLeftAfter1.MLT,
    employersLeftAfter3: by.companies.employersLeftAfter3.of(
      {
        construction: 0.6482,
        wholesale: 0.7143,
        retail: 0.5489,
        transport: 0.5377,
        food_service: 0.5208,
        info_comms: 0.546,
        banking: 0.6522,
        real_estate: 0.6667,
        prof_other: 0.658,
        admin_support: 0.6313,
        personal_household: 0.4507,
      },
      2024,
      {
        at: words(
          'bd_salge1_size, ',
          {
            construction: 'F,',
            wholesale: 'G46,',
            retail: 'G45 + G47,',
            transport: 'H49 + H50 + H51,',
            food_service: 'I56,',
            info_comms: 'J,',
            banking: 'K64 + K66,',
            real_estate: 'L,',
            prof_other: 'M70 + M71 + M72 + M73 + M74 + M75,',
            admin_support: 'N,',
            personal_household: 'S95 + S96,',
          },
          ' MT, opened 2021, counted 2024',
        ),
      },
    ),
    employersLeftAfter5: by.companies.employersLeftAfter5.of(
      { wholesale: 0.3652, retail: 0.4615 },
      2019,
      {
        at: words(
          'bd_9fh_sz_cl_r2, ',
          { wholesale: 'G46,', retail: 'G45 + G47,' },
          ' MT, opened 2014, counted 2019',
        ),
      },
    ),
    peoplePerPlace: table.companies.peoplePerPlace.MLT,
  },

  farms: {
    capitalPerWorker: estimatedBy(method.farmCapital),
    workers: by.farms.workers.of({ alone: 0.6346, employees: 0.3654 }, 2024, {
      at: 'EMP_TEMP_SEX_STE_ECO_NB, BA:341, ECO_AGGREGATE_AGR, 2024',
      note: 'Employers are not told apart and stand among those on their own. 1% had no clear status and are spread like the rest. The newer survey of 2025 has too many people without a clear status, or is of another kind',
    }),
    familiesMake: by.farms.familiesMake.of(0.9339, 2023, {
      at: 'ef_m_farmleg, standard output in euro, legal form, MT, 2023',
    }),
  },

  // Households and homes

  households: {
    income: by.households.income.of(
      {
        d1: 0.0283,
        d2: 0.048,
        d3: 0.06,
        d4: 0.0701,
        d5: 0.0797,
        d6: 0.0916,
        d7: 0.1038,
        d8: 0.1202,
        d9: 0.1511,
        d10: 0.2471,
      },
      2023,
      { note: note.incomeShareByBand3 },
    ),
    inequality: by.households.inequality.of(0.3178, 2023, { note: note.gini3 }),
    wealth: estimatedBy(method.fillMedian),
    spend: estimatedBy(method.fillMedian),
    save: estimatedBy(method.fillMedian),
    payTaxes: estimatedBy(method.taxProgressivity),
    savingsLast: estimatedBy(method.gapMedianPeers),
    mortgages: by.households.mortgages.of(0.43942, 2024, {
      at: 'IMF Global Debt Database GDD, F3T4_S14_POGDP_PT (household loans and debt securities, % of GDP): all household debt 0.4874 of GDP, times the share of home loans',
      note: 'Loans for homes are 90.2% of what banks lent to households at home (ECB BSI, A22 over A20, U6, 2250), 2026-11',
    }),
    otherDebt: by.households.otherDebt.of(0.047983, 2024, {
      at: 'IMF Global Debt Database GDD, F3T4_S14_POGDP_PT (household loans and debt securities, % of GDP): all household debt 0.4874 of GDP, times one minus the share of home loans',
      note: 'Loans for homes are 90.2% of what banks lent to households at home (ECB BSI, A22 over A20, U6, 2250), 2026-11',
    }),
    loansWithMovingRate: estimatedBy(method.loansMovingRate),
    loansGrew: by.households.loansGrew.of(0.107, 2026, {
      at: 'BSI.M.MT.N.A.A20T.A.I.U2.2250.Z01.A, 2026-10',
    }),
    shortOfMoney: estimatedBy(method.shortOfMoneyLink),
    shortOfMoneyOweHomeLoans: estimatedBy(method.shortOfMoneyLoans),
    shortOfMoneyOweOtherLoans: estimatedBy(method.shortOfMoneyLoans),
    shortOfMoneyIncome: estimatedBy(method.shortOfMoneyLoans),
    shortOfMoneySpending: estimatedBy(method.shortOfMoneyLoans),
    shortOfMoneyOwns: estimatedBy(method.shortOfMoneyLoans),
    becomesShortOfMoney: estimatedBy(method.becomesShortElsewhere),
    cannotPayAMonthOfBasics: by.households.cannotPayAMonthOfBasics.of(0.187, 2025),
    mortgagesUnpaid: by.households.mortgagesUnpaid.of(0.008, 2026),
    eatOutCheaply: estimatedBy(method.eatingOutCheapFill),
    owns: by.households.owns.eurostatHouseholdBalanceSheets.of(5.661, 2025),
    holds: by.households.holds.eurostatHouseholdBalanceSheets.of(
      {
        bonds: 0.040975,
        business_unlisted: 0.077975,
        deposits: 0.17645,
        equity_listed: 0.027421,
        housing: 0.65491,
        pensions: 0.022266,
      },
      2025,
    ),
    rent: by.households.rent.eurostatRentsPaid.of(0.0207, 2023),
    rentByIncome: by.households.rentByIncome.of(
      { q1: 0.069, q2: 0.027, q3: 0.018, q4: 0.008, q5: 0.005 },
      2020,
    ),
    homes: table.households.homes.MLT,
    tenantsMove: estimatedBy(method.tenantsMoved),
    runningRents: estimatedBy(method.rentRunningRule),
    rentContract: by.households.rentContract.of(12, 2023),
    povertyLine: by.households.povertyLine.of(9121, 2025, {
      at: 'PIP pip endpoint, year 2025, fill_gaps, column spl: 30.78 international dollars of 2021 a day',
      note: '30.78 a day in international dollars of 2021. The newest survey is of 2023, and the World Bank carries it on to 2025. What one person lives on, after taxes and help from the state; pay is before tax, and one pay often feeds a family.',
    }),
    belowPovertyLine: by.households.belowPovertyLine.of(0.1228, 2025),
    livesAs: by.households.livesAs.of(
      {
        alone: 0.2228,
        couple_children: 0.448,
        couple: 0.1539,
        parent_alone: 0.04047,
        wider: 0.1348,
      },
      2024,
      {
        at: words(
          'GED_TWAP_HHT_NB, BA:341, ',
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
          alone: 0.8988,
          couple_children: 0.9699,
          couple: 0.9719,
          parent_alone: 1,
          wider: 0.9203,
        },
        women: {
          alone: 0.9095,
          couple_children: 0.7753,
          couple: 0.8642,
          parent_alone: 0.6878,
          wider: 0.8138,
        },
      },
      2024,
      {
        at: words(
          'GED_PEPR_SEX_HHT_CHL_RT, BA:341, ',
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
    online: by.households.online.of(0.9386, 2024),
    electricity: by.households.electricity.of(1, 2024),
  },

  homes: {
    tenure: by.homes.tenure.oecdHm13.of(
      {
        other: 0.03768,
        own_mortgage: 0.1822,
        own_outright: 0.4778,
        rent_market: 0.2314,
        rent_reduced: 0.07097,
      },
      2024,
    ),
    regularRises: by.homes.regularRises.of(0, 2023),
    loansWithMovingRate: by.homes.loansWithMovingRate.of(0.3715, 2026, {
      at: 'RAI.M.MT.SVLHPHH.EUR.MIR.Z, mean of 2025-11 to 2026-10',
      note: 'New loans of 9 of the last twelve months, the others are withheld, from 29.0 to 43.8% by month. Older loans can differ',
    }),
  },

  baskets: {
    spending: table.baskets.spending.MLT,
    byIndustry: table.baskets.byIndustry.MLT,
    incomeFrom: estimatedBy(method.fillMedian),
  },

  // Crime

  crime: {
    murders: by.crime.murders.of(0.563, 2023),
    thefts: by.crime.thefts.of(924.1, 2024),
    police: by.crime.police.of(381.8, 2024),
  },
});
