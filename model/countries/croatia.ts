import { countryModel } from '../kit/country';
import { estimatedBy, withRest } from '../kit/estimate';
import { joined, words } from '../kit/number';
import * as method from '../methods';
import * as note from '../notes';
import * as by from '../series';
import * as table from '../tables';
import { normalTaxation } from '../taxation/normal';
import { euro } from '../money/euro';

export const croatia = countryModel({
  name: 'Croatia',
  code: 'HRV',
  region: 'Europe and Central Asia',
  incomeLevel: 'High income',

  // Who lives there

  population: {
    size: by.population.size.of(3_874_993, 2025),
    ages: by.population.ages.of(
      { '0_14': 0.1370243181, '15_64': 0.6268799894, '65_plus': 0.2360956925 },
      2025,
    ),
    yearsOfLife: by.population.yearsOfLife.of(78.929, 2024),
    middleAgeOfAdults: by.population.middleAgeOfAdults.of(52.5, 2026),
    yearsLeftAtMiddleAge: by.population.yearsLeftAtMiddleAge.of(28.4, 2026, {
      note: 'At the age of 52.5, if people of each age go on dying as often as now',
    }),
    deathsOfWorkingAge: estimatedBy(method.workingAgeDeathsFromAdultMortality),
    suicides: by.population.suicides.of(15.68, 2021),
    beliefs: by.population.beliefs.of(
      { other: 0.05, christian: 0.874, muslim: 0.013, unaffiliated: 0.064 },
      2021,
      {
        at: 'The World Factbook, edition of January 2026, europe/hr, People and Society: Religions',
        note: 'The Factbook lists: Roman Catholic 79%, Orthodox 3.3%, Protestant 0.3%, other Christian 4.8%, Muslim 1.3%, other 1.1%, agnostic 1.7%, none or atheist 4.7%, unspecified 3.9% (2021 est.). We add up the groups it names into seven.',
      },
    ),
    cameFrom: table.population.cameFrom.HRV,
    netMigration: by.population.netMigration.of(-0.0035, 2024),
  },

  // Work and pay

  work: {
    force: by.work.force.of(1_765_110, 2025),
    employed: by.work.employed.of(1_678_620, 2025),
    unemployed: by.work.unemployed.of(0.049, 2025),
    outForAYear: by.work.outForAYear.of(0.375845, 2025, {
      at: 'UNE_TUNE_SEX_AGE_DUR_NB_A; sex=SEX_T; DUR_AGGREGATE_MGE12 / the sum of all durations given; survey BA:2251',
      note: note.longTermUnemployedShare5,
    }),
    findWorkInAMonth: by.work.findWorkInAMonth.of(0.0763, 2026, {
      at: 'Eurostat lfsi_long_q, wstatus=UNE_EMP, unit=PC_UNE, s_adj=SA, sex=T, mean of last 4 quarters (quarterly 21.2%)',
    }),
    placeStaysEmpty: by.work.placeStaysEmpty.of(1.11, 2026, {
      note: '0.733 months in 2015, the shortest year, and 1.48 in 2025, the longest. Open places in all kinds of business. They come from the list of the employment office, where a filled place may stay, so this may be too long.',
    }),
    takePart: by.work.takePart.of(0.53152, 2025),
    forTheState: by.work.forTheState.oecdPeopleBySector.of(0.2925, 2025, {
      at: 'DF_TABLE3_EMP_SECTOR, HRV, EMP, persons, S13 with S11001 and S12001 over all at work, 2025',
      note: 'People who work in the government sector of the national accounts and in companies that the state owns',
    }),
    selfEmployed: by.work.selfEmployed.of(0.130636, 2025),
    informal: by.work.informal.of(0.14816, 2025, {
      at: 'EMP_NIFL_SEX_RT_A; sex=SEX_T; survey BB:5862',
    }),
    informalOutsideFarms: by.work.informalOutsideFarms.of(0.14367, 2025, {
      at: 'SDG_0831_SEX_ECO_RT_A; sex=SEX_T; classif1=ECO_SECTOR_NAG; survey BB:5862',
    }),
    averagePay: by.work.averagePay.of(29923.476, 2025, {
      at: 'EAR_EMTA_SEX_ECO_CUR_NB_A; ECO_SECTOR_TOTAL; CUR_TYPE_USD; survey BB:5862 (monthly average of employees times 12)',
    }),
    readyForAi: by.work.readyForAi.of(0.582, 2023),
    groups: estimatedBy(method.groupSplitOwn),
    payOfGroups: estimatedBy(method.payByGroup),
    worry: by.work.worry.of(0.036, 2026),
    payMedian: by.work.payMedian.of(0.8322, 2025, {
      at: 'EAR_EMTM_SEX_NB_A / EAR_EMTA_SEX_NB_A; SEX_T; survey BB:5862',
    }),
    bestPaidTenthFrom: estimatedBy(method.payTopTenth),
    paySpreadWithin: estimatedBy(method.paySpreadWithin),
    payOfTenths: by.work.payOfTenths.of(
      {
        d1: 0.02561,
        d2: 0.04674,
        d3: 0.05614,
        d4: 0.06532,
        d5: 0.07584,
        d6: 0.08827,
        d7: 0.1024,
        d8: 0.1191,
        d9: 0.1507,
        d10: 0.2699,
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
    lowestPay: by.work.lowestPay.oecdMinimumWage.of(0.539, 2025),
    fullTimeHours: by.work.fullTimeHours.of(1.015, 2025, {
      at: 'lfsa_ewhuis, HR, 2025, employees, all occupations: full-time 39.9 over all 39.3 hours',
    }),
    agreementsCover: by.work.agreementsCover.ilostatAgreements.of(0.467, 2016, {
      at: 'ILR_CBCT_NOC_RT_A (EA:811), 2016',
    }),
    workplaces: by.work.workplaces.eurostatCompanySize.of(
      { large: 0.4568, middle: 0.2091, small: 0.3342 },
      2024,
      { at: 'sbs_sc_ovw, EMP_NR, B-S_X_O_S94, HR, 2024' },
    ),
    payWhereTheyCameFrom: estimatedBy(method.migrantsHome),
    workWhereTheyCameFrom: estimatedBy(method.migrantsHome),
    yearsInTheJob: by.work.yearsInTheJob.of(10.674, 2025),
  },

  jobs: {
    workers: withRest(
      by.jobs.workers.of({ primary_teach: 0.013786 }, 2024, {
        at: 'SE.PRM.TCHR 2024 + SE.PRE.TCHR 2018 Teachers in primary and pre-primary education (number, World Bank WDI from UNESCO)',
        note: 'The newest count of each, from two different years: 13,759 primary teachers in 2024 and 9,383 pre-primary teachers in 2018, divided by all workers. The year of this record is the newer one. Teaching assistants and private-school teachers are counted differently between countries.',
      }),
      estimatedBy(
        method.occupationSplitOwn,
        method.detailPublishedLowered,
        method.detailPublishedNurses,
        method.detailSplitUs,
      ),
    ),
    pay: withRest(
      by.jobs.pay.of({ doctors: 2.205, nurses: 1.12 }, 2022),
      estimatedBy(method.payByOccupationUsSpread),
    ),
    hours: withRest(table.jobs.hours.HRV, estimatedBy(method.hoursOfGroup)),
    trainingByLaw: joined(
      by.jobs.trainingByLaw.euRegulatedProfessions.of(
        { teachers: 4, lawyers: 4, primary_teach: 4 },
        2026,
      ),
      by.jobs.trainingByLaw.euDirective200536.of({ doctors: 5, nurses: 3 }, 2026),
    ),
    byIsco: by.jobs.byIsco.of(
      {
        '1': 113_506,
        '2': 352_553,
        '3': 260_890,
        '4': 156_620,
        '5': 292_183,
        '7': 197_010,
        '8': 154_548,
        '96': 151_310,
      },
      2025,
    ),
    stateByIsic: estimatedBy(method.stateEmploysAccounts),
    byIsic: table.jobs.byIsic.HRV,
    payShare: estimatedBy(method.payShareByGroup),
    gdpShare: estimatedBy(method.gdpShareByGroup),
    spendingShare: estimatedBy(method.consumptionShareByGroup),
    investmentShare: estimatedBy(method.investmentShareByGroup),
    incomeFrom: estimatedBy(method.incomeSourceByGroup),
  },

  // Who loses a job, and who leaves work

  jobLoss: {
    benefit: by.jobLoss.benefit.of(0.74, 2025),
    benefitMonths: by.jobLoss.benefitMonths.of(3, 2025),
    benefitReaches: by.jobLoss.benefitReaches.of(0.193, 2022, { note: '' }),
    assistance: by.jobLoss.assistance.of(0.17, 2025),
    assistanceReaches: estimatedBy(method.assistanceCoverage),
    haveARight: estimatedBy(method.benefitRightAfterJobLoss),
    benefitSteps: by.jobLoss.benefitSteps.of({ m1: 0.74, m4: 0.42, m7: 0.37, m15: 0 }, 2025, {
      at: words(
        'OECD DF_NRR, single person without children, previous earnings 100% of the average wage, no earnings while unemployed, without social assistance, month ',
        { m1: '1', m4: '4', m7: '7', m15: '15' },
      ),
    }),
    notice: by.jobLoss.notice.of({ y1: 1, y5: 2, y10: 2.462 }, 2019, {
      at: words(
        'Panel 2003-2019, EW2020, Croatia, Notice period for redundancy dismissal, ',
        {
          y1: '1 year of tenure: 4.33',
          y5: '5 years of tenure: 8.67',
          y10: '10 years of tenure: 10.67',
        },
        ' weeks',
      ),
    }),
    severance: by.jobLoss.severance.of({ y1: 0, y5: 1.667, y10: 3.333 }, 2019, {
      at: words(
        'Panel 2003-2019, EW2020, Croatia, Severance pay for redundancy dismissal, ',
        {
          y1: '1 year of tenure: 0',
          y5: '5 years of tenure: 7.22',
          y10: '10 years of tenure: 14.44',
        },
        ' weeks',
      ),
    }),
    temporary: by.jobLoss.temporary.eurostatTemporary.of(0.0871, 2025, {
      at: 'lfsa_etgais / lfsa_eegais, 2025, 15 to 74 years: 128.7 of 1477.9 thousand',
    }),
    temporaryByGroup: estimatedBy(method.temporaryByGroup),
    temporaryLasts: by.jobLoss.temporaryLasts.of(4.53, 2025, {
      at: 'lfsa_etgadc, HR, 2025, 15 to 64 years, both sexes; 99% of them said how long',
    }),
    shortTimeMonths: by.jobLoss.shortTimeMonths.of(0, 2026),
  },

  leavingWork: {
    pensionAge: by.leavingWork.pensionAge.of(64.25, 2024, {
      note: 'The current age at which someone who began work at 22 gets a full pension: men 65, women 63.5',
    }),
    pension: by.leavingWork.pension.of(0.357, 2024),
    pensionReaches: by.leavingWork.pensionReaches.of(0.932, 2022),
    disabilityReaches: by.leavingWork.disabilityReaches.of(1, 2021),
    retireEarly: estimatedBy(method.earlyExitAgeMix),
    retireEarlyYears: estimatedBy(method.earlyExitYears),
    leaveIll: estimatedBy(method.earlyExitAgeMix),
    leaveIllYears: estimatedBy(method.earlyExitYears),
  },

  // The state

  state: {
    income: by.state.income.oecdTaxes.of(0.385791, 2025, {
      at: 'OECD Global Revenue Statistics (DF_RSGLOBAL), sector S13, 2024, 37.85% of GDP; over IMF WoRLD revenue G1 2024 (46.16% of GDP): 82.0% of the state income; times the state income of the WEO, 47.05% of GDP (2025)',
    }),
    spends: by.state.spends.imfOutlook.of(0.50062342, 2025),
    onWelfare: by.state.onWelfare.of(0.128062, 2022),
    onUnemployment: by.state.onUnemployment.imfStateBooks.of(0.00276032, 2022),
    onHealth: by.state.onHealth.of(0.0600462341, 2023),
    onPolice: by.state.onPolice.of(0.0126029, 2022),
    onPrisons: by.state.onPrisons.of(0.00116314, 2022),
    balance: by.state.balance.imfOutlook.of(-0.03007918, 2025),
    debt: by.state.debt.imfOutlook.of(0.56284772, 2025),
    debtHeldAbroad: by.state.debtHeldAbroad.wbQpsd.of(0.315029, 2026),
    interestPaid: by.state.interestPaid.worldBank.of(0.026121, 2023, {
      note: "Interest paid by the central government, 1.6% of GDP over all gross debt. Taken because it is higher than the IMF's bill after interest received (1.84% in 2025), which hides what debt costs where the state earns interest itself. What regions and towns pay is not in it",
    }),
    yearsUntilRepaid: by.state.yearsUntilRepaid.of(4.9, 2026, {
      at: 'IMF Fiscal Monitor April 2026, Methodological and Statistical Appendix, Table A23, Average Term to Maturity, 2026 (years), Croatia',
      note: note.debtMaturity,
    }),
    dueWithinYear: by.state.dueWithinYear.of(0.166137, 2025),
    rateOnNewDebt: by.state.rateOnNewDebt.of(0.03005, 2025),
    trusted: estimatedBy(method.gapMedianPeers),
    assetsAbroad: by.state.assetsAbroad.of(0.02358, 2025, {
      note: 'End of 2025. loans and deposits 2.2, bonds 0.1, shares 0.2 billion dollars. A fund that the country counts outside the state is not in it, nor are the reserves of the central bank.',
    }),
    stateOwesTo: by.state.stateOwesTo.eurostatGov10ddGgd.of(
      { abroad: 0.2936, banks: 0.3369, central_bank: 0.02828, funds: 0.2466, others: 0.09461 },
      2025,
      {
        at: 'gov_10dd_ggd, GD, S13, TOTAL, MIO_NAC, HR, 2025, sector2 S2, S121, S122_S123, S124-S129 over S1_S2',
      },
    ),
    invests: by.state.invests.oecdGovernmentAccounts.of(0.06024, 2025),
    stateOwesIn: by.state.stateOwesIn.eurostatDebtCurrency.of(
      { EUR: 0.99972, USD: 0.00026 },
      2025,
      { at: 'gov_10dd_dcur, S13, GD, HR, 2025, currency of issue NAC, FOR, EUR, USD' },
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
        other: 0.00000114646,
        consumption: 0.190076,
        income: 0.0404964,
        profit: 0.0312769,
        property: 0.00980504,
        social: 0.113155,
        trade: 0.000980866,
      },
      2025,
      {
        at: words(
          'OECD Global Revenue Statistics (DF_RSGLOBAL), sector S13, 2024, 37.85% of GDP; this kind is ',
          {
            other: '0.0%',
            consumption: '49.3%',
            income: '10.5%',
            profit: '8.1%',
            property: '2.5%',
            social: '29.3%',
            trade: '0.3%',
          },
          ' of the taxes, applied to tax_revenue',
        ),
        note: {
          other:
            'Income tax without a known payer: 98.1 thousand EUR in 2024 for the whole state, published by the OECD under heading 1300. That is 0.00% of all taxes, by our calculation. Nobody says whether people or companies paid it, so it stays here',
          rest: '',
        },
      },
    ),
  }),

  // Money and banks

  currency: euro,

  money: {
    arrangement: by.money.arrangement.of({ free: 1 }, 2026, {
      at: 'Appendix II.9, pp. 19-23: Croatia, row "Free floating", column "Other", EMU',
    }),
    inflationThisYear: by.money.inflationThisYear.of(0.0449, 2026, {
      note: 'From December to December: 4.3%',
    }),
    targetSince: by.money.targetSince.of(2023, 2023),
    aim: by.money.aim.ecbFx.of({ market: 1 }, 2026),
    heldDown: by.money.heldDown.ecbInterventions.of({ no: 1 }, 2022),
  },

  banks: {
    paysSavers: estimatedBy(method.bankSavingsEuro),
    paysTimeSavers: by.banks.paysTimeSavers.ecbMirSavings.of(0.0163, 2026, {
      at: 'MIR.M.HR.B.L22.A.R.A.2240 and 2250.EUR.O, weighted by BSI.M.HR.N.A.L22.A.1.U2, 2026-10',
    }),
    moneyKeptForTime: by.banks.moneyKeptForTime.of(0.314, 2025, {
      note: 'Of companies’ money 33%, of people’s 31%',
    }),
    capital: by.banks.capital.of(0.0864, 2025),
    capitalForRisk: by.banks.capitalForRisk.of(0.2491, 2020),
    badLoans: by.banks.badLoans.of(0.02797547934, 2025),
    officeLoans: estimatedBy(method.officeLoansEba),
    officesEmpty: estimatedBy(method.officeVacancyNatural),
    countryOwesBanksAbroad: by.banks.countryOwesBanksAbroad.of(8_188_000_000, 2025, {
      at: 'WS_LBS_D_PUB, 2025-Q4, stocks, claims, loans and deposits (G), all reporting countries (5A), counterparty HR',
    }),
    loansInForeignMoney: by.banks.loansInForeignMoney.of(
      { companies: 0.001513, households: 0.001293 },
      2026,
      {
        at: {
          companies:
            'BSI.M.HR.N.A.A20.A.1.U6.2240.Z06.E / BSI.M.HR.N.A.A20.A.1.U6.2240.Z01.E, 2026-11',
          households:
            'BSI.M.HR.N.A.A20.A.1.U6.2250.Z06.E / BSI.M.HR.N.A.A20.A.1.U6.2250.Z01.E, 2026-11',
        },
      },
    ),
    countryOwesAbroadWithinAYear: by.banks.countryOwesAbroadWithinAYear.wbQeds.of(0.237, 2025),
  },

  // Trade, and what is owned abroad

  abroad: {
    inWhatHouseholdsBuy: by.abroad.inWhatHouseholdsBuy.figaro.of(0.4511, 2024, {
      at: 'FIGARO naio_10_fcp_ii4, 2024, c_dest HR, column P3_S14 (households), with the imports of every industry for the content of home-made products',
      note: 'Of what households buy, 31.0% is imported as it is or bought abroad and 14.1% is the imported part of things made at home. At basic prices, without taxes on products.',
    }),
    fuel: by.abroad.fuel.of(-0.0356, 2025, {
      note: 'Exports of fuel 3.2% of GDP, imports 6.8%. Positive: the country loses when the price falls.',
    }),
    metals: by.abroad.metals.of(-0.0019, 2025, {
      note: 'Exports of ores and metals 1.2% of GDP, imports 1.4%. Positive: the country loses when the price falls.',
    }),
    food: by.abroad.food.of(-0.0316, 2025, {
      note: 'Exports of food 4.1% of GDP, imports 7.3%. Positive: the country loses when the price falls.',
    }),
    visitorsSpend: by.abroad.visitorsSpend.of(0.166027, 2025),
    travellersSpend: by.abroad.travellersSpend.of(0.0301703, 2025),
    sentHome: by.abroad.sentHome.of(0.0682039, 2025),
    sentAway: by.abroad.sentAway.of(0.0225616, 2025),
    exportsBilledIn: by.abroad.exportsBilledIn.of(
      { other: 0.0001487, EUR: 0.8907, USD: 0.1091 },
      2023,
      { note: note.exportsBilledIn2 },
    ),
    importsBilledIn: by.abroad.importsBilledIn.of(
      { other: 0.003784, EUR: 0.9054, USD: 0.0908 },
      2023,
      { note: note.importsBilledIn2 },
    ),
    soldAtWorldPrice: by.abroad.soldAtWorldPrice.of(
      { food: 0.0863, fuel: 0.0689, metals: 0.0236 },
      2025,
    ),
    boughtAtWorldPrice: by.abroad.boughtAtWorldPrice.of(
      { food: 0.1328, fuel: 0.1403, metals: 0.0268 },
      2025,
    ),
    countryOwnsAbroad: by.abroad.countryOwnsAbroad.imfIipKinds.of(
      {
        all: 0.9767,
        bonds: 0.2944,
        derivatives: 0.002171,
        direct: 0.1324,
        loans: 0.4083,
        reserves: 0.04015,
        shares: 0.0993,
      },
      2025,
    ),
    countryOwesAbroad: by.abroad.countryOwesAbroad.of(
      {
        all: 1.341,
        bonds: 0.1217,
        derivatives: 0,
        direct: 0.7651,
        loans: 0.4456,
        shares: 0.009008,
      },
      2025,
    ),
    earns: by.abroad.earns.of(
      {
        all: 0.02257,
        bonds: 0.00582,
        direct: 0.008671,
        loans: 0.005664,
        reserves: 0.0008208,
        shares: 0.00162,
      },
      2025,
    ),
    pays: by.abroad.pays.of(
      { all: 0.06107, bonds: 0.004523, direct: 0.05059, loans: 0.005836, shares: 0.0001093 },
      2025,
    ),
    rateOfOtherBanks: estimatedBy(method.policyRateAbroad),
    sellsMachines: by.abroad.sellsMachines.of(0.000379, 2023, {
      at: 'naio_10_fcp_ii4; c_orig=HR; all c_dest but its own; ind_ava=J62_63+C26+C28; all ind_use; 2023',
    }),
    countryOwnsAbroadIn: estimatedBy(method.currencySharesFilled),
    countryOwesAbroadIn: estimatedBy(method.currencySharesFilled),
    agreements: table.abroad.agreements.HRV,
  },

  links: {
    sellsTo: table.links.sellsTo.HRV,
    ownsCompaniesIn: table.links.ownsCompaniesIn.HRV,
    profitsControlledFrom: table.links.profitsControlledFrom.HRV,
  },

  // What the country makes

  economy: {
    gdp: by.economy.gdp.worldBank.of(106_247_911_300, 2025),
    gdpAtHomePrices: by.economy.gdpAtHomePrices.of(199_710_061_100, 2025),
    growth: by.economy.growth.of(0.03538486713, 2025),
    usualGrowth: by.economy.usualGrowth.of(0.024, 2031, {
      note: 'Middle of the last three years of the forecast: 2.4, 2.4, 2.4%',
    }),
    usualRiseOfPrices: by.economy.usualRiseOfPrices.of(0.02181, 2031, {
      note: 'Middle of the last three years of the forecast: 2.2, 2.2, 2.2%',
    }),
    inflation: by.economy.inflation.of(0.03691534596, 2025),
    inflationExpected: by.economy.inflationExpected.of(0.030568, 2031, {
      note: 'Yearly projections: 2026 4.5%, 2027 3.3%, 2028 3.0%, 2029 2.5%, 2030 2.5%, 2031 2.5%',
    }),
    inflationByYear: joined(
      by.economy.inflationByYear.of({ '2026': 0.044904 }, 2026, {
        note: note.inflationExpectedByYear,
      }),
      by.economy.inflationByYear.of({ '2027': 0.032673 }, 2027),
      by.economy.inflationByYear.of({ '2028': 0.030121 }, 2028),
      by.economy.inflationByYear.of({ '2029': 0.025174 }, 2029),
      by.economy.inflationByYear.of({ '2030': 0.025226 }, 2030),
      by.economy.inflationByYear.of({ '2031': 0.025452 }, 2031),
    ),
    householdsBuy: by.economy.householdsBuy.worldBank.of(0.5618558846, 2025),
    investment: by.economy.investment.worldBank.of(0.2357118066, 2025),
    stateBuys: by.economy.stateBuys.worldBank.of(0.2399299001, 2025),
    exports: by.economy.exports.worldBank.of(0.4795404656, 2025),
    imports: by.economy.imports.worldBank.of(0.5348298821, 2025),
    goesToWorkers: by.economy.goesToWorkers.of(0.6291, 2025, { note: note.labourShare }),
    capitalPerGdp: by.economy.capitalPerGdp.of(5.2075, 2023),
    wearOfCapital: by.economy.wearOfCapital.of(0.0486, 2023),
    wearsOutWithoutHomes: by.economy.wearsOutWithoutHomes.of(0.126, 2024, {
      note: 'Everything that wears out is 15.2% of GDP, homes 2.7%',
    }),
    homes: by.economy.homes.of(1.0731, 2023),
    wearOfHomes: by.economy.wearOfHomes.of(0.0248, 2024, {
      at: 'Eurostat nama_10_nfa_st (N111N, all industries, CLV15_MNAC) and nama_10_a64_p5 (N111G, P51G, CLV15_MNAC), 13 years to 2024',
    }),
    resourceRents: by.economy.resourceRents.of(0.0068, 2021),
    slumpsLast: estimatedBy(method.slumpMonths),
    miningIsFuel: by.economy.miningIsFuel.of(0.42, 2024),
    miningIsTheStates: estimatedBy(method.miningStateShareFill),
  },

  industries: {
    valueAdded: withRest(
      table.industries.valueAdded.HRV,
      estimatedBy(method.sectorSplit, method.lawFirms),
    ),
    paysEmployees: table.industries.paysEmployees.HRV,
    workForThemselves: withRest(
      joined(
        by.industries.workForThemselves.ilostatStatusKind.of(
          {
            agri: 0.5568,
            construction: 0.2321,
            info_comms: 0.1254,
            real_estate: 0.2845,
            admin_support: 0.2079,
            education: 0.01719,
            arts_sport: 0.1287,
            personal_household: 0.3721,
          },
          2025,
        ),
        by.industries.workForThemselves.ilostatStatusKindStatusByRest.of(
          { mining: 0, utilities: 0.0175 },
          2025,
        ),
        by.industries.workForThemselves.eurostatNamaEmp.of({ public_admin: 0 }, 2025, {
          note: 'Employment and pay both cover public administration and international bodies. The domestic accounts count 113,870 people at work and 113,870 employees in 2025. They report 0 people working for themselves. These figures are provisional. The labour survey gives 0.00% for O in 2025. It uses a different way of counting workers.',
        }),
      ),
      estimatedBy(method.kindPayGroup),
    ),
    peopleInLarge: table.industries.peopleInLarge.HRV,
    salesOfLarge: table.industries.salesOfLarge.HRV,
    workers: estimatedBy(method.sectorSplitOwn),
    buysFrom: table.industries.buysFrom.HRV,
    soldToHouseholds: table.industries.soldToHouseholds.HRV,
    soldToTheState: table.industries.soldToTheState.HRV,
    soldAsInvestment: table.industries.soldAsInvestment.HRV,
    soldAbroad: table.industries.soldAbroad.HRV,
    groups: estimatedBy(method.groupBySectorCluster),
    buildsFor: withRest(
      by.industries.buildsFor.of({ business: 0.552, state: 0.173 }, 2023),
      estimatedBy(method.constructionShareSplit),
    ),
    capital: table.industries.capital.HRV,
    householdsBuy: table.industries.householdsBuy.HRV,
    householdsBuyAbroad: table.industries.householdsBuyAbroad.HRV,
  },

  companies: {
    debt: by.companies.debt.of(0.5681, 2024),
    bankLoans: by.companies.bankLoans.of(0.1885, 2025, {
      at: 'ECB BSI.M.HR.N.A.A20.A.1.U2.2240.Z01.E, loans to companies by banks, December 2025, over GDP (Eurostat nama_10_gdp, B1GQ, CP_MEUR)',
    }),
    loansFromMonetaryInstitutions: by.companies.loansFromMonetaryInstitutions.of(
      0.3154883358036803,
      2024,
      {
        at: 'Eurostat, HRV, 2024 Q4. Non-consolidated S11, nasq_10_f_bs and nasq_10_f_cp, million euros. Loans 45262.4 and bonds 2031.9. Local monetary institutions lent 14920.8 in loans. Their holdings of bonds stay with other lenders.',
      },
    ),
    borrowingFromAbroad: by.companies.borrowingFromAbroad.of(0.30878773974876467, 2024, {
      at: 'Eurostat, HRV, 2024 Q4. Non-consolidated S11, nasq_10_f_bs and nasq_10_f_cp, million euros. Loans 45262.4 and bonds 2031.9. Deduct loans of 32085.2 and bonds of 605.2 held here from the combined total.',
    }),
    bankLoansOfSmall: by.companies.bankLoansOfSmall.of(0.5886, 2025),
    loanRate: by.companies.loanRate.ecbMirCompanies.of(0.0366, 2025, {
      at: 'ECB MIR.M.HR.B.A2I.AM.R.A.2240.EUR.N, cost of borrowing for corporations, new business, mean of 12 months of 2025',
    }),
    cash: by.companies.cash.eurostatFinAccounts.of(0.2109, 2024),
    profitsOwnedAbroad: by.companies.profitsOwnedAbroad.of(0.1336, 2023, {
      at: 'IMF BOP, debit: D_F5_D4S (direct investment income on equity, with reinvested earnings) + P_F5_D4S (portfolio equity income) when reported for every year, 2021, 2022, 2023, 0.0495 of GDP (World Bank NY.GDP.MKTP.CD); over GDP times one minus the labour share (0.3709 of GDP)',
      note: 'All income above pay, as the engine counts profits, includes the self-employed and owner-occupied homes. Over the operating surplus of corporations alone (Eurostat nasa_10_nf_tr B2A3G S11+S12, 0.231 of GDP) it would be 0.2145.',
    }),
    profitsFromAbroad: by.companies.profitsFromAbroad.of(0.0041, 2023),
    machinesFromAbroad: by.companies.machinesFromAbroad.of(0.458, 2023, {
      at: 'naio_10_fcp_ii4; c_dest=HR; ind_ava=J62_63+C26+C28; all ind_use; 2023',
      note: 'Imported over all use of software and computer services, computers and electronics, and machinery (J62_63 0.22, C26 0.70, C28 0.58)',
    }),
    marketValue: by.companies.marketValue.of(0.356718, 2025),
    pricePerProfit: by.companies.pricePerProfit.of(17.81, 2026, {
      note: 'Median of the trailing price-to-earnings ratios of 46 listed companies; a median of companies, not the price of the whole market over its profits',
    }),
    safeReturn: estimatedBy(method.safeReturn),
    ownersAskForRisk: by.companies.ownersAskForRisk.of(0.0578, 2026),
    lendersAskForRisk: estimatedBy(method.lendersAskRisk),
    lostToCrime: estimatedBy(method.businessCrimeScaled),
    theftInsured: estimatedBy(method.insuredTheftScaled),
    capital: by.companies.capital.eurostatNfaIndustry.of(3.1099, 2023, {
      note: 'All fixed capital but homes, as years of GDP. High for Europe: 2.3 years of it are roads and buildings other than homes, against 1.1 in the European Union (same table, N112N)',
    }),
    borrowed: by.companies.borrowed.of(0.281, 2025),
    profitTax: by.companies.profitTax.of(0.18, 2026),
    newCapitalTax: by.companies.newCapitalTax.of(0.06933, 2025),
    businessesClose: table.companies.businessesClose.HRV,
    businessesOpen: table.companies.businessesOpen.HRV,
    businessesLeftAfter1: table.companies.businessesLeftAfter1.HRV,
    businessesLeftAfter3: table.companies.businessesLeftAfter3.HRV,
    businessesLeftAfter5: table.companies.businessesLeftAfter5.HRV,
    employersClose: table.companies.employersClose.HRV,
    employersCloseBySize: withRest(
      by.companies.employersCloseBySize.of(
        { '1_4': 0.09056, '5_9': 0.01529, '10_plus': 0.007624, all: 0.0722 },
        2023,
      ),
      estimatedBy(method.largeClosingElsewhere),
    ),
    staffInClosingBySize: withRest(
      by.companies.staffInClosingBySize.of(
        { '1_4': 0.06556, '5_9': 0.01517, '10_plus': 0.003224, all: 0.01601 },
        2023,
      ),
      estimatedBy(method.largeClosingElsewhere),
    ),
    employersOpen: table.companies.employersOpen.HRV,
    employersLeftAfter1: table.companies.employersLeftAfter1.HRV,
    employersLeftAfter3: table.companies.employersLeftAfter3.HRV,
    employersLeftAfter5: table.companies.employersLeftAfter5.HRV,
    peoplePerPlace: table.companies.peoplePerPlace.HRV,
  },

  farms: {
    capitalPerWorker: estimatedBy(method.farmCapital),
    workers: by.farms.workers.of(
      { alone: 0.3189, employees: 0.4432, employers: 0.1386, helping: 0.09929 },
      2025,
      { at: 'EMP_TEMP_SEX_STE_ECO_NB, BA:2251, ECO_AGGREGATE_AGR, 2025' },
    ),
    familiesMake: by.farms.familiesMake.of(0.6821, 2023, {
      at: 'ef_m_farmleg, standard output in euro, legal form, HR, 2023',
    }),
  },

  // Households and homes

  households: {
    income: by.households.income.of(
      {
        d1: 0.0285,
        d2: 0.049,
        d3: 0.0615,
        d4: 0.0728,
        d5: 0.0835,
        d6: 0.0943,
        d7: 0.1072,
        d8: 0.1234,
        d9: 0.1467,
        d10: 0.233,
      },
      2023,
      { note: note.incomeShareByBand3 },
    ),
    inequality: by.households.inequality.of(0.3011, 2023, { note: note.gini3 }),
    wealth: withRest(
      by.households.wealth.of({ d10: 0.47128 }, 2020),
      estimatedBy(method.wealthDeciles),
    ),
    spend: estimatedBy(method.fillMedian),
    save: estimatedBy(method.fillMedian),
    payTaxes: estimatedBy(method.taxProgressivity),
    savingsLast: estimatedBy(method.savingsMonthsOecd),
    mortgages: by.households.mortgages.of(0.15336, 2024, {
      at: 'IMF Global Debt Database GDD, F3T4_S14_POGDP_PT (household loans and debt securities, % of GDP): all household debt 0.303 of GDP, times the share of home loans',
      note: 'Loans for homes are 50.6% of what banks lent to households at home (ECB BSI, A22 over A20, U6, 2250), 2026-11',
    }),
    otherDebt: by.households.otherDebt.of(0.14964, 2024, {
      at: 'IMF Global Debt Database GDD, F3T4_S14_POGDP_PT (household loans and debt securities, % of GDP): all household debt 0.303 of GDP, times one minus the share of home loans',
      note: 'Loans for homes are 50.6% of what banks lent to households at home (ECB BSI, A22 over A20, U6, 2250), 2026-11',
    }),
    loansWithMovingRate: estimatedBy(method.loansFollowByYears),
    loansGrew: by.households.loansGrew.of(0.107, 2026, {
      at: 'BSI.M.HR.N.A.A20T.A.I.U2.2250.Z01.A, 2026-10',
    }),
    shortOfMoney: estimatedBy(method.shortOfMoneyLink),
    shortOfMoneyOweHomeLoans: estimatedBy(method.shortOfMoneyLoans),
    shortOfMoneyOweOtherLoans: estimatedBy(method.shortOfMoneyLoans),
    shortOfMoneyIncome: estimatedBy(method.shortOfMoneyLoans),
    shortOfMoneySpending: estimatedBy(method.shortOfMoneyLoans),
    shortOfMoneyOwns: estimatedBy(method.shortOfMoneyLoans),
    becomesShortOfMoney: estimatedBy(method.becomesShortElsewhere),
    cannotPayAMonthOfBasics: by.households.cannotPayAMonthOfBasics.of(0.312, 2025),
    mortgagesUnpaid: by.households.mortgagesUnpaid.of(0.012, 2026),
    eatOutCheaply: estimatedBy(method.eatingOutCheapFill),
    owns: by.households.owns.eurostatHouseholdBalanceSheets.of(2.54, 2023),
    holds: by.households.holds.eurostatHouseholdBalanceSheets.of(
      {
        bonds: 0.014471,
        business_unlisted: 0.13611,
        deposits: 0.21162,
        equity_listed: 0.029595,
        housing: 0.48769,
        pensions: 0.12051,
      },
      2023,
    ),
    rent: by.households.rent.oecdRentsPaid.of(0.0081, 2025),
    rentByIncome: by.households.rentByIncome.of(
      { q1: 0.008, q2: 0.007, q3: 0.016, q4: 0.005, q5: 0.005 },
      2020,
    ),
    homes: table.households.homes.HRV,
    tenantsMove: estimatedBy(method.tenantsMoved),
    runningRents: estimatedBy(method.rentRuleFilled),
    povertyLine: by.households.povertyLine.of(5512, 2025, {
      at: 'PIP pip endpoint, year 2025, fill_gaps, column spl: 21.351 international dollars of 2021 a day',
      note: '21.35 a day in international dollars of 2021. The newest survey is of 2023, and the World Bank carries it on to 2025. What one person lives on, after taxes and help from the state; pay is before tax, and one pay often feeds a family.',
    }),
    belowPovertyLine: by.households.belowPovertyLine.of(0.1385, 2025),
    livesAs: by.households.livesAs.of(
      {
        alone: 0.07836,
        couple_children: 0.562,
        couple: 0.08853,
        parent_alone: 0.03727,
        wider: 0.2338,
      },
      2024,
      {
        at: words(
          'GED_TWAP_HHT_NB, BA:2251, ',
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
          alone: 0.8088,
          couple_children: 0.9277,
          couple: 0.9191,
          parent_alone: 0.8012,
          wider: 0.8879,
        },
        women: {
          alone: 0.8702,
          couple_children: 0.8427,
          couple: 0.8318,
          parent_alone: 0.8579,
          wider: 0.8372,
        },
      },
      2024,
      {
        at: words(
          'GED_PEPR_SEX_HHT_CHL_RT, BA:2251, ',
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
    online: by.households.online.of(0.859, 2025),
    electricity: by.households.electricity.of(1, 2024),
  },

  homes: {
    tenure: by.homes.tenure.oecdHm13.of(
      {
        other: 0.06531,
        own_mortgage: 0.06054,
        own_outright: 0.8426,
        rent_market: 0.01947,
        rent_reduced: 0.0121,
      },
      2024,
    ),
    regularRises: by.homes.regularRises.of(0, 2023, {
      note: 'The OECD adds: "Rent control applies to tenants from particular social groups (for example, veterans)."',
    }),
    land: by.homes.land.of(0.2062, 2023),
    rentYield: by.homes.rentYield.of(0.04096, 2023),
    tax: by.homes.tax.of(0.0002226, 2023),
    upkeep: by.homes.upkeep.of(0.002264, 2023, {
      note: 'People living in the homes 0.08%, owners 0.15%. Land is all land of households, so a little farmland and garden is in it.',
    }),
    taxOfGdp: by.homes.taxOfGdp.of(0.0008381, 2025),
    sold: by.homes.sold.of(0.007419, 2025, {
      at: 'prc_hpi_hsna, all homes, number, 2025 (17747), over cens_21dwop_r3, conventional dwellings, 2021 (2391944)',
    }),
    loanYears: estimatedBy(method.homeLendingMedian),
    loansWithMovingRate: by.homes.loansWithMovingRate.of(0.02534, 2026, {
      at: 'RAI.M.HR.SVLHPHH.EUR.MIR.Z, mean of 2025-11 to 2026-10',
      note: 'New loans of the last twelve months, from 1.7 to 3.7% by month. Older loans can differ',
    }),
  },

  baskets: {
    spending: table.baskets.spending.HRV,
    byIndustry: table.baskets.byIndustry.HRV,
    incomeFrom: estimatedBy(method.fillMedian),
  },

  // Crime

  crime: {
    murders: by.crime.murders.of(0.667, 2023),
    thefts: by.crime.thefts.of(507.2, 2024),
    police: by.crime.police.of(521.7, 2024),
  },
});
