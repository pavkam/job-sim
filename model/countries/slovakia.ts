import { countryModel } from '../kit/country';
import { estimatedBy, withRest } from '../kit/estimate';
import { joined, measured, months, words } from '../kit/number';
import * as method from '../methods';
import * as note from '../notes';
import * as by from '../series';
import * as from from '../sources';
import * as table from '../tables';
import { normalTaxation } from '../taxation/normal';
import { euro } from '../money/euro';

export const slovakia = countryModel({
  name: 'Slovakia',
  code: 'SVK',
  region: 'Europe and Central Asia',
  incomeLevel: 'High income',

  // Who lives there

  population: {
    size: by.population.size.of(5_414_429, 2025),
    ages: by.population.ages.of(
      { '0_14': 0.1557007358, '15_64': 0.6539362225, '65_plus': 0.1903630417 },
      2025,
    ),
    yearsOfLife: by.population.yearsOfLife.of(78.371, 2024),
    middleAgeOfAdults: by.population.middleAgeOfAdults.of(49.4, 2026),
    yearsLeftAtMiddleAge: by.population.yearsLeftAtMiddleAge.of(31.2, 2026, {
      note: 'At the age of 49.4, if people of each age go on dying as often as now',
    }),
    deathsOfWorkingAge: estimatedBy(method.workingAgeDeathsFromAdultMortality),
    suicides: by.population.suicides.of(9.91, 2021),
    beliefs: by.population.beliefs.of(
      { other: 0.095, christian: 0.667, unaffiliated: 0.238 },
      2021,
      {
        at: 'The World Factbook, edition of January 2026, europe/lo, People and Society: Religions',
        note: 'The Factbook lists: Roman Catholic 55.8%, Evangelical Church of the Augsburg Confession 5.3%, Greek Catholic 4%, Reformed Christian 1.6%, other 3%, none 23.8%, unspecified 6.5% (2021 est.). We add up the groups it names into seven.',
      },
    ),
    cameFrom: table.population.cameFrom.SVK,
    netMigration: by.population.netMigration.of(0.00162, 2024),
  },

  // Work and pay

  work: {
    force: by.work.force.of(2_807_338, 2025),
    employed: by.work.employed.of(2_655_742, 2025),
    unemployed: by.work.unemployed.of(0.054, 2025),
    outForAYear: by.work.outForAYear.of(0.634211, 2025, {
      at: 'UNE_TUNE_SEX_AGE_DUR_NB_A; sex=SEX_T; DUR_AGGREGATE_MGE12 / the sum of all durations given; survey BA:398',
    }),
    findWorkInAMonth: by.work.findWorkInAMonth.of(0.0221, 2026, {
      at: 'Eurostat lfsi_long_q, wstatus=UNE_EMP, unit=PC_UNE, s_adj=SA, sex=T, mean of last 4 quarters (quarterly 6.5%)',
    }),
    placeStaysEmpty: by.work.placeStaysEmpty.of(1.21, 2026, {
      note: '0.611 months in 2017, the shortest year, and 2.19 in 2024, the longest. Open places in all kinds of business.',
    }),
    takePart: by.work.takePart.of(0.60733, 2025),
    forTheState: by.work.forTheState.workSurveys.of(0.299559, 2024, {
      at: 'EMP_TEMP_SEX_AGE_INS_NB_A; sex=SEX_T; survey BA:398',
    }),
    selfEmployed: by.work.selfEmployed.of(0.154132, 2025),
    informal: by.work.informal.of(0.06247, 2025, {
      at: 'EMP_NIFL_SEX_RT_A; sex=SEX_T; survey BB:560',
    }),
    informalOutsideFarms: by.work.informalOutsideFarms.of(0.06238, 2025, {
      at: 'SDG_0831_SEX_ECO_RT_A; sex=SEX_T; classif1=ECO_SECTOR_NAG; survey BB:560',
    }),
    averagePay: by.work.averagePay.of(29953.74, 2025, {
      at: 'EAR_EMTA_SEX_ECO_CUR_NB_A; ECO_SECTOR_TOTAL; CUR_TYPE_USD; survey BB:560 (monthly average of employees times 12)',
    }),
    readyForAi: by.work.readyForAi.of(0.592, 2023),
    groups: estimatedBy(method.groupSplitOwn),
    payOfGroups: estimatedBy(method.payByGroup),
    worry: by.work.worry.of(0.316, 2026),
    payMedian: by.work.payMedian.of(0.9093, 2025, {
      at: 'EAR_EMTM_SEX_NB_A / EAR_EMTA_SEX_NB_A; SEX_T; survey BB:560',
    }),
    bestPaidTenthFrom: estimatedBy(method.payTopTenth),
    paySpreadWithin: estimatedBy(method.paySpreadWithin),
    payOfTenths: by.work.payOfTenths.of(
      {
        d1: 0.03149,
        d2: 0.06276,
        d3: 0.07425,
        d4: 0.08368,
        d5: 0.09144,
        d6: 0.09914,
        d7: 0.1067,
        d8: 0.1164,
        d9: 0.1291,
        d10: 0.205,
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
    lowestPay: by.work.lowestPay.oecdMinimumWage.of(0.515, 2025),
    fullTimeHours: by.work.fullTimeHours.of(1.023, 2025, {
      at: 'lfsa_ewhuis, SK, 2025, employees, all occupations: full-time 39.7 over all 38.8 hours',
    }),
    agreementsCover: by.work.agreementsCover.oecdAgreements.of(0.28, 2024),
    workplaces: by.work.workplaces.eurostatCompanySize.of(
      { large: 0.4025, middle: 0.1336, small: 0.4639 },
      2024,
      {
        at: 'sbs_sc_ovw, EMP_NR, B-S_X_O_S94, SK, 2024',
        note: 'Everyone who works in a company, by the size of the whole company. Without farms and the state. The comparison survey BA:398 (2020) counts workplaces. Workers by the size of their workplace, outside farming and government. A branch of a large company can be small. We exclude 398,969 with unknown size. The shares cover 1,390,647 with a known size. ILO flags 1 in mining and utilities as unreliable (U).',
      },
    ),
    payWhereTheyCameFrom: estimatedBy(method.migrantsHome),
    workWhereTheyCameFrom: estimatedBy(method.migrantsHome),
    yearsInTheJob: by.work.yearsInTheJob.of(10.89, 2025),
  },

  jobs: {
    workers: withRest(
      by.jobs.workers.of({ primary_teach: 0.012303 }, 2024, {
        at: 'SE.PRM.TCHR 2024 + SE.PRE.TCHR 2018 Teachers in primary and pre-primary education (number, World Bank WDI from UNESCO)',
        note: 'The newest count of each, from two different years: 18,530 primary teachers in 2024 and 14,144 pre-primary teachers in 2018, divided by all workers. The year of this record is the newer one. Teaching assistants and private-school teachers are counted differently between countries.',
      }),
      estimatedBy(
        method.occupationSplitOwn,
        method.detailPublishedLowered,
        method.detailPublishedNurses,
        method.detailSplitUs,
      ),
    ),
    pay: withRest(
      by.jobs.pay.of({ doctors: 2.91, nurses: 1.34 }, 2024, {
        at: words('OECD DF_REMUN, factor of average annual wage, employees: ', {
          doctors: 'specialists',
          nurses: 'hospital nurses',
        }),
      }),
      estimatedBy(method.payByOccupationUsSpread),
    ),
    hours: withRest(table.jobs.hours.SVK, estimatedBy(method.hoursOfGroup)),
    trainingByLaw: joined(
      by.jobs.trainingByLaw.euRegulatedProfessions.of(
        { elec_trades: 0, teachers: 4, lawyers: 4, primary_teach: 4 },
        2026,
        {
          at: words(
            'Search by profession: ',
            {
              elec_trades: 'Electrician / Senior electrician / Specialised electrician;',
              teachers: 'Primary school teacher; Secondary school teacher;',
              lawyers: 'Lawyer/Barrister/Solicitor;',
              primary_teach: 'Primary school teacher;',
            },
            ' column Qualification level',
          ),
          note: {
            elec_trades:
              'A few countries close only some work of electricians, such as signing off a new installation',
            teachers:
              'The shorter of the two ways in. Teachers at universities are not in the list',
            lawyers: '',
            primary_teach:
              'Teachers of the early years are listed apart. Nine countries let them begin with less',
          },
        },
      ),
      by.jobs.trainingByLaw.euDirective200536.of({ doctors: 5, nurses: 3 }, 2026),
    ),
    byIsco: by.jobs.byIsco.of(
      {
        '1': 150_101,
        '2': 516_768,
        '3': 430_432,
        '4': 263_675,
        '5': 451_599,
        '7': 353_038,
        '8': 302_973,
        '96': 187_156,
      },
      2025,
    ),
    stateByIsic: table.jobs.stateByIsic.SVK,
    byIsic: table.jobs.byIsic.SVK,
    payShare: estimatedBy(method.payShareByGroup),
    gdpShare: estimatedBy(method.gdpShareByGroup),
    spendingShare: estimatedBy(method.consumptionShareByGroup),
    investmentShare: estimatedBy(method.investmentShareByGroup),
    incomeFrom: estimatedBy(method.incomeSourceByGroup),
  },

  // Who loses a job, and who leaves work

  jobLoss: {
    benefit: by.jobLoss.benefit.of(0.66, 2025),
    benefitMonths: by.jobLoss.benefitMonths.of(6, 2025),
    benefitReaches: by.jobLoss.benefitReaches.of(0.198, 2022, { note: '' }),
    assistance: by.jobLoss.assistance.of(0.15, 2025),
    assistanceReaches: estimatedBy(method.assistanceCoverage),
    haveARight: estimatedBy(method.benefitRightAfterJobLoss),
    benefitSteps: by.jobLoss.benefitSteps.of({ m1: 0.66, m7: 0 }, 2025),
    notice: by.jobLoss.notice.of({ y1: 2, y5: 3, y10: 3 }, 2019, {
      at: words(
        'Panel 2003-2019, EW2020, Slovak Republic, Notice period for redundancy dismissal, ',
        {
          y1: '1 year of tenure: 8.67',
          y5: '5 years of tenure: 13',
          y10: '10 years of tenure: 13',
        },
        ' weeks',
      ),
    }),
    severance: by.jobLoss.severance.of({ y1: 0, y5: 2, y10: 3 }, 2019, {
      at: words(
        'Panel 2003-2019, EW2020, Slovak Republic, Severance pay for redundancy dismissal, ',
        { y1: '1 year of tenure: 0', y5: '5 years of tenure: 8.67', y10: '10 years of tenure: 13' },
        ' weeks',
      ),
    }),
    temporary: by.jobLoss.temporary.eurostatTemporary.of(0.0421, 2025, {
      at: 'lfsa_etgais / lfsa_eegais, 2025, 15 to 74 years: 92.8 of 2206.7 thousand',
    }),
    temporaryByGroup: estimatedBy(method.temporaryByGroup),
    temporaryLasts: by.jobLoss.temporaryLasts.of(8.82, 2025, {
      at: 'lfsa_etgadc, SK, 2025, 15 to 64 years, both sexes; 93% of them said how long',
    }),
    shortTimeMonths: measured(
      months(0),
      from.lawSvk.at(
        '"v čase trvania vonkajšieho faktora"',
        2026,
        'The law pays only for trouble from outside, such as a disaster, and not for fewer customers',
      ),
    ),
  },

  leavingWork: {
    pensionAge: by.leavingWork.pensionAge.of(63.2, 2024, {
      note: 'The current age at which someone who began work at 22 gets a full pension: men 63.2, women 63.2',
    }),
    pension: by.leavingWork.pension.of(0.58, 2024),
    pensionReaches: by.leavingWork.pensionReaches.of(1, 2021),
    disabilityReaches: by.leavingWork.disabilityReaches.of(1, 2021),
    retireEarly: estimatedBy(method.earlyExitAgeMix),
    retireEarlyYears: estimatedBy(method.earlyExitYears),
    leaveIll: estimatedBy(method.earlyExitAgeMix),
    leaveIllYears: estimatedBy(method.earlyExitYears),
  },

  // The state

  state: {
    income: by.state.income.oecdTaxes.of(0.381519, 2025, {
      at: 'OECD Global Revenue Statistics (DF_RSGLOBAL), sector S13, 2024, 35.83% of GDP; over IMF WoRLD revenue G1 2024 (40.85% of GDP): 87.7% of the state income; times the state income of the WEO, 43.49% of GDP (2025)',
    }),
    spends: by.state.spends.imfOutlook.of(0.47945476, 2025),
    onWelfare: by.state.onWelfare.of(0.184045, 2024),
    onUnemployment: by.state.onUnemployment.imfStateBooks.of(0.00391759, 2024),
    onHealth: by.state.onHealth.of(0.0580455589, 2023),
    onPolice: by.state.onPolice.of(0.00936302, 2024),
    onPrisons: by.state.onPrisons.of(0.00215687, 2024),
    balance: by.state.balance.imfOutlook.of(-0.0445061, 2025),
    debt: by.state.debt.imfOutlook.of(0.61392439, 2025),
    debtHeldAbroad: by.state.debtHeldAbroad.wbQpsd.of(0.592999, 2026),
    interestPaid: by.state.interestPaid.worldBank.of(0.023119, 2024, {
      note: "Interest paid by the central government, 1.4% of GDP over all gross debt. Taken because it is higher than the IMF's bill after interest received (1.81% in 2025), which hides what debt costs where the state earns interest itself. What regions and towns pay is not in it",
    }),
    yearsUntilRepaid: by.state.yearsUntilRepaid.of(8.6, 2026, {
      at: 'IMF Fiscal Monitor April 2026, Methodological and Statistical Appendix, Table A23, Average Term to Maturity, 2026 (years), Slovak Republic',
      note: note.debtMaturity,
    }),
    dueWithinYear: by.state.dueWithinYear.of(0.064725, 2025, {
      at: '2025 Q4, ECB GD.TS, provisional (P). Consolidated general government debt at face value, all original terms. Original and longer debt with at most a year left, as a share of the total.',
    }),
    rateOnNewDebt: by.state.rateOnNewDebt.of(0.0343081, 2025),
    trusted: by.state.trusted.of(0.315, 2023),
    assetsAbroad: by.state.assetsAbroad.of(0.0522, 2025, {
      note: 'End of 2025. loans and deposits 8.1, bonds 0.0, shares 0.0 billion dollars. A fund that the country counts outside the state is not in it, nor are the reserves of the central bank.',
    }),
    stateOwesTo: by.state.stateOwesTo.eurostatGov10ddGgd.of(
      { abroad: 0.5981, banks: 0.1856, central_bank: 0.1792, funds: 0.02386, others: 0.01327 },
      2025,
      {
        at: 'gov_10dd_ggd, GD, S13, TOTAL, MIO_NAC, SK, 2025, sector2 S2, S121, S122_S123, S124-S129 over S1_S2',
      },
    ),
    invests: by.state.invests.oecdGovernmentAccounts.of(0.04553, 2025),
    stateOwesIn: by.state.stateOwesIn.eurostatDebtCurrency.of({ EUR: 0.99999, USD: 0 }, 2025, {
      at: 'gov_10dd_dcur, S13, GD, SK, 2025, currency of issue NAC, FOR, EUR, USD',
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
        other: 0.00432719,
        consumption: 0.121866,
        income: 0.0397293,
        profit: 0.0423344,
        property: 0.00518369,
        social: 0.166896,
        trade: 0.00118142,
      },
      2025,
      {
        at: words(
          'OECD Global Revenue Statistics (DF_RSGLOBAL), sector S13, 2024, 35.83% of GDP; this kind is ',
          {
            other: '1.1%',
            consumption: '31.9%',
            income: '10.4%',
            profit: '11.1%',
            property: '1.4%',
            social: '43.7%',
            trade: '0.3%',
          },
          ' of the taxes, applied to tax_revenue',
        ),
        note: {
          other:
            'Income tax without a known payer: 529.2 million EUR in 2024 for the whole state, published by the OECD under heading 1300. That is 1.13% of all taxes, by our calculation. Nobody says whether people or companies paid it, so it stays here',
          rest: '',
        },
      },
    ),
  }),

  taxLaw: {
    fullTimePay: estimatedBy(method.taxAveragePay),
    incomeTaxFrom: estimatedBy(method.taxStepsLaw),
    incomeTaxTakes: estimatedBy(method.taxStepsLaw),
    workerPaysFrom: estimatedBy(method.taxStepsPaid),
    workerPays: estimatedBy(method.taxStepsPaid),
    companyPaysFrom: estimatedBy(method.taxStepsPaid),
    companyPays: estimatedBy(method.taxStepsPaid),
  },

  // Money and banks

  currency: euro,

  money: {
    arrangement: by.money.arrangement.of({ free: 1 }, 2026, {
      at: 'Appendix II.9, pp. 19-23: Slovak Rep., row "Free floating", column "Other", EMU',
    }),
    inflationThisYear: by.money.inflationThisYear.of(0.03644, 2026),
    targetSince: by.money.targetSince.of(2009, 2009),
    aim: by.money.aim.ecbFx.of({ market: 1 }, 2026),
    heldDown: by.money.heldDown.ecbInterventions.of({ no: 1 }, 2022),
  },

  banks: {
    paysSavers: estimatedBy(method.bankSavingsEuro),
    paysSaversFollowsTheRate: estimatedBy(method.bankSavingsFollow),
    paysTimeSavers: by.banks.paysTimeSavers.ecbMirSavings.of(0.0218, 2026, {
      at: 'MIR.M.SK.B.L22.A.R.A.2240 and 2250.EUR.O, weighted by BSI.M.SK.N.A.L22.A.1.U2, 2026-10',
    }),
    paysTimeSaversFollowsTheRate: estimatedBy(method.bankSavingsFollow),
    moneyKeptForTime: by.banks.moneyKeptForTime.of(0.292, 2025, {
      note: 'Of companies’ money 29%, of people’s 29%',
    }),
    capital: by.banks.capital.of(0.0746, 2025),
    capitalForRisk: by.banks.capitalForRisk.of(0.1967, 2020),
    badLoans: by.banks.badLoans.of(0.01950304743, 2025),
    officeLoans: estimatedBy(method.officeLoansEba),
    officesEmpty: estimatedBy(method.officeVacancyNatural),
    countryOwesBanksAbroad: by.banks.countryOwesBanksAbroad.of(19_640_000_000, 2025, {
      at: 'WS_LBS_D_PUB, 2025-Q4, stocks, claims, loans and deposits (G), all reporting countries (5A), counterparty SK',
    }),
    loansInForeignMoney: by.banks.loansInForeignMoney.of(
      { companies: 0.004479, households: 0.00007497 },
      2026,
      {
        at: {
          companies:
            'BSI.M.SK.N.A.A20.A.1.U6.2240.Z06.E / BSI.M.SK.N.A.A20.A.1.U6.2240.Z01.E, 2026-11',
          households:
            'BSI.M.SK.N.A.A20.A.1.U6.2250.Z06.E / BSI.M.SK.N.A.A20.A.1.U6.2250.Z01.E, 2026-11',
        },
      },
    ),
    countryOwesAbroadWithinAYear: by.banks.countryOwesAbroadWithinAYear.wbQeds.of(0.3338, 2025),
  },

  // Trade, and what is owned abroad

  abroad: {
    inWhatHouseholdsBuy: by.abroad.inWhatHouseholdsBuy.figaro.of(0.4462, 2024, {
      at: 'FIGARO naio_10_fcp_ii4, 2024, c_dest SK, column P3_S14 (households), with the imports of every industry for the content of home-made products',
      note: 'Of what households buy, 29.6% is imported as it is or bought abroad and 15.0% is the imported part of things made at home. At basic prices, without taxes on products.',
    }),
    fuel: by.abroad.fuel.of(-0.0282, 2025, {
      note: 'Exports of fuel 2.9% of GDP, imports 5.8%. Positive: the country loses when the price falls.',
    }),
    metals: by.abroad.metals.of(-0.0057, 2025, {
      note: 'Exports of ores and metals 1.4% of GDP, imports 2.0%. Positive: the country loses when the price falls.',
    }),
    food: by.abroad.food.of(-0.0196, 2025, {
      note: 'Exports of food 3.8% of GDP, imports 5.8%. Positive: the country loses when the price falls.',
    }),
    visitorsSpend: by.abroad.visitorsSpend.of(0.0119358, 2025),
    travellersSpend: by.abroad.travellersSpend.of(0.0186109, 2025),
    sentHome: by.abroad.sentHome.of(0.0206838, 2025),
    sentAway: by.abroad.sentAway.of(0.00474175, 2025),
    exportsBilledIn: by.abroad.exportsBilledIn.of(
      { other: 0.05115, EUR: 0.9044, USD: 0.0444 },
      2023,
      { note: note.exportsBilledIn3 },
    ),
    importsBilledIn: by.abroad.importsBilledIn.of(
      { other: 0.02071, EUR: 0.9191, USD: 0.06018 },
      2023,
      { note: note.importsBilledIn3 },
    ),
    soldAtWorldPrice: by.abroad.soldAtWorldPrice.of(
      { food: 0.0445, fuel: 0.0355, metals: 0.016 },
      2025,
    ),
    boughtAtWorldPrice: by.abroad.boughtAtWorldPrice.of(
      { food: 0.0665, fuel: 0.0755, metals: 0.0246 },
      2025,
    ),
    countryOwnsAbroad: by.abroad.countryOwnsAbroad.imfIipKinds.of(
      {
        all: 1.006,
        bonds: 0.2677,
        derivatives: 0.007473,
        direct: 0.1686,
        loans: 0.1899,
        reserves: 0.1172,
        shares: 0.2555,
      },
      2025,
    ),
    countryOwesAbroad: by.abroad.countryOwesAbroad.of(
      {
        all: 1.543,
        bonds: 0.4298,
        derivatives: 0.01236,
        direct: 0.6196,
        loans: 0.479,
        shares: 0.002304,
      },
      2025,
    ),
    earns: by.abroad.earns.of(
      {
        all: 0.01375,
        bonds: 0.004476,
        direct: 0.00605,
        loans: 0.00189,
        reserves: 0.0006402,
        shares: 0.000688,
      },
      2025,
    ),
    pays: by.abroad.pays.of(
      { all: 0.06581, bonds: 0.01061, direct: 0.04433, loans: 0.01087, shares: 0 },
      2025,
    ),
    rateOfOtherBanks: estimatedBy(method.policyRateAbroad),
    sellsMachines: by.abroad.sellsMachines.of(0.002764, 2023, {
      at: 'naio_10_fcp_ii4; c_orig=SK; all c_dest but its own; ind_ava=J62_63+C26+C28; all ind_use; 2023',
    }),
    countryOwnsAbroadIn: estimatedBy(method.currencySharesFilled),
    countryOwesAbroadIn: estimatedBy(method.currencySharesFilled),
    agreements: table.abroad.agreements.SVK,
  },

  links: {
    sellsTo: table.links.sellsTo.SVK,
    holdsBondsOf: table.links.holdsBondsOf.SVK,
    holdsSharesOf: joined(
      by.links.holdsSharesOf.imfHoldings.of({ other: 825_700_000 }, 2025, {
        at: 'Sum of 217 smaller pairs of the same source',
        note: 'All partners each below 0.1% of the GDP of SVK, 217 of them, added up.',
      }),
      by.links.holdsSharesOf.imfHoldingsMeasured.of(
        {
          AUT: 1_488_000_000,
          BEL: 311_700_000,
          CZE: 2_489_000_000,
          DEU: 426_400_000,
          FRA: 1_521_000_000,
          IRL: 21_440_000_000,
          LUX: 7_858_000_000,
          MLT: 362_500_000,
          USA: 2_735_000_000,
        },
        2025,
        {
          note: words('Shares of companies and funds of ', {
            AUT: 'AUT held by residents of SVK as portfolio (stakes under 10%), end of 2025.',
            BEL: 'BEL held by residents of SVK as portfolio (stakes under 10%), end of 2025. Many of the companies and funds of BEL only pass the money on to other countries.',
            CZE: 'CZE held by residents of SVK as portfolio (stakes under 10%), end of 2025.',
            DEU: 'DEU held by residents of SVK as portfolio (stakes under 10%), end of 2025.',
            FRA: 'FRA held by residents of SVK as portfolio (stakes under 10%), end of 2025.',
            IRL: 'IRL held by residents of SVK as portfolio (stakes under 10%), end of 2025. Many of the companies and funds of IRL only pass the money on to other countries.',
            LUX: 'LUX held by residents of SVK as portfolio (stakes under 10%), end of 2025. Many of the companies and funds of LUX only pass the money on to other countries.',
            MLT: 'MLT held by residents of SVK as portfolio (stakes under 10%), end of 2025. Many of the companies and funds of MLT only pass the money on to other countries.',
            USA: 'USA held by residents of SVK as portfolio (stakes under 10%), end of 2025.',
          }),
        },
      ),
    ),
    ownsCompaniesIn: joined(
      by.links.ownsCompaniesIn.imfDip.of({ other: 1_104_000_000 }, 2025, {
        note: 'All pairs come to 6.2 billion dollars, and the total of direct investment abroad in the record by kind to 26.1 billion dollars (2025), a difference of -19.8 billion dollars. Two things make that total larger: it leaves in the loans that companies abroad gave to their owners here, which this table takes off, and some countries value companies there at market prices and here by the books, as the USA does.',
      }),
      by.links.ownsCompaniesIn.imfDipMeasured.of(
        {
          AUT: 212_500_000,
          CZE: 3_526_000_000,
          DEU: 233_200_000,
          GBR: 174_400_000,
          HUN: 200_500_000,
          ISR: 304_500_000,
          POL: 335_500_000,
          SVN: 157_600_000,
        },
        2025,
        { at: 'IMF DIP, SVK, reported, OTWD_D_NETAL_FALL_ALL, counterpart {cell}, 2025', note: '' },
      ),
    ),
    profitsControlledFrom: table.links.profitsControlledFrom.SVK,
  },

  // What the country makes

  economy: {
    gdp: by.economy.gdp.worldBank.of(154_530_066_500, 2025),
    gdpAtHomePrices: by.economy.gdpAtHomePrices.of(266_948_107_300, 2025),
    growth: by.economy.growth.of(0.008074186901, 2025),
    usualGrowth: by.economy.usualGrowth.of(0.0219, 2031, {
      note: 'Middle of the last three years of the forecast: 2.5, 2.2, 1.8%',
    }),
    usualRiseOfPrices: by.economy.usualRiseOfPrices.of(0.02031, 2031, {
      note: 'Middle of the last three years of the forecast: 2.4, 2.0, 2.0%',
    }),
    inflation: by.economy.inflation.of(0.04000428235, 2025),
    inflationExpected: by.economy.inflationExpected.of(0.0272432, 2031, {
      note: 'Yearly projections: 2026 3.6%, 2027 3.5%, 2028 2.9%, 2029 2.3%, 2030 2.0%, 2031 2.0%',
    }),
    inflationByYear: joined(
      by.economy.inflationByYear.of({ '2026': 0.036436 }, 2026, {
        note: note.inflationExpectedByYear,
      }),
      by.economy.inflationByYear.of({ '2027': 0.035158 }, 2027),
      by.economy.inflationByYear.of({ '2028': 0.028759 }, 2028),
      by.economy.inflationByYear.of({ '2029': 0.023303 }, 2029),
      by.economy.inflationByYear.of({ '2030': 0.019994 }, 2030),
      by.economy.inflationByYear.of({ '2031': 0.019942 }, 2031),
    ),
    householdsBuy: by.economy.householdsBuy.worldBank.of(0.5866405953, 2025),
    investment: by.economy.investment.worldBank.of(0.2053151494, 2025),
    stateBuys: by.economy.stateBuys.worldBank.of(0.2140541426, 2025),
    exports: by.economy.exports.worldBank.of(0.8509462941, 2025),
    imports: by.economy.imports.worldBank.of(0.8524786699, 2025),
    goesToWorkers: by.economy.goesToWorkers.of(0.53788, 2025, { note: note.labourShare }),
    capitalPerGdp: by.economy.capitalPerGdp.of(4.9376, 2023),
    wearOfCapital: by.economy.wearOfCapital.of(0.0487, 2023),
    wearsOutWithoutHomes: by.economy.wearsOutWithoutHomes.of(0.14, 2024, {
      note: 'Everything that wears out is 16.4% of GDP, homes 2.4%',
    }),
    homes: by.economy.homes.of(1.2682, 2024),
    wearOfHomes: by.economy.wearOfHomes.of(0.0191, 2024),
    resourceRents: by.economy.resourceRents.of(0.0023, 2021),
    slumpsLast: estimatedBy(method.slumpMonths),
    miningIsFuel: by.economy.miningIsFuel.of(0.273, 2024),
    miningIsTheStates: estimatedBy(method.miningStateShareFill),
  },

  industries: {
    valueAdded: withRest(
      table.industries.valueAdded.SVK,
      estimatedBy(method.sectorSplit, method.lawFirms),
    ),
    paysEmployees: table.industries.paysEmployees.SVK,
    workForThemselves: withRest(
      table.industries.workForThemselves.SVK,
      estimatedBy(method.kindPayGroup),
    ),
    peopleInLarge: table.industries.peopleInLarge.SVK,
    salesOfLarge: table.industries.salesOfLarge.SVK,
    workers: estimatedBy(method.sectorSplitOwn),
    buysFrom: table.industries.buysFrom.SVK,
    soldToHouseholds: table.industries.soldToHouseholds.SVK,
    soldToTheState: table.industries.soldToTheState.SVK,
    childCareByState: estimatedBy(method.childCareEurope),
    soldAsInvestment: table.industries.soldAsInvestment.SVK,
    soldAbroad: table.industries.soldAbroad.SVK,
    groups: estimatedBy(method.groupBySector),
    buildsFor: withRest(
      by.industries.buildsFor.of({ business: 0.464, state: 0.16 }, 2023),
      estimatedBy(method.constructionShareSplit),
    ),
    capital: table.industries.capital.SVK,
    householdsBuy: table.industries.householdsBuy.SVK,
    householdsBuyAbroad: table.industries.householdsBuyAbroad.SVK,
  },

  companies: {
    debt: by.companies.debt.of(0.4494, 2024),
    bankLoans: by.companies.bankLoans.of(0.182, 2025, {
      at: 'ECB BSI.M.SK.N.A.A20.A.1.U2.2240.Z01.E, loans to companies by banks, December 2025, over GDP (Eurostat nama_10_gdp, B1GQ, CP_MEUR)',
    }),
    loansFromMonetaryInstitutions: by.companies.loansFromMonetaryInstitutions.of(
      0.37997433453953294,
      2024,
      {
        at: 'Eurostat, SVK, 2024 Q4. Non-consolidated S11, nasq_10_f_bs and nasq_10_f_cp, million euros. Loans 57716.6 and bonds 2831.7. Local monetary institutions lent 23006.8 in loans. Their holdings of bonds stay with other lenders.',
      },
    ),
    borrowingFromAbroad: by.companies.borrowingFromAbroad.of(0.30064262745609704, 2024, {
      at: 'Eurostat, SVK, 2024 Q4. Non-consolidated S11, nasq_10_f_bs and nasq_10_f_cp, million euros. Loans 57716.6 and bonds 2831.7. Deduct loans of 41508.5 and bonds of 836.4 held here from the combined total.',
    }),
    bankLoansOfSmall: by.companies.bankLoansOfSmall.of(0.8, 2025),
    loanRate: by.companies.loanRate.ecbMirCompanies.of(0.0431, 2025, {
      at: 'ECB MIR.M.SK.B.A2I.AM.R.A.2240.EUR.N, cost of borrowing for corporations, new business, mean of 12 months of 2025',
    }),
    cash: by.companies.cash.eurostatFinAccounts.of(0.1688, 2024),
    profitsOwnedAbroad: by.companies.profitsOwnedAbroad.of(0.1055, 2023, {
      at: 'IMF BOP, debit: D_F5_D4S (direct investment income on equity, with reinvested earnings) + P_F5_D4S (portfolio equity income) when reported for every year, 2021, 2022, 2023, 0.0487 of GDP (World Bank NY.GDP.MKTP.CD); over GDP times one minus the labour share (0.4621 of GDP)',
      note: 'All income above pay, as the engine counts profits, includes the self-employed and owner-occupied homes. Over the operating surplus of corporations alone (Eurostat nasa_10_nf_tr B2A3G S11+S12, 0.2498 of GDP) it would be 0.1951.',
    }),
    profitsFromAbroad: by.companies.profitsFromAbroad.of(0.0061, 2023),
    machinesFromAbroad: by.companies.machinesFromAbroad.of(0.654, 2023, {
      at: 'naio_10_fcp_ii4; c_dest=SK; ind_ava=J62_63+C26+C28; all ind_use; 2023',
      note: 'Imported over all use of software and computer services, computers and electronics, and machinery (J62_63 0.17, C26 0.90, C28 0.91)',
    }),
    pricePerProfit: estimatedBy(method.fillMedian),
    safeReturn: estimatedBy(method.safeReturn),
    ownersAskForRisk: by.companies.ownersAskForRisk.of(0.0578, 2026),
    lendersAskForRisk: estimatedBy(method.lendersAskRisk),
    lostToCrime: estimatedBy(method.businessCrimeScaled),
    theftInsured: estimatedBy(method.insuredTheftScaled),
    capital: by.companies.capital.eurostatNfaIndustry.of(2.1922, 2023),
    borrowed: by.companies.borrowed.of(0.454, 2025),
    profitTax: by.companies.profitTax.of(0.24, 2026),
    newCapitalTax: by.companies.newCapitalTax.of(0.14868, 2025),
    businessesClose: table.companies.businessesClose.SVK,
    businessesOpen: table.companies.businessesOpen.SVK,
    businessesLeftAfter1: table.companies.businessesLeftAfter1.SVK,
    businessesLeftAfter3: table.companies.businessesLeftAfter3.SVK,
    businessesLeftAfter5: table.companies.businessesLeftAfter5.SVK,
    employersClose: table.companies.employersClose.SVK,
    employersCloseBySize: withRest(
      by.companies.employersCloseBySize.of(
        { '1_4': 0.1138, '5_9': 0.02159, '10_plus': 0.01306, all: 0.09134 },
        2023,
      ),
      estimatedBy(method.largeClosingElsewhere),
    ),
    staffInClosingBySize: withRest(
      by.companies.staffInClosingBySize.of(
        { '1_4': 0.09072, '5_9': 0.02115, '10_plus': 0.00691, all: 0.02132 },
        2023,
      ),
      estimatedBy(method.largeClosingElsewhere),
    ),
    employersOpen: table.companies.employersOpen.SVK,
    employersLeftAfter1: table.companies.employersLeftAfter1.SVK,
    employersLeftAfter3: table.companies.employersLeftAfter3.SVK,
    employersLeftAfter5: table.companies.employersLeftAfter5.SVK,
    peoplePerPlace: table.companies.peoplePerPlace.SVK,
  },

  farms: {
    capitalPerWorker: estimatedBy(method.farmCapital),
    workers: by.farms.workers.of({ alone: 0.1702, employees: 0.791, employers: 0.0387 }, 2024, {
      at: 'EMP_TEMP_SEX_STE_ECO_NB, BA:398, ECO_AGGREGATE_AGR, 2024',
      note: note.farmWorkersByStatus5,
    }),
    familiesMake: by.farms.familiesMake.of(0.1649, 2023, {
      at: 'ef_m_farmleg, standard output in euro, legal form, SK, 2023',
    }),
  },

  // Households and homes

  households: {
    income: by.households.income.of(
      {
        d1: 0.0326,
        d2: 0.0579,
        d3: 0.071,
        d4: 0.0819,
        d5: 0.0911,
        d6: 0.1015,
        d7: 0.1119,
        d8: 0.1237,
        d9: 0.1404,
        d10: 0.1879,
      },
      2023,
      { note: note.incomeShareByBand3 },
    ),
    inequality: by.households.inequality.of(0.2382, 2023, { note: note.gini3 }),
    wealth: withRest(
      by.households.wealth.of({ d10: 0.32597 }, 2021),
      estimatedBy(method.wealthDeciles),
    ),
    spend: estimatedBy(method.fillMedian),
    save: estimatedBy(method.fillMedian),
    payTaxes: estimatedBy(method.taxProgressivity),
    savingsLast: estimatedBy(method.savingsMonthsOecd),
    mortgages: by.households.mortgages.of(0.32707, 2024, {
      at: 'IMF Global Debt Database GDD, F3T4_S14_POGDP_PT (household loans and debt securities, % of GDP): all household debt 0.43399 of GDP, times the share of home loans',
      note: 'Loans for homes are 75.4% of what banks lent to households at home (ECB BSI, A22 over A20, U6, 2250), 2026-11',
    }),
    otherDebt: by.households.otherDebt.of(0.10692, 2024, {
      at: 'IMF Global Debt Database GDD, F3T4_S14_POGDP_PT (household loans and debt securities, % of GDP): all household debt 0.43399 of GDP, times one minus the share of home loans',
      note: 'Loans for homes are 75.4% of what banks lent to households at home (ECB BSI, A22 over A20, U6, 2250), 2026-11',
    }),
    loansWithMovingRate: estimatedBy(method.loansFollowByYears),
    loansGrew: by.households.loansGrew.of(0.0825, 2026, {
      at: 'BSI.M.SK.N.A.A20T.A.I.U2.2250.Z01.A, 2026-10',
    }),
    shortOfMoney: estimatedBy(method.shortOfMoneyLink),
    shortOfMoneyOweHomeLoans: estimatedBy(method.shortOfMoneyLoans),
    shortOfMoneyOweOtherLoans: estimatedBy(method.shortOfMoneyLoans),
    shortOfMoneyIncome: estimatedBy(method.shortOfMoneyLoans),
    shortOfMoneySpending: estimatedBy(method.shortOfMoneyLoans),
    shortOfMoneyOwns: estimatedBy(method.shortOfMoneyLoans),
    becomesShortOfMoney: estimatedBy(method.becomesShortElsewhere),
    cannotPayAMonthOfBasics: by.households.cannotPayAMonthOfBasics.of(0.26, 2025),
    mortgagesUnpaid: by.households.mortgagesUnpaid.of(0.012, 2026),
    eatOutCheaply: estimatedBy(method.eatingOutCheapFill),
    owns: by.households.owns.eurostatHouseholdBalanceSheets.of(2.602, 2025),
    holds: by.households.holds.eurostatHouseholdBalanceSheets.of(
      {
        bonds: 0.014636,
        business_unlisted: 0.028737,
        deposits: 0.161,
        equity_listed: 0.050764,
        housing: 0.66815,
        pensions: 0.076704,
      },
      2025,
    ),
    rent: by.households.rent.oecdRentsPaid.of(0.0117, 2025),
    rentByIncome: by.households.rentByIncome.of(
      { q1: 0.026, q2: 0.01, q3: 0.009, q4: 0.006, q5: 0.005 },
      2020,
    ),
    homes: table.households.homes.SVK,
    tenantsMove: estimatedBy(method.tenantsMoved),
    runningRents: estimatedBy(method.rentRuleFilled),
    povertyLine: by.households.povertyLine.of(4376, 2025, {
      at: 'PIP pip endpoint, year 2025, fill_gaps, column spl: 13.905 international dollars of 2021 a day',
      note: '13.90 a day in international dollars of 2021. The newest survey is of 2023, and the World Bank carries it on to 2025. What one person lives on, after taxes and help from the state; pay is before tax, and one pay often feeds a family.',
    }),
    belowPovertyLine: by.households.belowPovertyLine.of(0.1215, 2025),
    livesAs: by.households.livesAs.of(
      {
        alone: 0.03683,
        couple_children: 0.6025,
        couple: 0.107,
        parent_alone: 0.02923,
        wider: 0.2245,
      },
      2024,
      {
        at: words(
          'GED_TWAP_HHT_NB, BA:398, ',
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
          alone: 0.862,
          couple_children: 0.9487,
          couple: 0.9478,
          parent_alone: 0.9035,
          wider: 0.8727,
        },
        women: {
          alone: 0.9054,
          couple_children: 0.8243,
          couple: 0.9047,
          parent_alone: 0.8876,
          wider: 0.741,
        },
      },
      2024,
      {
        at: words(
          'GED_PEPR_SEX_HHT_CHL_RT, BA:398, ',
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
    online: by.households.online.of(0.8983, 2024),
    electricity: by.households.electricity.of(1, 2024),
  },

  homes: {
    tenure: by.homes.tenure.oecdHm13.of(
      {
        other: 0.01452,
        own_mortgage: 0.2316,
        own_outright: 0.703,
        rent_market: 0.03956,
        rent_reduced: 0.01139,
      },
      2024,
      { at: 'HM1.3, sheet HM1.3.A1, Slovak Republic, 2024' },
    ),
    regularRises: by.homes.regularRises.of(0, 2023, {
      at: 'PH6.1, table PH6.1.1, Slovak Republic, regular rent increases',
    }),
    land: by.homes.land.of(0.2804, 2024),
    rentYield: by.homes.rentYield.of(0.05197, 2024),
    tax: by.homes.tax.of(0.0002023, 2024),
    upkeep: by.homes.upkeep.of(0.007855, 2024, {
      note: 'People living in the homes 0.45%, owners 0.33%. Land is all land of households, so a little farmland and garden is in it.',
    }),
    taxOfGdp: by.homes.taxOfGdp.of(0.0003644, 2025),
    sold: estimatedBy(method.homeLendingMedian),
    loanYears: estimatedBy(method.homeLendingMedian),
    loansWithMovingRate: by.homes.loansWithMovingRate.of(0.01625, 2026, {
      at: 'RAI.M.SK.SVLHPHH.EUR.MIR.Z, mean of 2025-11 to 2026-10',
      note: 'New loans of the last twelve months, from 0.9 to 2.4% by month. Older loans can differ',
    }),
  },

  baskets: {
    spending: table.baskets.spending.SVK,
    byIndustry: table.baskets.byIndustry.SVK,
    incomeFrom: estimatedBy(method.fillMedian),
  },

  // Crime

  crime: {
    murders: by.crime.murders.of(1.124, 2023),
    thefts: by.crime.thefts.of(209.9, 2024),
    police: by.crime.police.of(345.8, 2024),
  },
});
