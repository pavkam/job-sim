import { countryModel } from '../kit/country';
import { estimatedBy, withRest } from '../kit/estimate';
import { joined, measured, months, ofGdp, share, words } from '../kit/number';
import * as method from '../methods';
import * as note from '../notes';
import * as by from '../series';
import * as from from '../sources';
import * as table from '../tables';
import { normalTaxation } from '../taxation/normal';
import { euro } from '../money/euro';

export const germany = countryModel({
  name: 'Germany',
  code: 'DEU',
  region: 'Europe and Central Asia',
  incomeLevel: 'High income',

  // Who lives there

  population: {
    size: by.population.size.of(83_522_129, 2025),
    ages: by.population.ages.of(
      { '0_14': 0.1388590146, '15_64': 0.6241090039, '65_plus': 0.2370319815 },
      2025,
    ),
    yearsOfLife: by.population.yearsOfLife.of(80.793, 2024),
    middleAgeOfAdults: by.population.middleAgeOfAdults.of(53.6, 2026),
    yearsLeftAtMiddleAge: by.population.yearsLeftAtMiddleAge.of(29.9, 2026, {
      note: 'At the age of 53.6, if people of each age go on dying as often as now',
    }),
    deathsOfWorkingAge: estimatedBy(method.workingAgeDeathsFromAdultMortality),
    suicides: by.population.suicides.of(12.9, 2021),
    beliefs: by.population.beliefs.of(
      { other: 0.051, christian: 0.474, muslim: 0.037, unaffiliated: 0.438 },
      2022,
      {
        at: 'The World Factbook, edition of January 2026, europe/gm, People and Society: Religions',
        note: 'The Factbook lists: Roman Catholic 24.8%, Protestant 22.6%, Muslim 3.7%, other 5.1%, none 43.8% (2022 est.). We add up the groups it names into seven.',
      },
    ),
    cameFrom: table.population.cameFrom.DEU,
    netMigration: by.population.netMigration.of(0.00604, 2024),
  },

  // Work and pay

  work: {
    force: by.work.force.of(44_265_222, 2025),
    employed: by.work.employed.of(42_583_143, 2025),
    unemployed: by.work.unemployed.of(0.038, 2025),
    outForAYear: by.work.outForAYear.of(0.278661, 2025, {
      at: 'UNE_TUNE_SEX_AGE_DUR_NB_A; sex=SEX_T; DUR_AGGREGATE_MGE12 / the sum of all durations given; survey BA:2242',
    }),
    findWorkInAMonth: by.work.findWorkInAMonth.of(0.0931, 2026, {
      at: 'Eurostat lfsi_long_q, wstatus=UNE_EMP, unit=PC_UNE, s_adj=SA, sex=T, mean of last 4 quarters (quarterly 25.4%)',
    }),
    placeStaysEmpty: by.work.placeStaysEmpty.of(2.28, 2026, {
      at: 'jvs_q_r21, JOBVAC, NACE A-T, NSA, over lfsi_sta_q, THS, Y15-74, NSA, divided by 3; mean of 43 quarters, 2015 to 2026',
      note: '1.85 months in 2015, the shortest year, and 2.88 in 2022, the longest. Open places in all kinds of business.',
    }),
    takePart: by.work.takePart.of(0.61139, 2025),
    forTheState: by.work.forTheState.oecdPeopleBySector.of(0.1222, 2025),
    selfEmployed: by.work.selfEmployed.of(0.084456, 2025),
    informal: by.work.informal.of(0.03949, 2022, {
      at: 'EMP_NIFL_SEX_RT_A; sex=SEX_T; survey BB:5863',
    }),
    informalOutsideFarms: by.work.informalOutsideFarms.of(0.03802, 2022, {
      at: 'SDG_0831_SEX_ECO_RT_A; sex=SEX_T; classif1=ECO_SECTOR_NAG; survey BB:5863',
    }),
    averagePay: by.work.averagePay.of(55758.492, 2022, {
      at: 'EAR_EMTA_SEX_ECO_CUR_NB_A; ECO_SECTOR_TOTAL; CUR_TYPE_USD; survey BB:5863 (monthly average of employees times 12)',
    }),
    readyForAi: by.work.readyForAi.of(0.753, 2023),
    groups: estimatedBy(method.groupSplitOwn),
    payOfGroups: estimatedBy(method.payByGroup),
    worry: by.work.worry.of(0.373, 2026),
    payMedian: by.work.payMedian.of(0.8554, 2022, {
      at: 'EAR_EMTM_SEX_NB_A / EAR_EMTA_SEX_NB_A; SEX_T; survey BB:5863',
    }),
    bestPaidTenthFrom: estimatedBy(method.payTopTenth),
    paySpreadWithin: estimatedBy(method.paySpreadWithin),
    payOfTenths: by.work.payOfTenths.of(
      {
        d1: 0.01,
        d2: 0.02663,
        d3: 0.04655,
        d4: 0.06399,
        d5: 0.08014,
        d6: 0.09534,
        d7: 0.1121,
        d8: 0.1326,
        d9: 0.162,
        d10: 0.2706,
      },
      2025,
    ),
    bornAbroad: by.work.bornAbroad.of(0.2164, 2025, {
      at: 'ILOSTAT EMP_TEMP_SEX_OCU_CBR_NB_A, 2025, survey BA:2242, OCU_ISCO08_TOTAL, CBR_BIR_FOREIGN / CBR_BIR_TOTAL',
    }),
    withoutCitizenship: by.work.withoutCitizenship.of(0.1483, 2025, {
      at: 'ILOSTAT EMP_TEMP_SEX_OCU_CCT_NB_A, 2025, survey BA:2242, OCU_ISCO08_TOTAL, CCT_CIT_NONCIT / CCT_CIT_TOTAL',
    }),
    bornAbroadByGroup: estimatedBy(method.migrantsByGroup),
    withoutCitizenshipByGroup: estimatedBy(method.migrantsByGroup),
    tiedToTheirJob: estimatedBy(method.jobTiedStay),
    mustLeaveWithin: estimatedBy(method.mustLeaveEu),
    ageWithoutCitizenship: estimatedBy(method.noncitizenAge),
    lowestPay: by.work.lowestPay.oecdMinimumWage.of(0.496, 2025),
    fullTimeHours: by.work.fullTimeHours.of(1.174, 2025, {
      at: 'lfsa_ewhuis, DE, 2025, employees, all occupations: full-time 39.8 over all 33.9 hours',
    }),
    agreementsCover: by.work.agreementsCover.oecdAgreements.of(0.487, 2025),
    workplaces: by.work.workplaces.eurostatCompanySize.of(
      { large: 0.6064, middle: 0.2068, small: 0.1868 },
      2024,
      { at: 'sbs_sc_ovw, EMP_NR, B-S_X_O_S94, DE, 2024' },
    ),
    payWhereTheyCameFrom: estimatedBy(method.migrantsHome),
    workWhereTheyCameFrom: estimatedBy(method.migrantsHome),
    yearsInTheJob: by.work.yearsInTheJob.of(9.952, 2025),
  },

  jobs: {
    workers: withRest(
      by.jobs.workers.of({ primary_teach: 0.014214 }, 2024, {
        at: 'SE.PRM.TCHR 2024 + SE.PRE.TCHR 2018 Teachers in primary and pre-primary education (number, World Bank WDI from UNESCO)',
        note: 'The newest count of each, from two different years: 294,248 primary teachers in 2024 and 311,040 pre-primary teachers in 2018, divided by all workers. The year of this record is the newer one. Teaching assistants and private-school teachers are counted differently between countries.',
      }),
      estimatedBy(
        method.occupationSplitOwn,
        method.detailPublishedLowered,
        method.detailPublishedNurses,
        method.detailSplitUs,
      ),
    ),
    pay: withRest(
      joined(
        by.jobs.pay.of({ doctors: 3.12 }, 2024, {
          at: 'OECD DF_REMUN, factor of average annual wage, employees: specialists',
          note: note.payByOccupation2,
        }),
        by.jobs.pay.of({ nurses: 1.17 }, 2022, {
          at: 'OECD DF_REMUN, factor of average annual wage, employees: hospital nurses',
          note: note.payByOccupation3,
        }),
      ),
      estimatedBy(method.payByOccupationUsSpread),
    ),
    hours: withRest(table.jobs.hours.DEU, estimatedBy(method.hoursOfGroup)),
    trainingByLaw: joined(
      by.jobs.trainingByLaw.euRegulatedProfessions.of({ elec_trades: 1, teachers: 4 }, 2026, {
        at: words(
          'Search by profession: ',
          {
            elec_trades: 'Electrician / Senior electrician / Specialised electrician;',
            teachers: 'Primary school teacher; Secondary school teacher;',
          },
          ' column Qualification level',
        ),
        note: {
          elec_trades:
            'A few countries close only some work of electricians, such as signing off a new installation',
          teachers: 'The shorter of the two ways in. Teachers at universities are not in the list',
        },
      }),
      by.jobs.trainingByLaw.euDirective200536.of({ doctors: 5, nurses: 3 }, 2026),
    ),
    byIsco: by.jobs.byIsco.of(
      {
        '1': 1_897_322,
        '2': 10_139_314,
        '3': 8_562_796,
        '4': 5_296_575,
        '5': 6_006_679,
        '7': 4_646_635,
        '8': 2_368_092,
        '96': 3_665_730,
      },
      2025,
    ),
    stateByIsic: estimatedBy(method.stateEmploysAccounts),
    byIsic: table.jobs.byIsic.DEU,
    payShare: estimatedBy(method.payShareByGroup),
    gdpShare: estimatedBy(method.gdpShareByGroup),
    spendingShare: estimatedBy(method.consumptionShareByGroup),
    investmentShare: estimatedBy(method.investmentShareByGroup),
    incomeFrom: estimatedBy(method.incomeSourceByGroup),
  },

  // Who loses a job, and who leaves work

  jobLoss: {
    benefit: by.jobLoss.benefit.of(0.6, 2025),
    benefitMonths: by.jobLoss.benefitMonths.of(12, 2025),
    benefitReaches: measured(
      share(0.5939),
      from.deuBaAmr2025.at(
        'BA Monatsbericht Dezember 2025, p. 8: 999.000 drew Arbeitslosengeld (annual average 2025); 3.899.000 were on Bürgergeld; over 1682078 unemployed (ILO modelled labour force x unemployment rate, 2025)',
        2025,
        'Insurance only. ILO figure 1.0000 (2022) also counts means-tested support; insurance ratio 0.5939. Arbeitslosengeld, time-limited insurance. Benefit recipients are counted by the agency, the unemployed by survey: they are not quite the same people',
      ),
      method.benefitInsuranceOnly,
    ),
    supportMonthsByLaw: measured(
      months(12),
      from.deuSgb3.at(
        '§ 147 (2) SGB III: 12 months after 24 months of insured work; 15 from age 50, 18 from 55, 24 from 58',
        2026,
        'Unemployment benefit (Arbeitslosengeld) pays 60% of net pay, 67% with a child (§ 149). After it ends, the means-tested basic income takes over.',
      ),
    ),
    severanceMonthsPerYear: measured(
      months(0.5),
      from.deuKschg.at(
        '§ 1a (2) Kündigungsschutzgesetz: 0.5 months of pay for each year of employment',
        2026,
        'Only when the employer gives business reasons and the worker does not take the dismissal to court; otherwise severance is negotiated or set by a court. Not a right for every layoff.',
      ),
    ),
    assistance: by.jobLoss.assistance.of(0.31, 2025),
    assistanceReaches: estimatedBy(method.assistanceCoverageSplit),
    haveARight: measured(
      share(0.8287),
      from.deuBaAmr2025.at(
        'BA Monatsberichte January to December 2025, table 5.4: inflows into unemployment from work 2648931, of them into the insurance branch (SGB III) 2195275',
        2025,
        'Share of those who became unemployed from work in 2025 who entered the insurance branch. A few there have no claim, so slightly high',
      ),
      method.benefitInflowShare,
    ),
    benefitSteps: by.jobLoss.benefitSteps.of({ m1: 0.6, m13: 0.17 }, 2025, {
      at: words(
        'OECD DF_NRR, single person without children, previous earnings 100% of the average wage, no earnings while unemployed, without social assistance, month ',
        { m1: '1', m13: '13' },
      ),
      note: { m1: '', m13: 'Holds to month 60, the last in the table' },
    }),
    noChoiceAfterMonth: estimatedBy(method.noChoiceAfterGermany),
    noChoiceAfterThreeMonths: estimatedBy(method.noChoiceAfterGermany),
    noChoiceAfterHalfAYear: estimatedBy(method.noChoiceAfterGermany),
    noChoiceAfterAYear: estimatedBy(method.noChoiceAfterGermany),
    noChoiceAfterTwoYears: estimatedBy(method.noChoiceAfterGermany),
    nobodyElseEarns: estimatedBy(method.nobodyElseEarnsGermany),
    notice: by.jobLoss.notice.of({ y1: 0.923, y5: 2, y10: 4 }, 2019, {
      at: words(
        'Panel 2003-2019, EW2020, Germany, Notice period for redundancy dismissal, ',
        {
          y1: '1 year of tenure: 4',
          y5: '5 years of tenure: 8.67',
          y10: '10 years of tenure: 17.33',
        },
        ' weeks',
      ),
    }),
    severance: by.jobLoss.severance.of({ y1: 0.5, y5: 2.5, y10: 5 }, 2019, {
      at: words(
        'Panel 2003-2019, EW2020, Germany, Severance pay for redundancy dismissal, ',
        {
          y1: '1 year of tenure: 2.17',
          y5: '5 years of tenure: 10.83',
          y10: '10 years of tenure: 21.67',
        },
        ' weeks',
      ),
    }),
    temporary: by.jobLoss.temporary.eurostatTemporary.of(0.1148, 2025, {
      at: 'lfsa_etgais / lfsa_eegais, 2025, 15 to 74 years: 4456.7 of 38822 thousand',
    }),
    temporaryByGroup: estimatedBy(method.temporaryByGroup),
    temporaryLasts: by.jobLoss.temporaryLasts.of(13.8, 2025, {
      at: 'lfsa_etgadc, DE, 2025, 15 to 64 years, both sexes; 100% of them said how long',
    }),
    shortTimeMonths: by.jobLoss.shortTimeMonths.of(12, 2026, {
      at: '"Duration of payment: maximum 12 months."',
      note: 'Until the end of 2026 a decree allows up to 24 months',
    }),
    shortTimePay: measured(
      share(0.6),
      from.lawDeuRate.at(
        '"60 Prozent der Nettoentgeltdifferenz"',
        2026,
        'Of the pay after tax that is lost. 67% with a child',
      ),
    ),
    shortTimeCompanyPays: by.jobLoss.shortTimeCompanyPays.of(0, 2026, {
      at: '"Financing from first hour of work shortage by the unemployment insurance."',
    }),
    shortTimeContributions: estimatedBy(method.shortTime),
  },

  leavingWork: {
    pensionAge: by.leavingWork.pensionAge.of(66.2, 2024, {
      note: 'The current age at which someone who began work at 22 gets a full pension: men 66.2, women 66.2',
    }),
    pension: by.leavingWork.pension.of(0.421, 2024),
    pensionReaches: by.leavingWork.pensionReaches.of(1, 2022),
    disabilityReaches: by.leavingWork.disabilityReaches.of(1, 2022),
    retireEarly: estimatedBy(method.earlyExitAgeMix),
    retireEarlyYears: estimatedBy(method.earlyExitYears),
    leaveIll: estimatedBy(method.earlyExitAgeMix),
    leaveIllYears: estimatedBy(method.earlyExitYears),
  },

  // The state

  state: {
    income: by.state.income.oecdTaxes.of(0.386092, 2025, {
      at: 'OECD Global Revenue Statistics (DF_RSGLOBAL), sector S13, 2024, 38.04% of GDP; over IMF WoRLD revenue G1 2024 (46.50% of GDP): 81.8% of the state income; times the state income of the WEO, 47.20% of GDP (2025)',
    }),
    spends: by.state.spends.imfOutlook.of(0.50114555, 2025),
    onWelfare: by.state.onWelfare.of(0.204016, 2024),
    onUnemployment: by.state.onUnemployment.imfStateBooks.of(0.0165714, 2024),
    onHealth: by.state.onHealth.of(0.0929177761, 2023),
    onPolice: by.state.onPolice.of(0.00752812, 2024),
    onPrisons: by.state.onPrisons.of(0.000984761, 2024),
    balance: by.state.balance.imfOutlook.of(-0.0291639, 2025),
    debt: by.state.debt.imfOutlook.of(0.62658294, 2025),
    debtHeldAbroad: by.state.debtHeldAbroad.eurostatGov10ddGgd.of(0.512541, 2025),
    interestPaid: by.state.interestPaid.imfOutlook.of(0.013685, 2025, {
      note: "Interest bill 0.9% of GDP over gross debt, general government, after the interest the state receives. The World Bank's interest payments of the central government give less (1.19% in 2024)",
    }),
    yearsUntilRepaid: by.state.yearsUntilRepaid.of(7.1, 2026, {
      at: 'IMF Fiscal Monitor April 2026, Methodological and Statistical Appendix, Table A23, Average Term to Maturity, 2026 (years), Germany',
      note: note.debtMaturity,
    }),
    dueWithinYear: by.state.dueWithinYear.of(0.178655, 2025, {
      at: '2025 Q4, ECB GD.TS, provisional (P). Consolidated general government debt at face value, all original terms. Original and longer debt with at most a year left, as a share of the total.',
    }),
    rateOnNewDebt: by.state.rateOnNewDebt.of(0.0260919, 2025),
    trusted: by.state.trusted.of(0.36, 2023),
    fund: by.state.fund.usIcs2025Measured.of(0, 2025, {
      at: 'section 6, Sovereign Wealth Funds, DEU: "The German government does not currently have a sovereign wealth fund or an asset management bureau."',
    }),
    assetsAbroad: by.state.assetsAbroad.of(0.05989, 2025, {
      note: 'End of 2025. loans and deposits 126.8, bonds 135.1, shares 44.5 billion dollars. A fund that the country counts outside the state is not in it, nor are the reserves of the central bank.',
    }),
    stateOwesTo: by.state.stateOwesTo.eurostatGov10ddGgd.of(
      { abroad: 0.5125, banks: 0.1764, central_bank: 0.1947, funds: 0.08784, others: 0.02845 },
      2025,
      {
        at: 'gov_10dd_ggd, GD, S13, TOTAL, MIO_NAC, DE, 2025, sector2 S2, S121, S122_S123, S124-S129 over S1_S2',
      },
    ),
    invests: by.state.invests.oecdGovernmentAccounts.of(0.03456, 2025),
    stateOwesIn: by.state.stateOwesIn.eurostatDebtCurrency.of(
      { other: 0.00517, EUR: 0.99483 },
      2025,
      {
        at: 'gov_10dd_dcur, S13, GD, DE, 2025, currency of issue NAC, FOR, EUR, USD',
        note: {
          other: 'Dollars are in here too: the country does not report them apart.',
          EUR: '',
        },
      },
    ),
    budgetRule: by.state.budgetRule.euProtocol12.of({ number: 1 }, 2026),
    ruleLimits: joined(
      measured(
        ofGdp({ national: { structural_deficit_regions: 0.0035 } }),
        from.deuBasicLaw.at(
          'Art. 109(3): "Die Gesamtheit der Länder entspricht Satz 1, wenn die durch sie erzielten Einnahmen aus Krediten 0,35 vom Hundert im Verhältnis zum nominalen Bruttoinlandsprodukt nicht überschreiten"',
          2026,
          'All federal states (Länder) together, on top of the federation',
        ),
        method.budgetRules,
      ),
      measured(
        ofGdp({ national: { structural_deficit: 0.0035 } }),
        from.deuBasicLaw115.at(
          'Art. 115(2): "wenn die Einnahmen aus Krediten 0,35 vom Hundert im Verhältnis zum nominalen Bruttoinlandsprodukt nicht überschreiten"',
          2026,
          'The federal state, leaving the business cycle out. Defence, civil protection, secret services and cyber security above 1% of GDP do not count. Parliament can lift it in an emergency',
        ),
        method.budgetRules,
      ),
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
        other: 0.00012967,
        consumption: 0.100076,
        income: 0.10151,
        profit: 0.022805,
        property: 0.00938289,
        social: 0.150896,
        trade: 0.00129365,
      },
      2025,
      {
        at: words(
          'OECD Global Revenue Statistics (DF_RSGLOBAL), sector S13, 2024, 38.04% of GDP; this kind is ',
          {
            other: '0.0%',
            consumption: '25.9%',
            income: '26.3%',
            profit: '5.9%',
            property: '2.4%',
            social: '39.1%',
            trade: '0.3%',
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
    workerPaysFrom: by.taxLaw.workerPaysFrom.of({ s1: 0, s2: 0.9918, s3: 1.4483 }, 2025, {
      at: 'DSD_TAX_SSC@DF_SSC_EMPLOYEE, DEU, 2025, over the average wage 66700',
      note: 'As the law writes it. A last step at 0 is a ceiling; without one there is none. Rates times 1.028, so that they give what the OECD publishes at average pay',
    }),
    workerPays: by.taxLaw.workerPays.of({ s1: 0.2155, s2: 0.109, s3: 0 }, 2025, {
      at: 'DSD_TAX_SSC@DF_SSC_EMPLOYEE, DEU, 2025, over the average wage 66700',
      note: 'As the law writes it. A last step at 0 is a ceiling; without one there is none. Rates times 1.028, so that they give what the OECD publishes at average pay',
    }),
    companyPaysFrom: by.taxLaw.companyPaysFrom.of({ s1: 0, s2: 0.9918, s3: 1.4483 }, 2025, {
      at: 'DSD_TAX_SSC@DF_SSC_EMPLOYER, DEU, 2025, over the average wage 66700',
    }),
    companyPays: by.taxLaw.companyPays.of({ s1: 0.2095, s2: 0.106, s3: 0 }, 2025, {
      at: 'DSD_TAX_SSC@DF_SSC_EMPLOYER, DEU, 2025, over the average wage 66700',
    }),
  },

  // Money and banks

  currency: euro,

  money: {
    arrangement: by.money.arrangement.of({ free: 1 }, 2026, {
      at: 'Appendix II.9, pp. 19-23: Germany, row "Free floating", column "Other", EMU',
    }),
    inflationThisYear: by.money.inflationThisYear.of(0.02715, 2026, {
      note: 'From December to December: 3.0%',
    }),
    targetSince: by.money.targetSince.of(1999, 1999),
    aim: by.money.aim.ecbFx.of({ market: 1 }, 2026),
    heldDown: by.money.heldDown.ecbInterventions.of({ no: 1 }, 2022),
  },

  banks: {
    paysSavers: estimatedBy(method.bankSavingsEuro),
    paysSaversFollowsTheRate: estimatedBy(method.bankSavingsFollow),
    paysTimeSavers: by.banks.paysTimeSavers.ecbMirSavings.of(0.0202, 2026, {
      at: 'MIR.M.DE.B.L22.A.R.A.2240 and 2250.EUR.O, weighted by BSI.M.DE.N.A.L22.A.1.U2, 2026-10',
    }),
    paysTimeSaversFollowsTheRate: estimatedBy(method.bankSavingsFollow),
    moneyKeptForTime: by.banks.moneyKeptForTime.of(0.374, 2025, {
      note: 'Of companies’ money 33%, of people’s 39%',
    }),
    capital: by.banks.capital.of(0.0749, 2025),
    capitalForRisk: by.banks.capitalForRisk.of(0.1919, 2020),
    badLoans: by.banks.badLoans.of(0.01890579457, 2025),
    officeLoans: estimatedBy(method.officeLoansEba),
    officesEmpty: estimatedBy(method.officeVacancyNatural),
    countryOwesBanksAbroad: by.banks.countryOwesBanksAbroad.of(1_479_000_000_000, 2025, {
      at: 'WS_LBS_D_PUB, 2025-Q4, stocks, claims, loans and deposits (G), all reporting countries (5A), counterparty DE',
    }),
    loansInForeignMoney: by.banks.loansInForeignMoney.of(
      { companies: 0.008506, households: 0.001341 },
      2026,
      {
        at: {
          companies:
            'BSI.M.DE.N.A.A20.A.1.U6.2240.Z06.E / BSI.M.DE.N.A.A20.A.1.U6.2240.Z01.E, 2026-11',
          households:
            'BSI.M.DE.N.A.A20.A.1.U6.2250.Z06.E / BSI.M.DE.N.A.A20.A.1.U6.2250.Z01.E, 2026-11',
        },
      },
    ),
    countryOwesAbroadWithinAYear: by.banks.countryOwesAbroadWithinAYear.wbQeds.of(0.5621, 2025),
  },

  // Trade, and what is owned abroad

  abroad: {
    inWhatHouseholdsBuy: by.abroad.inWhatHouseholdsBuy.figaro.of(0.2703, 2024, {
      at: 'FIGARO naio_10_fcp_ii4, 2024, c_dest DE, column P3_S14 (households), with the imports of every industry for the content of home-made products',
      note: 'Of what households buy, 14.7% is imported as it is or bought abroad and 12.3% is the imported part of things made at home. At basic prices, without taxes on products.',
    }),
    fuel: by.abroad.fuel.of(-0.0158, 2025, {
      note: 'Exports of fuel 0.6% of GDP, imports 2.2%. Positive: the country loses when the price falls.',
    }),
    metals: by.abroad.metals.of(-0.0026, 2025, {
      note: 'Exports of ores and metals 1.0% of GDP, imports 1.3%. Positive: the country loses when the price falls.',
    }),
    food: by.abroad.food.of(-0.0062, 2025, {
      note: 'Exports of food 2.3% of GDP, imports 2.9%. Positive: the country loses when the price falls.',
    }),
    visitorsSpend: by.abroad.visitorsSpend.of(0.00837945, 2025),
    travellersSpend: by.abroad.travellersSpend.of(0.0262851, 2025),
    sentHome: by.abroad.sentHome.of(0.00466943, 2025),
    sentAway: by.abroad.sentAway.of(0.00521145, 2025),
    exportsBilledIn: by.abroad.exportsBilledIn.of(
      { other: 0.0879, EUR: 0.751, USD: 0.1611 },
      2023,
      { note: 'Trade in goods. Its own money is the euro. The Chinese yuan has 2%, inside other.' },
    ),
    importsBilledIn: by.abroad.importsBilledIn.of(
      { other: 0.05659, EUR: 0.7425, USD: 0.2009 },
      2023,
      { note: note.importsBilledIn3 },
    ),
    soldAtWorldPrice: by.abroad.soldAtWorldPrice.of(
      { food: 0.054, fuel: 0.0166, metals: 0.024 },
      2025,
    ),
    boughtAtWorldPrice: by.abroad.boughtAtWorldPrice.of(
      { food: 0.0727, fuel: 0.0637, metals: 0.033 },
      2025,
    ),
    countryOwnsAbroad: by.abroad.countryOwnsAbroad.imfIipKinds.of(
      {
        all: 3.313,
        bonds: 0.5239,
        derivatives: 0.344,
        direct: 0.7059,
        loans: 1.017,
        reserves: 0.1107,
        shares: 0.6122,
      },
      2025,
    ),
    countryOwesAbroad: by.abroad.countryOwesAbroad.of(
      {
        all: 2.472,
        bonds: 0.5499,
        derivatives: 0.3275,
        direct: 0.5054,
        loans: 0.7328,
        shares: 0.3567,
      },
      2025,
    ),
    earns: by.abroad.earns.of(
      { all: 0.0856, bonds: 0.01278, direct: 0.03797, loans: 0.02727, shares: 0.007364 },
      2025,
      {
        at: words(
          'IMF BOP, DEU, CD_T, ',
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
      { all: 0.05106, bonds: 0.006438, direct: 0.01904, loans: 0.02004, shares: 0.005543 },
      2025,
    ),
    rateOfOtherBanks: estimatedBy(method.policyRateAbroad),
    sellsMachines: by.abroad.sellsMachines.of(0.067708, 2023, {
      at: 'naio_10_fcp_ii4; c_orig=DE; all c_dest but its own; ind_ava=J62_63+C26+C28; all ind_use; 2023',
    }),
    countryDebtAbroadIn: by.abroad.countryDebtAbroadIn.of(
      { other: 0.05231, EUR: 0.8578, USD: 0.08986 },
      2025,
      {
        at: words(
          'IMF IIPCC, DEU, L_P, DLNRES_DIC, ',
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
      { other: 0.03599, EUR: 0.8952, USD: 0.0688 },
      2025,
      {
        note: words(
          'Shares and stakes 27%: its own money, in which they are priced; bonds and loans 73%: the IMF by currency, ',
          { EUR: '2026-Q2. This is its own money', rest: '2026-Q2' },
        ),
      },
    ),
    agreements: table.abroad.agreements.DEU,
  },

  links: {
    sellsTo: table.links.sellsTo.DEU,
    holdsStateBondsOf: table.links.holdsStateBondsOf.DEU,
    holdsBondsOf: table.links.holdsBondsOf.DEU,
    holdsSharesOf: table.links.holdsSharesOf.DEU,
    ownsCompaniesIn: table.links.ownsCompaniesIn.DEU,
    profitsControlledFrom: table.links.profitsControlledFrom.DEU,
    banksLendTo: estimatedBy(method.bankLoansOther, method.bankLoansSplit),
  },

  // What the country makes

  economy: {
    gdp: by.economy.gdp.worldBank.of(5_118_495_917_000, 2025),
    gdpAtHomePrices: by.economy.gdpAtHomePrices.of(6_380_026_001_000, 2025),
    growth: by.economy.growth.of(0.002289421517, 2025),
    usualGrowth: by.economy.usualGrowth.of(0.00655, 2031, {
      note: 'Middle of the last three years of the forecast: 0.9, 0.7, 0.6%',
    }),
    usualRiseOfPrices: by.economy.usualRiseOfPrices.of(0.0215, 2031, {
      note: 'Middle of the last three years of the forecast: 2.1, 2.1, 2.1%',
    }),
    inflation: by.economy.inflation.of(0.02171787709, 2025),
    inflationExpected: by.economy.inflationExpected.of(0.023287, 2031, {
      note: 'Yearly projections: 2026 2.7%, 2027 3.1%, 2028 2.0%, 2029 2.1%, 2030 2.1%, 2031 2.1%',
    }),
    inflationByYear: joined(
      by.economy.inflationByYear.of({ '2026': 0.027148 }, 2026, {
        note: note.inflationExpectedByYear,
      }),
      by.economy.inflationByYear.of({ '2027': 0.031163 }, 2027),
      by.economy.inflationByYear.of({ '2028': 0.019524 }, 2028),
      by.economy.inflationByYear.of({ '2029': 0.020565 }, 2029),
      by.economy.inflationByYear.of({ '2030': 0.020756 }, 2030),
      by.economy.inflationByYear.of({ '2031': 0.020621 }, 2031),
    ),
    householdsBuy: by.economy.householdsBuy.worldBank.of(0.5406783216, 2025),
    investment: by.economy.investment.worldBank.of(0.2020199969, 2025),
    stateBuys: by.economy.stateBuys.worldBank.of(0.2235915765, 2025),
    exports: by.economy.exports.worldBank.of(0.4009049144, 2025),
    imports: by.economy.imports.worldBank.of(0.3787575805, 2025),
    goesToWorkers: by.economy.goesToWorkers.of(0.63107, 2025, { note: note.labourShare }),
    capitalPerGdp: by.economy.capitalPerGdp.of(4.1183, 2023),
    wearOfCapital: by.economy.wearOfCapital.of(0.0364, 2023),
    wearsOutWithoutHomes: by.economy.wearsOutWithoutHomes.of(0.147, 2024, {
      note: 'Everything that wears out is 20.2% of GDP, homes 5.6%',
    }),
    homes: by.economy.homes.of(1.9206, 2024),
    wearOfHomes: by.economy.wearOfHomes.of(0.029, 2024),
    resourceRents: by.economy.resourceRents.of(0.0008, 2021),
    slumpsLast: estimatedBy(method.slumpMonths),
    miningIsFuel: by.economy.miningIsFuel.of(0.207, 2024),
    miningIsTheStates: estimatedBy(method.miningStateShareFill),
  },

  industries: {
    valueAdded: withRest(
      table.industries.valueAdded.DEU,
      estimatedBy(method.sectorSplit, method.lawFirms),
    ),
    paysEmployees: withRest(table.industries.paysEmployees.DEU, estimatedBy(method.kindPayGroup)),
    workForThemselves: withRest(
      joined(
        by.industries.workForThemselves.ilostatStatusKind.of(
          {
            agri: 0.4034,
            construction: 0.147,
            info_comms: 0.09628,
            real_estate: 0.1955,
            admin_support: 0.1044,
            education: 0.05651,
            arts_sport: 0.2464,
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
              },
              ' 2025',
            ),
          },
        ),
        by.industries.workForThemselves.ilostatStatusKindStatusByRest.of(
          { mining: 0.0281, utilities: 0.01669, personal_household: 0.1915 },
          2025,
          {
            at: words(
              'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 ',
              { mining: 'B,', utilities: 'D E,', personal_household: 'S T,' },
              ' 2025',
            ),
          },
        ),
        by.industries.workForThemselves.eurostatNamaEmp.of({ public_admin: 0 }, 2025, {
          at: 'Eurostat nama_10_a64_e, THS_PER, EMP_DC, SAL_DC and SELF_DC, NACE O, 2025',
          note: 'Employment and pay both cover public administration alone. The domestic accounts count 2,969,000 people at work and 2,969,000 employees in 2025. They report 0 people working for themselves. These figures are provisional. The labour survey gives 0.00% for O in 2025. It uses a different way of counting workers.',
        }),
      ),
      estimatedBy(method.kindPayGroup),
    ),
    peopleInLarge: table.industries.peopleInLarge.DEU,
    salesOfLarge: table.industries.salesOfLarge.DEU,
    workers: estimatedBy(method.sectorSplitOwn),
    buysFrom: table.industries.buysFrom.DEU,
    soldToHouseholds: table.industries.soldToHouseholds.DEU,
    soldToTheState: table.industries.soldToTheState.DEU,
    childCareByState: estimatedBy(method.childCareEurope),
    soldAsInvestment: table.industries.soldAsInvestment.DEU,
    soldAbroad: table.industries.soldAbroad.DEU,
    groups: estimatedBy(method.groupBySectorCluster),
    buildsFor: withRest(
      by.industries.buildsFor.of({ business: 0.228, state: 0.161 }, 2023),
      estimatedBy(method.constructionShareSplit),
    ),
    capital: table.industries.capital.DEU,
    householdsBuy: table.industries.householdsBuy.DEU,
    householdsBuyAbroad: table.industries.householdsBuyAbroad.DEU,
  },

  companies: {
    debt: by.companies.debt.of(0.8948, 2024),
    bankLoans: by.companies.bankLoans.of(0.303, 2025, {
      at: 'ECB BSI.M.DE.N.A.A20.A.1.U2.2240.Z01.E, loans to companies by banks, December 2025, over GDP (Eurostat nama_10_gdp, B1GQ, CP_MEUR)',
    }),
    loansFromMonetaryInstitutions: by.companies.loansFromMonetaryInstitutions.of(
      0.2807461535575247,
      2024,
      {
        at: 'Eurostat, DEU, 2024 Q4. Non-consolidated S11, nasq_10_f_bs and nasq_10_f_cp, million euros. Loans 3552118 and bonds 259001. Local monetary institutions lent 1069957 in loans. Their holdings of bonds stay with other lenders.',
      },
    ),
    borrowingFromAbroad: by.companies.borrowingFromAbroad.of(0.297698130129235, 2024, {
      at: 'Eurostat, DEU, 2024 Q4. Non-consolidated S11, nasq_10_f_bs and nasq_10_f_cp, million euros. Loans 3552118 and bonds 259001. Deduct loans of 2577209 and bonds of 99347 held here from the combined total.',
    }),
    bankLoansWithMovingRate: estimatedBy(method.loansMovingRate),
    bankLoansOfSmall: by.companies.bankLoansOfSmall.of(0.7005, 2025),
    loanRate: by.companies.loanRate.ecbMirCompanies.of(0.0385, 2025, {
      at: 'ECB MIR.M.DE.B.A2I.AM.R.A.2240.EUR.N, cost of borrowing for corporations, new business, mean of 12 months of 2025',
    }),
    cash: by.companies.cash.eurostatFinAccounts.of(0.2039, 2024),
    profitsOwnedAbroad: by.companies.profitsOwnedAbroad.of(0.0306, 2023, {
      at: 'IMF BOP, debit: D_F5_D4S (direct investment income on equity, with reinvested earnings) + P_F5_D4S (portfolio equity income) when reported for every year, 2021, 2022, 2023, 0.0113 of GDP (World Bank NY.GDP.MKTP.CD); over GDP times one minus the labour share (0.3689 of GDP)',
      note: 'All income above pay, as the engine counts profits, includes the self-employed and owner-occupied homes. Over the operating surplus of corporations alone (Eurostat nasa_10_nf_tr B2A3G S11+S12, 0.2367 of GDP) it would be 0.0477.',
    }),
    profitsFromAbroad: by.companies.profitsFromAbroad.of(0.0342, 2023, {
      at: 'IMF BOP, credit (CD_T): D_F5_D4S (direct investment income on equity, with reinvested earnings), 2021, 2022, 2023, over World Bank NY.GDP.MKTP.CD of the same years',
      note: note.profitReceivedAbroad,
    }),
    machinesFromAbroad: by.companies.machinesFromAbroad.of(0.2942, 2023, {
      at: 'naio_10_fcp_ii4; c_dest=DE; ind_ava=J62_63+C26+C28; all ind_use; 2023',
      note: 'Imported over all use of software and computer services, computers and electronics, and machinery (J62_63 0.17, C26 0.59, C28 0.29)',
    }),
    marketValue: by.companies.marketValue.of(0.566305, 2025),
    pricePerProfit: by.companies.pricePerProfit.of(19.88, 2026, {
      note: 'Median of the trailing price-to-earnings ratios of 520 listed companies; a median of companies, not the price of the whole market over its profits',
    }),
    safeReturn: estimatedBy(method.safeReturn),
    ownersAskForRisk: by.companies.ownersAskForRisk.of(0.0423, 2026),
    lendersAskForRisk: estimatedBy(method.lendersAskRisk),
    lostToCrime: estimatedBy(method.businessCrimeFromPolice),
    theftInsured: estimatedBy(method.insuredTheftFromPolice),
    capital: by.companies.capital.eurostatNfaIndustry.of(1.712, 2023),
    borrowed: by.companies.borrowed.of(0.309, 2025),
    profitTax: by.companies.profitTax.of(0.30133, 2026),
    newCapitalTax: by.companies.newCapitalTax.of(0.11127, 2025),
    debtService: by.companies.debtService.of(0.331, 2026),
    lossesEnd: estimatedBy(method.lossLawSilent),
    lossesCount: measured(
      share(0.7),
      from.companyLossesDeu.at(
        '"bis zu 70 Prozent des 1 Million Euro"',
        2026,
        'The first million euros of profit in full. For the tax on companies. The local trade tax stops at 60%',
      ),
    ),
    businessesClose: table.companies.businessesClose.DEU,
    businessesOpen: table.companies.businessesOpen.DEU,
    businessesLeftAfter1: table.companies.businessesLeftAfter1.DEU,
    businessesLeftAfter3: table.companies.businessesLeftAfter3.DEU,
    businessesLeftAfter5: table.companies.businessesLeftAfter5.DEU,
    employersClose: table.companies.employersClose.DEU,
    employersCloseBySize: withRest(
      by.companies.employersCloseBySize.of(
        { '1_4': 0.08911, '5_9': 0.01283, '10_plus': 0.004727, all: 0.05851 },
        2023,
      ),
      estimatedBy(method.largeClosingElsewhere),
    ),
    staffInClosingBySize: withRest(
      by.companies.staffInClosingBySize.of(
        { '1_4': 0.06309, '5_9': 0.01244, '10_plus': 0.001263, all: 0.008094 },
        2023,
      ),
      estimatedBy(method.largeClosingElsewhere),
    ),
    employersOpen: table.companies.employersOpen.DEU,
    employersLeftAfter1: table.companies.employersLeftAfter1.DEU,
    employersLeftAfter3: table.companies.employersLeftAfter3.DEU,
    employersLeftAfter5: table.companies.employersLeftAfter5.DEU,
    peoplePerPlace: table.companies.peoplePerPlace.DEU,
  },

  farms: {
    capitalPerWorker: estimatedBy(method.farmCapital),
    workers: by.farms.workers.of(
      { alone: 0.1397, employees: 0.5966, employers: 0.1803, helping: 0.08336 },
      2025,
      { at: 'EMP_TEMP_SEX_STE_ECO_NB, BA:2242, ECO_AGGREGATE_AGR, 2025' },
    ),
    familiesMake: by.farms.familiesMake.of(0.8754, 2020, {
      at: 'ef_m_farmleg, standard output in euro, legal form, DE, 2020',
    }),
  },

  // Households and homes

  households: {
    income: by.households.income.of(
      {
        d1: 0.0231,
        d2: 0.0461,
        d3: 0.0586,
        d4: 0.0694,
        d5: 0.0796,
        d6: 0.0907,
        d7: 0.1037,
        d8: 0.1198,
        d9: 0.1468,
        d10: 0.2621,
      },
      2022,
      {
        at: words('PIP pip endpoint, survey GSOEP-LIS 2022, welfare_type=income; ', {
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
    inequality: by.households.inequality.of(0.3366, 2022, {
      at: 'PIP pip endpoint, survey GSOEP-LIS 2022, welfare_type=income; gini',
      note: note.gini3,
    }),
    wealth: withRest(
      by.households.wealth.of({ d10: 0.55549 }, 2021),
      estimatedBy(method.wealthDeciles),
    ),
    spend: estimatedBy(method.fillMedian),
    save: estimatedBy(method.fillMedian),
    payTaxes: estimatedBy(method.taxProgressivity),
    savingsLast: estimatedBy(method.savingsMonthsOecd),
    ownTheirHome: measured(
      share(0.443),
      from.destatisWista202602.at(
        'Section 3.1, p. 3: owner-occupied share of occupied dwellings 44.3% in 2022 (45.9% in 2011), census 2022',
        2022,
        'Share of lived-in dwellings whose owner lives in them. Highest at ages 60 to 69 (60.1%).',
      ),
    ),
    mortgages: by.households.mortgages.of(0.38858, 2024, {
      at: 'IMF Global Debt Database GDD, F3T4_S14_POGDP_PT (household loans and debt securities, % of GDP): all household debt 0.49929 of GDP, times the share of home loans',
    }),
    otherDebt: by.households.otherDebt.of(0.11071, 2024, {
      at: 'IMF Global Debt Database GDD, F3T4_S14_POGDP_PT (household loans and debt securities, % of GDP): all household debt 0.49929 of GDP, times one minus the share of home loans',
    }),
    loansWithMovingRate: estimatedBy(method.loansMovingRate),
    loansSetAnew: estimatedBy(method.loansSetAnew),
    loansGrew: by.households.loansGrew.of(0.0193, 2026, {
      at: 'BSI.M.DE.N.A.A20T.A.I.U2.2250.Z01.A, 2026-10',
    }),
    shortOfMoney: estimatedBy(method.shortOfMoneyLink),
    shortOfMoneyOweHomeLoans: estimatedBy(method.shortOfMoneyLoans),
    shortOfMoneyOweOtherLoans: estimatedBy(method.shortOfMoneyLoans),
    shortOfMoneyIncome: estimatedBy(method.shortOfMoneyLoans),
    shortOfMoneySpending: estimatedBy(method.shortOfMoneyLoans),
    shortOfMoneyOwns: estimatedBy(method.shortOfMoneyLoans),
    becomesShortOfMoney: estimatedBy(method.becomesShortElsewhere),
    cannotPayAMonthOfBasics: by.households.cannotPayAMonthOfBasics.of(0.319, 2025),
    mortgagesUnpaid: by.households.mortgagesUnpaid.of(0.011, 2026),
    eatOutCheaply: estimatedBy(method.eatingOutCheapFill),
    debtService: by.households.debtService.of(0.053, 2026),
    owns: by.households.owns.eurostatHouseholdBalanceSheets.of(5.018, 2024),
    holds: by.households.holds.eurostatHouseholdBalanceSheets.of(
      {
        bonds: 0.011016,
        business_unlisted: 0.058151,
        deposits: 0.15809,
        equity_listed: 0.08579,
        housing: 0.57181,
        pensions: 0.11513,
      },
      2024,
    ),
    rent: by.households.rent.oecdRentsPaid.of(0.0692, 2025),
    rentByIncome: by.households.rentByIncome.of(
      { q1: 0.227, q2: 0.154, q3: 0.098, q4: 0.065, q5: 0.031 },
      2020,
    ),
    homes: table.households.homes.DEU,
    tenantsMove: estimatedBy(method.tenantsMoved),
    runningRents: measured(
      share({ other: 0.024, local_level: 0.92, prices: 0.026, steps: 0.03 }),
      from.iwIndexLeases2025.at(
        'IW short report 51/2025, page 2, survey of 5,149 tenants in 2024',
        2024,
        {
          other: 'Leases for a fixed time, other kinds, or no answer.',
          local_level:
            'Open-ended leases. The rent may be raised up to what is usual for similar homes in the area. The law gives no right to a cut.',
          prices: 'Leases tied to the consumer price index.',
          steps: 'Leases with fixed steps.',
        },
      ),
    ),
    localRentsOver: measured(
      months(72),
      from.deCivilCodeRent.at(
        'Civil Code, section 558, paragraph 2',
        2026,
        'The usual rent of an area is made of rents agreed or changed in the last six years.',
      ),
    ),
    mostRentRise: measured(
      share(0.2),
      from.deCivilCodeRent.at(
        'Civil Code, section 558, paragraph 3',
        2026,
        '15% where homes are short and the state has named the area.',
      ),
    ),
    povertyLine: by.households.povertyLine.of(12_140, 2025, {
      at: 'PIP pip endpoint, year 2025, fill_gaps, column spl: 32.909 international dollars of 2021 a day',
      note: '32.91 a day in international dollars of 2021. The newest survey is of 2022, and the World Bank carries it on to 2025. What one person lives on, after taxes and help from the state; pay is before tax, and one pay often feeds a family.',
    }),
    belowPovertyLine: by.households.belowPovertyLine.of(0.1333, 2025, {
      note: note.belowPovertyLine7,
    }),
    livesAs: by.households.livesAs.of(
      {
        alone: 0.2321,
        couple_children: 0.4629,
        couple: 0.2007,
        parent_alone: 0.05738,
        wider: 0.04693,
      },
      2024,
      {
        at: words(
          'GED_TWAP_HHT_NB, BA:2242, ',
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
          alone: 0.8497,
          couple_children: 0.93,
          couple: 0.9361,
          parent_alone: 0.8743,
          wider: 0.8211,
        },
        women: {
          alone: 0.8582,
          couple_children: 0.7951,
          couple: 0.8867,
          parent_alone: 0.7586,
          wider: 0.7508,
        },
      },
      2024,
      {
        at: words(
          'GED_PEPR_SEX_HHT_CHL_RT, BA:2242, ',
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
    online: by.households.online.of(0.9458, 2025),
    electricity: by.households.electricity.of(1, 2024),
  },

  homes: {
    tenure: by.homes.tenure.oecdHm13.of(
      {
        other: 0.03616,
        own_mortgage: 0.1671,
        own_outright: 0.2425,
        rent_market: 0.5194,
        rent_reduced: 0.03484,
      },
      2024,
    ),
    regularRises: by.homes.regularRises.of(0, 2023, {
      note: 'The OECD adds: "Regulation of extortion in the criminal code limits free setting of rent levels and rent caps apply in certain areas, so that rent cannot exceed reference level by more than 10%."',
    }),
    land: by.homes.land.of(0.4114, 2024),
    rentYield: by.homes.rentYield.of(0.02635, 2024),
    tax: by.homes.tax.of(0.0004489, 2024),
    upkeep: estimatedBy(method.homeUpkeepMedian),
    taxOfGdp: by.homes.taxOfGdp.of(0.00144, 2025),
    sold: estimatedBy(method.homeLendingMedian),
    loanYears: estimatedBy(method.homeLendingMedian),
    loansWithMovingRate: by.homes.loansWithMovingRate.of(0.1218, 2026, {
      at: 'RAI.M.DE.SVLHPHH.EUR.MIR.Z, mean of 2025-11 to 2026-10',
      note: 'New loans of the last twelve months, from 11.0 to 13.1% by month. Older loans can differ',
    }),
  },

  baskets: {
    spending: table.baskets.spending.DEU,
    byIndustry: table.baskets.byIndustry.DEU,
    incomeFrom: estimatedBy(method.fillMedian),
  },

  // Crime

  crime: {
    murders: by.crime.murders.of(0.911, 2023),
    thefts: by.crime.thefts.of(1785.5, 2024),
    police: by.crime.police.of(320.4, 2024),
  },
});
