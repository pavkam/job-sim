import { countryModel } from '../kit/country';
import { estimatedBy, withRest } from '../kit/estimate';
import { joined, measured, share, words } from '../kit/number';
import * as method from '../methods';
import * as note from '../notes';
import * as by from '../series';
import * as from from '../sources';
import * as table from '../tables';
import { normalTaxation } from '../taxation/normal';
import { euro } from '../money/euro';

export const netherlands = countryModel({
  name: 'Netherlands',
  code: 'NLD',
  region: 'Europe and Central Asia',
  incomeLevel: 'High income',

  // Who lives there

  population: {
    size: by.population.size.of(18_087_118, 2025),
    ages: by.population.ages.of(
      { '0_14': 0.1493406296, '15_64': 0.6419716682, '65_plus': 0.2086877022 },
      2025,
    ),
    yearsOfLife: by.population.yearsOfLife.of(81.966, 2024),
    middleAgeOfAdults: by.population.middleAgeOfAdults.of(50.3, 2026),
    yearsLeftAtMiddleAge: by.population.yearsLeftAtMiddleAge.of(33.5, 2026, {
      note: 'At the age of 50.3, if people of each age go on dying as often as now',
    }),
    deathsOfWorkingAge: estimatedBy(method.workingAgeDeathsFromAdultMortality),
    suicides: by.population.suicides.of(11.5, 2021),
    beliefs: by.population.beliefs.of(
      { other: 0.059, christian: 0.349, muslim: 0.05, unaffiliated: 0.541 },
      2019,
      {
        at: 'The World Factbook, edition of January 2026, europe/nl, People and Society: Religions',
        note: 'The Factbook lists: Roman Catholic 20.1%, Protestant 14.8% (includes Dutch Reformed, Protestant Church of The Netherlands, Calvinist), Muslim 5%, other 5.9% (includes Hindu, Buddhist, Jewish), none 54.1% (2019 est.). We add up the groups it names into seven.',
      },
    ),
    cameFrom: table.population.cameFrom.NLD,
    netMigration: by.population.netMigration.of(0.00627, 2024),
  },

  // Work and pay

  work: {
    force: by.work.force.of(10_616_274, 2025),
    employed: by.work.employed.of(10_202_240, 2025),
    unemployed: by.work.unemployed.of(0.039, 2025),
    outForAYear: by.work.outForAYear.of(0.140513, 2025, {
      at: 'UNE_TUNE_SEX_AGE_DUR_NB_A; sex=SEX_T; DUR_AGGREGATE_MGE12 / the sum of all durations given; survey BA:2236',
      note: note.longTermUnemployedShare6,
    }),
    findWorkInAMonth: by.work.findWorkInAMonth.of(0.1389, 2026, {
      at: 'Eurostat lfsi_long_q, wstatus=UNE_EMP, unit=PC_UNE, s_adj=SA, sex=T, mean of last 4 quarters (quarterly 36.2%)',
    }),
    placeStaysEmpty: by.work.placeStaysEmpty.of(1.88, 2026, {
      note: '1.06 months in 2015, the shortest year, and 2.34 in 2024, the longest. Open places in all kinds of business.',
    }),
    takePart: by.work.takePart.of(0.68023, 2025),
    forTheState: by.work.forTheState.oecdPeopleBySector.of(0.1282, 2025),
    selfEmployed: by.work.selfEmployed.of(0.160173, 2025),
    informal: by.work.informal.of(0.0505, 2025, {
      at: 'EMP_NIFL_SEX_RT_A; sex=SEX_T; survey BB:3060',
    }),
    informalOutsideFarms: by.work.informalOutsideFarms.of(0.0498, 2025, {
      at: 'SDG_0831_SEX_ECO_RT_A; sex=SEX_T; classif1=ECO_SECTOR_NAG; survey BB:3060',
    }),
    averagePay: by.work.averagePay.of(76825.668, 2025, {
      at: 'EAR_EMTA_SEX_ECO_CUR_NB_A; ECO_SECTOR_TOTAL; CUR_TYPE_USD; survey BB:3060 (monthly average of employees times 12)',
    }),
    readyForAi: by.work.readyForAi.of(0.766, 2023),
    groups: estimatedBy(method.groupSplitOwn),
    payOfGroups: estimatedBy(method.payByGroup),
    worry: by.work.worry.of(0.212, 2026),
    payMedian: by.work.payMedian.of(0.8988, 2025, {
      at: 'EAR_EMTM_SEX_NB_A / EAR_EMTA_SEX_NB_A; SEX_T; survey BB:3060',
    }),
    bestPaidTenthFrom: estimatedBy(method.payTopTenth),
    paySpreadWithin: estimatedBy(method.paySpreadWithin),
    payOfTenths: by.work.payOfTenths.of(
      {
        d1: 0.02474,
        d2: 0.04438,
        d3: 0.0572,
        d4: 0.06858,
        d5: 0.07935,
        d6: 0.09075,
        d7: 0.1045,
        d8: 0.1215,
        d9: 0.1492,
        d10: 0.2599,
      },
      2025,
    ),
    bornAbroad: by.work.bornAbroad.of(0.1557, 2025, {
      at: 'ILOSTAT EMP_TEMP_SEX_OCU_CBR_NB_A, 2025, survey BA:2236, OCU_ISCO08_TOTAL, CBR_BIR_FOREIGN / CBR_BIR_TOTAL',
    }),
    withoutCitizenship: by.work.withoutCitizenship.of(0.0639, 2025, {
      at: 'ILOSTAT EMP_TEMP_SEX_OCU_CCT_NB_A, 2025, survey BA:2236, OCU_ISCO08_TOTAL, CCT_CIT_NONCIT / CCT_CIT_TOTAL',
    }),
    bornAbroadByGroup: estimatedBy(method.migrantsByGroup),
    withoutCitizenshipByGroup: estimatedBy(method.migrantsByGroup),
    tiedToTheirJob: estimatedBy(method.jobTiedStay),
    mustLeaveWithin: estimatedBy(method.mustLeaveEu),
    ageWithoutCitizenship: estimatedBy(method.noncitizenAge),
    lowestPay: by.work.lowestPay.oecdMinimumWage.of(0.483, 2025),
    fullTimeHours: by.work.fullTimeHours.of(1.255, 2025, {
      at: 'lfsa_ewhuis, NL, 2025, employees, all occupations: full-time 37.9 over all 30.2 hours',
    }),
    agreementsCover: by.work.agreementsCover.oecdAgreements.of(0.725, 2024),
    workplaces: by.work.workplaces.eurostatCompanySize.of(
      { large: 0.5621, middle: 0.1553, small: 0.2826 },
      2024,
      { at: 'sbs_sc_ovw, EMP_NR, B-S_X_O_S94, NL, 2024' },
    ),
    payWhereTheyCameFrom: estimatedBy(method.migrantsHome),
    workWhereTheyCameFrom: estimatedBy(method.migrantsHome),
    yearsInTheJob: by.work.yearsInTheJob.of(7.8, 2025),
  },

  jobs: {
    workers: withRest(
      joined(
        by.jobs.workers.of({ doctors: 0.006725 }, 2022),
        by.jobs.workers.of({ primary_teach: 0.012663 }, 2024, {
          at: 'SE.PRM.TCHR 2024 + SE.PRE.TCHR 2018 Teachers in primary and pre-primary education (number, World Bank WDI from UNESCO)',
          note: 'The newest count of each, from two different years: 98,851 primary teachers in 2024 and 30,341 pre-primary teachers in 2018, divided by all workers. The year of this record is the newer one. Teaching assistants and private-school teachers are counted differently between countries.',
        }),
      ),
      estimatedBy(method.occupationSplitOwn, method.detailPublishedNurses, method.detailSplitUs),
    ),
    pay: withRest(
      by.jobs.pay.of({ doctors: 2.885, nurses: 1.23 }, 2024),
      estimatedBy(method.payByOccupationUsSpread),
    ),
    hours: withRest(table.jobs.hours.NLD, estimatedBy(method.hoursOfGroup)),
    trainingByLaw: joined(
      by.jobs.trainingByLaw.euRegulatedProfessions.of(
        { teachers: 3, lawyers: 4, primary_teach: 4 },
        2026,
      ),
      by.jobs.trainingByLaw.euDirective200536.of({ doctors: 5, nurses: 3 }, 2026),
    ),
    byIsco: by.jobs.byIsco.of(
      {
        '1': 615_975,
        '2': 3_389_499,
        '3': 1_768_738,
        '4': 838_867,
        '5': 1_667_797,
        '7': 647_863,
        '8': 394_413,
        '96': 879_088,
      },
      2025,
    ),
    stateByIsic: estimatedBy(method.stateEmploysAccounts),
    byIsic: table.jobs.byIsic.NLD,
    payShare: estimatedBy(method.payShareByGroup),
    gdpShare: estimatedBy(method.gdpShareByGroup),
    spendingShare: estimatedBy(method.consumptionShareByGroup),
    investmentShare: estimatedBy(method.investmentShareByGroup),
    incomeFrom: estimatedBy(method.incomeSourceByGroup),
  },

  // Who loses a job, and who leaves work

  jobLoss: {
    benefit: by.jobLoss.benefit.of(0.74, 2024),
    benefitMonths: by.jobLoss.benefitMonths.of(16, 2024),
    benefitReaches: by.jobLoss.benefitReaches.of(0.567, 2022, { note: '' }),
    assistance: by.jobLoss.assistance.of(0.5, 2024),
    assistanceReaches: estimatedBy(method.assistanceCoverage),
    haveARight: estimatedBy(method.benefitRightAfterJobLoss),
    benefitSteps: by.jobLoss.benefitSteps.of({ m1: 0.74, m3: 0.69, m17: 0 }, 2024, {
      at: words(
        'OECD DF_NRR, single person without children, previous earnings 100% of the average wage, no earnings while unemployed, without social assistance, month ',
        { m1: '1', m3: '3', m17: '17' },
      ),
    }),
    notice: by.jobLoss.notice.of({ y1: 1, y5: 2, y10: 3 }, 2019, {
      at: words(
        'Panel 2003-2019, EW2020, Netherlands, Notice period for redundancy dismissal, ',
        {
          y1: '1 year of tenure: 4.33',
          y5: '5 years of tenure: 8.67',
          y10: '10 years of tenure: 13',
        },
        ' weeks',
      ),
    }),
    severance: by.jobLoss.severance.of({ y1: 0, y5: 1.67, y10: 3.308 }, 2019, {
      at: words(
        'Panel 2003-2019, EW2020, Netherlands, Severance pay for redundancy dismissal, ',
        {
          y1: '1 year of tenure: 0',
          y5: '5 years of tenure: 7.24',
          y10: '10 years of tenure: 14.33',
        },
        ' weeks',
      ),
    }),
    temporary: by.jobLoss.temporary.eurostatTemporary.of(0.2546, 2025, {
      at: 'lfsa_etgais / lfsa_eegais, 2025, 15 to 74 years: 2110.9 of 8289.8 thousand',
    }),
    temporaryByGroup: estimatedBy(method.temporaryByGroup),
    temporaryLasts: by.jobLoss.temporaryLasts.of(9.33, 2025, {
      at: 'lfsa_etgadc, NL, 2025, 15 to 64 years, both sexes; 87% of them said how long',
    }),
    shortTimeMonths: by.jobLoss.shortTimeMonths.of(0, 2026, { at: '"No special provision."' }),
  },

  leavingWork: {
    pensionAge: by.leavingWork.pensionAge.of(67, 2024, { note: note.pensionAge3 }),
    pension: by.leavingWork.pension.of(0.747, 2024),
    pensionReaches: by.leavingWork.pensionReaches.of(1, 2022),
    disabilityReaches: by.leavingWork.disabilityReaches.of(1, 2022),
    retireEarly: estimatedBy(method.earlyExitAgeMix),
    retireEarlyYears: estimatedBy(method.earlyExitYears),
    leaveIll: estimatedBy(method.earlyExitAgeMix),
    leaveIllYears: estimatedBy(method.earlyExitYears),
  },

  // The state

  state: {
    income: by.state.income.oecdTaxes.of(0.389983, 2025, {
      at: 'OECD Global Revenue Statistics (DF_RSGLOBAL), sector S13, 2024, 38.89% of GDP; over IMF WoRLD revenue G1 2024 (43.46% of GDP): 89.5% of the state income; times the state income of the WEO, 43.58% of GDP (2025)',
    }),
    spends: by.state.spends.imfOutlook.of(0.45199, 2025),
    onWelfare: by.state.onWelfare.of(0.165095, 2023),
    onUnemployment: by.state.onUnemployment.imfStateBooks.of(0.00660107, 2023),
    onHealth: by.state.onHealth.of(0.0672162485, 2023),
    onPolice: by.state.onPolice.of(0.00812564, 2023),
    onPrisons: by.state.onPrisons.of(0.00314817, 2023),
    balance: by.state.balance.imfOutlook.of(-0.01614158, 2025),
    debt: by.state.debt.imfOutlook.of(0.44724961, 2025),
    debtHeldAbroad: by.state.debtHeldAbroad.wbQpsd.of(0.426074, 2026),
    interestPaid: by.state.interestPaid.worldBank.of(0.015852, 2024, {
      note: "Interest paid by the central government, 0.7% of GDP over all gross debt. Taken because it is higher than the IMF's bill after interest received (0.78% in 2025), which hides what debt costs where the state earns interest itself. What regions and towns pay is not in it",
    }),
    yearsUntilRepaid: by.state.yearsUntilRepaid.of(8.7, 2026, {
      at: 'IMF Fiscal Monitor April 2026, Methodological and Statistical Appendix, Table A23, Average Term to Maturity, 2026 (years), The Netherlands',
      note: note.debtMaturity,
    }),
    rateOnNewDebt: by.state.rateOnNewDebt.of(0.0281358, 2025),
    trusted: by.state.trusted.of(0.439, 2023),
    fund: by.state.fund.usIcs2025Measured.of(0, 2025, {
      at: 'section 6, Sovereign Wealth Funds, NLD: "The Netherlands has no sovereign wealth funds."',
    }),
    assetsAbroad: by.state.assetsAbroad.of(0.04084, 2025, {
      note: 'End of 2025. loans and deposits 42.2, bonds 9.2, shares 2.6 billion dollars. A fund that the country counts outside the state is not in it, nor are the reserves of the central bank.',
    }),
    stateOwesTo: by.state.stateOwesTo.eurostatGov10ddGgd.of(
      { abroad: 0.492, banks: 0.1279, central_bank: 0.2056, funds: 0.157, others: 0.01748 },
      2025,
      {
        at: 'gov_10dd_ggd, GD, S13, TOTAL, MIO_NAC, NL, 2025, sector2 S2, S121, S122_S123, S124-S129 over S1_S2',
      },
    ),
    invests: by.state.invests.oecdGovernmentAccounts.of(0.03504, 2025),
    stateOwesIn: by.state.stateOwesIn.eurostatDebtCurrency.of(
      { EUR: 0.99977, USD: 0.00005 },
      2025,
      { at: 'gov_10dd_dcur, S13, GD, NL, 2025, currency of issue NAC, FOR, EUR, USD' },
    ),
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
        other: 0.00105657,
        consumption: 0.109034,
        income: 0.098971,
        profit: 0.043232,
        property: 0.0136661,
        social: 0.121293,
        trade: 0.00273088,
      },
      2025,
      {
        at: words(
          'OECD Global Revenue Statistics (DF_RSGLOBAL), sector S13, 2024, 38.89% of GDP; this kind is ',
          {
            other: '0.3%',
            consumption: '28.0%',
            income: '25.4%',
            profit: '11.1%',
            property: '3.5%',
            social: '31.1%',
            trade: '0.7%',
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
    workerPaysFrom: estimatedBy(method.taxStepsPaid),
    workerPays: estimatedBy(method.taxStepsPaid),
    companyPaysFrom: estimatedBy(method.taxStepsPaid),
    companyPays: estimatedBy(method.taxStepsPaid),
  },

  // Money and banks

  currency: euro,

  money: {
    arrangement: by.money.arrangement.of({ free: 1 }, 2026, {
      at: 'Appendix II.9, pp. 19-23: The Netherlands, row "Free floating", column "Other", EMU',
    }),
    inflationThisYear: by.money.inflationThisYear.of(0.02948, 2026, {
      note: 'From December to December: 3.9%',
    }),
    targetSince: by.money.targetSince.of(1999, 1999),
    aim: by.money.aim.ecbFx.of({ market: 1 }, 2026),
    heldDown: by.money.heldDown.ecbInterventions.of({ no: 1 }, 2022),
  },

  banks: {
    paysSavers: estimatedBy(method.bankSavingsEuro),
    paysSaversFollowsTheRate: estimatedBy(method.bankSavingsFollow),
    paysTimeSavers: by.banks.paysTimeSavers.ecbMirSavings.of(0.0249, 2026, {
      at: 'MIR.M.NL.B.L22.A.R.A.2240 and 2250.EUR.O, weighted by BSI.M.NL.N.A.L22.A.1.U2, 2026-10',
    }),
    paysTimeSaversFollowsTheRate: estimatedBy(method.bankSavingsFollow),
    moneyKeptForTime: by.banks.moneyKeptForTime.of(0.672, 2025, {
      note: 'Of companies’ money 42%, of people’s 82%',
    }),
    capital: by.banks.capital.of(0.0603, 2025),
    capitalForRisk: by.banks.capitalForRisk.of(0.2277, 2020),
    badLoans: by.banks.badLoans.of(0.01440278663, 2025),
    officeLoans: estimatedBy(method.officeLoansEba),
    officesEmpty: estimatedBy(method.officeVacancyNatural),
    countryOwesBanksAbroad: by.banks.countryOwesBanksAbroad.of(781_300_000_000, 2025, {
      at: 'WS_LBS_D_PUB, 2025-Q4, stocks, claims, loans and deposits (G), all reporting countries (5A), counterparty NL',
    }),
    loansInForeignMoney: by.banks.loansInForeignMoney.of(
      { companies: 0.04704, households: 0.0006857 },
      2026,
      {
        at: {
          companies:
            'BSI.M.NL.N.A.A20.A.1.U6.2240.Z06.E / BSI.M.NL.N.A.A20.A.1.U6.2240.Z01.E, 2026-11',
          households:
            'BSI.M.NL.N.A.A20.A.1.U6.2250.Z06.E / BSI.M.NL.N.A.A20.A.1.U6.2250.Z01.E, 2026-11',
        },
      },
    ),
    countryOwesAbroadWithinAYear: by.banks.countryOwesAbroadWithinAYear.wbQeds.of(0.8589, 2025),
  },

  // Trade, and what is owned abroad

  abroad: {
    inWhatHouseholdsBuy: by.abroad.inWhatHouseholdsBuy.figaro.of(0.3531, 2024, {
      at: 'FIGARO naio_10_fcp_ii4, 2024, c_dest NL, column P3_S14 (households), with the imports of every industry for the content of home-made products',
      note: 'Of what households buy, 18.1% is imported as it is or bought abroad and 17.2% is the imported part of things made at home. At basic prices, without taxes on products.',
    }),
    fuel: by.abroad.fuel.of(-0.0073, 2025, {
      note: 'Exports of fuel 8.1% of GDP, imports 8.8%. Positive: the country loses when the price falls.',
    }),
    metals: by.abroad.metals.of(0.0004, 2025, {
      note: 'Exports of ores and metals 1.8% of GDP, imports 1.7%. Positive: the country loses when the price falls.',
    }),
    food: by.abroad.food.of(0.0351, 2025, {
      note: 'Exports of food 13.0% of GDP, imports 9.5%. Positive: the country loses when the price falls.',
    }),
    visitorsSpend: by.abroad.visitorsSpend.of(0.019167, 2025),
    travellersSpend: by.abroad.travellersSpend.of(0.0249899, 2025),
    sentHome: by.abroad.sentHome.of(0.00394851, 2025),
    sentAway: by.abroad.sentAway.of(0.0152666, 2025),
    exportsBilledIn: by.abroad.exportsBilledIn.of(
      { other: 0.07095, EUR: 0.7484, USD: 0.1807 },
      2023,
      { note: note.exportsBilledIn2 },
    ),
    importsBilledIn: by.abroad.importsBilledIn.of(
      { other: 0.0968, EUR: 0.5672, USD: 0.336 },
      2023,
      { note: note.importsBilledIn2 },
    ),
    soldAtWorldPrice: by.abroad.soldAtWorldPrice.of(
      { food: 0.1506, fuel: 0.1173, metals: 0.0218 },
      2025,
    ),
    boughtAtWorldPrice: by.abroad.boughtAtWorldPrice.of(
      { food: 0.1238, fuel: 0.1522, metals: 0.0242 },
      2025,
    ),
    countryOwnsAbroad: by.abroad.countryOwnsAbroad.imfIipKinds.of(
      {
        all: 9.263,
        bonds: 0.8911,
        derivatives: 0.4939,
        direct: 5.187,
        loans: 1.471,
        reserves: 0.08857,
        shares: 1.132,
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
      { all: 8.767, bonds: 1.459, derivatives: 0.565, direct: 4.402, loans: 1.113, shares: 1.228 },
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
        all: 0.3304,
        bonds: 0.02424,
        direct: 0.2564,
        loans: 0.02901,
        reserves: 0.0005969,
        shares: 0.02016,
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
      { all: 0.3347, bonds: 0.03708, direct: 0.2482, loans: 0.02548, shares: 0.02392 },
      2025,
      {
        note: {
          all: 'A financial centre: much of this belongs to companies and funds that only pass money through.',
          rest: '',
        },
      },
    ),
    rateOfOtherBanks: estimatedBy(method.policyRateAbroad),
    sellsMachines: by.abroad.sellsMachines.of(0.017777, 2023, {
      at: 'naio_10_fcp_ii4; c_orig=NL; all c_dest but its own; ind_ava=J62_63+C26+C28; all ind_use; 2023',
    }),
    countryDebtAbroadIn: by.abroad.countryDebtAbroadIn.of(
      { other: 0.1185, EUR: 0.6116, USD: 0.2699 },
      2025,
      {
        at: words(
          'IMF IIPCC, NLD, L_P, DLNRES_DIC, ',
          { other: '_T less the others', EUR: 'XDC', USD: 'USD' },
          ' over _T, USD, 2025',
        ),
        note: words(
          'Debt that the state, banks and companies owe abroad. Stakes in companies are not in ',
          { EUR: 'it. This is its own money.', rest: 'it.' },
        ),
      },
    ),
    countryOwnsAbroadIn: estimatedBy(method.currencySharesFilled),
    countryOwesAbroadIn: by.abroad.countryOwesAbroadIn.of(
      { other: 0.05543, EUR: 0.8175, USD: 0.127 },
      2025,
      {
        note: words(
          'Shares and stakes 55%: its own money, in which they are priced; bonds and loans 45%: the IMF by currency, ',
          { EUR: '2026-Q2. This is its own money', rest: '2026-Q2' },
        ),
      },
    ),
    agreements: table.abroad.agreements.NLD,
  },

  links: {
    sellsTo: table.links.sellsTo.NLD,
    holdsStateBondsOf: by.links.holdsStateBondsOf.usTicHolders.of({ USA: 70_000_000_000 }, 2025, {
      at: 'US Treasury TIC, table 3, column for_treas_pos, Netherlands, 2025-12: 69996 million dollars',
      note: 'US Treasury securities held in Netherlands, by households, companies, banks, funds and the central bank, end of 2025. Counted for all countries by where they are kept, not by who owns them. Much of it is held there for owners elsewhere (custody, funds, companies that pass money through), so the real owners may be in other countries.',
    }),
    holdsBondsOf: table.links.holdsBondsOf.NLD,
    holdsSharesOf: table.links.holdsSharesOf.NLD,
    ownsCompaniesIn: table.links.ownsCompaniesIn.NLD,
    profitsControlledFrom: table.links.profitsControlledFrom.NLD,
    banksLendTo: table.links.banksLendTo.NLD,
  },

  // What the country makes

  economy: {
    gdp: by.economy.gdp.worldBank.of(1_322_734_531_000, 2025),
    gdpAtHomePrices: by.economy.gdpAtHomePrices.of(1_567_524_897_000, 2025),
    growth: by.economy.growth.of(0.01564732815, 2025),
    usualGrowth: by.economy.usualGrowth.of(0.01205, 2031, {
      note: 'Middle of the last three years of the forecast: 1.3, 1.2, 1.2%',
    }),
    usualRiseOfPrices: by.economy.usualRiseOfPrices.of(0.01977, 2031),
    inflation: by.economy.inflation.of(0.03203639679, 2025),
    inflationExpected: by.economy.inflationExpected.of(0.0239215, 2031, {
      note: 'Yearly projections: 2026 2.9%, 2027 2.8%, 2028 2.6%, 2029 2.0%, 2030 2.0%, 2031 2.0%',
    }),
    inflationByYear: joined(
      by.economy.inflationByYear.of({ '2026': 0.029483 }, 2026, {
        note: note.inflationExpectedByYear,
      }),
      by.economy.inflationByYear.of({ '2027': 0.028095 }, 2027),
      by.economy.inflationByYear.of({ '2028': 0.026 }, 2028),
      by.economy.inflationByYear.of({ '2029': 0.02 }, 2029),
      by.economy.inflationByYear.of({ '2030': 0.02 }, 2030),
      by.economy.inflationByYear.of({ '2031': 0.02 }, 2031),
    ),
    householdsBuy: by.economy.householdsBuy.worldBank.of(0.4331113065, 2025),
    investment: by.economy.investment.worldBank.of(0.2011244008, 2025),
    stateBuys: by.economy.stateBuys.worldBank.of(0.2596415962, 2025),
    exports: by.economy.exports.worldBank.of(0.8160790515, 2025),
    imports: by.economy.imports.worldBank.of(0.711259129, 2025),
    goesToWorkers: by.economy.goesToWorkers.of(0.60499, 2025, { note: note.labourShare }),
    capitalPerGdp: by.economy.capitalPerGdp.of(4.5214, 2023),
    wearOfCapital: by.economy.wearOfCapital.of(0.0437, 2023),
    wearsOutWithoutHomes: by.economy.wearsOutWithoutHomes.of(0.129, 2024, {
      note: 'Everything that wears out is 15.9% of GDP, homes 3.1%',
    }),
    homes: by.economy.homes.of(1.2934, 2024),
    wearOfHomes: by.economy.wearOfHomes.of(0.0238, 2024),
    resourceRents: by.economy.resourceRents.of(0.0034, 2021),
    slumpsLast: estimatedBy(method.slumpMonths),
    miningIsFuel: by.economy.miningIsFuel.of(0.897, 2024),
    miningIsTheStates: estimatedBy(method.miningStateShare),
  },

  industries: {
    valueAdded: withRest(
      table.industries.valueAdded.NLD,
      estimatedBy(method.sectorSplit, method.lawFirms),
    ),
    paysEmployees: withRest(table.industries.paysEmployees.NLD, estimatedBy(method.kindPayGroup)),
    workForThemselves: withRest(
      joined(
        by.industries.workForThemselves.ilostatStatusKind.of(
          {
            agri: 0.4846,
            utilities: 0.04168,
            construction: 0.3203,
            info_comms: 0.2241,
            real_estate: 0.1883,
            admin_support: 0.1875,
            education: 0.1117,
            arts_sport: 0.4002,
          },
          2025,
          {
            at: words(
              'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 ',
              {
                agri: 'A,',
                utilities: 'D E,',
                construction: 'F,',
                info_comms: 'J,',
                real_estate: 'L,',
                admin_support: 'N,',
                education: 'P,',
                arts_sport: 'R,',
              },
              ' 2025',
            ),
          },
        ),
        by.industries.workForThemselves.ilostatStatusKindStatusByRest.of(
          { mining: 0.07588, personal_household: 0.3701 },
          2025,
          {
            at: words(
              'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 ',
              { mining: 'B,', personal_household: 'S T,' },
              ' 2025',
            ),
          },
        ),
        by.industries.workForThemselves.eurostatNamaEmp.of({ public_admin: 0 }, 2025, {
          note: 'Employment and pay both cover public administration and international bodies. The domestic accounts count 684,000 people at work and 684,000 employees in 2025. They report 0 people working for themselves. These figures are provisional. The labour survey gives 1.22% for O + U in 2025. It uses a different way of counting workers.',
        }),
      ),
      estimatedBy(method.kindPayGroup),
    ),
    peopleInLarge: table.industries.peopleInLarge.NLD,
    salesOfLarge: table.industries.salesOfLarge.NLD,
    workers: estimatedBy(method.sectorSplitOwn),
    buysFrom: table.industries.buysFrom.NLD,
    soldToHouseholds: table.industries.soldToHouseholds.NLD,
    soldToTheState: table.industries.soldToTheState.NLD,
    childCareByState: estimatedBy(method.childCareEurope),
    soldAsInvestment: table.industries.soldAsInvestment.NLD,
    soldAbroad: table.industries.soldAbroad.NLD,
    groups: estimatedBy(method.groupBySectorCluster),
    buildsFor: withRest(
      by.industries.buildsFor.of({ business: 0.333, state: 0.17 }, 2023),
      estimatedBy(method.constructionShareSplit),
    ),
    capital: table.industries.capital.NLD,
    householdsBuy: table.industries.householdsBuy.NLD,
    householdsBuyAbroad: table.industries.householdsBuyAbroad.NLD,
  },

  companies: {
    debt: by.companies.debt.of(1.7044, 2024),
    bankLoans: by.companies.bankLoans.of(0.3585, 2025, {
      at: 'ECB BSI.M.NL.N.A.A20.A.1.U2.2240.Z01.E, loans to companies by banks, December 2025, over GDP (Eurostat nama_10_gdp, B1GQ, CP_MEUR)',
    }),
    loansFromMonetaryInstitutions: by.companies.loansFromMonetaryInstitutions.of(
      0.14650731589342578,
      2024,
      {
        at: 'Eurostat, NLD, 2024 Q4. Non-consolidated S11, nasq_10_f_bs and nasq_10_f_cp, million euros. Loans 1797419 and bonds 187301. Local monetary institutions lent 290776 in loans. Their holdings of bonds stay with other lenders.',
      },
    ),
    borrowingFromAbroad: by.companies.borrowingFromAbroad.of(0.3502957596033697, 2024, {
      at: 'Eurostat, NLD, 2024 Q4. Non-consolidated S11, nasq_10_f_bs and nasq_10_f_cp, million euros. Loans 1797419 and bonds 187301. Deduct loans of 1279160 and bonds of 10321 held here from the combined total.',
    }),
    bankLoansWithMovingRate: estimatedBy(method.loansMovingRate),
    bankLoansOfSmall: by.companies.bankLoansOfSmall.of(0.2854, 2025),
    loanRate: by.companies.loanRate.ecbMirCompanies.of(0.0318, 2025, {
      at: 'ECB MIR.M.NL.B.A2I.AM.R.A.2240.EUR.N, cost of borrowing for corporations, new business, mean of 12 months of 2025',
    }),
    cash: by.companies.cash.eurostatFinAccounts.of(0.3582, 2024),
    profitsOwnedAbroad: by.companies.profitsOwnedAbroad.of(0.6641, 2023, {
      at: 'IMF BOP, debit: D_F5_D4S (direct investment income on equity, with reinvested earnings) + P_F5_D4S (portfolio equity income) when reported for every year, 2021, 2022, 2023, 0.2623 of GDP (World Bank NY.GDP.MKTP.CD); over GDP times one minus the labour share (0.395 of GDP)',
      note: 'A financial centre: much of this income only passes through holding companies on its way to owners elsewhere, so it is larger than the profit of the firms that work there. All income above pay, as the engine counts profits, includes the self-employed and owner-occupied homes. Over the operating surplus of corporations alone (Eurostat nasa_10_nf_tr B2A3G S11+S12, 0.2783 of GDP) it would be 0.9426.',
    }),
    profitsFromAbroad: by.companies.profitsFromAbroad.of(0.2723, 2023),
    machinesFromAbroad: by.companies.machinesFromAbroad.of(0.4418, 2023, {
      at: 'naio_10_fcp_ii4; c_dest=NL; ind_ava=J62_63+C26+C28; all ind_use; 2023',
      note: 'Imported over all use of software and computer services, computers and electronics, and machinery (J62_63 0.28, C26 0.83, C28 0.47)',
    }),
    marketValue: by.companies.marketValue.of(1.29694, 2017, {
      note: 'Newest year published is 2017',
    }),
    pricePerProfit: by.companies.pricePerProfit.of(17.12, 2026, {
      note: 'Median of the trailing price-to-earnings ratios of 99 listed companies; a median of companies, not the price of the whole market over its profits',
    }),
    safeReturn: estimatedBy(method.safeReturn),
    ownersAskForRisk: by.companies.ownersAskForRisk.of(0.0423, 2026),
    lendersAskForRisk: estimatedBy(method.lendersAskRisk),
    lostToCrime: estimatedBy(method.businessCrimeScaled),
    theftInsured: estimatedBy(method.insuredTheftScaled),
    capital: by.companies.capital.eurostatNfaIndustry.of(1.5563, 2023),
    borrowed: by.companies.borrowed.of(0.307, 2025),
    profitTax: by.companies.profitTax.of(0.258, 2026),
    newCapitalTax: by.companies.newCapitalTax.of(0.22833, 2025),
    debtService: by.companies.debtService.of(0.498, 2026),
    lossesEnd: measured(
      share({ no: 1 }),
      from.companyLossesNld.at(
        '"onbeperkt voorwaarts verrekenbaar"',
        2026,
        'The first million euros of profit in full',
      ),
    ),
    lossesCount: measured(
      share(0.5),
      from.companyLossesNld.at(
        '"Van de resterende winst mag u 50% gebruiken voor verliesverrekening"',
        2026,
        'The first million euros of profit in full',
      ),
    ),
    businessesClose: table.companies.businessesClose.NLD,
    businessesOpen: table.companies.businessesOpen.NLD,
    businessesLeftAfter1: table.companies.businessesLeftAfter1.NLD,
    businessesLeftAfter3: table.companies.businessesLeftAfter3.NLD,
    businessesLeftAfter5: table.companies.businessesLeftAfter5.NLD,
    employersClose: table.companies.employersClose.NLD,
    employersCloseBySize: withRest(
      by.companies.employersCloseBySize.of(
        { '1_4': 0.1341, '5_9': 0.02837, '10_plus': 0.006648, all: 0.08116 },
        2023,
      ),
      estimatedBy(method.largeClosingElsewhere),
    ),
    staffInClosingBySize: withRest(
      by.companies.staffInClosingBySize.of(
        { '1_4': 0.09764, '5_9': 0.02719, '10_plus': 0.001977, all: 0.0085 },
        2023,
      ),
      estimatedBy(method.largeClosingElsewhere),
    ),
    employersOpen: table.companies.employersOpen.NLD,
    employersLeftAfter1: table.companies.employersLeftAfter1.NLD,
    employersLeftAfter3: table.companies.employersLeftAfter3.NLD,
    employersLeftAfter5: table.companies.employersLeftAfter5.NLD,
    leaseYears: estimatedBy(method.leaseByLaw),
    peoplePerPlace: table.companies.peoplePerPlace.NLD,
  },

  farms: {
    capitalPerWorker: estimatedBy(method.farmCapital),
    workers: by.farms.workers.of(
      { alone: 0.3286, employees: 0.5154, employers: 0.1215, helping: 0.03445 },
      2025,
      { at: 'EMP_TEMP_SEX_STE_ECO_NB, BA:2236, ECO_AGGREGATE_AGR, 2025' },
    ),
    familiesMake: by.farms.familiesMake.of(0.6772, 2023, {
      at: 'ef_m_farmleg, standard output in euro, legal form, NL, 2023',
    }),
  },

  // Households and homes

  households: {
    income: by.households.income.of(
      {
        d1: 0.0363,
        d2: 0.0574,
        d3: 0.0685,
        d4: 0.0774,
        d5: 0.0867,
        d6: 0.0963,
        d7: 0.1057,
        d8: 0.1194,
        d9: 0.1388,
        d10: 0.2136,
      },
      2021,
      { note: note.incomeShareByBand3 },
    ),
    inequality: by.households.inequality.of(0.2574, 2021, { note: note.gini3 }),
    wealth: estimatedBy(method.fillMedian),
    spend: by.households.spend.oecdDna.of(
      {
        d1: 0.04718,
        d2: 0.0746,
        d3: 0.06863,
        d4: 0.07755,
        d5: 0.09044,
        d6: 0.10046,
        d7: 0.11119,
        d8: 0.1256,
        d9: 0.11987,
        d10: 0.18447,
      },
      2020,
    ),
    save: by.households.save.of(
      {
        d1: -0.7369,
        d2: -0.7369,
        d3: 0.0239,
        d4: 0.0239,
        d5: 0.1635,
        d6: 0.1635,
        d7: 0.2281,
        d8: 0.2281,
        d9: 0.3992,
        d10: 0.3992,
      },
      2020,
    ),
    payTaxes: by.households.payTaxes.of(
      {
        d1: 0.028559,
        d2: 0.04516,
        d3: 0.023122,
        d4: 0.026126,
        d5: 0.046588,
        d6: 0.051747,
        d7: 0.085646,
        d8: 0.096746,
        d9: 0.23487,
        d10: 0.36144,
      },
      2021,
    ),
    savingsLast: estimatedBy(method.savingsMonthsOecd),
    mortgages: by.households.mortgages.of(0.791, 2024, {
      at: 'IMF Global Debt Database GDD, F3T4_S14_POGDP_PT (household loans and debt securities, % of GDP): all household debt 0.93604 of GDP, times the share of home loans',
      note: 'Loans for homes are 84.5% of all that households owe on loans, to every lender (OECD table 7HH, F4B long-term over F4), 2025-Q3',
    }),
    otherDebt: by.households.otherDebt.of(0.14504, 2024, {
      at: 'IMF Global Debt Database GDD, F3T4_S14_POGDP_PT (household loans and debt securities, % of GDP): all household debt 0.93604 of GDP, times one minus the share of home loans',
      note: 'Loans for homes are 84.5% of all that households owe on loans, to every lender (OECD table 7HH, F4B long-term over F4), 2025-Q3',
    }),
    loansWithMovingRate: estimatedBy(method.loansMovingRate),
    loansSetAnew: estimatedBy(method.loansSetAnew),
    loansGrew: by.households.loansGrew.of(0.0526, 2026, {
      at: 'BSI.M.NL.N.A.A20T.A.I.U2.2250.Z01.A, 2026-10',
    }),
    shortOfMoney: estimatedBy(method.shortOfMoneyLink),
    shortOfMoneyOweHomeLoans: estimatedBy(method.shortOfMoneyLoans),
    shortOfMoneyOweOtherLoans: estimatedBy(method.shortOfMoneyLoans),
    shortOfMoneyIncome: estimatedBy(method.shortOfMoneyLoans),
    shortOfMoneySpending: estimatedBy(method.shortOfMoneyLoans),
    shortOfMoneyOwns: estimatedBy(method.shortOfMoneyLoans),
    becomesShortOfMoney: estimatedBy(method.becomesShortElsewhere),
    cannotPayAMonthOfBasics: by.households.cannotPayAMonthOfBasics.of(0.153, 2025),
    mortgagesUnpaid: by.households.mortgagesUnpaid.of(0.009, 2026),
    eatOutCheaply: estimatedBy(method.eatingOutCheapFill),
    debtService: by.households.debtService.of(0.131, 2026),
    owns: by.households.owns.eurostatHouseholdBalanceSheets.of(5.595, 2025),
    holds: by.households.holds.eurostatHouseholdBalanceSheets.of(
      {
        bonds: 0.0011664,
        business_unlisted: 0.10117,
        deposits: 0.10353,
        equity_listed: 0.031274,
        housing: 0.51171,
        pensions: 0.25115,
      },
      2025,
    ),
    rent: by.households.rent.oecdRentsPaid.of(0.0505, 2025),
    rentByIncome: by.households.rentByIncome.of(
      { q1: 0.254, q2: 0.169, q3: 0.078, q4: 0.037, q5: 0.017 },
      2020,
    ),
    homes: table.households.homes.NLD,
    tenantsMove: estimatedBy(method.tenantsMoved),
    runningRents: estimatedBy(method.rentRunningRule),
    povertyLine: by.households.povertyLine.of(15_440, 2025, {
      at: 'PIP pip endpoint, year 2025, fill_gaps, column spl: 38.008 international dollars of 2021 a day',
      note: '38.01 a day in international dollars of 2021. The newest survey is of 2021, and the World Bank carries it on to 2025. What one person lives on, after taxes and help from the state; pay is before tax, and one pay often feeds a family.',
    }),
    belowPovertyLine: by.households.belowPovertyLine.of(0.0874, 2025, {
      note: note.belowPovertyLine6,
    }),
    livesAs: by.households.livesAs.of(
      {
        alone: 0.1905,
        couple_children: 0.5269,
        couple: 0.2135,
        parent_alone: 0.05282,
        wider: 0.01631,
      },
      2020,
      {
        at: words(
          'GED_TWAP_HHT_NB, BA:2236, ',
          {
            alone: 'HHT_AGGREGATE_O,',
            couple_children: 'HHT_AGGREGATE_K,',
            couple: 'HHT_AGGREGATE_C,',
            parent_alone: 'HHT_AGGREGATE_L,',
            wider: 'HHT_AGGREGATE_E,',
          },
          ' 2020',
        ),
      },
    ),
    atWorkByHousehold: by.households.atWorkByHousehold.of(
      {
        men: {
          alone: 0.7828,
          couple_children: 0.9446,
          couple: 0.9348,
          parent_alone: 0.8744,
          wider: 0.8745,
        },
        women: {
          alone: 0.7712,
          couple_children: 0.8249,
          couple: 0.8548,
          parent_alone: 0.7139,
          wider: 0.6559,
        },
      },
      2020,
      {
        at: words(
          'GED_PEPR_SEX_HHT_CHL_RT, BA:2236, ',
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
          ' 2020',
        ),
      },
    ),
    otherEarner: estimatedBy(method.otherEarner),
    online: by.households.online.of(0.9701, 2024),
    electricity: by.households.electricity.of(1, 2024),
  },

  homes: {
    tenure: by.homes.tenure.oecdHm13.of(
      {
        other: 0.008799,
        own_mortgage: 0.4697,
        own_outright: 0.1095,
        rent_market: 0.0648,
        rent_reduced: 0.3472,
      },
      2024,
    ),
    regularRises: by.homes.regularRises.of(1, 2023, {
      note: 'The OECD adds: "Rent increases can equal inflation +1% at maximum and usually take place annually."',
    }),
    land: by.homes.land.of(0.6225, 2025),
    rentYield: by.homes.rentYield.of(0.0203, 2025),
    tax: by.homes.tax.of(0.0009845, 2025),
    upkeep: by.homes.upkeep.of(0.005727, 2025, {
      at: 'Table 5, CP043, 2025; Eurostat naio_10_cp16, CPA_F bought by L68A and L68B, 2024',
      note: 'People living in the homes 0.08%, owners 0.49%. Land is all land of households, so a little farmland and garden is in it.',
    }),
    taxOfGdp: by.homes.taxOfGdp.of(0.003444, 2025),
    sold: by.homes.sold.of(0.03388, 2025, {
      at: 'prc_hpi_hsna, all homes, number, 2025 (265368), over cens_21dwop_r3, conventional dwellings, 2021 (7832373)',
    }),
    loanYears: estimatedBy(method.homeLendingMedian),
    loansWithMovingRate: by.homes.loansWithMovingRate.of(0.1954, 2026, {
      at: 'RAI.M.NL.SVLHPHH.EUR.MIR.Z, mean of 2025-11 to 2026-10',
      note: 'New loans of the last twelve months, from 16.8 to 23.2% by month. Older loans can differ',
    }),
  },

  baskets: {
    spending: table.baskets.spending.NLD,
    byIndustry: table.baskets.byIndustry.NLD,
    incomeFrom: table.baskets.incomeFrom.NLD,
  },

  // Crime

  crime: {
    murders: by.crime.murders.of(0.691, 2023),
    thefts: by.crime.thefts.of(1550, 2024),
    police: by.crime.police.of(290.8, 2024),
  },
});
