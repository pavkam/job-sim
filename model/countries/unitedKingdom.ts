import { countryModel } from '../kit/country';
import { estimatedBy, withRest } from '../kit/estimate';
import { joined, measured, modelled, months, share, words, years } from '../kit/number';
import * as method from '../methods';
import { floatingCurrency } from '../money/currency';
import * as note from '../notes';
import * as by from '../series';
import * as from from '../sources';
import * as table from '../tables';
import { normalTaxation } from '../taxation/normal';

export const unitedKingdom = countryModel({
  name: 'United Kingdom',
  code: 'GBR',
  region: 'Europe and Central Asia',
  incomeLevel: 'High income',

  // Who lives there

  population: {
    size: by.population.size.of(69_502_000, 2025),
    ages: by.population.ages.of(
      { '0_14': 0.1696477299, '15_64': 0.6333253376, '65_plus': 0.1970269325 },
      2025,
    ),
    yearsOfLife: by.population.yearsOfLife.of(81.387, 2024),
    middleAgeOfAdults: by.population.middleAgeOfAdults.of(49.3, 2026),
    yearsLeftAtMiddleAge: by.population.yearsLeftAtMiddleAge.of(34.1, 2026, {
      note: 'At the age of 49.3, if people of each age go on dying as often as now',
    }),
    deathsOfWorkingAge: estimatedBy(method.workingAgeDeathsFromAdultMortality),
    suicides: by.population.suicides.of(9.55, 2021),
    beliefs: by.population.beliefs.of(
      { other: 0.092, christian: 0.595, hindu: 0.013, muslim: 0.044, unaffiliated: 0.257 },
      2011,
      {
        at: 'The World Factbook, edition of January 2026, europe/uk, People and Society: Religions',
        note: 'The Factbook lists: Christian (includes Anglican, Roman Catholic, Presbyterian, Methodist) 59.5%, Muslim 4.4%, Hindu 1.3%, other 2%, unspecified 7.2%, none 25.7% (2011 est.). We add up the groups it names into seven.',
      },
    ),
    cameFrom: table.population.cameFrom.GBR,
    netMigration: by.population.netMigration.of(0.00508, 2024),
  },

  // Work and pay

  work: {
    force: by.work.force.of(35_951_894, 2025),
    employed: by.work.employed.of(34_191_689, 2025),
    unemployed: by.work.unemployed.of(0.04896, 2025),
    outForAYear: by.work.outForAYear.of(0.237137, 2025, {
      at: 'UNE_TUNE_SEX_AGE_DUR_NB_A; sex=SEX_T; DUR_AGGREGATE_MGE12 / the sum of all durations given; survey BA:666',
      note: note.longTermUnemployedShare4,
    }),
    findWorkInAMonth: estimatedBy(method.jobFindingFromLongTerm),
    takePart: by.work.takePart.of(0.62252, 2025),
    forTheState: by.work.forTheState.workSurveys.of(0.239384, 2025, {
      at: 'EMP_TEMP_SEX_AGE_INS_NB_A; sex=SEX_T; survey BA:666',
    }),
    selfEmployed: by.work.selfEmployed.of(0.132187, 2025),
    informal: by.work.informal.of(0.1981, 2018, {
      at: 'EMP_NIFL_SEX_RT_A; sex=SEX_T; survey BB:3056',
    }),
    informalOutsideFarms: by.work.informalOutsideFarms.of(0.19481, 2018, {
      at: 'SDG_0831_SEX_ECO_RT_A; sex=SEX_T; classif1=ECO_SECTOR_NAG; survey BB:3056',
    }),
    averagePay: by.work.averagePay.of(49878.636, 2025, {
      at: 'EAR_EMTA_SEX_ECO_CUR_NB_A; ECO_SECTOR_TOTAL; CUR_TYPE_USD; survey BA:666 (monthly average of employees times 12)',
    }),
    readyForAi: by.work.readyForAi.of(0.731, 2023),
    groups: estimatedBy(method.groupSplitOwn),
    payOfGroups: estimatedBy(method.payByGroup),
    payMedian: by.work.payMedian.of(0.8579, 2025, {
      at: 'EAR_EMTM_SEX_NB_A / EAR_EMTA_SEX_NB_A; SEX_T; survey BA:666',
    }),
    bestPaidTenthFrom: estimatedBy(method.payTopTenth),
    paySpreadWithin: estimatedBy(method.paySpreadWithin),
    payOfTenths: by.work.payOfTenths.of(
      {
        d1: 0.01361,
        d2: 0.02933,
        d3: 0.04346,
        d4: 0.05632,
        d5: 0.06884,
        d6: 0.08358,
        d7: 0.1016,
        d8: 0.1256,
        d9: 0.1616,
        d10: 0.316,
      },
      2025,
    ),
    bornAbroad: by.work.bornAbroad.of(0.213, 2025, {
      at: 'ILOSTAT EMP_TEMP_SEX_OCU_CBR_NB_A, 2025, survey BA:666, OCU_ISCO08_TOTAL, CBR_BIR_FOREIGN / CBR_BIR_TOTAL',
    }),
    withoutCitizenship: by.work.withoutCitizenship.of(0.1654, 2025, {
      at: 'ILOSTAT EMP_TEMP_SEX_OCU_CCT_NB_A, 2025, survey BA:666, OCU_ISCO08_TOTAL, CCT_CIT_NONCIT / CCT_CIT_TOTAL',
    }),
    bornAbroadByGroup: estimatedBy(method.migrantsByGroup),
    withoutCitizenshipByGroup: estimatedBy(method.migrantsByGroup),
    mustLeaveWithin: estimatedBy(method.mustLeave),
    ageWithoutCitizenship: estimatedBy(method.noncitizenAge),
    lowestPay: by.work.lowestPay.oecdMinimumWage.of(0.619, 2025),
    fullTimeHours: by.work.fullTimeHours.of(1.151, 2019, {
      at: 'lfsa_ewhuis, UK, 2019, employees, all occupations: full-time 42 over all 36.5 hours',
    }),
    agreementsCover: by.work.agreementsCover.oecdAgreements.of(0.399, 2025),
    workplaces: by.work.workplaces.oecdCompanySize.of(
      { large: 0.6204, middle: 0.1863, small: 0.1933 },
      2018,
    ),
    payWhereTheyCameFrom: estimatedBy(method.migrantsHome),
    workWhereTheyCameFrom: estimatedBy(method.migrantsHome),
    yearsInTheJob: by.work.yearsInTheJob.of(9.405, 2023),
  },

  jobs: {
    workers: withRest(
      joined(
        by.jobs.workers.of({ doctors: 0.006616 }, 2023),
        by.jobs.workers.of({ primary_teach: 0.006733 }, 2024, {
          at: 'SE.PRM.TCHR 2024 + SE.PRE.TCHR 2018 Teachers in primary and pre-primary education (number, World Bank WDI from UNESCO)',
          note: 'The newest count of each, from two different years: 202,368 primary teachers in 2024 and 27,850 pre-primary teachers in 2018, divided by all workers. The year of this record is the newer one. Teaching assistants and private-school teachers are counted differently between countries.',
        }),
      ),
      estimatedBy(method.occupationSplitOwn, method.detailPublishedNurses, method.detailSplitUs),
    ),
    pay: withRest(
      joined(
        by.jobs.pay.of({ doctors: 2.51 }, 2023, {
          at: 'OECD DF_REMUN, factor of average annual wage, employees: mean of general practitioners and specialists',
          note: note.payByOccupation2,
        }),
        by.jobs.pay.of({ nurses: 0.86 }, 2024, {
          at: 'OECD DF_REMUN, factor of average annual wage, employees: hospital nurses',
          note: note.payByOccupation3,
        }),
      ),
      estimatedBy(method.payByOccupationUsSpread),
    ),
    hours: withRest(table.jobs.hours.GBR, estimatedBy(method.hoursOfGroup)),
    trainingByLaw: joined(
      measured(
        years({ teachers: 3, primary_teach: 3 }),
        from.gbrTeacherRules.at(
          'Schedule 2, paragraph 7: a first degree and a course of teacher training',
          2026,
          'England, for schools of the state. The law names a degree, not years: 360 credits at 120 in a usual year (credit framework of the Quality Assurance Agency, PDF pages 15 and 29). Academies and private schools may take others',
        ),
        method.trainingByLaw,
      ),
      measured(
        years({ doctors: 0 }),
        from.gbrMedicalAct.at(
          'Section 5; its subsection (2A) was taken out on 31 December 2020',
          2026,
          'Only a doctor on the register may practise. It names no number of years. Until 2020 the common law of Europe held here, with five years',
        ),
        method.trainingByLaw,
      ),
      measured(
        years({ nurses: 3 }),
        from.gbrNursingStandards.at(
          'Part 3, standard 2.12, PDF page 9: at least three academic years and 4,600 hours',
          2026,
        ),
        method.trainingByLaw,
      ),
    ),
    openByLaw: joined(
      measured(
        share({ child_carers: 1 }),
        from.gbrEarlyYears.at(
          'Paragraph 1.4, PDF page 6: who holds no recognised diploma “can only work as an unqualified member of staff in an early years setting”',
          2026,
          'England. A nursery needs some staff with a diploma beside them. Scotland, Wales and Northern Ireland have rules of their own, which we have not read',
        ),
        method.openByLaw,
      ),
      measured(
        share({ health_carers: 1 }),
        from.gbrCareStaffing.at(
          'Regulation 18 (1) and (2)(a), with its guidance: the employer deploys competent staff and trains them after they begin',
          2026,
          'England. The other three countries keep registers of carers, which we have not read',
        ),
        method.openByLaw,
      ),
    ),
    byIsco: by.jobs.byIsco.of(
      {
        '1': 5_569_271,
        '2': 8_599_817,
        '3': 4_835_772,
        '4': 3_030_506,
        '5': 5_105_370,
        '7': 2_094_284,
        '8': 1_481_176,
        '96': 3_475_495,
      },
      2025,
    ),
    stateByIsic: table.jobs.stateByIsic.GBR,
    byIsic: table.jobs.byIsic.GBR,
    payShare: estimatedBy(method.payShareByGroup),
    gdpShare: estimatedBy(method.gdpShareByGroup),
    spendingShare: estimatedBy(method.consumptionShareByGroup),
    investmentShare: estimatedBy(method.investmentShareByGroup),
    incomeFrom: estimatedBy(method.incomeSourceByGroup),
  },

  // Who loses a job, and who leaves work

  jobLoss: {
    benefit: by.jobLoss.benefit.of(0.11, 2025),
    benefitMonths: by.jobLoss.benefitMonths.of(60, 2025),
    benefitReaches: by.jobLoss.benefitReaches.of(0.941, 2022, { note: '' }),
    assistance: by.jobLoss.assistance.of(0.37, 2025),
    assistanceReaches: estimatedBy(method.assistanceCoverage),
    haveARight: estimatedBy(method.benefitRightAfterJobLoss),
    benefitSteps: by.jobLoss.benefitSteps.of({ m1: 0.11 }, 2025, {
      at: 'OECD DF_NRR, single person without children, previous earnings 100% of the average wage, no earnings while unemployed, without social assistance, month 1',
      note: note.benefitSteps,
    }),
    notice: by.jobLoss.notice.of({ y1: 0.231, y5: 1.154, y10: 2.308 }, 2019, {
      at: words(
        'Panel 2003-2019, EW2020, United Kingdom, Notice period for redundancy dismissal, ',
        {
          y1: '1 year of tenure: 1 week',
          y5: '5 years of tenure: 5 weeks',
          y10: '10 years of tenure: 10 weeks',
        },
      ),
    }),
    severance: by.jobLoss.severance.of({ y1: 0, y5: 0.808, y10: 1.962 }, 2019, {
      at: words(
        'Panel 2003-2019, EW2020, United Kingdom, Severance pay for redundancy dismissal, ',
        { y1: '1 year of tenure: 0', y5: '5 years of tenure: 3.5', y10: '10 years of tenure: 8.5' },
        ' weeks',
      ),
    }),
    temporary: by.jobLoss.temporary.oecdTemporary.of(0.0505, 2025),
    temporaryByGroup: estimatedBy(method.temporaryByBranch),
    temporaryLasts: estimatedBy(method.fillMedian),
    shortTimeMonths: measured(
      months(0),
      from.lawGbr.at(
        '"£41 a day for 5 days in any 3-month period"',
        2026,
        'The state pays nothing. A company that sends people home without work owes them five days in three months',
      ),
    ),
  },

  leavingWork: {
    pensionAge: by.leavingWork.pensionAge.of(66, 2024, {
      note: 'The current age at which someone who began work at 22 gets a full pension: men 66, women 66',
    }),
    pension: by.leavingWork.pension.of(0.447, 2024),
    pensionReaches: by.leavingWork.pensionReaches.of(1, 2023),
    disabilityReaches: by.leavingWork.disabilityReaches.of(1, 2023),
    retireEarly: estimatedBy(method.earlyExitAgeMix),
    retireEarlyYears: estimatedBy(method.earlyExitYears),
    leaveIll: estimatedBy(method.earlyExitAgeMix),
    leaveIllYears: estimatedBy(method.earlyExitYears),
  },

  // The state

  state: {
    income: by.state.income.oecdTaxes.of(0.341439, 2025, {
      at: 'OECD Global Revenue Statistics (DF_RSGLOBAL), sector S13, 2024, 33.85% of GDP; over IMF WoRLD revenue G1 2024 (37.87% of GDP): 89.4% of the state income; times the state income of the WEO, 38.19% of GDP (2025)',
    }),
    spends: by.state.spends.imfOutlook.of(0.4346435, 2025),
    onWelfare: by.state.onWelfare.of(0.158614, 2024),
    onUnemployment: by.state.onUnemployment.imfStateBooks.of(0.000466329, 2024),
    onHealth: by.state.onHealth.of(0.0898766613, 2023),
    onPolice: by.state.onPolice.of(0.0126684, 2024),
    onPrisons: by.state.onPrisons.of(0.00229394, 2024),
    balance: by.state.balance.imfOutlook.of(-0.05269602, 2025),
    debt: by.state.debt.imfOutlook.of(1.0205571, 2025),
    debtHeldAbroad: by.state.debtHeldAbroad.wbQpsd.of(0.188071, 2026),
    interestPaid: by.state.interestPaid.worldBank.of(0.03206, 2025, {
      note: "Interest paid by the central government, 3.3% of GDP over all gross debt. Taken because it is higher than the IMF's bill after interest received (2.55% in 2025), which hides what debt costs where the state earns interest itself. What regions and towns pay is not in it",
    }),
    yearsUntilRepaid: by.state.yearsUntilRepaid.of(13.3, 2026, {
      at: 'IMF Fiscal Monitor April 2026, Methodological and Statistical Appendix, Table A23, Average Term to Maturity, 2026 (years), United Kingdom',
      note: note.debtMaturity,
    }),
    rateOnNewDebt: by.state.rateOnNewDebt.of(0.0458218, 2025),
    trusted: by.state.trusted.of(0.267, 2023),
    assetsAbroad: by.state.assetsAbroad.of(0.002301, 2025, {
      note: 'End of 2025. loans and deposits 8.9, bonds 0.0, shares 0.3 billion dollars. A fund that the country counts outside the state is not in it, nor are the reserves of the central bank.',
    }),
    stateOwesTo: measured(
      share({
        abroad: 0.3341,
        banks: 0.1121,
        central_bank: 0.1614,
        funds: 0.3907,
        others: 0.001704,
      }),
      from.ukDmoHolders.at(
        'Quarterly Review, July to September 2026, table Gilt holdings, column Q2 2026',
        2026,
        {
          funds:
            'Insurers and pension funds, and other finance together with companies, which the table does not tell apart. Middle of 2026.',
          rest: 'Government bonds only, at market value, middle of 2026.',
        },
      ),
      method.debtHolders,
    ),
    invests: by.state.invests.oecdGovernmentAccounts.of(0.03354, 2025),
    stateOwesIn: by.state.stateOwesIn.wbPublicDebtCurrency.of({ other: 0.0065, own: 0.9935 }, 2026),
    budgetRule: measured(
      share({ no_number: 1 }),
      from.gbrCharter.at(
        'Paragraph 3.6: "the current budget must then remain in balance or in surplus from the third year of the rolling forecast periods"',
        2026,
        'Day-to-day spending must be covered by revenue in the third year ahead, and debt must fall as a share of the economy by then. No number for debt',
      ),
      method.budgetRules,
    ),
  },

  taxation: normalTaxation.adjusted({
    brings: by.taxation.brings.oecdTaxes.of(
      {
        other: 0.00140297,
        consumption: 0.0994683,
        income: 0.107736,
        profit: 0.0331096,
        property: 0.0375184,
        social: 0.060473,
        trade: 0.00173103,
      },
      2025,
      {
        at: words(
          'OECD Global Revenue Statistics (DF_RSGLOBAL), sector S13, 2024, 33.85% of GDP; this kind is ',
          {
            other: '0.4%',
            consumption: '29.1%',
            income: '31.6%',
            profit: '9.7%',
            property: '11.0%',
            social: '17.7%',
            trade: '0.5%',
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
    workerPaysFrom: by.taxLaw.workerPaysFrom.of({ s1: 0, s2: 0.2245, s3: 0.898 }, 2025, {
      at: 'DSD_TAX_SSC@DF_SSC_EMPLOYEE, GBR, 2025, over the average wage 55983',
    }),
    workerPays: by.taxLaw.workerPays.of({ s1: 0, s2: 0.08, s3: 0.02 }, 2025, {
      at: 'DSD_TAX_SSC@DF_SSC_EMPLOYEE, GBR, 2025, over the average wage 55983',
    }),
    companyPaysFrom: by.taxLaw.companyPaysFrom.of({ s1: 0, s2: 0.0893 }, 2025, {
      at: 'DSD_TAX_SSC@DF_SSC_EMPLOYER, GBR, 2025, over the average wage 55983',
    }),
    companyPays: by.taxLaw.companyPays.of({ s1: 0, s2: 0.15 }, 2025, {
      at: 'DSD_TAX_SSC@DF_SSC_EMPLOYER, GBR, 2025, over the average wage 55983',
    }),
  },

  // Money and banks

  currency: floatingCurrency({
    name: 'British pound',
    bank: {
      rate: by.currency.rate.policyRates.of(0.04, 2026, {
        at: 'BIS WS_CBPOL, monthly, end of period, 2026-11, GB United Kingdom',
      }),
      target: measured(
        share(0.02),
        from.cbTargetGbr.at(
          'Central bank page: "the Government sets us an inflation target of 2%"',
          2026,
          'Set by the Government. The quote does not name the index.',
        ),
      ),
    },
    seen: from.imfAr2026.at(
      'Appendix II.9, pp. 19-23: United Kingdom, row "Free floating", column "Inflation-targeting framework"',
      2026,
      note.monetaryRegime,
    ),
  }),

  money: {
    arrangement: by.money.arrangement.of({ free: 1 }, 2026, {
      at: 'Appendix II.9, pp. 19-23: United Kingdom, row "Free floating", column "Inflation-targeting framework"',
    }),
    inflationThisYear: by.money.inflationThisYear.of(0.03255, 2026, {
      note: note.inflationThisYear4,
    }),
    aim: measured(
      share({ market: 1 }),
      from.boeWhoSets.at(
        '“We do not set the exchange rate”',
        2026,
        'The foreign money of the country belongs to the finance ministry, and the bank looks after it. So a loss is the state’s',
      ),
      method.moneyAim,
    ),
    heldDown: by.money.heldDown.imfInterventions.of({ no: 1 }, 2022, {
      note: 'Its rate was near zero from 2009-03 to 2018-07 and from 2020-03 to 2022-02. It bought 0% and 0% of GDP a year',
    }),
  },

  banks: {
    moneyKeptForTime: by.banks.moneyKeptForTime.of(0.0841, 2025, {
      note: 'Of companies’ money 1%, of people’s 11%',
    }),
    capital: by.banks.capital.of(0.0562, 2025),
    capitalForRisk: by.banks.capitalForRisk.of(0.2157, 2020),
    badLoans: by.banks.badLoans.of(0.009475250115, 2025),
    officeLoans: estimatedBy(method.officeLoansFromBankCredit),
    officesEmpty: estimatedBy(method.officeVacancyNatural),
    countryOwesBanksAbroad: by.banks.countryOwesBanksAbroad.of(3_492_000_000_000, 2025, {
      at: 'WS_LBS_D_PUB, 2025-Q4, stocks, claims, loans and deposits (G), all reporting countries (5A), counterparty GB',
    }),
    loansInForeignMoney: by.banks.loansInForeignMoney.of(
      { companies: 0.1096, households: 0.0008519 },
      2021,
      {
        at: {
          companies:
            'BSI.M.GB.N.A.A20.A.1.U6.2240.Z41.E / BSI.M.GB.N.A.A20.A.1.U6.2240.Z01.E, 2021-12',
          households:
            'BSI.M.GB.N.A.A20.A.1.U6.2250.Z41.E / BSI.M.GB.N.A.A20.A.1.U6.2250.Z01.E, 2021-12',
        },
        note: "Last published in 2021-12, when its reports to the ECB ended. Every currency but the country's own, the euro included",
      },
    ),
    countryOwesAbroadWithinAYear: by.banks.countryOwesAbroadWithinAYear.wbQeds.of(1.941, 2025),
  },

  // Trade, and what is owned abroad

  abroad: {
    inWhatHouseholdsBuy: by.abroad.inWhatHouseholdsBuy.figaro.of(0.3185, 2024, {
      at: 'FIGARO naio_10_fcp_ii4, 2024, c_dest UK, column P3_S14 (households), with the imports of every industry for the content of home-made products',
      note: 'Of what households buy, 24.0% is imported as it is or bought abroad and 7.9% is the imported part of things made at home. At basic prices, without taxes on products.',
    }),
    fuel: by.abroad.fuel.of(-0.0093, 2025, {
      note: 'Exports of fuel 1.0% of GDP, imports 1.9%. Positive: the country loses when the price falls.',
    }),
    metals: by.abroad.metals.of(0, 2025, {
      note: 'Exports of ores and metals 0.8% of GDP, imports 0.8%. Positive: the country loses when the price falls.',
    }),
    food: by.abroad.food.of(-0.0139, 2025, {
      note: 'Exports of food 0.9% of GDP, imports 2.3%. Positive: the country loses when the price falls.',
    }),
    visitorsSpend: by.abroad.visitorsSpend.of(0.0220879, 2025),
    travellersSpend: by.abroad.travellersSpend.of(0.0267995, 2025),
    sentHome: by.abroad.sentHome.of(0.00133733, 2025),
    sentAway: by.abroad.sentAway.of(0.00329836, 2025),
    exportsBilledIn: by.abroad.exportsBilledIn.of(
      { other: 0.163, EUR: 0.144, own: 0.296, USD: 0.397 },
      2023,
      { note: note.exportsBilledIn5 },
    ),
    importsBilledIn: by.abroad.importsBilledIn.of(
      { other: 0.18, EUR: 0.197, own: 0.272, USD: 0.351 },
      2023,
    ),
    soldAtWorldPrice: by.abroad.soldAtWorldPrice.of(
      { food: 0.0311, fuel: 0.0386, metals: 0.023 },
      2025,
    ),
    boughtAtWorldPrice: by.abroad.boughtAtWorldPrice.of(
      { food: 0.0725, fuel: 0.0722, metals: 0.0216 },
      2025,
    ),
    countryOwnsAbroad: by.abroad.countryOwnsAbroad.imfIipKinds.of(
      {
        all: 4.95,
        bonds: 0.4446,
        derivatives: 0.9395,
        direct: 0.7179,
        loans: 1.907,
        reserves: 0.05336,
        shares: 0.8877,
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
        all: 4.971,
        bonds: 0.686,
        derivatives: 0.9744,
        direct: 0.7563,
        loans: 1.879,
        shares: 0.6748,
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
        all: 0.1308,
        bonds: 0.01395,
        direct: 0.04451,
        loans: 0.05511,
        reserves: 0.001387,
        shares: 0.01581,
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
      { all: 0.1422, bonds: 0.02844, direct: 0.03133, loans: 0.06354, shares: 0.01889 },
      2025,
      {
        note: {
          all: 'A financial centre: much of this belongs to companies and funds that only pass money through.',
          rest: '',
        },
      },
    ),
    rateOfOtherBanks: estimatedBy(method.policyRateAbroad),
    sellsMachines: by.abroad.sellsMachines.of(0.016382, 2023, {
      at: 'naio_10_fcp_ii4; c_orig=UK; all c_dest but its own; ind_ava=J62_63+C26+C28; all ind_use; 2023',
    }),
    countryOwnsAbroadIn: estimatedBy(method.currencySharesFilled),
    countryOwesAbroadIn: estimatedBy(method.currencySharesFilled),
    agreements: table.abroad.agreements.GBR,
  },

  links: {
    sellsTo: table.links.sellsTo.GBR,
    holdsStateBondsOf: by.links.holdsStateBondsOf.usTicHolders.of({ USA: 863_200_000_000 }, 2025, {
      at: 'US Treasury TIC, table 3, column for_treas_pos, United Kingdom, 2025-12: 863158 million dollars',
    }),
    holdsBondsOf: table.links.holdsBondsOf.GBR,
    holdsSharesOf: table.links.holdsSharesOf.GBR,
    ownsCompaniesIn: table.links.ownsCompaniesIn.GBR,
    banksLendTo: table.links.banksLendTo.GBR,
  },

  // What the country makes

  economy: {
    gdp: by.economy.gdp.worldBank.of(4_008_819_487_000, 2025),
    gdpAtHomePrices: by.economy.gdpAtHomePrices.of(4_496_301_317_000, 2025),
    growth: by.economy.growth.of(0.01314740488, 2025),
    usualGrowth: by.economy.usualGrowth.of(0.01426, 2031, {
      note: 'Middle of the last three years of the forecast: 1.5, 1.4, 1.4%',
    }),
    usualRiseOfPrices: by.economy.usualRiseOfPrices.of(0.01901, 2031, {
      note: 'Middle of the last three years of the forecast: 2.0, 1.9, 1.8%',
    }),
    inflation: by.economy.inflation.of(0.03883068816, 2025),
    inflationExpected: by.economy.inflationExpected.of(0.0234071, 2031, {
      note: 'Yearly projections: 2026 3.3%, 2027 2.8%, 2028 2.0%, 2029 2.0%, 2030 2.0%, 2031 2.0%',
    }),
    inflationByYear: joined(
      by.economy.inflationByYear.of({ '2026': 0.032548 }, 2026, {
        note: note.inflationExpectedByYear,
      }),
      by.economy.inflationByYear.of({ '2027': 0.027968 }, 2027),
      by.economy.inflationByYear.of({ '2028': 0.02 }, 2028),
      by.economy.inflationByYear.of({ '2029': 0.02 }, 2029),
      by.economy.inflationByYear.of({ '2030': 0.02 }, 2030),
      by.economy.inflationByYear.of({ '2031': 0.02 }, 2031),
    ),
    householdsBuy: by.economy.householdsBuy.worldBank.of(0.6050044768, 2025),
    investment: by.economy.investment.worldBank.of(0.1877511419, 2025),
    stateBuys: by.economy.stateBuys.worldBank.of(0.2113989583, 2025),
    exports: by.economy.exports.worldBank.of(0.2999437692, 2025),
    imports: by.economy.imports.worldBank.of(0.3129001765, 2025),
    goesToWorkers: by.economy.goesToWorkers.of(0.57704, 2025, { note: note.labourShare }),
    capitalPerGdp: by.economy.capitalPerGdp.of(4.9118, 2023),
    wearOfCapital: by.economy.wearOfCapital.of(0.0391, 2023),
    wearsOutWithoutHomes: estimatedBy(method.wearWithoutHomes),
    homes: estimatedBy(method.banksFill),
    wearOfHomes: estimatedBy(method.banksFill),
    resourceRents: by.economy.resourceRents.of(0.0059, 2021),
    slumpsLast: estimatedBy(method.slumpMonths),
    miningIsFuel: by.economy.miningIsFuel.of(0.865, 2024),
    miningIsTheStates: estimatedBy(method.miningStateShare),
  },

  industries: {
    valueAdded: withRest(
      table.industries.valueAdded.GBR,
      estimatedBy(method.sectorSplit, method.lawFirms),
    ),
    paysEmployees: withRest(table.industries.paysEmployees.GBR, estimatedBy(method.kindPayGroup)),
    workForThemselves: table.industries.workForThemselves.GBR,
    placeStaysEmpty: modelled(
      months({ social_care: 3.25 }),
      from.skillsForCare2026.at(
        'Chart 3, vacancy rate, and chart 6, starter rate, 2019/20 to 2025/26: empty / filled places over a twelfth of the starters of a year, mean of seven years',
        2025,
        'England only. 2.45 months in the shortest year and 4.34 in the longest, 2021/22. In the last year 3. Starters are those of private and charity employers, empty places those of all.',
      ),
      method.placesOverStarts,
    ),
    workers: estimatedBy(method.sectorSplitOwn),
    buysFrom: table.industries.buysFrom.GBR,
    soldToHouseholds: table.industries.soldToHouseholds.GBR,
    soldToTheState: table.industries.soldToTheState.GBR,
    soldAsInvestment: table.industries.soldAsInvestment.GBR,
    soldAbroad: table.industries.soldAbroad.GBR,
    groups: estimatedBy(method.groupBySector),
    buildsFor: withRest(
      measured(
        share({ homes_new: 0.202, homes_renovation: 0.156 }),
        from.onsConstructionOutput.at(
          words(
            'ONS construction output, Table 4 (current prices, Great Britain), 2025: Private ',
            { homes_new: 'new housing,', homes_renovation: 'housing R&M,' },
            ' over all work',
          ),
          2025,
          'Includes repair and maintenance',
        ),
        method.constructionShare,
      ),
      estimatedBy(method.constructionShareSplit),
    ),
    capital: table.industries.capital.GBR,
    householdsBuy: table.industries.householdsBuy.GBR,
    householdsBuyAbroad: table.industries.householdsBuyAbroad.GBR,
  },

  companies: {
    debt: by.companies.debt.of(0.6115, 2024),
    bankLoans: by.companies.bankLoans.of(0.2049, 2021, {
      at: 'ECB BSI.M.GB.N.A.A20.A.1.U6.2240.Z01.E, loans to companies by banks, December 2021, the last month reported, at 0.84028 pounds a euro (ECB EXR.D.GBP.EUR.SP00.A, 31 December 2021), over GDP (World Bank NY.GDP.MKTP.CN)',
    }),
    bankLoansWithMovingRate: estimatedBy(method.companyLoansFollow),
    bankLoansOfSmall: by.companies.bankLoansOfSmall.of(0.348, 2025),
    loanRate: estimatedBy(method.loanRateUsualGap),
    cash: by.companies.cash.oecdFinBs.of(0.2624, 2025),
    profitsOwnedAbroad: by.companies.profitsOwnedAbroad.of(0.1336, 2023, {
      at: 'IMF BOP, debit: D_F5_D4S (direct investment income on equity, with reinvested earnings) + P_F5_D4S (portfolio equity income) when reported for every year, 2021, 2022, 2023, 0.0565 of GDP (World Bank NY.GDP.MKTP.CD); over GDP times one minus the labour share (0.423 of GDP)',
    }),
    profitsFromAbroad: by.companies.profitsFromAbroad.of(0.0739, 2023),
    machinesFromAbroad: by.companies.machinesFromAbroad.of(0.3807, 2023, {
      at: 'naio_10_fcp_ii4; c_dest=UK; ind_ava=J62_63+C26+C28; all ind_use; 2023',
      note: 'Imported over all use of software and computer services, computers and electronics, and machinery (J62_63 0.22, C26 0.65, C28 0.56)',
    }),
    marketValue: by.companies.marketValue.of(0.969515, 2022),
    pricePerProfit: by.companies.pricePerProfit.of(18.07, 2026, {
      note: 'Median of the trailing price-to-earnings ratios of 831 listed companies; a median of companies, not the price of the whole market over its profits',
    }),
    safeReturn: estimatedBy(method.safeReturn),
    ownersAskForRisk: by.companies.ownersAskForRisk.of(0.0501, 2026),
    lendersAskForRisk: estimatedBy(method.lendersAskRisk),
    lostToCrime: estimatedBy(method.gapMedianPeers),
    theftInsured: estimatedBy(method.gapMedianPeers),
    capital: by.companies.capital.oecdFixedAssets.of(1.1186, 2023),
    borrowed: by.companies.borrowed.of(0.307, 2025),
    profitTax: by.companies.profitTax.of(0.25, 2026),
    newCapitalTax: by.companies.newCapitalTax.of(0.11514, 2025),
    debtService: by.companies.debtService.of(0.283, 2026),
    lossesEnd: estimatedBy(method.lossLawSilent),
    lossesCount: measured(
      share(0.5),
      from.companyLossesGbr.at(
        '"plus 50% of remaining trading profits after deduction of the allowance"',
        2026,
        'The first 5 million pounds of profit in full',
      ),
    ),
    businessesClose: table.companies.businessesClose.GBR,
    businessesOpen: table.companies.businessesOpen.GBR,
    employersClose: table.companies.employersClose.GBR,
    employersCloseBySize: estimatedBy(method.largeClosingElsewhere),
    staffInClosingBySize: estimatedBy(method.largeClosingElsewhere),
    employersOpen: table.companies.employersOpen.GBR,
  },

  farms: {
    capitalPerWorker: estimatedBy(method.farmCapital),
    workers: by.farms.workers.of(
      { alone: 0.387, employees: 0.4904, employers: 0.08378, helping: 0.03876 },
      2025,
      { at: 'EMP_TEMP_SEX_STE_ECO_NB, BA:666, ECO_AGGREGATE_AGR, 2025' },
    ),
  },

  // Households and homes

  households: {
    income: by.households.income.of(
      {
        d1: 0.0294,
        d2: 0.0464,
        d3: 0.0572,
        d4: 0.0673,
        d5: 0.0789,
        d6: 0.0915,
        d7: 0.1052,
        d8: 0.1238,
        d9: 0.1502,
        d10: 0.2501,
      },
      2021,
      {
        at: words('PIP pip endpoint, survey FRS-LIS 2021, welfare_type=income; ', {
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
    inequality: by.households.inequality.of(0.3242, 2021, {
      at: 'PIP pip endpoint, survey FRS-LIS 2021, welfare_type=income; gini',
      note: note.gini3,
    }),
    wealth: withRest(
      by.households.wealth.of({ d10: 0.51959 }, 2017),
      estimatedBy(method.wealthDeciles),
    ),
    spend: by.households.spend.oecdDna.of(
      {
        d1: 0.05296,
        d2: 0.08358,
        d3: 0.07026,
        d4: 0.08267,
        d5: 0.08079,
        d6: 0.09369,
        d7: 0.10101,
        d8: 0.11887,
        d9: 0.11863,
        d10: 0.19753,
      },
      2017,
    ),
    save: by.households.save.of(
      {
        d1: -0.3381,
        d2: -0.3381,
        d3: -0.0883,
        d4: -0.0883,
        d5: -0.0105,
        d6: -0.0105,
        d7: 0.0233,
        d8: 0.0233,
        d9: 0.2001,
        d10: 0.2001,
      },
      2017,
    ),
    payTaxes: by.households.payTaxes.of(
      {
        d1: 0.018402,
        d2: 0.029043,
        d3: 0.033587,
        d4: 0.039517,
        d5: 0.051082,
        d6: 0.059239,
        d7: 0.0802,
        d8: 0.09438,
        d9: 0.22309,
        d10: 0.37146,
      },
      2017,
    ),
    savingsLast: estimatedBy(method.savingsMonthsOecd),
    mortgages: by.households.mortgages.of(0.69114, 2024, {
      at: 'IMF Global Debt Database GDD, F3T4_S14_POGDP_PT (household loans and debt securities, % of GDP): all household debt 0.76176 of GDP, times the share of home loans',
      note: 'Loans for homes are 90.7% of what banks lent to households at home (ECB BSI, A22 over A20, U6, 2250), 2021-12',
    }),
    otherDebt: by.households.otherDebt.of(0.070624, 2024, {
      at: 'IMF Global Debt Database GDD, F3T4_S14_POGDP_PT (household loans and debt securities, % of GDP): all household debt 0.76176 of GDP, times one minus the share of home loans',
      note: 'Loans for homes are 90.7% of what banks lent to households at home (ECB BSI, A22 over A20, U6, 2250), 2021-12',
    }),
    homeLoansWithMovingRate: measured(
      share(0.112),
      from.fcaMlar.at(
        'MLAR statistics, detailed tables, table 1.22 C: 88.8% of what was owed in 2026 Q3 had a fixed rate',
        2026,
        'All home loans of regulated lenders without a fixed rate. A fixed rate there is agreed for some years, such as two or five, and then changes',
      ),
    ),
    shortOfMoney: estimatedBy(method.shortOfMoneyLink),
    shortOfMoneyOweHomeLoans: estimatedBy(method.shortOfMoneyLoans),
    shortOfMoneyOweOtherLoans: estimatedBy(method.shortOfMoneyLoans),
    shortOfMoneyIncome: estimatedBy(method.shortOfMoneyLoans),
    shortOfMoneySpending: estimatedBy(method.shortOfMoneyLoans),
    shortOfMoneyOwns: estimatedBy(method.shortOfMoneyLoans),
    becomesShortOfMoney: estimatedBy(method.becomesShortElsewhere),
    mortgagesUnpaid: estimatedBy(method.mortgageNplFromBankNpl),
    eatOutCheaply: measured(
      share({
        d1: 0.425,
        d2: 0.425,
        d3: 0.442,
        d4: 0.442,
        d5: 0.378,
        d6: 0.378,
        d7: 0.367,
        d8: 0.367,
        d9: 0.325,
        d10: 0.325,
      }),
      from.onsFamilySpending.at(
        words(
          'ONS Family Spending, workbook 1, table 3.1E5 (fifths of equivalised disposable income), fifth ',
          {
            'd3 d4':
              '2: items 11.1.3 + 11.1.4 + 11.1.5 (take-away meals, take-away and snack food, canteens) over those plus 11.1.1 (restaurant and café meals), drinks left out; mean of April 2023 to March 2024 (0.46) and April 2024 to March 2025 (0.424)',
            'd5 d6':
              '3: items 11.1.3 + 11.1.4 + 11.1.5 (take-away meals, take-away and snack food, canteens) over those plus 11.1.1 (restaurant and café meals), drinks left out; mean of April 2023 to March 2024 (0.389) and April 2024 to March 2025 (0.367)',
            'd7 d8':
              '4: items 11.1.3 + 11.1.4 + 11.1.5 (take-away meals, take-away and snack food, canteens) over those plus 11.1.1 (restaurant and café meals), drinks left out; mean of April 2023 to March 2024 (0.363) and April 2024 to March 2025 (0.371)',
            'd9 d10':
              '5: items 11.1.3 + 11.1.4 + 11.1.5 (take-away meals, take-away and snack food, canteens) over those plus 11.1.1 (restaurant and café meals), drinks left out; mean of April 2023 to March 2024 (0.344) and April 2024 to March 2025 (0.307)',
            rest: '1: items 11.1.3 + 11.1.4 + 11.1.5 (take-away meals, take-away and snack food, canteens) over those plus 11.1.1 (restaurant and café meals), drinks left out; mean of April 2023 to March 2024 (0.445) and April 2024 to March 2025 (0.405)',
          },
        ),
        2024,
        'Both tenths of a fifth take the value of the fifth',
      ),
      method.eatingOutCheap,
    ),
    debtService: by.households.debtService.of(0.088, 2026),
    owns: by.households.owns.oecdHouseholdAccounts.of(4.47, 2024),
    holds: by.households.holds.oecdHouseholdAccounts.of(
      {
        bonds: 0.001614,
        business_unlisted: 0.04202,
        deposits: 0.1728,
        equity_listed: 0.04423,
        housing: 0.5057,
        pensions: 0.2336,
      },
      2024,
    ),
    rent: by.households.rent.oecdRentsPaid.of(0.0601, 2025, {
      at: 'Actual rentals for housing (CP041, COICOP 1999), over final consumption of households and those that serve them (P3, S1M), current prices, 2025',
    }),
    rentByIncome: by.households.rentByIncome.of(
      { q1: 0.275, q2: 0.167, q3: 0.102, q4: 0.074, q5: 0.044 },
      2015,
    ),
    homes: table.households.homes.GBR,
    tenantsMove: estimatedBy(method.tenantsMoved),
    runningRents: estimatedBy(method.rentRunningRule),
    rentContract: by.households.rentContract.of(6, 2023, {
      at: 'PH6.1, table PH6.1.2, United Kingdom (England), typical minimum duration',
      note: 'In the words of the OECD: "6 months".',
    }),
    povertyLine: by.households.povertyLine.of(12_680, 2025, {
      at: 'PIP pip endpoint, year 2025, fill_gaps, column spl: 29.526 international dollars of 2021 a day',
      note: '29.53 a day in international dollars of 2021. The newest survey is of 2021, and the World Bank carries it on to 2025. What one person lives on, after taxes and help from the state; pay is before tax, and one pay often feeds a family.',
    }),
    belowPovertyLine: by.households.belowPovertyLine.of(0.1323, 2025, {
      note: note.belowPovertyLine6,
    }),
    livesAs: by.households.livesAs.of(
      {
        alone: 0.1297,
        couple_children: 0.4986,
        couple: 0.2203,
        parent_alone: 0.0677,
        wider: 0.08371,
      },
      2019,
      {
        at: words(
          'GED_TWAP_HHT_NB, BA:2247, ',
          {
            alone: 'HHT_AGGREGATE_O,',
            couple_children: 'HHT_AGGREGATE_K,',
            couple: 'HHT_AGGREGATE_C,',
            parent_alone: 'HHT_AGGREGATE_L,',
            wider: 'HHT_AGGREGATE_E,',
          },
          ' 2019',
        ),
      },
    ),
    atWorkByHousehold: by.households.atWorkByHousehold.of(
      {
        men: {
          alone: 0.8066,
          couple_children: 0.9485,
          couple: 0.9355,
          parent_alone: 0.8492,
          wider: 0.802,
        },
        women: {
          alone: 0.7941,
          couple_children: 0.783,
          couple: 0.8894,
          parent_alone: 0.7102,
          wider: 0.73,
        },
      },
      2019,
      {
        at: words(
          'GED_PEPR_SEX_HHT_CHL_RT, BA:2247, ',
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
          ' 2019',
        ),
      },
    ),
    otherEarner: estimatedBy(method.otherEarner),
    online: by.households.online.of(0.9547, 2024),
    electricity: by.households.electricity.of(1, 2024),
  },

  homes: {
    tenure: by.homes.tenure.oecdHm13.of(
      {
        other: 0.008851,
        own_mortgage: 0.289,
        own_outright: 0.3948,
        rent_market: 0.1098,
        rent_reduced: 0.1975,
      },
      2022,
    ),
    regularRises: by.homes.regularRises.of(0, 2023, {
      at: 'PH6.1, table PH6.1.1, United Kingdom (England), regular rent increases',
      note: 'The OECD adds: "Rent increases are only regulated in relation to periodic tenancies."',
    }),
    land: by.homes.land.of(0.7014, 2024),
    rentYield: by.homes.rentYield.of(0.04667, 2024),
    tax: by.homes.tax.of(0.005629, 2024),
    upkeep: estimatedBy(method.homeUpkeepMedian),
    taxOfGdp: by.homes.taxOfGdp.of(0.0167, 2025),
    sold: estimatedBy(method.homeLendingMedian),
    loanYears: estimatedBy(method.homeLendingMedian),
    saleTakes: measured(
      months(11.29),
      from.mojPossession2026.at(
        'Median time from claim to mortgage repossession, April to June 2026, 49.1 weeks',
        2026,
        'England and Wales, the middle case of April to June 2026, from the claim up to the day the home is taken back. The missed payments before the claim and the sale after it are not in it. From July to September it was 52.0 weeks, 11.96 months.',
      ),
      method.homeSaleMonths,
    ),
  },

  baskets: {
    spending: table.baskets.spending.GBR,
    byIndustry: table.baskets.byIndustry.GBR,
    incomeFrom: table.baskets.incomeFrom.GBR,
  },

  // Crime

  crime: {
    murders: by.crime.murders.of(1.119, 2021),
    thefts: estimatedBy(method.gapMedianPeers),
  },
});
