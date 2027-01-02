import { countryModel } from '../kit/country';
import { estimatedBy, withRest } from '../kit/estimate';
import { joined, words } from '../kit/number';
import * as method from '../methods';
import * as note from '../notes';
import * as by from '../series';
import * as table from '../tables';
import { normalTaxation } from '../taxation/normal';
import { euro } from '../money/euro';

export const lithuania = countryModel({
  name: 'Lithuania',
  code: 'LTU',
  region: 'Europe and Central Asia',
  incomeLevel: 'High income',

  // Who lives there

  population: {
    size: by.population.size.of(2_889_128, 2025),
    ages: by.population.ages.of(
      { '0_14': 0.1450521343, '15_64': 0.647728411, '65_plus': 0.2072194547 },
      2025,
    ),
    yearsOfLife: by.population.yearsOfLife.of(77.195, 2024),
    middleAgeOfAdults: by.population.middleAgeOfAdults.of(50.5, 2026),
    yearsLeftAtMiddleAge: by.population.yearsLeftAtMiddleAge.of(29.1, 2026, {
      note: note.yearsLeftAtMiddleAge4,
    }),
    deathsOfWorkingAge: estimatedBy(method.workingAgeDeathsFromAdultMortality),
    suicides: by.population.suicides.of(22.12, 2021),
    beliefs: by.population.beliefs.of(
      { other: 0.152, christian: 0.787, unaffiliated: 0.061 },
      2021,
      {
        at: 'The World Factbook, edition of January 2026, europe/lh, People and Society: Religions',
        note: 'The Factbook lists: Roman Catholic 74.2%, Russian Orthodox 3.7%, Old Believer 0.6%, Evangelical Lutheran 0.6%, Evangelical Reformist 0.2%, other (including Sunni Muslim, Jewish, Greek Catholic, and Karaite) 0.9%, none 6.1%, unspecified 13.7% (2021 est.). We add up the groups it names into seven.',
      },
    ),
    cameFrom: table.population.cameFrom.LTU,
    netMigration: by.population.netMigration.of(0.00299, 2024),
  },

  // Work and pay

  work: {
    force: by.work.force.of(1_525_763, 2025),
    employed: by.work.employed.of(1_420_485, 2025),
    unemployed: by.work.unemployed.of(0.069, 2025),
    outForAYear: by.work.outForAYear.of(0.360078, 2025, {
      at: 'UNE_TUNE_SEX_AGE_DUR_NB_A; sex=SEX_T; DUR_AGGREGATE_MGE12 / the sum of all durations given; survey BA:2245',
    }),
    findWorkInAMonth: by.work.findWorkInAMonth.of(0.1135, 2026),
    placeStaysEmpty: by.work.placeStaysEmpty.of(1.19, 2026, {
      note: '0.606 months in 2016, the shortest year, and 1.99 in 2025, the longest. Open places in all kinds of business.',
    }),
    takePart: by.work.takePart.of(0.63058, 2025),
    forTheState: by.work.forTheState.oecdPeopleBySector.of(0.2229, 2025),
    selfEmployed: by.work.selfEmployed.of(0.112008, 2025),
    informal: by.work.informal.of(0.04493, 2025, {
      at: 'EMP_NIFL_SEX_RT_A; sex=SEX_T; survey BB:3065',
    }),
    informalOutsideFarms: by.work.informalOutsideFarms.of(0.03947, 2025, {
      at: 'SDG_0831_SEX_ECO_RT_A; sex=SEX_T; classif1=ECO_SECTOR_NAG; survey BB:3065',
    }),
    averagePay: by.work.averagePay.of(31608.684, 2025, {
      at: 'EAR_EMTA_SEX_ECO_CUR_NB_A; ECO_SECTOR_TOTAL; CUR_TYPE_USD; survey BB:3065 (monthly average of employees times 12)',
    }),
    readyForAi: by.work.readyForAi.of(0.665, 2023),
    groups: estimatedBy(method.groupSplitOwn),
    payOfGroups: estimatedBy(method.payByGroup),
    worry: by.work.worry.of(0.204, 2026),
    payMedian: by.work.payMedian.of(0.8317, 2025, {
      at: 'EAR_EMTM_SEX_NB_A / EAR_EMTA_SEX_NB_A; SEX_T; survey BB:3065',
    }),
    bestPaidTenthFrom: estimatedBy(method.payTopTenth),
    paySpreadWithin: estimatedBy(method.paySpreadWithin),
    payOfTenths: by.work.payOfTenths.of(
      {
        d1: 0.0219,
        d2: 0.04245,
        d3: 0.05326,
        d4: 0.06478,
        d5: 0.0763,
        d6: 0.09029,
        d7: 0.1048,
        d8: 0.1238,
        d9: 0.157,
        d10: 0.2654,
      },
      2025,
    ),
    bornAbroad: estimatedBy(method.migrantsPermits),
    withoutCitizenship: estimatedBy(method.migrantsPermits),
    bornAbroadByGroup: estimatedBy(method.migrantsPermits),
    withoutCitizenshipByGroup: estimatedBy(method.migrantsPermits),
    tiedToTheirJob: estimatedBy(method.jobTiedStay),
    mustLeaveWithin: estimatedBy(method.mustLeaveEu),
    ageWithoutCitizenship: estimatedBy(method.noncitizenAge),
    lowestPay: by.work.lowestPay.oecdMinimumWage.of(0.501, 2025),
    fullTimeHours: by.work.fullTimeHours.of(1.023, 2025, {
      at: 'lfsa_ewhuis, LT, 2025, employees, all occupations: full-time 40 over all 39.1 hours',
    }),
    agreementsCover: by.work.agreementsCover.oecdAgreements.of(0.255, 2025),
    workplaces: by.work.workplaces.eurostatCompanySize.of(
      { large: 0.456, middle: 0.1918, small: 0.3521 },
      2024,
      { at: 'sbs_sc_ovw, EMP_NR, B-S_X_O_S94, LT, 2024' },
    ),
    payWhereTheyCameFrom: estimatedBy(method.migrantsHome),
    workWhereTheyCameFrom: estimatedBy(method.migrantsHome),
    yearsInTheJob: by.work.yearsInTheJob.of(8.88, 2025),
  },

  jobs: {
    workers: withRest(
      joined(
        by.jobs.workers.of({ doctors: 0.008903 }, 2022),
        by.jobs.workers.of({ primary_teach: 0.013813 }, 2024, {
          at: 'SE.PRM.TCHR 2024 + SE.PRE.TCHR 2018 Teachers in primary and pre-primary education (number, World Bank WDI from UNESCO)',
          note: 'The newest count of each, from two different years: 8,430 primary teachers in 2024 and 11,191 pre-primary teachers in 2018, divided by all workers. The year of this record is the newer one. Teaching assistants and private-school teachers are counted differently between countries.',
        }),
      ),
      estimatedBy(method.occupationSplitOwn, method.detailPublishedNurses, method.detailSplitUs),
    ),
    pay: withRest(
      by.jobs.pay.of({ doctors: 1.835, nurses: 1.03 }, 2022),
      estimatedBy(method.payByOccupationUsSpread),
    ),
    hours: withRest(table.jobs.hours.LTU, estimatedBy(method.hoursOfGroup)),
    trainingByLaw: joined(
      by.jobs.trainingByLaw.euRegulatedProfessions.of(
        { teachers: 3, lawyers: 4, primary_teach: 3 },
        2026,
      ),
      by.jobs.trainingByLaw.euDirective200536.of({ doctors: 5, nurses: 3 }, 2026),
    ),
    byIsco: by.jobs.byIsco.of(
      {
        '1': 141_083,
        '2': 444_745,
        '3': 131_283,
        '4': 63_617,
        '5': 174_103,
        '7': 176_667,
        '8': 104_242,
        '96': 184_745,
      },
      2025,
    ),
    stateByIsic: estimatedBy(method.stateEmploysAccounts),
    byIsic: table.jobs.byIsic.LTU,
    payShare: estimatedBy(method.payShareByGroup),
    gdpShare: estimatedBy(method.gdpShareByGroup),
    spendingShare: estimatedBy(method.consumptionShareByGroup),
    investmentShare: estimatedBy(method.investmentShareByGroup),
    incomeFrom: estimatedBy(method.incomeSourceByGroup),
  },

  // Who loses a job, and who leaves work

  jobLoss: {
    benefit: by.jobLoss.benefit.of(0.8, 2025),
    benefitMonths: by.jobLoss.benefitMonths.of(3, 2025),
    benefitReaches: by.jobLoss.benefitReaches.of(0.882, 2022, { note: '' }),
    assistance: by.jobLoss.assistance.of(0.33, 2025),
    assistanceReaches: estimatedBy(method.assistanceCoverage),
    haveARight: estimatedBy(method.benefitRightAfterJobLoss),
    benefitSteps: by.jobLoss.benefitSteps.of({ m1: 0.8, m4: 0.67, m7: 0.55, m10: 0 }, 2025, {
      at: words(
        'OECD DF_NRR, single person without children, previous earnings 100% of the average wage, no earnings while unemployed, without social assistance, month ',
        { m1: '1', m4: '4', m7: '7', m10: '10' },
      ),
    }),
    notice: by.jobLoss.notice.of({ y1: 1, y5: 1, y10: 1 }, 2019),
    severance: by.jobLoss.severance.of({ y1: 2, y5: 2, y10: 2 }, 2019, {
      at: words(
        'Panel 2003-2019, EW2020, Lithuania, Severance pay for redundancy dismissal, ',
        { y1: '1 year', y5: '5 years', y10: '10 years' },
        ' of tenure: 8.67 weeks',
      ),
    }),
    temporary: by.jobLoss.temporary.eurostatTemporary.of(0.0182, 2025, {
      at: 'lfsa_etgais / lfsa_eegais, 2025, 15 to 74 years: 23.5 of 1294.2 thousand',
    }),
    temporaryByGroup: estimatedBy(method.temporaryByGroup),
    temporaryLasts: by.jobLoss.temporaryLasts.of(4.14, 2025, {
      at: 'lfsa_etgadc, LT, 2025, 15 to 64 years, both sexes; 92% of them said how long',
    }),
    shortTimeMonths: by.jobLoss.shortTimeMonths.of(0, 2026),
  },

  leavingWork: {
    pensionAge: by.leavingWork.pensionAge.of(64.5, 2024, {
      note: 'The current age at which someone who began work at 22 gets a full pension: men 64.7, women 64.3',
    }),
    pension: by.leavingWork.pension.of(0.174, 2024),
    pensionReaches: by.leavingWork.pensionReaches.of(1, 2022),
    disabilityReaches: by.leavingWork.disabilityReaches.of(1, 2022),
    retireEarly: estimatedBy(method.earlyExitAgeMix),
    retireEarlyYears: estimatedBy(method.earlyExitYears),
    leaveIll: estimatedBy(method.earlyExitAgeMix),
    leaveIllYears: estimatedBy(method.earlyExitYears),
  },

  // The state

  state: {
    income: by.state.income.oecdTaxes.of(0.341708, 2025, {
      at: 'OECD Global Revenue Statistics (DF_RSGLOBAL), sector S13, 2024, 32.95% of GDP; over IMF WoRLD revenue G1 2024 (38.00% of GDP): 86.7% of the state income; times the state income of the WEO, 39.41% of GDP (2025)',
    }),
    spends: by.state.spends.imfOutlook.of(0.41231858, 2025),
    onWelfare: by.state.onWelfare.of(0.147881, 2024),
    onUnemployment: by.state.onUnemployment.imfStateBooks.of(0.00990959, 2024),
    onHealth: by.state.onHealth.of(0.0475854826, 2023),
    onPolice: by.state.onPolice.of(0.00673066, 2024),
    onPrisons: by.state.onPrisons.of(0.00157807, 2024),
    balance: by.state.balance.imfOutlook.of(-0.01823586, 2025),
    debt: by.state.debt.imfOutlook.of(0.39475761, 2025),
    debtHeldAbroad: by.state.debtHeldAbroad.wbQpsd.of(0.701351, 2026),
    interestPaid: by.state.interestPaid.worldBank.of(0.017965, 2024, {
      note: "Interest paid by the central government, 0.7% of GDP over all gross debt. Taken because it is higher than the IMF's bill after interest received (0.91% in 2025), which hides what debt costs where the state earns interest itself. What regions and towns pay is not in it",
    }),
    yearsUntilRepaid: by.state.yearsUntilRepaid.of(7.8, 2026, {
      at: 'IMF Fiscal Monitor April 2026, Methodological and Statistical Appendix, Table A23, Average Term to Maturity, 2026 (years), Lithuania',
      note: note.debtMaturity,
    }),
    dueWithinYear: by.state.dueWithinYear.of(0.09488400000000001, 2025),
    rateOnNewDebt: by.state.rateOnNewDebt.of(0.0288, 2025),
    trusted: estimatedBy(method.gapMedianPeers),
    fund: by.state.fund.usIcs2025Measured.of(0, 2025),
    assetsAbroad: by.state.assetsAbroad.of(0.09262, 2025, {
      note: 'End of 2025. loans and deposits 6.3, bonds 2.5, shares 0.1 billion dollars. A fund that the country counts outside the state is not in it, nor are the reserves of the central bank.',
    }),
    stateOwesTo: by.state.stateOwesTo.eurostatGov10ddGgd.of(
      { abroad: 0.7214, banks: 0.08358, central_bank: 0.1599, funds: 0.02039, others: 0.01481 },
      2025,
      {
        at: 'gov_10dd_ggd, GD, S13, TOTAL, MIO_NAC, LT, 2025, sector2 S2, S121, S122_S123, S124-S129 over S1_S2',
      },
    ),
    invests: by.state.invests.oecdGovernmentAccounts.of(0.04414, 2025),
    stateOwesIn: by.state.stateOwesIn.eurostatDebtCurrency.of({ EUR: 1 }, 2025, {
      at: 'gov_10dd_dcur, S13, GD, LT, 2025, currency of issue NAC, FOR, EUR, USD',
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
        consumption: 0.117814,
        income: 0.0831771,
        profit: 0.0262728,
        property: 0.00311484,
        social: 0.109755,
        trade: 0.00157425,
      },
      2025,
      {
        at: words(
          'OECD Global Revenue Statistics (DF_RSGLOBAL), sector S13, 2024, 32.95% of GDP; this kind is ',
          {
            other: '0.0%',
            consumption: '34.5%',
            income: '24.3%',
            profit: '7.7%',
            property: '0.9%',
            social: '32.1%',
            trade: '0.5%',
          },
          ' of the taxes, applied to tax_revenue',
        ),
      },
    ),
  }),

  taxLaw: {
    fullTimePay: estimatedBy(method.taxAveragePay),
    incomeTaxFrom: estimatedBy(method.taxStepsPaid),
    incomeTaxTakes: estimatedBy(method.taxStepsPaid),
    workerPaysFrom: estimatedBy(method.taxStepsPaid),
    workerPays: estimatedBy(method.taxStepsPaid),
    companyPaysFrom: estimatedBy(method.taxStepsPaid),
    companyPays: estimatedBy(method.taxStepsPaid),
  },

  // Money and banks

  currency: euro,

  money: {
    arrangement: by.money.arrangement.of({ free: 1 }, 2026, {
      at: 'Appendix II.9, pp. 19-23: Lithuania, row "Free floating", column "Other", EMU',
    }),
    inflationThisYear: by.money.inflationThisYear.of(0.05394, 2026, {
      note: 'From December to December: 7.7%',
    }),
    targetSince: by.money.targetSince.of(2015, 2015),
    aim: by.money.aim.ecbFx.of({ market: 1 }, 2026),
    heldDown: by.money.heldDown.ecbInterventions.of({ no: 1 }, 2022),
  },

  banks: {
    paysSavers: estimatedBy(method.bankSavingsEuro),
    paysSaversFollowsTheRate: estimatedBy(method.bankSavingsFollow),
    paysTimeSavers: by.banks.paysTimeSavers.ecbMirSavings.of(0.0221, 2026, {
      at: 'MIR.M.LT.B.L22.A.R.A.2240 and 2250.EUR.O, weighted by BSI.M.LT.N.A.L22.A.1.U2, 2026-10',
    }),
    paysTimeSaversFollowsTheRate: estimatedBy(method.bankSavingsFollow),
    moneyKeptForTime: by.banks.moneyKeptForTime.of(0.354, 2025, {
      note: 'Of companies’ money 26%, of people’s 40%',
    }),
    capital: by.banks.capital.of(0.0603, 2025),
    capitalForRisk: by.banks.capitalForRisk.of(0.2218, 2020),
    badLoans: by.banks.badLoans.of(0.007935612081, 2025),
    officeLoans: estimatedBy(method.officeLoansEba),
    officesEmpty: estimatedBy(method.officeVacancyNatural),
    countryOwesBanksAbroad: by.banks.countryOwesBanksAbroad.of(16_410_000_000, 2025, {
      at: 'WS_LBS_D_PUB, 2025-Q4, stocks, claims, loans and deposits (G), all reporting countries (5A), counterparty LT',
    }),
    loansInForeignMoney: by.banks.loansInForeignMoney.of(
      { companies: 0.0001211, households: 0.0005756 },
      2026,
      {
        at: {
          companies:
            'BSI.M.LT.N.A.A20.A.1.U6.2240.Z06.E / BSI.M.LT.N.A.A20.A.1.U6.2240.Z01.E, 2026-11',
          households:
            'BSI.M.LT.N.A.A20.A.1.U6.2250.Z06.E / BSI.M.LT.N.A.A20.A.1.U6.2250.Z01.E, 2026-11',
        },
      },
    ),
    countryOwesAbroadWithinAYear: by.banks.countryOwesAbroadWithinAYear.wbQeds.of(0.5308, 2025),
  },

  // Trade, and what is owned abroad

  abroad: {
    inWhatHouseholdsBuy: by.abroad.inWhatHouseholdsBuy.figaro.of(0.4104, 2024, {
      at: 'FIGARO naio_10_fcp_ii4, 2024, c_dest LT, column P3_S14 (households), with the imports of every industry for the content of home-made products',
      note: 'Of what households buy, 24.2% is imported as it is or bought abroad and 16.9% is the imported part of things made at home. At basic prices, without taxes on products.',
    }),
    fuel: by.abroad.fuel.of(-0.0241, 2025, {
      note: 'Exports of fuel 5.9% of GDP, imports 8.3%. Positive: the country loses when the price falls.',
    }),
    metals: by.abroad.metals.of(-0.0023, 2025, {
      note: 'Exports of ores and metals 0.8% of GDP, imports 1.0%. Positive: the country loses when the price falls.',
    }),
    food: by.abroad.food.of(0.0184, 2025, {
      note: 'Exports of food 8.5% of GDP, imports 6.7%. Positive: the country loses when the price falls.',
    }),
    visitorsSpend: by.abroad.visitorsSpend.of(0.0223292, 2025),
    travellersSpend: by.abroad.travellersSpend.of(0.023236, 2025),
    sentHome: by.abroad.sentHome.of(0.0142635, 2025),
    sentAway: by.abroad.sentAway.of(0.0109598, 2025),
    exportsBilledIn: by.abroad.exportsBilledIn.of(
      { other: 0.01372, EUR: 0.7559, USD: 0.2304 },
      2023,
      { note: note.exportsBilledIn2 },
    ),
    importsBilledIn: by.abroad.importsBilledIn.of(
      { other: 0.008701, EUR: 0.6404, USD: 0.3509 },
      2023,
      { note: note.importsBilledIn2 },
    ),
    soldAtWorldPrice: by.abroad.soldAtWorldPrice.of(
      { food: 0.1243, fuel: 0.0914, metals: 0.0119 },
      2025,
    ),
    boughtAtWorldPrice: by.abroad.boughtAtWorldPrice.of(
      { food: 0.0995, fuel: 0.1404, metals: 0.0132 },
      2025,
    ),
    countryOwnsAbroad: by.abroad.countryOwnsAbroad.imfIipKinds.of(
      {
        all: 1.464,
        bonds: 0.2715,
        derivatives: 0.0009023,
        direct: 0.2146,
        loans: 0.7171,
        reserves: 0.07453,
        shares: 0.1854,
      },
      2025,
    ),
    countryOwesAbroad: by.abroad.countryOwesAbroad.of(
      {
        all: 1.497,
        bonds: 0.2416,
        derivatives: 0.0007024,
        direct: 0.6088,
        loans: 0.6322,
        shares: 0.01348,
      },
      2025,
    ),
    earns: by.abroad.earns.of(
      {
        all: 0.02613,
        bonds: 0.004268,
        direct: 0.003975,
        loans: 0.01037,
        reserves: 0.002378,
        shares: 0.005137,
      },
      2025,
    ),
    pays: by.abroad.pays.of(
      { all: 0.07177, bonds: 0.006274, direct: 0.05769, loans: 0.006642, shares: 0.001168 },
      2025,
    ),
    rateOfOtherBanks: estimatedBy(method.policyRateAbroad),
    sellsMachines: by.abroad.sellsMachines.of(0.000815, 2023, {
      at: 'naio_10_fcp_ii4; c_orig=LT; all c_dest but its own; ind_ava=J62_63+C26+C28; all ind_use; 2023',
    }),
    countryOwnsAbroadIn: estimatedBy(method.currencySharesFilled),
    countryOwesAbroadIn: estimatedBy(method.currencySharesFilled),
    agreements: table.abroad.agreements.LTU,
  },

  links: {
    sellsTo: table.links.sellsTo.LTU,
    holdsStateBondsOf: table.links.holdsStateBondsOf.LTU,
    holdsBondsOf: table.links.holdsBondsOf.LTU,
    holdsSharesOf: joined(
      by.links.holdsSharesOf.imfHoldings.of({ other: 588_200_000 }, 2025, {
        at: 'Sum of 217 smaller pairs of the same source',
        note: 'All partners each below 0.1% of the GDP of LTU, 217 of them, added up.',
      }),
      by.links.holdsSharesOf.imfHoldingsMeasured.of(
        {
          DEU: 199_700_000,
          EST: 214_600_000,
          GBR: 232_700_000,
          IRL: 8_507_000_000,
          ISR: 107_400_000,
          LUX: 5_463_000_000,
          LVA: 362_100_000,
          SWE: 551_400_000,
          USA: 1_417_000_000,
        },
        2025,
        {
          note: words('Shares of companies and funds of ', {
            DEU: 'DEU held by residents of LTU as portfolio (stakes under 10%), end of 2025.',
            EST: 'EST held by residents of LTU as portfolio (stakes under 10%), end of 2025.',
            GBR: 'GBR held by residents of LTU as portfolio (stakes under 10%), end of 2025.',
            IRL: 'IRL held by residents of LTU as portfolio (stakes under 10%), end of 2025. Many of the companies and funds of IRL only pass the money on to other countries.',
            ISR: 'ISR held by residents of LTU as portfolio (stakes under 10%), end of 2025.',
            LUX: 'LUX held by residents of LTU as portfolio (stakes under 10%), end of 2025. Many of the companies and funds of LUX only pass the money on to other countries.',
            LVA: 'LVA held by residents of LTU as portfolio (stakes under 10%), end of 2025.',
            SWE: 'SWE held by residents of LTU as portfolio (stakes under 10%), end of 2025.',
            USA: 'USA held by residents of LTU as portfolio (stakes under 10%), end of 2025.',
          }),
        },
      ),
    ),
    ownsCompaniesIn: table.links.ownsCompaniesIn.LTU,
    profitsControlledFrom: table.links.profitsControlledFrom.LTU,
  },

  // What the country makes

  economy: {
    gdp: by.economy.gdp.worldBank.of(96_175_331_560, 2025),
    gdpAtHomePrices: by.economy.gdpAtHomePrices.of(165_856_049_400, 2025),
    growth: by.economy.growth.of(0.03003216555, 2025),
    usualGrowth: by.economy.usualGrowth.of(0.02445, 2031, {
      note: 'Middle of the last three years of the forecast: 2.5, 2.4, 2.4%',
    }),
    usualRiseOfPrices: by.economy.usualRiseOfPrices.of(0.02341, 2031, {
      note: 'Middle of the last three years of the forecast: 2.1, 2.3, 2.5%',
    }),
    inflation: by.economy.inflation.of(0.03791323755, 2025),
    inflationExpected: by.economy.inflationExpected.of(0.032207, 2031, {
      note: 'Yearly projections: 2026 5.4%, 2027 3.5%, 2028 3.0%, 2029 2.5%, 2030 2.5%, 2031 2.5%',
    }),
    inflationByYear: joined(
      by.economy.inflationByYear.of({ '2026': 0.05394 }, 2026, {
        note: note.inflationExpectedByYear,
      }),
      by.economy.inflationByYear.of({ '2027': 0.034707 }, 2027),
      by.economy.inflationByYear.of({ '2028': 0.029902 }, 2028),
      by.economy.inflationByYear.of({ '2029': 0.025 }, 2029),
      by.economy.inflationByYear.of({ '2030': 0.025 }, 2030),
      by.economy.inflationByYear.of({ '2031': 0.025 }, 2031),
    ),
    householdsBuy: by.economy.householdsBuy.worldBank.of(0.5397619281, 2025),
    investment: by.economy.investment.worldBank.of(0.2188276031, 2025),
    stateBuys: by.economy.stateBuys.worldBank.of(0.194287638, 2025),
    exports: by.economy.exports.worldBank.of(0.7127152408, 2025),
    imports: by.economy.imports.worldBank.of(0.6846661423, 2025),
    goesToWorkers: by.economy.goesToWorkers.of(0.56765, 2025, { note: note.labourShare }),
    capitalPerGdp: by.economy.capitalPerGdp.of(4.4015, 2023),
    wearOfCapital: by.economy.wearOfCapital.of(0.0477, 2023),
    wearsOutWithoutHomes: by.economy.wearsOutWithoutHomes.of(0.111, 2024, {
      note: 'Everything that wears out is 12.5% of GDP, homes 1.4%',
    }),
    homes: by.economy.homes.of(0.7239, 2023),
    wearOfHomes: by.economy.wearOfHomes.of(0.0198, 2024, {
      at: 'Eurostat nama_10_nfa_st (N111N, all industries, CLV15_MNAC) and nama_10_a64_p5 (N111G, P51G, CLV15_MNAC), 13 years to 2024',
    }),
    resourceRents: by.economy.resourceRents.of(0.0029, 2021),
    slumpsLast: estimatedBy(method.slumpMonths),
    miningIsFuel: by.economy.miningIsFuel.of(0.523, 2024),
    miningIsTheStates: estimatedBy(method.miningStateShareFill),
  },

  industries: {
    valueAdded: withRest(table.industries.valueAdded.LTU, estimatedBy(method.foodFactories)),
    paysEmployees: withRest(table.industries.paysEmployees.LTU, estimatedBy(method.kindPayGroup)),
    workForThemselves: withRest(
      joined(
        by.industries.workForThemselves.ilostatStatusKind.of(
          {
            agri: 0.4207,
            construction: 0.1927,
            info_comms: 0.117,
            real_estate: 0.2048,
            admin_support: 0.08953,
            education: 0.03344,
            arts_sport: 0.1395,
            personal_household: 0.6708,
          },
          2025,
        ),
        by.industries.workForThemselves.ilostatStatusKindStatusByRest.of(
          { mining: 0, utilities: 0.002275 },
          2025,
        ),
      ),
      estimatedBy(method.kindPayGroup, method.domesticStatusResidual),
    ),
    peopleInLarge: table.industries.peopleInLarge.LTU,
    salesOfLarge: table.industries.salesOfLarge.LTU,
    workers: estimatedBy(method.sectorSplitOwn),
    buysFrom: table.industries.buysFrom.LTU,
    soldToHouseholds: withRest(
      table.industries.soldToHouseholds.LTU,
      estimatedBy(method.fillMedian),
    ),
    soldToTheState: table.industries.soldToTheState.LTU,
    childCareByState: estimatedBy(method.childCareEurope),
    soldAsInvestment: table.industries.soldAsInvestment.LTU,
    soldAbroad: table.industries.soldAbroad.LTU,
    groups: estimatedBy(method.groupBySectorCluster),
    buildsFor: withRest(
      by.industries.buildsFor.of({ business: 0.536, state: 0.185 }, 2023),
      estimatedBy(method.constructionShareSplit),
    ),
    capital: withRest(table.industries.capital.LTU, estimatedBy(method.capitalFill)),
    householdsBuy: table.industries.householdsBuy.LTU,
    householdsBuyAbroad: table.industries.householdsBuyAbroad.LTU,
  },

  companies: {
    debt: by.companies.debt.of(0.4173, 2024),
    bankLoans: by.companies.bankLoans.of(0.1708, 2025, {
      at: 'ECB BSI.M.LT.N.A.A20.A.1.U2.2240.Z01.E, loans to companies by banks, December 2025, over GDP (Eurostat nama_10_gdp, B1GQ, CP_MEUR)',
    }),
    loansFromMonetaryInstitutions: by.companies.loansFromMonetaryInstitutions.of(
      0.3684797482623714,
      2024,
      {
        at: 'Eurostat, LTU, 2024 Q4. Non-consolidated S11, nasq_10_f_bs and nasq_10_f_cp, million euros. Loans 30890.9 and bonds 2286.5. Local monetary institutions lent 12225.2 in loans. Their holdings of bonds stay with other lenders.',
      },
    ),
    borrowingFromAbroad: by.companies.borrowingFromAbroad.of(0.20128460940278625, 2024, {
      at: 'Eurostat, LTU, 2024 Q4. Non-consolidated S11, nasq_10_f_bs and nasq_10_f_cp, million euros. Loans 30890.9 and bonds 2286.5. Deduct loans of 25476 and bonds of 1023.3 held here from the combined total.',
    }),
    bankLoansOfSmall: by.companies.bankLoansOfSmall.of(0.5112, 2025),
    loanRate: by.companies.loanRate.ecbMirCompanies.of(0.0476, 2025, {
      at: 'ECB MIR.M.LT.B.A2I.AM.R.A.2240.EUR.N, cost of borrowing for corporations, new business, mean of 12 months of 2025',
    }),
    cash: by.companies.cash.eurostatFinAccounts.of(0.2062, 2024),
    profitsOwnedAbroad: by.companies.profitsOwnedAbroad.of(0.1161, 2023, {
      at: 'IMF BOP, debit: D_F5_D4S (direct investment income on equity, with reinvested earnings) + P_F5_D4S (portfolio equity income) when reported for every year, 2021, 2022, 2023, 0.0502 of GDP (World Bank NY.GDP.MKTP.CD); over GDP times one minus the labour share (0.4324 of GDP)',
      note: 'All income above pay, as the engine counts profits, includes the self-employed and owner-occupied homes. Over the operating surplus of corporations alone (Eurostat nasa_10_nf_tr B2A3G S11+S12, 0.3111 of GDP) it would be 0.1614.',
    }),
    profitsFromAbroad: by.companies.profitsFromAbroad.of(0.0079, 2023),
    machinesFromAbroad: by.companies.machinesFromAbroad.of(0.5599, 2023, {
      at: 'naio_10_fcp_ii4; c_dest=LT; ind_ava=J62_63+C26+C28; all ind_use; 2023',
      note: 'Imported over all use of software and computer services, computers and electronics, and machinery (J62_63 0.29, C26 0.72, C28 0.92)',
    }),
    pricePerProfit: by.companies.pricePerProfit.of(7.89, 2026, {
      note: 'Median of the trailing price-to-earnings ratios of 25 listed companies; a median of companies, not the price of the whole market over its profits',
    }),
    safeReturn: estimatedBy(method.safeReturn),
    ownersAskForRisk: by.companies.ownersAskForRisk.of(0.0533, 2026),
    lendersAskForRisk: estimatedBy(method.lendersAskRisk),
    lostToCrime: estimatedBy(method.businessCrimeScaled),
    theftInsured: estimatedBy(method.insuredTheftScaled),
    capital: by.companies.capital.eurostatNfaIndustry.of(1.9795, 2023),
    borrowed: by.companies.borrowed.of(0.285, 2025),
    profitTax: by.companies.profitTax.of(0.17, 2026),
    newCapitalTax: by.companies.newCapitalTax.of(0.0783, 2025),
    businessesClose: table.companies.businessesClose.LTU,
    businessesOpen: table.companies.businessesOpen.LTU,
    businessesLeftAfter1: table.companies.businessesLeftAfter1.LTU,
    businessesLeftAfter3: table.companies.businessesLeftAfter3.LTU,
    businessesLeftAfter5: table.companies.businessesLeftAfter5.LTU,
    employersClose: table.companies.employersClose.LTU,
    employersCloseBySize: withRest(
      by.companies.employersCloseBySize.of(
        { '1_4': 0.08742, '5_9': 0.01994, '10_plus': 0.01269, all: 0.06312 },
        2023,
      ),
      estimatedBy(method.largeClosingElsewhere),
    ),
    staffInClosingBySize: withRest(
      by.companies.staffInClosingBySize.of(
        { '1_4': 0.07214, '5_9': 0.0193, '10_plus': 0.00699, all: 0.01591 },
        2023,
      ),
      estimatedBy(method.largeClosingElsewhere),
    ),
    employersOpen: table.companies.employersOpen.LTU,
    employersLeftAfter1: table.companies.employersLeftAfter1.LTU,
    employersLeftAfter3: table.companies.employersLeftAfter3.LTU,
    employersLeftAfter5: table.companies.employersLeftAfter5.LTU,
    peoplePerPlace: table.companies.peoplePerPlace.LTU,
  },

  farms: {
    capitalPerWorker: estimatedBy(method.farmCapital),
    workers: by.farms.workers.of(
      { alone: 0.3338, employees: 0.5793, employers: 0.02674, helping: 0.06011 },
      2025,
      { at: 'EMP_TEMP_SEX_STE_ECO_NB, BA:2245, ECO_AGGREGATE_AGR, 2025' },
    ),
    familiesMake: by.farms.familiesMake.of(0.7791, 2020, {
      at: 'ef_m_farmleg, standard output in euro, legal form, LT, 2020',
    }),
  },

  // Households and homes

  households: {
    income: by.households.income.of(
      {
        d1: 0.0221,
        d2: 0.0433,
        d3: 0.0546,
        d4: 0.0644,
        d5: 0.0751,
        d6: 0.0873,
        d7: 0.1015,
        d8: 0.1225,
        d9: 0.1568,
        d10: 0.2726,
      },
      2023,
      { note: note.incomeShareByBand3 },
    ),
    inequality: by.households.inequality.of(0.3596, 2023, { note: note.gini3 }),
    wealth: withRest(
      by.households.wealth.of({ d10: 0.46772 }, 2021),
      estimatedBy(method.wealthDeciles),
    ),
    spend: estimatedBy(method.fillMedian),
    save: estimatedBy(method.fillMedian),
    payTaxes: estimatedBy(method.taxProgressivity),
    savingsLast: estimatedBy(method.savingsMonthsOecd),
    mortgages: by.households.mortgages.of(0.18053, 2024, {
      at: 'IMF Global Debt Database GDD, F3T4_S14_POGDP_PT (household loans and debt securities, % of GDP): all household debt 0.22023 of GDP, times the share of home loans',
      note: 'Loans for homes are 82.0% of what banks lent to households at home (ECB BSI, A22 over A20, U6, 2250), 2026-11',
    }),
    otherDebt: by.households.otherDebt.of(0.039698, 2024, {
      at: 'IMF Global Debt Database GDD, F3T4_S14_POGDP_PT (household loans and debt securities, % of GDP): all household debt 0.22023 of GDP, times one minus the share of home loans',
      note: 'Loans for homes are 82.0% of what banks lent to households at home (ECB BSI, A22 over A20, U6, 2250), 2026-11',
    }),
    loansWithMovingRate: estimatedBy(method.loansMovingRate),
    loansGrew: by.households.loansGrew.of(0.2, 2026, {
      at: 'BSI.M.LT.N.A.A20T.A.I.U2.2250.Z01.A, 2026-10',
    }),
    shortOfMoney: estimatedBy(method.shortOfMoneyLink),
    shortOfMoneyOweHomeLoans: estimatedBy(method.shortOfMoneyLoans),
    shortOfMoneyOweOtherLoans: estimatedBy(method.shortOfMoneyLoans),
    shortOfMoneyIncome: estimatedBy(method.shortOfMoneyLoans),
    shortOfMoneySpending: estimatedBy(method.shortOfMoneyLoans),
    shortOfMoneyOwns: estimatedBy(method.shortOfMoneyLoans),
    becomesShortOfMoney: estimatedBy(method.becomesShortElsewhere),
    cannotPayAMonthOfBasics: by.households.cannotPayAMonthOfBasics.of(0.411, 2025),
    mortgagesUnpaid: by.households.mortgagesUnpaid.of(0.006, 2026),
    eatOutCheaply: estimatedBy(method.eatingOutCheapFill),
    owns: by.households.owns.eurostatHouseholdBalanceSheets.of(1.897, 2023),
    holds: by.households.holds.eurostatHouseholdBalanceSheets.of(
      {
        bonds: 0.005512,
        business_unlisted: 0.16463,
        deposits: 0.18771,
        equity_listed: 0.018023,
        housing: 0.56393,
        pensions: 0.06019,
      },
      2023,
    ),
    rent: by.households.rent.oecdRentsPaid.of(0.0119, 2025),
    rentByIncome: by.households.rentByIncome.of(
      { q1: 0.016, q2: 0.009, q3: 0.003, q4: 0.002, q5: 0.002 },
      2020,
    ),
    homes: table.households.homes.LTU,
    tenantsMove: estimatedBy(method.tenantsMoved),
    runningRents: estimatedBy(method.rentRuleFilled),
    povertyLine: by.households.povertyLine.of(5699, 2025, {
      at: 'PIP pip endpoint, year 2025, fill_gaps, column spl: 21.028 international dollars of 2021 a day',
      note: '21.03 a day in international dollars of 2021. The newest survey is of 2023, and the World Bank carries it on to 2025. What one person lives on, after taxes and help from the state; pay is before tax, and one pay often feeds a family.',
    }),
    belowPovertyLine: by.households.belowPovertyLine.of(0.1494, 2025),
    livesAs: by.households.livesAs.of(
      {
        alone: 0.3973,
        couple_children: 0.309,
        couple: 0.08264,
        parent_alone: 0.1282,
        wider: 0.08291,
      },
      2025,
      {
        at: words(
          'GED_TWAP_HHT_NB, BA:185, ',
          {
            alone: 'HHT_AGGREGATE_O,',
            couple_children: 'HHT_AGGREGATE_K,',
            couple: 'HHT_AGGREGATE_C,',
            parent_alone: 'HHT_AGGREGATE_L,',
            wider: 'HHT_AGGREGATE_E,',
          },
          ' 2025',
        ),
        note: "People aged 25 to 54, at work or not. Handle with care: this edition (BA:185, 2025) stands for 192,149 people, the one of 2010 (BA:2245) for 1,244,306 people. We don't know why",
      },
    ),
    atWorkByHousehold: by.households.atWorkByHousehold.of(
      {
        men: {
          alone: 0.8626,
          couple_children: 0.933,
          couple: 0.8586,
          parent_alone: 0.9714,
          wider: 0.7419,
        },
        women: {
          alone: 0.8554,
          couple_children: 0.8769,
          couple: 0.8632,
          parent_alone: 0.8068,
          wider: 0.8614,
        },
      },
      2025,
      {
        at: words(
          'GED_PEPR_SEX_HHT_CHL_RT, BA:185, ',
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
          ' 2025',
        ),
        note: "Aged 25 to 54. Handle with care: this edition (BA:185, 2025) stands for 192,149 people, the one of 2010 (BA:2245) for 1,244,306 people. We don't know why",
      },
    ),
    otherEarner: estimatedBy(method.otherEarner),
    online: by.households.online.of(0.8916, 2024),
    electricity: by.households.electricity.of(1, 2024),
  },

  homes: {
    tenure: by.homes.tenure.oecdHm13.of(
      {
        other: 0.08136,
        own_mortgage: 0.1226,
        own_outright: 0.7457,
        rent_market: 0.03108,
        rent_reduced: 0.01928,
      },
      2024,
    ),
    regularRises: by.homes.regularRises.of(0, 2023),
    land: by.homes.land.of(0.3397, 2023),
    rentYield: by.homes.rentYield.of(0.04795, 2023),
    tax: by.homes.tax.of(0.0007821, 2023),
    upkeep: by.homes.upkeep.of(0.01139, 2023, {
      at: 'Table 5, CP043, 2023; Eurostat naio_10_cp16, CPA_F bought by L68A and L68B, 2023',
      note: 'People living in the homes 0.82%, owners 0.32%. Land is all land of households, so a little farmland and garden is in it.',
    }),
    taxOfGdp: by.homes.taxOfGdp.of(0.0006354, 2025),
    sold: by.homes.sold.of(0.03218, 2025, {
      at: 'prc_hpi_hsna, all homes, number, 2025 (46260), over cens_21dwop_r3, conventional dwellings, 2021 (1437680)',
    }),
    loanYears: estimatedBy(method.homeLendingMedian),
    loansWithMovingRate: by.homes.loansWithMovingRate.of(0.9544, 2026, {
      at: 'RAI.M.LT.SVLHPHH.EUR.MIR.Z, mean of 2025-11 to 2026-10',
      note: 'New loans of the last twelve months, from 94.1 to 96.8% by month. Older loans can differ',
    }),
  },

  baskets: {
    spending: table.baskets.spending.LTU,
    byIndustry: table.baskets.byIndustry.LTU,
    incomeFrom: estimatedBy(method.fillMedian),
  },

  // Crime

  crime: {
    murders: by.crime.murders.of(2.628, 2023),
    thefts: by.crime.thefts.of(445.1, 2024),
    police: by.crime.police.of(262.3, 2023),
  },
});
