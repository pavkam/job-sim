import { countryModel } from '../kit/country';
import { estimatedBy, withRest } from '../kit/estimate';
import { joined, words } from '../kit/number';
import * as method from '../methods';
import * as note from '../notes';
import * as by from '../series';
import * as table from '../tables';
import { normalTaxation } from '../taxation/normal';
import { euro } from '../money/euro';

export const bulgaria = countryModel({
  name: 'Bulgaria',
  code: 'BGR',
  region: 'Europe and Central Asia',
  incomeLevel: 'High income',

  // Who lives there

  population: {
    size: by.population.size.of(6_430_284, 2025),
    ages: by.population.ages.of(
      { '0_14': 0.1439972347, '15_64': 0.6336467791, '65_plus': 0.2223559863 },
      2025,
    ),
    yearsOfLife: by.population.yearsOfLife.of(75.761, 2024),
    middleAgeOfAdults: by.population.middleAgeOfAdults.of(51.7, 2026),
    yearsLeftAtMiddleAge: by.population.yearsLeftAtMiddleAge.of(27.1, 2026, {
      note: 'At the age of 51.7, if people of each age go on dying as often as now',
    }),
    deathsOfWorkingAge: estimatedBy(method.workingAgeDeathsFromAdultMortality),
    suicides: by.population.suicides.of(9.51, 2021),
    beliefs: by.population.beliefs.of(
      { other: 0.208, christian: 0.647, muslim: 0.098, unaffiliated: 0.047 },
      2021,
      {
        at: 'The World Factbook, edition of January 2026, europe/bu, People and Society: Religions',
        note: 'The Factbook lists: Christian 64.7%, Muslim 9.8%, other 0.1%, none 4.7%, unspecified 20.7% (2021 est.). We add up the groups it names into seven.',
      },
    ),
    cameFrom: table.population.cameFrom.BGR,
    netMigration: by.population.netMigration.of(0.00073, 2024),
  },

  // Work and pay

  work: {
    force: by.work.force.of(3_250_108, 2025),
    employed: by.work.employed.of(3_136_354, 2025),
    unemployed: by.work.unemployed.of(0.035, 2025),
    outForAYear: by.work.outForAYear.of(0.423041, 2025, {
      at: 'UNE_TUNE_SEX_AGE_DUR_NB_A; sex=SEX_T; DUR_AGGREGATE_MGE12 / the sum of all durations given; survey BA:2258',
    }),
    findWorkInAMonth: by.work.findWorkInAMonth.of(0.0416, 2026, {
      at: 'Eurostat lfsi_long_q, wstatus=UNE_EMP, unit=PC_UNE, s_adj=SA, sex=T, mean of last 4 quarters (quarterly 12%)',
    }),
    placeStaysEmpty: by.work.placeStaysEmpty.of(0.914, 2026, {
      note: '0.603 months in 2015, the shortest year, and 1.16 in 2025, the longest. Open places in all kinds of business.',
    }),
    takePart: by.work.takePart.of(0.56546, 2025),
    forTheState: estimatedBy(method.fillClusterMedian),
    selfEmployed: by.work.selfEmployed.of(0.130865, 2025),
    informal: by.work.informal.of(0.03579, 2025, {
      at: 'EMP_NIFL_SEX_RT_A; sex=SEX_T; survey BB:3058',
    }),
    informalOutsideFarms: by.work.informalOutsideFarms.of(0.03085, 2025, {
      at: 'SDG_0831_SEX_ECO_RT_A; sex=SEX_T; classif1=ECO_SECTOR_NAG; survey BB:3058',
    }),
    averagePay: by.work.averagePay.of(18877.836, 2025, {
      at: 'EAR_EMTA_SEX_ECO_CUR_NB_A; ECO_SECTOR_TOTAL; CUR_TYPE_USD; survey BB:3058 (monthly average of employees times 12)',
    }),
    readyForAi: by.work.readyForAi.of(0.577, 2023),
    groups: estimatedBy(method.groupSplitOwn),
    payOfGroups: estimatedBy(method.payByGroup),
    worry: by.work.worry.of(0.236, 2026),
    payMedian: by.work.payMedian.of(0.7659, 2025, {
      at: 'EAR_EMTM_SEX_NB_A / EAR_EMTA_SEX_NB_A; SEX_T; survey BB:3058',
    }),
    bestPaidTenthFrom: estimatedBy(method.payTopTenth),
    paySpreadWithin: estimatedBy(method.paySpreadWithin),
    payOfTenths: by.work.payOfTenths.of(
      {
        d1: 0.01722,
        d2: 0.03771,
        d3: 0.04721,
        d4: 0.058,
        d5: 0.07015,
        d6: 0.08517,
        d7: 0.103,
        d8: 0.1277,
        d9: 0.1643,
        d10: 0.2895,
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
    lowestPay: by.work.lowestPay.oecdMinimumWage.of(0.532, 2025),
    fullTimeHours: by.work.fullTimeHours.of(1.008, 2025, {
      at: 'lfsa_ewhuis, BG, 2025, employees, all occupations: full-time 40.1 over all 39.8 hours',
    }),
    agreementsCover: by.work.agreementsCover.ilostatAgreements.of(0.108, 2016, {
      at: 'ILR_CBCT_NOC_RT_A (FE:3510), 2016',
    }),
    workplaces: by.work.workplaces.eurostatCompanySize.of(
      { large: 0.4563, middle: 0.2222, small: 0.3215 },
      2024,
      { at: 'sbs_sc_ovw, EMP_NR, B-S_X_O_S94, BG, 2024' },
    ),
    payWhereTheyCameFrom: estimatedBy(method.migrantsHome),
    workWhereTheyCameFrom: estimatedBy(method.migrantsHome),
    yearsInTheJob: by.work.yearsInTheJob.of(9.528, 2025),
  },

  jobs: {
    workers: withRest(
      joined(
        by.jobs.workers.of({ doctors: 0.008921 }, 2022),
        by.jobs.workers.of({ primary_teach: 0.012989 }, 2024, {
          at: 'SE.PRM.TCHR 2024 + SE.PRE.TCHR 2018 Teachers in primary and pre-primary education (number, World Bank WDI from UNESCO)',
          note: 'The newest count of each, from two different years: 22,710 primary teachers in 2024 and 18,029 pre-primary teachers in 2018, divided by all workers. The year of this record is the newer one. Teaching assistants and private-school teachers are counted differently between countries.',
        }),
      ),
      estimatedBy(method.occupationSplitOwn, method.detailPublishedNurses, method.detailSplitUs),
    ),
    pay: withRest(
      by.jobs.pay.of({ doctors: 1.83, nurses: 1.23 }, 2022, {
        at: words('OECD DF_REMUN, factor of average annual wage, employees: ', {
          doctors: 'specialists',
          nurses: 'hospital nurses',
        }),
      }),
      estimatedBy(method.payByOccupationUsSpread),
    ),
    hours: withRest(table.jobs.hours.BGR, estimatedBy(method.hoursOfGroup)),
    trainingByLaw: joined(
      by.jobs.trainingByLaw.euDirective200536.of({ doctors: 5, nurses: 3 }, 2026),
      by.jobs.trainingByLaw.euRegulatedProfessions.of({ lawyers: 4 }, 2026, {
        at: 'Search by profession: Lawyer/Barrister/Solicitor; column Qualification level',
        note: '',
      }),
    ),
    byIsco: by.jobs.byIsco.of(
      {
        '1': 242_478,
        '2': 685_319,
        '3': 347_086,
        '4': 195_132,
        '5': 600_011,
        '7': 353_349,
        '8': 365_656,
        '96': 347_323,
      },
      2025,
    ),
    stateByIsic: estimatedBy(method.stateEmploysAccounts),
    byIsic: table.jobs.byIsic.BGR,
    payShare: estimatedBy(method.payShareByGroup),
    gdpShare: estimatedBy(method.gdpShareByGroup),
    spendingShare: estimatedBy(method.consumptionShareByGroup),
    investmentShare: estimatedBy(method.investmentShareByGroup),
    incomeFrom: estimatedBy(method.incomeSourceByGroup),
  },

  // Who loses a job, and who leaves work

  jobLoss: {
    benefit: by.jobLoss.benefit.of(0.77, 2025),
    benefitMonths: by.jobLoss.benefitMonths.of(12, 2025),
    benefitReaches: by.jobLoss.benefitReaches.of(0.394, 2022, { note: '' }),
    assistance: by.jobLoss.assistance.of(0.19, 2025),
    assistanceReaches: estimatedBy(method.assistanceCoverage),
    haveARight: estimatedBy(method.benefitRightAfterJobLoss),
    benefitSteps: by.jobLoss.benefitSteps.of({ m1: 0.77, m13: 0 }, 2025, {
      at: words(
        'OECD DF_NRR, single person without children, previous earnings 100% of the average wage, no earnings while unemployed, without social assistance, month ',
        { m1: '1', m13: '13' },
      ),
    }),
    notice: by.jobLoss.notice.of({ y1: 0.989, y5: 0.989, y10: 0.989 }, 2019, {
      at: words(
        'Panel 2003-2019, EW2020, Bulgaria, Notice period for redundancy dismissal, ',
        { y1: '1 year', y5: '5 years', y10: '10 years' },
        ' of tenure: 4.29 weeks',
      ),
    }),
    severance: by.jobLoss.severance.of({ y1: 1, y5: 1, y10: 1 }, 2019, {
      at: words(
        'Panel 2003-2019, EW2020, Bulgaria, Severance pay for redundancy dismissal, ',
        { y1: '1 year', y5: '5 years', y10: '10 years' },
        ' of tenure: 4.33 weeks',
      ),
    }),
    temporary: by.jobLoss.temporary.eurostatTemporary.of(0.0279, 2025, {
      at: 'lfsa_etgais / lfsa_eegais, 2025, 15 to 74 years: 70.8 of 2540.2 thousand',
    }),
    temporaryByGroup: estimatedBy(method.temporaryByGroup),
    temporaryLasts: by.jobLoss.temporaryLasts.of(9.58, 2025, {
      at: 'lfsa_etgadc, BG, 2025, 15 to 64 years, both sexes; 66% of them said how long',
    }),
    shortTimeMonths: by.jobLoss.shortTimeMonths.of(0, 2026),
  },

  leavingWork: {
    pensionAge: by.leavingWork.pensionAge.of(63.4, 2024, {
      note: 'The current age at which someone who began work at 22 gets a full pension: men 64.6, women 62.2',
    }),
    pension: by.leavingWork.pension.of(0.585, 2024),
    pensionReaches: by.leavingWork.pensionReaches.of(0.93, 2022),
    disabilityReaches: by.leavingWork.disabilityReaches.of(1, 2022),
    retireEarly: estimatedBy(method.earlyExitAgeMix),
    retireEarlyYears: estimatedBy(method.earlyExitYears),
    leaveIll: estimatedBy(method.earlyExitAgeMix),
    leaveIllYears: estimatedBy(method.earlyExitYears),
  },

  // The state

  state: {
    income: by.state.income.oecdTaxes.of(0.182077, 2025, {
      at: 'OECD Global Revenue Statistics (DF_RSGLOBAL), sector S13, 2024, 30.31% of GDP; over IMF WoRLD revenue G1 2024 (65.07% of GDP): 46.6% of the state income; times the state income of the WEO, 39.09% of GDP (2025)',
    }),
    spends: by.state.spends.eurostatEdp.of(0.421, 2025),
    onWelfare: by.state.onWelfare.of(0.1379, 2023),
    onUnemployment: by.state.onUnemployment.imfStateBooks.of(0.00343555, 2023),
    onHealth: by.state.onHealth.of(0.0497369862, 2023),
    onPolice: by.state.onPolice.of(0.0131037, 2023),
    onPrisons: by.state.onPrisons.of(0.00175705, 2023),
    balance: by.state.balance.imfOutlook.of(-0.03009226, 2025),
    debt: by.state.debt.imfOutlook.of(0.29853143, 2025),
    debtHeldAbroad: by.state.debtHeldAbroad.wbQpsd.of(0.424334, 2026),
    interestPaid: by.state.interestPaid.worldBank.of(0.020809, 2024, {
      note: "Interest paid by the central government, 0.5% of GDP over all gross debt. Taken because it is higher than the IMF's bill after interest received (1.26% in 2025), which hides what debt costs where the state earns interest itself. What regions and towns pay is not in it",
    }),
    yearsUntilRepaid: by.state.yearsUntilRepaid.of(8.3, 2026, {
      at: 'IMF Fiscal Monitor April 2026, Methodological and Statistical Appendix, Table A23, Average Term to Maturity, 2026 (years), Bulgaria',
      note: note.debtMaturity,
    }),
    dueWithinYear: by.state.dueWithinYear.of(0.107603, 2025),
    rateOnNewDebt: by.state.rateOnNewDebt.of(0.0393, 2025),
    trusted: estimatedBy(method.gapMedianPeers),
    assetsAbroad: by.state.assetsAbroad.of(0.02284, 2025, {
      note: 'End of 2025. loans and deposits 2.0, bonds 1.0, shares 0.0 billion dollars. A fund that the country counts outside the state is not in it, nor are the reserves of the central bank.',
    }),
    stateOwesTo: by.state.stateOwesTo.eurostatGov10ddGgd.of(
      { abroad: 0.5029, banks: 0.3908, central_bank: 0, funds: 0.08781, others: 0.0185 },
      2025,
      {
        at: 'gov_10dd_ggd, GD, S13, TOTAL, MIO_NAC, BG, 2025, sector2 S2, S121, S122_S123, S124-S129 over S1_S2',
      },
    ),
    invests: by.state.invests.oecdGovernmentAccounts.of(0.04783, 2025),
    stateOwesIn: by.state.stateOwesIn.eurostatDebtCurrency.of(
      { other: 0.00097, EUR: 0.96236, USD: 0.03666 },
      2025,
      {
        at: 'gov_10dd_dcur, S13, GD, BG, 2025, currency of issue NAC, FOR, EUR, USD',
        note: { EUR: 'In euros or in leva. The euro is its money since 1 January 2026.', rest: '' },
      },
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
        other: 0.000172611,
        consumption: 0.0869271,
        income: 0.0205771,
        profit: 0.0173337,
        property: 0.00312191,
        social: 0.0529824,
        trade: 0.000961806,
      },
      2025,
      {
        at: words(
          'OECD Global Revenue Statistics (DF_RSGLOBAL), sector S13, 2024, 30.31% of GDP; this kind is ',
          {
            other: '0.1%',
            consumption: '47.7%',
            income: '11.3%',
            profit: '9.5%',
            property: '1.7%',
            social: '29.1%',
            trade: '0.5%',
          },
          ' of the taxes, applied to tax_revenue',
        ),
        note: {
          other:
            'Income tax without a known payer: 15.1 million EUR in 2024 for the whole state, published by the OECD under heading 1300. That is 0.05% of all taxes, by our calculation. Nobody says whether people or companies paid it, so it stays here',
          rest: '',
        },
      },
    ),
  }),

  // Money and banks

  currency: euro,

  money: {
    inflationThisYear: by.money.inflationThisYear.of(0.04909, 2026, {
      note: 'From December to December: 6.5%',
    }),
    targetSince: by.money.targetSince.of(2026, 2026),
    aim: by.money.aim.ecbFx.of({ market: 1 }, 2026),
    heldDown: by.money.heldDown.ecbInterventions.of({ no: 1 }, 2022),
  },

  banks: {
    moneyKeptForTime: by.banks.moneyKeptForTime.of(0.261, 2025, {
      note: 'Of companies’ money 17%, of people’s 30%',
    }),
    capital: by.banks.capital.of(0.1142, 2025),
    capitalForRisk: by.banks.capitalForRisk.of(0.2274, 2020),
    badLoans: by.banks.badLoans.of(0.02823396455, 2025),
    officeLoans: estimatedBy(method.officeLoansEba),
    officesEmpty: estimatedBy(method.officeVacancyNatural),
    countryOwesBanksAbroad: by.banks.countryOwesBanksAbroad.of(8_887_000_000, 2025, {
      at: 'WS_LBS_D_PUB, 2025-Q4, stocks, claims, loans and deposits (G), all reporting countries (5A), counterparty BG',
    }),
    loansInForeignMoney: by.banks.loansInForeignMoney.of(
      { companies: 0.00732, households: 0.0002435 },
      2026,
      {
        at: {
          companies:
            'BSI.M.BG.N.A.A20.A.1.U6.2240.Z06.E / BSI.M.BG.N.A.A20.A.1.U6.2240.Z01.E, 2026-11',
          households:
            'BSI.M.BG.N.A.A20.A.1.U6.2250.Z06.E / BSI.M.BG.N.A.A20.A.1.U6.2250.Z01.E, 2026-11',
        },
      },
    ),
    countryOwesAbroadWithinAYear: by.banks.countryOwesAbroadWithinAYear.wbQeds.of(0.1131, 2025),
  },

  // Trade, and what is owned abroad

  abroad: {
    inWhatHouseholdsBuy: by.abroad.inWhatHouseholdsBuy.figaro.of(0.4355, 2024, {
      at: 'FIGARO naio_10_fcp_ii4, 2024, c_dest BG, column P3_S14 (households), with the imports of every industry for the content of home-made products',
      note: 'Of what households buy, 29.6% is imported as it is or bought abroad and 14.0% is the imported part of things made at home. At basic prices, without taxes on products.',
    }),
    fuel: by.abroad.fuel.of(-0.0354, 2025, {
      note: 'Exports of fuel 2.7% of GDP, imports 6.2%. Positive: the country loses when the price falls.',
    }),
    metals: by.abroad.metals.of(0.0168, 2025, {
      note: 'Exports of ores and metals 5.7% of GDP, imports 4.0%. Positive: the country loses when the price falls.',
    }),
    food: by.abroad.food.of(-0.0025, 2025, {
      note: 'Exports of food 6.0% of GDP, imports 6.2%. Positive: the country loses when the price falls.',
    }),
    visitorsSpend: by.abroad.visitorsSpend.of(0.0370512, 2025),
    travellersSpend: by.abroad.travellersSpend.of(0.0173732, 2025),
    sentHome: by.abroad.sentHome.of(0.0197121, 2025),
    sentAway: by.abroad.sentAway.of(0.00425332, 2025),
    exportsBilledIn: by.abroad.exportsBilledIn.of(
      { other: 1.907e-8, EUR: 0.7003, USD: 0.2997 },
      2023,
      { note: note.exportsBilledIn2 },
    ),
    importsBilledIn: by.abroad.importsBilledIn.of(
      { other: 0.0008457, EUR: 0.8309, USD: 0.1683 },
      2023,
      { note: note.importsBilledIn2 },
    ),
    soldAtWorldPrice: by.abroad.soldAtWorldPrice.of(
      { food: 0.1202, fuel: 0.0566, metals: 0.1076 },
      2025,
    ),
    boughtAtWorldPrice: by.abroad.boughtAtWorldPrice.of(
      { food: 0.1164, fuel: 0.1104, metals: 0.0815 },
      2025,
    ),
    countryOwnsAbroad: by.abroad.countryOwnsAbroad.imfIipKinds.of(
      {
        all: 0.9409,
        bonds: 0.1663,
        derivatives: 0.001007,
        direct: 0.1121,
        loans: 0.2271,
        reserves: 0.3598,
        shares: 0.0745,
      },
      2025,
    ),
    countryOwesAbroad: by.abroad.countryOwesAbroad.of(
      {
        all: 0.9828,
        bonds: 0.1401,
        derivatives: 0.001168,
        direct: 0.5729,
        loans: 0.2633,
        shares: 0.005306,
      },
      2025,
    ),
    earns: by.abroad.earns.of(
      {
        all: 0.00955,
        bonds: 0.004212,
        direct: 0.003796,
        loans: 0.0009778,
        reserves: -0.0006497,
        shares: 0.001214,
      },
      2025,
      {
        note: {
          reserves: 'Below zero, as losses or loans the other way round are taken off.',
          rest: '',
        },
      },
    ),
    pays: by.abroad.pays.of(
      { all: 0.08169, bonds: 0.004444, direct: 0.07364, loans: 0.003578, shares: 0.00002717 },
      2025,
    ),
    rateOfOtherBanks: estimatedBy(method.policyRateAbroad),
    sellsMachines: by.abroad.sellsMachines.of(0.001456, 2023, {
      at: 'naio_10_fcp_ii4; c_orig=BG; all c_dest but its own; ind_ava=J62_63+C26+C28; all ind_use; 2023',
    }),
    countryOwnsAbroadIn: estimatedBy(method.currencySharesFilled),
    countryOwesAbroadIn: estimatedBy(method.currencySharesFilled),
    agreements: table.abroad.agreements.BGR,
  },

  links: {
    sellsTo: table.links.sellsTo.BGR,
    holdsStateBondsOf: table.links.holdsStateBondsOf.BGR,
    holdsBondsOf: table.links.holdsBondsOf.BGR,
    holdsSharesOf: joined(
      by.links.holdsSharesOf.imfHoldings.of({ other: 749_700_000 }, 2025, {
        at: 'Sum of 215 smaller pairs of the same source',
        note: 'All partners each below 0.1% of the GDP of BGR, 215 of them, added up.',
      }),
      by.links.holdsSharesOf.imfHoldingsMeasured.of(
        {
          AUT: 249_600_000,
          BEL: 1_217_000_000,
          BRA: 169_000_000,
          CYM: 146_400_000,
          CZE: 157_800_000,
          DEU: 855_500_000,
          FRA: 680_200_000,
          IRL: 632_900_000,
          LUX: 2_166_000_000,
          NLD: 251_000_000,
          USA: 2_619_000_000,
        },
        2025,
        {
          note: words('Shares of companies and funds of ', {
            AUT: 'AUT held by residents of BGR as portfolio (stakes under 10%), end of 2025.',
            BEL: 'BEL held by residents of BGR as portfolio (stakes under 10%), end of 2025. Many of the companies and funds of BEL only pass the money on to other countries.',
            BRA: 'BRA held by residents of BGR as portfolio (stakes under 10%), end of 2025.',
            CYM: 'CYM held by residents of BGR as portfolio (stakes under 10%), end of 2025. Many of the companies and funds of CYM only pass the money on to other countries.',
            CZE: 'CZE held by residents of BGR as portfolio (stakes under 10%), end of 2025.',
            DEU: 'DEU held by residents of BGR as portfolio (stakes under 10%), end of 2025.',
            FRA: 'FRA held by residents of BGR as portfolio (stakes under 10%), end of 2025.',
            IRL: 'IRL held by residents of BGR as portfolio (stakes under 10%), end of 2025. Many of the companies and funds of IRL only pass the money on to other countries.',
            LUX: 'LUX held by residents of BGR as portfolio (stakes under 10%), end of 2025. Many of the companies and funds of LUX only pass the money on to other countries.',
            NLD: 'NLD held by residents of BGR as portfolio (stakes under 10%), end of 2025. Many of the companies and funds of NLD only pass the money on to other countries.',
            USA: 'USA held by residents of BGR as portfolio (stakes under 10%), end of 2025.',
          }),
        },
      ),
    ),
    ownsCompaniesIn: table.links.ownsCompaniesIn.BGR,
    profitsControlledFrom: table.links.profitsControlledFrom.BGR,
  },

  // What the country makes

  economy: {
    gdp: by.economy.gdp.worldBank.of(131_374_927_500, 2025),
    gdpAtHomePrices: by.economy.gdpAtHomePrices.of(287_274_309_900, 2025),
    growth: by.economy.growth.of(0.03016524427, 2025),
    usualGrowth: by.economy.usualGrowth.of(0.02467, 2031, {
      note: 'Middle of the last three years of the forecast: 2.5, 2.5, 2.4%',
    }),
    usualRiseOfPrices: by.economy.usualRiseOfPrices.of(0.0293, 2031, {
      note: 'Middle of the last three years of the forecast: 2.9, 3.1, 2.8%',
    }),
    inflation: by.economy.inflation.of(0.04580843552, 2025),
    inflationExpected: by.economy.inflationExpected.of(0.0339209, 2031, {
      note: 'Yearly projections: 2026 4.9%, 2027 4.8%, 2028 3.4%, 2029 2.5%, 2030 2.4%, 2031 2.2%',
    }),
    inflationByYear: joined(
      by.economy.inflationByYear.of({ '2026': 0.049088 }, 2026, {
        note: note.inflationExpectedByYear,
      }),
      by.economy.inflationByYear.of({ '2027': 0.048356 }, 2027),
      by.economy.inflationByYear.of({ '2028': 0.034457 }, 2028),
      by.economy.inflationByYear.of({ '2029': 0.025457 }, 2029),
      by.economy.inflationByYear.of({ '2030': 0.024067 }, 2030),
      by.economy.inflationByYear.of({ '2031': 0.022457 }, 2031),
    ),
    householdsBuy: by.economy.householdsBuy.worldBank.of(0.5766950873, 2025),
    investment: by.economy.investment.worldBank.of(0.2085732149, 2025),
    stateBuys: by.economy.stateBuys.worldBank.of(0.2102212325, 2025),
    exports: by.economy.exports.worldBank.of(0.5084756641, 2025),
    imports: by.economy.imports.worldBank.of(0.5187677992, 2025),
    goesToWorkers: by.economy.goesToWorkers.of(0.50717, 2025, { note: note.labourShare }),
    capitalPerGdp: by.economy.capitalPerGdp.of(2.7839, 2023),
    wearOfCapital: by.economy.wearOfCapital.of(0.0558, 2023),
    wearsOutWithoutHomes: by.economy.wearsOutWithoutHomes.of(0.0545, 2022, {
      note: 'Everything that wears out is 11.3% of GDP, homes 5.8%',
    }),
    homes: by.economy.homes.of(1.6457, 2023),
    wearOfHomes: by.economy.wearOfHomes.of(0.0353, 2024, {
      at: 'Eurostat nama_10_nfa_st (N111N, all industries, CLV15_MNAC) and nama_10_a64_p5 (N111G, P51G, CLV15_MNAC), 12 years to 2024',
    }),
    resourceRents: by.economy.resourceRents.of(0.0092, 2021),
    slumpsLast: estimatedBy(method.slumpMonths),
    miningIsFuel: by.economy.miningIsFuel.of(0.451, 2024),
    miningIsTheStates: estimatedBy(method.miningStateShareFill),
  },

  industries: {
    valueAdded: table.industries.valueAdded.BGR,
    paysEmployees: table.industries.paysEmployees.BGR,
    workForThemselves: withRest(
      joined(
        by.industries.workForThemselves.ilostatStatusKind.of(
          {
            agri: 0.3507,
            construction: 0.1524,
            info_comms: 0.08208,
            real_estate: 0.3764,
            admin_support: 0.06996,
            arts_sport: 0.2048,
            personal_household: 0.4357,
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
                arts_sport: 'R,',
                personal_household: 'S,',
              },
              ' 2025',
            ),
          },
        ),
        by.industries.workForThemselves.ilostatStatusKindStatusByRest.of(
          { mining: 0.005108, utilities: 0.009533, education: 0.01135 },
          2025,
          {
            at: words(
              'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 ',
              { mining: 'B,', utilities: 'D E,', education: 'P,' },
              ' 2025',
            ),
          },
        ),
        by.industries.workForThemselves.eurostatNamaEmp.of({ public_admin: 0 }, 2024, {
          at: 'Eurostat nama_10_a64_e, THS_PER, EMP_DC, SAL_DC and SELF_DC, NACE O, 2024',
        }),
      ),
      estimatedBy(method.kindPayGroup),
    ),
    peopleInLarge: table.industries.peopleInLarge.BGR,
    salesOfLarge: table.industries.salesOfLarge.BGR,
    workers: estimatedBy(method.sectorSplitOwn),
    buysFrom: table.industries.buysFrom.BGR,
    soldToHouseholds: table.industries.soldToHouseholds.BGR,
    soldToTheState: table.industries.soldToTheState.BGR,
    soldAsInvestment: table.industries.soldAsInvestment.BGR,
    soldAbroad: table.industries.soldAbroad.BGR,
    groups: estimatedBy(method.groupBySectorCluster),
    buildsFor: withRest(
      by.industries.buildsFor.of({ business: 0.352, state: 0.292 }, 2023),
      estimatedBy(method.constructionShareSplit),
    ),
    capital: withRest(table.industries.capital.BGR, estimatedBy(method.capitalFill)),
    householdsBuy: table.industries.householdsBuy.BGR,
    householdsBuyAbroad: table.industries.householdsBuyAbroad.BGR,
  },

  companies: {
    debt: by.companies.debt.of(0.5402, 2024),
    bankLoans: by.companies.bankLoans.of(0.2401, 2025, {
      at: 'ECB BSI.M.BG.N.A.A20.A.1.U2.2240.Z01.E, loans to companies by banks, December 2025, over GDP (Eurostat nama_10_gdp, B1GQ, CP_MEUR)',
    }),
    loansFromMonetaryInstitutions: by.companies.loansFromMonetaryInstitutions.of(
      0.4569261231612163,
      2024,
      {
        at: 'Eurostat, BGR, 2024 Q4. Non-consolidated S11, nasq_10_f_bs and nasq_10_f_cp, million euros. Loans 53410.6 and bonds 1890.9. Local monetary institutions lent 25268.7 in loans. Their holdings of bonds stay with other lenders.',
      },
    ),
    borrowingFromAbroad: by.companies.borrowingFromAbroad.of(0.29489977667875195, 2024, {
      at: 'Eurostat, BGR, 2024 Q4. Non-consolidated S11, nasq_10_f_bs and nasq_10_f_cp, million euros. Loans 53410.6 and bonds 1890.9. Deduct loans of 38132.2 and bonds of 860.9 held here from the combined total.',
    }),
    loanRate: by.companies.loanRate.wbLendingRate.of(0.0424, 2025),
    cash: by.companies.cash.eurostatFinAccounts.of(0.3737, 2024),
    profitsOwnedAbroad: by.companies.profitsOwnedAbroad.of(0.1461, 2023, {
      at: 'IMF BOP, debit: D_F5_D4S (direct investment income on equity, with reinvested earnings) + P_F5_D4S (portfolio equity income) when reported for every year, 2021, 2022, 2023, 0.072 of GDP (World Bank NY.GDP.MKTP.CD); over GDP times one minus the labour share (0.4928 of GDP)',
    }),
    profitsFromAbroad: by.companies.profitsFromAbroad.of(0.0054, 2023),
    machinesFromAbroad: by.companies.machinesFromAbroad.of(0.4736, 2023, {
      at: 'naio_10_fcp_ii4; c_dest=BG; ind_ava=J62_63+C26+C28; all ind_use; 2023',
      note: 'Imported over all use of software and computer services, computers and electronics, and machinery (J62_63 0.13, C26 0.94, C28 0.82)',
    }),
    marketValue: by.companies.marketValue.of(0.0850891, 2025),
    pricePerProfit: estimatedBy(method.fillMedian),
    safeReturn: estimatedBy(method.safeReturn),
    ownersAskForRisk: by.companies.ownersAskForRisk.of(0.063, 2026),
    lendersAskForRisk: estimatedBy(method.lendersAskRisk),
    lostToCrime: estimatedBy(method.businessCrimeScaled),
    theftInsured: estimatedBy(method.insuredTheftScaled),
    capital: by.companies.capital.eurostatNfaIndustry.of(1.7978, 2022),
    borrowed: by.companies.borrowed.of(0.373, 2025),
    profitTax: by.companies.profitTax.of(0.1, 2026),
    newCapitalTax: by.companies.newCapitalTax.of(0.04437, 2025),
    businessesClose: table.companies.businessesClose.BGR,
    businessesOpen: table.companies.businessesOpen.BGR,
    businessesLeftAfter1: table.companies.businessesLeftAfter1.BGR,
    businessesLeftAfter3: table.companies.businessesLeftAfter3.BGR,
    businessesLeftAfter5: table.companies.businessesLeftAfter5.BGR,
    employersClose: table.companies.employersClose.BGR,
    employersCloseBySize: withRest(
      by.companies.employersCloseBySize.of(
        { '1_4': 0.08405, '5_9': 0.02463, '10_plus': 0.01127, all: 0.06486 },
        2023,
      ),
      estimatedBy(method.largeClosingElsewhere),
    ),
    staffInClosingBySize: withRest(
      by.companies.staffInClosingBySize.of(
        { '1_4': 0.06777, '5_9': 0.02375, '10_plus': 0.005532, all: 0.01763 },
        2023,
      ),
      estimatedBy(method.largeClosingElsewhere),
    ),
    employersOpen: table.companies.employersOpen.BGR,
    employersLeftAfter1: table.companies.employersLeftAfter1.BGR,
    employersLeftAfter3: table.companies.employersLeftAfter3.BGR,
    employersLeftAfter5: table.companies.employersLeftAfter5.BGR,
    peoplePerPlace: table.companies.peoplePerPlace.BGR,
  },

  farms: {
    capitalPerWorker: estimatedBy(method.farmCapital),
    workers: by.farms.workers.of(
      { alone: 0.2515, employees: 0.6493, employers: 0.06314, helping: 0.03603 },
      2025,
      { at: 'EMP_TEMP_SEX_STE_ECO_NB, BA:2258, ECO_AGGREGATE_AGR, 2025' },
    ),
    familiesMake: by.farms.familiesMake.of(0.459, 2020, {
      at: 'ef_m_farmleg, standard output in euro, legal form, BG, 2020',
    }),
  },

  // Households and homes

  households: {
    income: by.households.income.of(
      {
        d1: 0.021,
        d2: 0.0389,
        d3: 0.0513,
        d4: 0.0616,
        d5: 0.0711,
        d6: 0.0824,
        d7: 0.0964,
        d8: 0.1158,
        d9: 0.1501,
        d10: 0.3114,
      },
      2023,
      { note: note.incomeShareByBand3 },
    ),
    inequality: by.households.inequality.of(0.3947, 2023, { note: note.gini3 }),
    wealth: estimatedBy(method.fillMedian),
    spend: estimatedBy(method.fillMedian),
    save: estimatedBy(method.fillMedian),
    payTaxes: estimatedBy(method.taxProgressivity),
    savingsLast: estimatedBy(method.savingsMonthsFindex),
    mortgages: by.households.mortgages.of(0.15432, 2024, {
      at: 'IMF Global Debt Database GDD, F3T4_S14_POGDP_PT (household loans and debt securities, % of GDP): all household debt 0.25898 of GDP, times the share of home loans',
      note: 'Loans for homes are 59.6% of what banks lent to households at home (ECB BSI, A22 over A20, U6, 2250), 2026-11',
    }),
    otherDebt: by.households.otherDebt.of(0.10466, 2024, {
      at: 'IMF Global Debt Database GDD, F3T4_S14_POGDP_PT (household loans and debt securities, % of GDP): all household debt 0.25898 of GDP, times one minus the share of home loans',
      note: 'Loans for homes are 59.6% of what banks lent to households at home (ECB BSI, A22 over A20, U6, 2250), 2026-11',
    }),
    loansWithMovingRate: estimatedBy(method.loansFollowByYears),
    loansGrew: by.households.loansGrew.of(0.213, 2026, {
      at: 'BSI.M.BG.N.A.A20T.A.I.U2.2250.Z01.A, 2026-10',
    }),
    shortOfMoney: estimatedBy(method.shortOfMoneyLink),
    shortOfMoneyOweHomeLoans: estimatedBy(method.shortOfMoneyLoans),
    shortOfMoneyOweOtherLoans: estimatedBy(method.shortOfMoneyLoans),
    shortOfMoneyIncome: estimatedBy(method.shortOfMoneyLoans),
    shortOfMoneySpending: estimatedBy(method.shortOfMoneyLoans),
    shortOfMoneyOwns: estimatedBy(method.shortOfMoneyLoans),
    becomesShortOfMoney: estimatedBy(method.becomesShortElsewhere),
    cannotPayAMonthOfBasics: by.households.cannotPayAMonthOfBasics.of(0.424, 2025),
    mortgagesUnpaid: by.households.mortgagesUnpaid.of(0.005, 2026),
    eatOutCheaply: estimatedBy(method.eatingOutCheapFill),
    owns: by.households.owns.eurostatHouseholdBalanceSheets.of(2.924, 2023),
    holds: by.households.holds.eurostatHouseholdBalanceSheets.of(
      {
        bonds: 0.0026031,
        business_unlisted: 0.14426,
        deposits: 0.15348,
        equity_listed: 0.013422,
        housing: 0.63968,
        pensions: 0.046549,
      },
      2023,
    ),
    rent: by.households.rent.oecdRentsPaid.of(0.0079, 2024),
    rentByIncome: by.households.rentByIncome.of(
      { q1: 0.003, q2: 0.004, q3: 0.007, q4: 0.003, q5: 0.005 },
      2020,
    ),
    homes: table.households.homes.BGR,
    tenantsMove: estimatedBy(method.tenantsMoved),
    runningRents: estimatedBy(method.rentRuleFilled),
    povertyLine: by.households.povertyLine.of(3695, 2025, {
      at: 'PIP pip endpoint, year 2025, fill_gaps, column spl: 18.089 international dollars of 2021 a day',
      note: '18.09 a day in international dollars of 2021. The newest survey is of 2023, and the World Bank carries it on to 2025. What one person lives on, after taxes and help from the state; pay is before tax, and one pay often feeds a family.',
    }),
    belowPovertyLine: by.households.belowPovertyLine.of(0.1688, 2025),
    livesAs: by.households.livesAs.of(
      {
        alone: 0.1436,
        couple_children: 0.4223,
        couple: 0.1855,
        parent_alone: 0.04309,
        wider: 0.2055,
      },
      2024,
      {
        at: words(
          'GED_TWAP_HHT_NB, BA:2258, ',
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
          alone: 0.8704,
          couple_children: 0.9304,
          couple: 0.8829,
          parent_alone: 0.9386,
          wider: 0.8452,
        },
        women: {
          alone: 0.8598,
          couple_children: 0.8265,
          couple: 0.8208,
          parent_alone: 0.7999,
          wider: 0.7495,
        },
      },
      2024,
      {
        at: words(
          'GED_PEPR_SEX_HHT_CHL_RT, BA:2258, ',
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
    online: by.households.online.of(0.7968, 2025),
    electricity: by.households.electricity.of(1, 2024),
  },

  homes: {
    tenure: by.homes.tenure.oecdHm13.of(
      {
        other: 0.1071,
        own_mortgage: 0.01204,
        own_outright: 0.8404,
        rent_market: 0.02552,
        rent_reduced: 0.01488,
      },
      2024,
    ),
    regularRises: by.homes.regularRises.of(0, 2023),
    land: by.homes.land.of(0.2119, 2023),
    rentYield: by.homes.rentYield.of(0.0292, 2023),
    tax: estimatedBy(method.homeTaxSplit),
    upkeep: estimatedBy(method.homeUpkeepMedian),
    taxOfGdp: estimatedBy(method.homeTaxGdp),
    sold: by.homes.sold.of(0.02172, 2025, {
      at: 'prc_hpi_hsna, all homes, number, 2025 (92497), over cens_21dwop_r3, conventional dwellings, 2021 (4258585)',
    }),
    loanYears: estimatedBy(method.homeLendingMedian),
    loansWithMovingRate: by.homes.loansWithMovingRate.of(0.9951, 2026, {
      at: 'RAI.M.BG.SVLHPHH.EUR.MIR.Z, mean of 2025-11 to 2026-10',
      note: 'New loans of the last twelve months, from 99.2 to 99.8% by month. Older loans can differ',
    }),
  },

  baskets: {
    spending: table.baskets.spending.BGR,
    byIndustry: table.baskets.byIndustry.BGR,
    incomeFrom: estimatedBy(method.fillMedian),
  },

  // Crime

  crime: {
    murders: by.crime.murders.of(1.089, 2023),
    thefts: by.crime.thefts.of(442.1, 2024),
    police: by.crime.police.of(452.3, 2024),
  },
});
