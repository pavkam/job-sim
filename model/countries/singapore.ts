import { countryModel } from '../kit/country';
import { estimatedBy, withRest } from '../kit/estimate';
import {
  dollars,
  dollarsAYear,
  joined,
  measured,
  months,
  ofGdp,
  share,
  words,
  years,
} from '../kit/number';
import * as method from '../methods';
import * as note from '../notes';
import * as by from '../series';
import * as from from '../sources';
import * as table from '../tables';
import { normalTaxation } from '../taxation/normal';
import { worldSupply } from '../work/supply';
import { singaporeDollar } from '../money/singaporeDollar';

export const singapore = countryModel({
  name: 'Singapore',
  code: 'SGP',
  region: 'Asia and the Pacific',
  incomeLevel: 'High income',

  // Who lives there

  population: {
    size: by.population.size.of(6_111_175, 2025),
    ages: by.population.ages.of(
      { '0_14': 0.1168916237, '15_64': 0.7409979986, '65_plus': 0.1421103777 },
      2025,
    ),
    yearsOfLife: by.population.yearsOfLife.of(83.346, 2024),
    middleAgeOfAdults: by.population.middleAgeOfAdults.of(42.3, 2026),
    yearsLeftAtMiddleAge: by.population.yearsLeftAtMiddleAge.of(42.5, 2026, {
      note: 'At the age of 42.3, if people of each age go on dying as often as now',
    }),
    deathsOfWorkingAge: estimatedBy(method.workingAgeDeathsFromAdultMortality),
    suicides: by.population.suicides.of(8.1, 2021),
    beliefs: by.population.beliefs.of(
      {
        other: 0.094,
        buddhist: 0.311,
        christian: 0.189,
        hindu: 0.05,
        muslim: 0.156,
        unaffiliated: 0.2,
      },
      2020,
      {
        at: 'The World Factbook, edition of January 2026, east-n-southeast-asia/sn, People and Society: Religions',
        note: 'The Factbook lists: Buddhist 31.1%, Christian 18.9%, Muslim 15.6%, Taoist 8.8%, Hindu 5%, other 0.6%, none 20% (2020 est.). We add up the groups it names into seven.',
      },
    ),
    cameFrom: by.population.cameFrom.of(
      {
        AUS: 0.0061,
        CAN: 0.0011,
        CHN: 0.1878,
        HKG: 0.0013,
        IDN: 0.0635,
        IND: 0.1327,
        MYS: 0.5466,
        NZL: 0.0012,
        USA: 0.0094,
      },
      2024,
    ),
    netMigration: by.population.netMigration.of(0.00249, 2024),
  },

  // Work and pay

  work: {
    force: by.work.force.of(3_518_830, 2025),
    employed: by.work.employed.of(3_404_292, 2025, {
      note: 'Aged 15 and over. ILO modelled estimate. It counts mostly residents: SingStat counts 4.12 million in work at the end of 2025, everyone on a work pass included, so numbers of people in Singapore are on the low side, while its shares by kind of business count everyone.',
    }),
    unemployed: by.work.unemployed.of(0.03255, 2025),
    outForAYear: by.work.outForAYear.of(0.105395, 2025, {
      at: 'UNE_TUNE_SEX_AGE_DUR_NB_A; sex=SEX_T; DUR_AGGREGATE_MGE12 / the sum of all durations given; survey BA:5873',
    }),
    findWorkInAMonth: estimatedBy(method.jobFindingFromLongTerm),
    takePart: by.work.takePart.of(0.67872, 2025),
    forTheState: by.work.forTheState.workSurveys.of(0.094696, 2025, {
      at: 'EMP_TEMP_SEX_AGE_INS_NB_A; sex=SEX_T; survey BA:5873',
    }),
    selfEmployed: by.work.selfEmployed.of(0.11777, 2025),
    informal: estimatedBy(method.fillClusterMedian),
    averagePay: estimatedBy(method.averagePayFromCostRatio),
    readyForAi: by.work.readyForAi.of(0.801, 2023),
    groups: estimatedBy(method.groupSplitOwn),
    payOfGroups: estimatedBy(method.payByGroup),
    payMedian: estimatedBy(method.payFromTenths),
    bestPaidTenthFrom: estimatedBy(method.payFromTenths),
    paySpreadWithin: estimatedBy(method.paySpreadFill),
    payOfTenths: by.work.payOfTenths.of(
      {
        d1: 0.01342,
        d2: 0.03442,
        d3: 0.05114,
        d4: 0.06816,
        d5: 0.08299,
        d6: 0.09606,
        d7: 0.1117,
        d8: 0.1398,
        d9: 0.1725,
        d10: 0.2297,
      },
      2025,
      {
        at: words(
          'LAP_2LID_QTL_RT_A; ',
          {
            d1: 'DCL_DECILE_01;',
            d2: 'DCL_DECILE_02;',
            d3: 'DCL_DECILE_03;',
            d4: 'DCL_DECILE_04;',
            d5: 'DCL_DECILE_05;',
            d6: 'DCL_DECILE_06;',
            d7: 'DCL_DECILE_07;',
            d8: 'DCL_DECILE_08;',
            d9: 'DCL_DECILE_09;',
            d10: 'DCL_DECILE_10;',
          },
          ' status I',
        ),
        note: note.payShareByBand2,
      },
    ),
    fromAbroad: measured(
      share(0.3997),
      from.momForeignWorkforce.at(
        'Foreign workforce numbers, total foreign workforce Dec 2025 (1635700); resident labour force mid-2025 (2456400) from MOM labour force summary table',
        2025,
        'Includes 316900 migrant domestic workers. Without them the share is 0.349. The two counts are six months apart.',
      ),
      method.foreignWorkerShare,
    ),
    bornAbroad: estimatedBy(method.migrantsFill),
    withoutCitizenship: measured(
      share(0.3997),
      from.momForeignWorkforce.at(
        'Foreign workforce numbers, total foreign workforce Dec 2025 (1635700); resident labour force mid-2025 (2456400) from MOM labour force summary table',
        2025,
        'Share of all people at work who are without citizenship. Foreigners on a work pass. Permanent residents, who may stay when a job ends, count as residents here',
      ),
      method.foreignWorkerShare,
    ),
    bornAbroadByGroup: estimatedBy(method.migrantsFill),
    withoutCitizenshipByGroup: estimatedBy(method.migrantsFill),
    onWorkPermits: measured(
      share(0.7475),
      from.momForeignWorkforce.at(
        'Foreign workforce numbers, Work Permit (Total) over total foreign workforce, Dec 2025',
        2025,
        'Work Permit holders, domestic workers among them. A work permit is tied to one employer; when the job ends the employer cancels it and the worker must leave unless a new employer takes them on.',
      ),
      method.workPermitShare,
    ),
    tiedToTheirJob: estimatedBy(method.jobTiedStay),
    mustLeaveWithin: estimatedBy(method.mustLeave),
    ageWithoutCitizenship: estimatedBy(method.noncitizenAge),
    lowestPay: by.work.lowestPay.iloMinimumWageGuide.of(0, 2015),
    fullTimeHours: estimatedBy(method.fullTimeHoursFill),
    agreementsCover: by.work.agreementsCover.ilostatAgreements.of(0.181, 2012, {
      at: 'ILR_CBCT_NOC_RT_A (XX:8299), 2012',
    }),
    payWhereTheyCameFrom: estimatedBy(method.migrantsHome),
    workWhereTheyCameFrom: estimatedBy(method.migrantsHome),
    yearsInTheJob: estimatedBy(method.fillMedian),
  },

  jobs: {
    workers: withRest(
      by.jobs.workers.of({ doctors: 0.004693 }, 2022),
      estimatedBy(method.occupationSplitOwn, method.detailPublishedNurses, method.detailSplitUs),
    ),
    pay: estimatedBy(method.payByOccupationUsSpread, method.healthPayRelation),
    hours: estimatedBy(method.hoursFill),
    byIsco: by.jobs.byIsco.of(
      {
        '1': 609_333,
        '2': 937_679,
        '3': 664_574,
        '4': 296_628,
        '5': 369_490,
        '7': 77_553,
        '8': 193_623,
        '96': 255_412,
      },
      2025,
    ),
    stateByIsic: table.jobs.stateByIsic.SGP,
    byIsic: table.jobs.byIsic.SGP,
    payShare: estimatedBy(method.payShareByGroup),
    gdpShare: estimatedBy(method.gdpShareByGroup),
    spendingShare: estimatedBy(method.consumptionShareByGroup),
    investmentShare: estimatedBy(method.investmentShareByGroup),
    incomeFrom: estimatedBy(method.incomeSourceByGroup),
  },

  // Who loses a job, and who leaves work

  jobLoss: {
    benefit: estimatedBy(method.fillMedian),
    benefitMonths: estimatedBy(method.fillMedian),
    benefitReaches: by.jobLoss.benefitReaches.of(0, 2019, { note: note.benefitCoverage3 }),
    supportMonthsByLaw: measured(
      months(6),
      from.momJobseekerSupportFactsheet.at(
        'Annex A, Payout details, p. 2: up to $6,000 over six months',
        2025,
        'SkillsFuture Jobseeker Support, citizens from April 2025, permanent residents from 2026. Only for involuntary job loss, with a job search; payouts start at S$1,500 and taper, never above the last monthly pay, and stop with a new job. Once in three years.',
      ),
    ),
    severanceMonthsPerYear: measured(
      months(1),
      from.momPqRetrenchmentBenefit2023.at(
        'Written answer, 21 April 2023, paragraph 3: overall median retrenchment benefit, notifications April 2020 to March 2023',
        2023,
        'Median of one month of pay per year of service; 0.8 in companies without a union. Not required by law: the prevailing norm is two weeks to one month. About 90% of eligible employees received it (paragraph 2).',
      ),
    ),
    assistance: estimatedBy(method.assistancePoorestPeers),
    assistanceReaches: estimatedBy(method.assistanceCoverage),
    haveARight: estimatedBy(method.benefitRightAfterJobLoss),
    severanceAfterYears: measured(
      years(2),
      from.momResponsibleRetrenchment.at(
        'Responsible retrenchment, section "Retrenchment benefit, who is eligible"',
        2026,
        'Employees with less than 2 years of service may get an ex-gratia payment out of goodwill.',
      ),
    ),
    supportCap: measured(
      dollars(4589),
      from.momJobseekerSupportFactsheet.at(
        'Annex A, Payout details, p. 2: up to S$6,000 in all',
        2025,
        'S$6,000 at the 2025 average rate of the World Bank (PA.NUS.FCRF).',
      ),
      method.lcuToUsd,
    ),
    supportIncomeCap: measured(
      dollarsAYear(45_890),
      from.momJobseekerSupportFactsheet.at(
        'Annex A, Eligibility criterion 2a, p. 1: average pay of S$5,000 a month or less over the last 12 months',
        2025,
        'Also only for those living in a home with an annual value of S$31,000 or less.',
      ),
      method.lcuToUsd,
    ),
    notice: by.jobLoss.notice.of({ y1: 0.231, y5: 0.923, y10: 0.923 }, 2019, {
      at: words('Panel 2003-2019, EW2020, Singapore, Notice period for redundancy dismissal, ', {
        y1: '1 year of tenure: 1 week',
        y5: '5 years of tenure: 4 weeks',
        y10: '10 years of tenure: 4 weeks',
      }),
    }),
    severance: by.jobLoss.severance.of({ y1: 0, y5: 0, y10: 0 }, 2019),
    temporary: by.jobLoss.temporary.ilostatContracts.of(0.0921, 2025, {
      at: 'EES_TEES_SEX_IND_JBC_NB_A, survey BA:5873, 2025: 189.685 with an end date, 1869.792 without, thousand',
    }),
    temporaryByGroup: estimatedBy(method.temporaryByBranch),
    temporaryLasts: estimatedBy(method.fillMedian),
    shortTimeMonths: estimatedBy(method.lawNotRead),
  },

  leavingWork: {
    pensionAge: estimatedBy(method.pensionAgeFill),
    pension: estimatedBy(method.fillMedian),
    pensionReaches: by.leavingWork.pensionReaches.of(0.373, 2021),
    disabilityReaches: by.leavingWork.disabilityReaches.of(0.557, 2023),
    retireEarly: estimatedBy(method.earlyExitAgeMix),
    retireEarlyYears: estimatedBy(method.earlyExitYears),
    leaveIll: estimatedBy(method.earlyExitAgeMix),
    leaveIllYears: estimatedBy(method.earlyExitYears),
    payInRate: measured(
      share(0.37),
      from.cpfContributionRates.at(
        'Contribution rates from 1 January 2026, employee aged 55 and below, monthly wages above $750: employer 17%, employee 20%',
        2026,
        'Into the Central Provident Fund, which members use for their home (Ordinary Account), health and old age. Lower above age 55. Foreigners pay none.',
      ),
    ),
  },

  // The state

  state: {
    income: by.state.income.oecdTaxes.of(0.137413, 2025, {
      at: 'OECD Global Revenue Statistics (DF_RSGLOBAL), sector S1311, 2024, 13.42% of GDP; over IMF WoRLD revenue G1 2024 (19.23% of GDP): 69.8% of the state income; times the state income of the WEO, 19.68% of GDP (2025)',
      note: note.taxRevenue2,
    }),
    spends: by.state.spends.imfOutlook.of(0.15511536, 2025),
    onWelfare: by.state.onWelfare.of(0.0107394, 2024),
    onUnemployment: by.state.onUnemployment.imfStateBooks.of(0, 2024),
    onHealth: by.state.onHealth.of(0.0262583375, 2023),
    onPolice: by.state.onPolice.of(0.00572277, 2024),
    onPrisons: by.state.onPrisons.of(0.00104584, 2024),
    balance: by.state.balance.imfOutlook.of(0.04172332, 2025),
    debt: by.state.debt.imfOutlook.of(1.6574398, 2025),
    interestPaid: by.state.interestPaid.worldBank.of(0.00050656, 2024, {
      note: "Interest paid by the central government, 0.1% of GDP over all gross debt. The IMF's bill after interest received is below zero here: the state earns more interest than it pays. What regions and towns pay is not in it",
    }),
    yearsUntilRepaid: by.state.yearsUntilRepaid.of(3.1, 2026, {
      at: 'IMF Fiscal Monitor April 2026, Methodological and Statistical Appendix, Table A23, Average Term to Maturity, 2026 (years), Singapore',
      note: note.debtMaturity,
    }),
    trusted: estimatedBy(method.gapMedianPeers),
    fund: estimatedBy(method.swfOutsideEstimate),
    fundAbroad: measured(
      share(1),
      from.usIcs2025.at(
        'section 6, Sovereign Wealth Funds, SGP: "GIC does not invest domestically"',
        2025,
        'GIC.',
      ),
    ),
    fundPays: measured(
      share(0.174),
      from.mofFy2026Are.at(
        'Ministry of Finance, Analysis of Revenue and Expenditure FY2026, section 1.6, page 7. Revised FY2025 Net Investment Returns Contribution, S$27.53 billion or 17.4% of total revenue.',
        2025,
        'The ministry published this share in the revision for fiscal year 2025. It is separate from the initial estimate, the FY2026 forecast and the permitted share of long-term returns.',
      ),
    ),
    stateOwesTo: estimatedBy(method.debtHoldersFill),
    invests: by.state.invests.wbInvestmentByOwner.of(0.04441, 2025),
    budgetRule: by.state.budgetRule.imfFiscalRulesWb.of({ unread: 1 }, 2021, {
      note: note.budgetRuleState6,
    }),
    fundTakesIn: measured(
      share({ surplus: 1 }),
      from.ifswfSgp.at(
        'Principle 4: "Government surpluses and proceeds from the Government\'s land sales"',
        2025,
        'Singapore has no oil. What was borrowed from its pension system is invested too.',
      ),
      method.fundRule,
    ),
    fundGivesOut: measured(
      share({ return: 1 }),
      from.sgpNirc.at(
        'Text: "allowed the Government to spend up to 50% of the expected long-term real return"',
        2025,
        'By the constitution. What was saved before the present government may only be used if the president agrees.',
      ),
      method.fundRule,
    ),
    fundMayGive: measured(
      share(0.5),
      from.sgpNirc.at(
        'Text: "allowed the Government to spend up to 50% of the expected long-term real return"',
        2025,
        'On what GIC, the central bank and Temasek invest.',
      ),
      method.fundRule,
    ),
  },

  taxation: normalTaxation.adjusted({
    brings: by.taxation.brings.oecdTaxes.of(
      {
        other: 0.0144299,
        consumption: 0.0385255,
        income: 0.0252112,
        profit: 0.04176,
        property: 0.0174859,
        social: 0,
        trade: 0,
      },
      2025,
      {
        at: words(
          'OECD Global Revenue Statistics (DF_RSGLOBAL), sector S1311, 2024, 13.42% of GDP; this kind is ',
          {
            other: '10.5%',
            consumption: '28.0%',
            income: '18.3%',
            profit: '30.4%',
            property: '12.7%',
            rest: '0.0%',
          },
          ' of the taxes, applied to tax_revenue',
        ),
        note: {
          other:
            'Income tax without a known payer: 2.37 billion SGD in 2024 for the central government, published by the OECD under heading 1300. That is 2.28% of all taxes, by our calculation. Nobody says whether people or companies paid it, so it stays here',
          rest: '',
        },
      },
    ),
  }),

  // Money and banks

  currency: singaporeDollar,

  money: {
    arrangement: by.money.arrangement.of({ crawl_like: 1 }, 2026, {
      at: 'Appendix II.9, pp. 19-23: Singapore, row "Crawl-like arrangement", column "Exchange rate anchor, composite"',
    }),
    inflationThisYear: by.money.inflationThisYear.of(0.02317, 2026, {
      note: 'From December to December: 2.6%',
    }),
    aim: measured(
      share({ steered: 1 }),
      from.masFramework.at(
        '“centred on managing the Singapore dollar against a basket of currencies along a typically appreciating path or crawl within a policy band”',
        2026,
        'It calls this its only form of monetary policy',
      ),
      method.moneyAim,
    ),
  },

  banks: {
    capital: by.banks.capital.of(0.0824, 2019),
    capitalForRisk: by.banks.capitalForRisk.of(0.1695, 2019),
    badLoans: by.banks.badLoans.of(0.01306422233, 2019),
    officeLoans: estimatedBy(method.officeLoansFromBankCredit),
    officesEmpty: measured(
      share(0.1),
      from.uraRelease2026Q3.at(
        'Release of the 3rd quarter 2026, stock and vacancy of office space: 10.0% at the end of the quarter',
        2026,
        'All offices on the island. It was 11.0% three months before',
      ),
    ),
    countryOwesBanksAbroad: by.banks.countryOwesBanksAbroad.of(767_700_000_000, 2025, {
      at: 'WS_LBS_D_PUB, 2025-Q4, stocks, claims, loans and deposits (G), all reporting countries (5A), counterparty SG',
    }),
    countryOwesAbroadWithinAYear: by.banks.countryOwesAbroadWithinAYear.wbQeds.of(2.526, 2025),
  },

  // Trade, and what is owned abroad

  abroad: {
    inWhatHouseholdsBuy: by.abroad.inWhatHouseholdsBuy.oecdTiva2026.of(0.5163, 2022),
    fuel: by.abroad.fuel.of(-0.0412, 2025, {
      note: 'Exports of fuel 8.8% of GDP, imports 13.0%. Positive: the country loses when the price falls.',
    }),
    metals: by.abroad.metals.of(-0.0036, 2025, {
      note: 'Exports of ores and metals 0.8% of GDP, imports 1.2%. Positive: the country loses when the price falls.',
    }),
    food: by.abroad.food.of(-0.0085, 2025, {
      note: 'Exports of food 2.1% of GDP, imports 3.0%. Positive: the country loses when the price falls.',
    }),
    visitorsSpend: by.abroad.visitorsSpend.of(0.0454766, 2025),
    travellersSpend: by.abroad.travellersSpend.of(0.0561001, 2025),
    exportsBilledIn: estimatedBy(method.billedFill),
    importsBilledIn: estimatedBy(method.billedFill),
    soldAtWorldPrice: by.abroad.soldAtWorldPrice.of(
      { food: 0.0136, fuel: 0.0566, metals: 0.0042 },
      2025,
    ),
    boughtAtWorldPrice: by.abroad.boughtAtWorldPrice.of(
      { food: 0.0217, fuel: 0.1069, metals: 0.0074 },
      2025,
    ),
    countryOwnsAbroad: by.abroad.countryOwnsAbroad.imfIipKinds.of(
      {
        all: 11.39,
        bonds: 1.533,
        derivatives: 0.3401,
        direct: 3.425,
        loans: 3.022,
        reserves: 0.6788,
        shares: 2.389,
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
        all: 9.596,
        bonds: 0.4773,
        derivatives: 0.3933,
        direct: 5.248,
        loans: 2.755,
        shares: 0.7226,
      },
      2025,
      {
        note: {
          all: 'A financial centre: much of this belongs to companies and funds that only pass money through.',
          rest: '',
        },
      },
    ),
    rateOfOtherBanks: estimatedBy(method.policyRateAbroad),
    sellsMachines: estimatedBy(method.machineExportSplit),
    countryOwnsAbroadIn: estimatedBy(method.currencySharesFilled),
    countryOwesAbroadIn: estimatedBy(method.currencySharesFilled),
    agreements: joined(
      by.abroad.agreements.nzTradeAgreements.of(
        { cptpp: 2018, new_zealand_singapore: 2001, trans_pacific_p4: 2006 },
        2026,
        {
          at: {
            cptpp:
              'www.mfat.govt.nz/en/trade/free-trade-agreements/free-trade-agreements-in-force/cptpp/information-for-exporters, "The agreement is in force for all Members"',
            new_zealand_singapore:
              'www.mfat.govt.nz/en/trade/free-trade-agreements/free-trade-agreements-in-force/nz-singapore-closer-economic-partnership/cep-overview, "the CEP entered into force in 2001"',
            trans_pacific_p4:
              'www.mfat.govt.nz/en/trade/free-trade-agreements/free-trade-agreements-in-force/trans-pacific-strategic-economic-partnership-p4, "came into force for all countries in 2006"',
          },
          note: words(
            '',
            {
              cptpp:
                'Comprehensive and Progressive Agreement for Trans-Pacific Partnership (CPTPP):',
              new_zealand_singapore: 'New Zealand - Singapore:',
              trans_pacific_p4: 'Trans-Pacific Strategic Economic Partnership:',
            },
            ' free trade in goods.',
          ),
        },
      ),
      by.abroad.agreements.ecTradeAgreements.of({ eu_singapore: 2019 }, 2026),
      by.abroad.agreements.ukPreferentialTariffs.of({ uk_singapore: 2021 }, 2026),
      by.abroad.agreements.usaCustomsAgreements.of({ usa_singapore: 2004 }, 2026, {
        at: 'www.cbp.gov/trade/free-trade-agreements/singapore, "went into effect on January 1, 2004"',
      }),
    ),
  },

  links: {
    sellsTo: table.links.sellsTo.SGP,
    holdsStateBondsOf: by.links.holdsStateBondsOf.usTicHolders.of({ USA: 278_400_000_000 }, 2025, {
      at: 'US Treasury TIC, table 3, column for_treas_pos, Singapore, 2025-12: 278351 million dollars',
      note: 'US Treasury securities held in Singapore, by households, companies, banks, funds and the central bank, end of 2025. Counted for all countries by where they are kept, not by who owns them. Much of it is held there for owners elsewhere (custody, funds, companies that pass money through), so the real owners may be in other countries.',
    }),
    holdsBondsOf: table.links.holdsBondsOf.SGP,
    holdsSharesOf: table.links.holdsSharesOf.SGP,
    ownsCompaniesIn: table.links.ownsCompaniesIn.SGP,
    banksLendTo: by.links.banksLendTo.bisLbs.of({ other: 1_103_000_000_000 }, 2025, {
      at: 'WS_LBS_D_PUB, 2025-Q4, stocks, claims, loans and deposits (G), reporting SG, all countries (5J)',
      note: 'This country publishes only the total, not the borrowers. All pairs come to 1,102.8 billion dollars. All loans and deposits abroad of the whole country, not only of banks, are 1,824.9 billion dollars in the record by kind (2025).',
    }),
  },

  // What the country makes

  economy: {
    gdp: by.economy.gdp.worldBank.of(603_869_517_000, 2025),
    gdpAtHomePrices: by.economy.gdpAtHomePrices.of(998_284_821_400, 2025),
    growth: by.economy.growth.of(0.05025881995, 2025),
    usualGrowth: by.economy.usualGrowth.of(0.0252, 2031),
    usualRiseOfPrices: by.economy.usualRiseOfPrices.of(0.02167, 2031, {
      note: 'Middle of the last three years of the forecast: 2.2, 2.2, 2.2%',
    }),
    inflation: by.economy.inflation.of(0.00902998495, 2025),
    inflationExpected: by.economy.inflationExpected.of(0.0206152, 2031, {
      note: 'Yearly projections: 2026 2.3%, 2027 2.2%, 2028 2.0%, 2029 2.0%, 2030 2.0%, 2031 2.0%',
    }),
    inflationByYear: joined(
      by.economy.inflationByYear.of({ '2026': 0.023173 }, 2026, {
        note: note.inflationExpectedByYear,
      }),
      by.economy.inflationByYear.of({ '2027': 0.021675 }, 2027),
      by.economy.inflationByYear.of({ '2028': 0.019712 }, 2028),
      by.economy.inflationByYear.of({ '2029': 0.019712 }, 2029),
      by.economy.inflationByYear.of({ '2030': 0.019712 }, 2030),
      by.economy.inflationByYear.of({ '2031': 0.019712 }, 2031),
    ),
    householdsBuy: by.economy.householdsBuy.worldBank.of(0.3108888183, 2025),
    investment: by.economy.investment.worldBank.of(0.2208454102, 2025),
    stateBuys: by.economy.stateBuys.worldBank.of(0.1025179309, 2025),
    exports: by.economy.exports.worldBank.of(1.778514842, 2025),
    imports: by.economy.imports.worldBank.of(1.424545413, 2025),
    goesToWorkers: by.economy.goesToWorkers.of(0.43218, 2025),
    capitalPerGdp: by.economy.capitalPerGdp.of(4.2716, 2023),
    wearOfCapital: by.economy.wearOfCapital.of(0.0587, 2023),
    wearsOutWithoutHomes: estimatedBy(method.wearWithoutHomes),
    homes: estimatedBy(method.banksFill),
    wearOfHomes: estimatedBy(method.banksFill),
    resourceRents: by.economy.resourceRents.of(0, 2021),
    slumpsLast: estimatedBy(method.slumpMonths),
    miningIsFuel: estimatedBy(method.miningFuelShareRents),
    miningIsTheStates: estimatedBy(method.miningStateShareFill),
  },

  industries: {
    valueAdded: withRest(table.industries.valueAdded.SGP, estimatedBy(method.tivaSplit)),
    paysEmployees: withRest(
      table.industries.paysEmployees.SGP,
      estimatedBy(method.fillMedian, method.kindPayGroup),
    ),
    workForThemselves: withRest(
      table.industries.workForThemselves.SGP,
      estimatedBy(method.kindPayGroup),
    ),
    workers: withRest(
      measured(
        share({
          construction: 0.137676,
          info_comms: 0.042386,
          real_estate: 0.019068,
          admin_support: 0.062061,
        }),
        from.singstatEmpSector.at(
          words(
            'SingStat M182841, 2025 (thousands): ',
            {
              construction: 'Construction 566.8',
              info_comms: 'Information And Communications 174.5',
              real_estate: 'Real Estate Services 78.5',
              admin_support: 'Administrative And Support Services 255.5',
            },
            ' over manufacturing, construction, services and others together, 4116.9',
          ),
          2025,
          'Residents and foreign workers.',
        ),
        method.jobsWorkplaceShare,
      ),
      estimatedBy(method.jobsWorkplaceSplit),
    ),
    soldToHouseholds: estimatedBy(method.fillMedian),
    soldAbroad: withRest(table.industries.soldAbroad.SGP, estimatedBy(method.fillMedian)),
    groups: estimatedBy(method.groupBySectorCluster, method.groupBySector),
    buildsFor: estimatedBy(method.constructionShareFill),
    capital: estimatedBy(method.capitalFill),
    /** Nobody publishes what its industries buy from each other, so it has the table of the world. */
    buysFrom: worldSupply,
  },

  companies: {
    debt: by.companies.debt.of(1.2273, 2024),
    bankLoans: estimatedBy(method.bankLoansCompaniesCredit),
    loanRate: by.companies.loanRate.wbLendingRate.of(0.0525, 2021),
    cash: estimatedBy(method.banksFill),
    profitsOwnedAbroad: estimatedBy(method.profitOwnedAbroadIncome),
    profitsFromAbroad: estimatedBy(method.profitReceivedAbroadIncome),
    machinesFromAbroad: estimatedBy(method.machineImportFill),
    marketValue: by.companies.marketValue.of(1.36509, 2025),
    pricePerProfit: by.companies.pricePerProfit.of(14.72, 2026, {
      note: 'Median of the trailing price-to-earnings ratios of 541 listed companies; a median of companies, not the price of the whole market over its profits',
    }),
    safeReturn: estimatedBy(method.safeReturn),
    ownersAskForRisk: by.companies.ownersAskForRisk.of(0.0423, 2026),
    lendersAskForRisk: estimatedBy(method.lendersAskRisk),
    lostToCrime: estimatedBy(method.gapMedianPeers),
    theftInsured: estimatedBy(method.gapMedianPeers),
    capital: estimatedBy(method.capitalFill),
    borrowed: estimatedBy(method.fillMedian),
    profitTax: by.companies.profitTax.of(0.17, 2026),
    newCapitalTax: by.companies.newCapitalTax.of(0.13149, 2025),
    employersCloseBySize: estimatedBy(method.largeClosingElsewhere),
    staffInClosingBySize: estimatedBy(method.largeClosingElsewhere),
  },

  farms: {
    capitalPerWorker: estimatedBy(method.farmCapital),
    workers: by.farms.workers.of({ employees: 0.787, employers: 0.213 }, 2024, {
      at: 'EMP_TEMP_SEX_STE_ECO_NB, BA:5873, ECO_AGGREGATE_AGR, 2024',
      note: note.farmWorkersByStatus5,
    }),
  },

  // Households and homes

  households: {
    income: estimatedBy(method.fillMedian),
    inequality: estimatedBy(method.fillMedian),
    wealth: estimatedBy(method.fillMedian),
    spend: estimatedBy(method.fillMedian),
    save: estimatedBy(method.fillMedian),
    payTaxes: estimatedBy(method.taxProgressivity),
    savingsLast: estimatedBy(method.gapMedianPeers),
    ownTheirHome: measured(
      share(0.912),
      from.singstatGhs2025Hh.at(
        'Key findings, p. 1: home ownership rate of resident households, 2025',
        2025,
        'Resident households (citizens and permanent residents) that own the home they live in, HDB flats and private homes. An HDB flat is owned on a 99-year lease.',
      ),
    ),
    mortgages: estimatedBy(method.householdSplit),
    otherDebt: estimatedBy(method.householdSplit),
    shortOfMoney: estimatedBy(method.shortOfMoneyLink),
    shortOfMoneyOweHomeLoans: estimatedBy(method.shortOfMoneyLoans),
    shortOfMoneyOweOtherLoans: estimatedBy(method.shortOfMoneyLoans),
    shortOfMoneyIncome: estimatedBy(method.shortOfMoneyLoans),
    shortOfMoneySpending: estimatedBy(method.shortOfMoneyLoans),
    shortOfMoneyOwns: estimatedBy(method.shortOfMoneyLoans),
    becomesShortOfMoney: estimatedBy(method.becomesShortElsewhere),
    mortgagesUnpaid: estimatedBy(method.mortgageNplFromBankNpl),
    eatOutCheaply: estimatedBy(method.eatingOutCheapFill),
    owns: measured(
      ofGdp(4.69),
      from.singstatHouseholdSheet.at(
        'Table M700981, end of 4Q 2025, over World Bank NY.GDP.MKTP.CN, 2025',
        2025,
        note.householdWealth,
      ),
      method.wealthLarge,
    ),
    holds: withRest(
      measured(
        share({
          business_unlisted: 0.01199,
          deposits: 0.1899,
          equity_listed: 0.0996,
          housing: 0.4288,
          pensions: 0.2697,
        }),
        from.singstatHouseholdSheet.at('Table M700981, end of 4Q 2025', 2025, {
          equity_listed:
            'Investment funds are counted here although some hold bonds. The office counts bonds together with shares. So nothing stands under bonds, although people own some',
          housing: 'Flats of the state housing board are in it',
          rest: '',
        }),
        method.wealthLarge,
      ),
      estimatedBy(method.wealthLargeSplit),
    ),
    publicHousing: measured(
      share(0.757),
      from.hdbKeystats2026.at(
        'Key Statistics FY2025, Statistical Highlights, p. 7: percentage of Singapore resident population living in HDB flats',
        2025,
        'FY2025, as at 31 March 2026. 72.7% live in flats bought from HDB, the rest in HDB rental flats. Foreign workers on work permits are not residents and are not counted.',
      ),
    ),
    rent: estimatedBy(method.actualRentTotal),
    rentByIncome: estimatedBy(method.actualRentFilled),
    homes: estimatedBy(method.tenantsFilled),
    tenantsMove: estimatedBy(method.tenantsMovedFilled),
    runningRents: estimatedBy(method.rentRuleFilled),
    povertyLine: by.households.povertyLine.of(22_970, 2025, {
      at: 'PIP pip endpoint, year 2025, fill_gaps, column spl: 67.598 international dollars of 2021 a day',
      note: '67.60 a day in international dollars of 2021. There is no household survey of this country: the World Bank predicts how its people live from GDP per person, child mortality, life expectancy and how many live in the countryside, so this is rough. What one person lives on, after taxes and help from the state; pay is before tax, and one pay often feeds a family.',
    }),
    belowPovertyLine: by.households.belowPovertyLine.of(0.1251, 2025, {
      note: note.belowPovertyLine10,
    }),
    otherEarner: estimatedBy(method.otherEarnerFilled),
    online: by.households.online.of(0.9737, 2025),
    electricity: by.households.electricity.of(1, 2024),
  },

  homes: {
    tenure: by.homes.tenure.undataCensusHomes.of({ rent_market: 0.1157 }, 2010),
    taxOfGdp: estimatedBy(method.homeTaxGdp),
  },

  baskets: {
    spending: estimatedBy(method.spendingShareFill),
    byIndustry: estimatedBy(method.spendingRatioFill),
    incomeFrom: estimatedBy(method.fillMedian),
  },

  // Crime

  crime: {
    murders: by.crime.murders.of(0.069, 2023),
    thefts: estimatedBy(method.gapMedianPeers),
  },
});
