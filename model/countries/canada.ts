import { countryModel } from '../kit/country';
import { estimatedBy, withRest } from '../kit/estimate';
import { joined, measured, months, ofGdp, share, words, years } from '../kit/number';
import * as method from '../methods';
import { floatingCurrency } from '../money/currency';
import * as note from '../notes';
import * as by from '../series';
import * as from from '../sources';
import * as table from '../tables';
import { normalTaxation } from '../taxation/normal';

export const canada = countryModel({
  name: 'Canada',
  code: 'CAN',
  region: 'Americas',
  incomeLevel: 'High income',

  // Who lives there

  population: {
    size: by.population.size.of(41_651_653, 2025),
    ages: by.population.ages.of(
      { '0_14': 0.1498030751, '15_64': 0.647593251, '65_plus': 0.2026036739 },
      2025,
    ),
    yearsOfLife: by.population.yearsOfLife.of(82.108, 2024),
    middleAgeOfAdults: by.population.middleAgeOfAdults.of(48.8, 2026),
    yearsLeftAtMiddleAge: by.population.yearsLeftAtMiddleAge.of(36, 2026, {
      note: 'At the age of 48.8, if people of each age go on dying as often as now',
    }),
    deathsOfWorkingAge: estimatedBy(method.workingAgeDeathsFromAdultMortality),
    suicides: by.population.suicides.of(9.44, 2021),
    beliefs: by.population.beliefs.of(
      {
        other: 0.029,
        buddhist: 0.01,
        christian: 0.533,
        hindu: 0.023,
        jewish: 0.009,
        muslim: 0.049,
        unaffiliated: 0.346,
      },
      2021,
      {
        at: 'The World Factbook, edition of January 2026, north-america/ca, People and Society: Religions',
        note: 'The Factbook lists: Christian 53.3%, Muslim 4.9%, Hindu 2.3%, Sikh 2.1%, Buddhist 1%, Jewish 0.9%, Traditional (North American Indigenous) 0.2%, other religions and traditional spirituality 0.6%, none 34.6% (2021 est.). We add up the groups it names into seven.',
      },
    ),
    cameFrom: table.population.cameFrom.CAN,
    netMigration: by.population.netMigration.of(0.00909, 2024),
  },

  // Work and pay

  work: {
    force: by.work.force.of(21_964_338, 2025),
    employed: by.work.employed.of(20_466_590, 2025),
    unemployed: by.work.unemployed.of(0.06819, 2025),
    outForAYear: by.work.outForAYear.of(0.075718, 2025, {
      at: 'UNE_TUNE_SEX_AGE_DUR_NB_A; sex=SEX_T; DUR_AGGREGATE_MGE12 / the sum of all durations given; survey BA:147',
      note: note.longTermUnemployedShare7,
    }),
    findWorkInAMonth: estimatedBy(method.jobFindingFromLongTerm),
    placeStaysEmpty: measured(
      months(1.59),
      from.statcanOpenPlaces.at(
        'All industries: table 14-10-0372, series v1212389466, over a third of table 14-10-0054, series v2085318; mean of 133 months, 2015 to 2026',
        2026,
        '1.04 months in 2016, the shortest year, and 2.38 in 2022, the longest.',
      ),
      method.placesOverStarts,
    ),
    takePart: by.work.takePart.of(0.64382, 2025),
    forTheState: by.work.forTheState.workSurveys.of(0.216314, 2025, {
      at: 'EMP_TEMP_SEX_AGE_INS_NB_A; sex=SEX_T; survey BA:147',
    }),
    selfEmployed: by.work.selfEmployed.of(0.129089, 2025),
    informal: estimatedBy(method.fillClusterMedian),
    averagePay: by.work.averagePay.of(49455.036, 2025, {
      at: 'EAR_EMTA_SEX_ECO_CUR_NB_A; ECO_SECTOR_TOTAL; CUR_TYPE_USD; survey BA:147 (monthly average of employees times 12)',
    }),
    readyForAi: by.work.readyForAi.of(0.713, 2023),
    groups: estimatedBy(method.groupSplitCluster),
    payOfGroups: estimatedBy(method.payByGroupCluster),
    payMedian: by.work.payMedian.of(0.8724, 2025, {
      at: 'EAR_EMTM_SEX_NB_A / EAR_EMTA_SEX_NB_A; SEX_T; survey BA:147',
    }),
    bestPaidTenthFrom: estimatedBy(method.payTopTenth),
    paySpreadWithin: estimatedBy(method.paySpreadWithin),
    payOfTenths: by.work.payOfTenths.of(
      {
        d1: 0.01781,
        d2: 0.04034,
        d3: 0.05671,
        d4: 0.06888,
        d5: 0.08046,
        d6: 0.09368,
        d7: 0.1102,
        d8: 0.1305,
        d9: 0.1574,
        d10: 0.2441,
      },
      2025,
    ),
    bornAbroad: estimatedBy(method.migrantsFill),
    withoutCitizenship: by.work.withoutCitizenship.of(0.0709, 2016, {
      at: 'ILOSTAT EMP_TEMP_SEX_OCU_CCT_NB_A, 2016, survey AA:976, by skill level (OCU_SKILL_*), OCU_SKILL_TOTAL, CCT_CIT_NONCIT / CCT_CIT_TOTAL',
    }),
    bornAbroadByGroup: estimatedBy(method.migrantsFill),
    withoutCitizenshipByGroup: estimatedBy(method.migrantsByGroup),
    ageWithoutCitizenship: estimatedBy(method.noncitizenAge),
    lowestPay: by.work.lowestPay.oecdMinimumWage.of(0.492, 2025),
    fullTimeHours: estimatedBy(method.fullTimeHoursByBands),
    agreementsCover: by.work.agreementsCover.oecdAgreements.of(0.306, 2025),
    workplaces: by.work.workplaces.oecdCompanySize.of(
      { large: 0.628, middle: 0.2329, small: 0.1391 },
      2024,
      {
        at: 'SDBS by size class, EMPE, BTNXK, 2024',
        note: 'Employees, by the size of the whole company. Without farms, banks and the state',
      },
    ),
    payWhereTheyCameFrom: estimatedBy(method.migrantsHome),
    workWhereTheyCameFrom: estimatedBy(method.migrantsHome),
    yearsInTheJob: estimatedBy(method.tenureBands),
  },

  jobs: {
    workers: withRest(
      by.jobs.workers.of({ doctors: 0.005516 }, 2023),
      estimatedBy(
        method.occupationSplitCluster,
        method.detailPublishedNurses,
        method.detailSplitUs,
      ),
    ),
    pay: withRest(
      by.jobs.pay.of({ nurses: 1.07 }, 2024, {
        at: 'OECD DF_REMUN, factor of average annual wage, employees: hospital nurses',
        note: note.payByOccupation3,
      }),
      estimatedBy(method.payByOccupationUsSpread, method.healthPayRelation),
    ),
    hours: estimatedBy(method.hoursFill),
    byIsco: by.jobs.byIsco.of(
      {
        '1': 1_729_037,
        '2': 4_565_100,
        '3': 3_706_427,
        '4': 2_338_328,
        '5': 3_079_808,
        '7': 1_810_745,
        '8': 1_580_212,
        '96': 1_656_933,
      },
      2025,
    ),
    stateByIsic: measured(
      share({ C: 0.0008, F: 0.0105, I: 0.0024, O: 0.9966, P: 0.8496, Q: 0.466 }),
      from.statcanClassOfWorker.at(
        words(
          '14-10-0027-01, Canada, 2025, ',
          {
            C: 'Manufacturing [31-33],',
            F: 'Construction [23],',
            I: 'Accommodation and food services [72],',
            O: 'Public administration [91],',
            P: 'Educational services [61],',
            Q: 'Health care and social assistance [62],',
          },
          ' public sector employees over all employed',
        ),
        2025,
        'By the American list of industries, NAICS, which is close to ISIC here',
      ),
      method.stateEmploys,
    ),
    byIsic: table.jobs.byIsic.CAN,
    payShare: estimatedBy(method.payShareByGroup),
    gdpShare: estimatedBy(method.gdpShareByGroup),
    spendingShare: estimatedBy(method.consumptionShareByGroup),
    investmentShare: estimatedBy(method.investmentShareByGroup),
    incomeFrom: estimatedBy(method.incomeSourceByGroup),
  },

  // Who loses a job, and who leaves work

  jobLoss: {
    benefit: by.jobLoss.benefit.of(0.46, 2025),
    benefitMonths: by.jobLoss.benefitMonths.of(9, 2025),
    benefitReaches: by.jobLoss.benefitReaches.of(0.474, 2022, { note: '' }),
    assistance: by.jobLoss.assistance.of(0.15, 2025),
    assistanceReaches: estimatedBy(method.assistanceCoverage),
    haveARight: estimatedBy(method.benefitRightAfterJobLoss),
    benefitSteps: by.jobLoss.benefitSteps.of({ m1: 0.46, m10: 0.01 }, 2025, {
      at: words(
        'OECD DF_NRR, single person without children, previous earnings 100% of the average wage, no earnings while unemployed, without social assistance, month ',
        { m1: '1', m10: '10' },
      ),
      note: { m1: '', m10: 'Holds to month 60, the last in the table' },
    }),
    notice: by.jobLoss.notice.of({ y1: 0.462, y5: 1.154, y10: 1.846 }, 2019, {
      at: words(
        'Panel 2003-2019, EW2020, Canada, Notice period for redundancy dismissal, ',
        { y1: '1 year of tenure: 2', y5: '5 years of tenure: 5', y10: '10 years of tenure: 8' },
        ' weeks',
      ),
    }),
    severance: by.jobLoss.severance.of({ y1: 0, y5: 1.154, y10: 2.308 }, 2019, {
      at: words(
        'Panel 2003-2019, EW2020, Canada, Severance pay for redundancy dismissal, ',
        { y1: '1 year of tenure: 0', y5: '5 years of tenure: 5', y10: '10 years of tenure: 10' },
        ' weeks',
      ),
    }),
    temporary: by.jobLoss.temporary.oecdTemporary.of(0.1184, 2025),
    temporaryByGroup: estimatedBy(method.temporaryFill),
    temporaryLasts: estimatedBy(method.fillMedian),
    shortTimeMonths: estimatedBy(method.shortTime),
    shortTimePay: estimatedBy(method.shortTime),
    shortTimeCompanyPays: measured(
      share(0),
      from.lawCan.at(
        '"Eligible workers receive EI Work-Sharing Benefits during their time off."',
        2026,
      ),
    ),
    shortTimeContributions: measured(
      share(0),
      from.lawCan.at(
        '"Eligible workers receive EI Work-Sharing Benefits during their time off."',
        2026,
        note.shortTimeCompanyContributions,
      ),
    ),
  },

  leavingWork: {
    pensionAge: by.leavingWork.pensionAge.of(65, 2024),
    pension: by.leavingWork.pension.of(0.371, 2024),
    pensionReaches: by.leavingWork.pensionReaches.of(1, 2022),
    disabilityReaches: by.leavingWork.disabilityReaches.of(0.694, 2022),
    retireEarly: estimatedBy(method.earlyExitAgeMix),
    retireEarlyYears: estimatedBy(method.earlyExitYears),
    leaveIll: estimatedBy(method.earlyExitAgeMix),
    leaveIllYears: estimatedBy(method.earlyExitYears),
  },

  // The state

  state: {
    income: by.state.income.oecdTaxes.of(0.342573, 2025, {
      at: 'OECD Global Revenue Statistics (DF_RSGLOBAL), sector S13, 2024, 34.21% of GDP; over IMF WoRLD revenue G1 2024 (42.25% of GDP): 81.0% of the state income; times the state income of the WEO, 42.31% of GDP (2025)',
    }),
    spends: by.state.spends.imfOutlook.of(0.43971833, 2025),
    onWelfare: by.state.onWelfare.of(0.120436, 2024),
    onUnemployment: by.state.onUnemployment.imfStateBooks.of(0.00578951, 2024),
    onHealth: by.state.onHealth.of(0.0793846798, 2024),
    onPolice: by.state.onPolice.of(0.00842611, 2024),
    onPrisons: by.state.onPrisons.of(0.00201187, 2024),
    balance: by.state.balance.imfOutlook.of(-0.01666062, 2025),
    debt: by.state.debt.imfOutlook.of(1.1358318, 2025),
    debtHeldAbroad: by.state.debtHeldAbroad.wbQpsd.of(0.25813, 2026),
    interestPaid: by.state.interestPaid.worldBank.of(0.014042, 2025, {
      note: "Interest paid by the central government, 1.6% of GDP over all gross debt. Taken because it is higher than the IMF's bill after interest received (0.01% in 2024), which hides what debt costs where the state earns interest itself. What regions and towns pay is not in it",
    }),
    yearsUntilRepaid: by.state.yearsUntilRepaid.of(6.4, 2026, {
      at: 'IMF Fiscal Monitor April 2026, Methodological and Statistical Appendix, Table A23, Average Term to Maturity, 2026 (years), Canada',
      note: note.debtMaturity,
    }),
    rateOnNewDebt: by.state.rateOnNewDebt.of(0.0323474, 2025),
    trusted: by.state.trusted.of(0.485, 2023),
    fund: measured(
      ofGdp(0.009281),
      from.albertaHeritage.at(
        'annual report update: "the fair value of Heritage Fund net assets was $32.0 billion"',
        2026,
        'Alberta Heritage Savings Trust Fund. The fund of one province, in Canadian dollars, set against the GDP of the whole country. The federal state has no fund, says the US State Department, and other provinces have some.',
      ),
      method.swfShareGdp,
    ),
    assetsAbroad: by.state.assetsAbroad.of(0.07226, 2025, {
      note: 'End of 2025. loans and deposits 8.9, bonds 32.1, shares 126.7 billion dollars. A fund that the country counts outside the state is not in it, nor are the reserves of the central bank.',
    }),
    stateOwesTo: estimatedBy(method.debtHoldersFill),
    invests: by.state.invests.oecdGovernmentAccounts.of(0.04132, 2025),
    stateOwesIn: by.state.stateOwesIn.wbPublicDebtCurrency.of(
      { other: 0.02667, own: 0.97333 },
      2026,
      {
        at: 'Quarterly Public Sector Debt, DP.DOD.DECN.CR.CG.CD and DP.DOD.DECF.CR.CG.CD, 2026Q2',
        note: words(
          '',
          { other: 'All foreign money together: the source does not split it. Debt', own: 'Debt' },
          ' of the central government only.',
        ),
      },
    ),
  },

  taxation: normalTaxation.adjusted({
    brings: by.taxation.brings.oecdTaxes.of(
      {
        other: 0.0126863,
        consumption: 0.0734268,
        income: 0.124484,
        profit: 0.0446101,
        property: 0.0332568,
        social: 0.0522696,
        trade: 0.00183901,
      },
      2025,
      {
        at: words(
          'OECD Global Revenue Statistics (DF_RSGLOBAL), sector S13, 2024, 34.21% of GDP; this kind is ',
          {
            other: '3.7%',
            consumption: '21.4%',
            income: '36.3%',
            profit: '13.0%',
            property: '9.7%',
            social: '15.3%',
            trade: '0.5%',
          },
          ' of the taxes, applied to tax_revenue',
        ),
        note: {
          other:
            'Income tax without a known payer: 14.34 billion CAD in 2024 for the whole state, published by the OECD under heading 1300. That is 1.35% of all taxes, by our calculation. Nobody says whether people or companies paid it, so it stays here',
          rest: '',
        },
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

  currency: floatingCurrency({
    name: 'Canadian dollar',
    bank: {
      rate: by.currency.rate.policyRates.of(0.025, 2026, {
        at: 'BIS WS_CBPOL, monthly, end of period, 2026-11, CA Canada',
      }),
      target: measured(
        share(0.02),
        from.cbTargetCan.at(
          'Global News, 24 November 2026, updated 25 November. The governor reaffirmed the 2% target.',
          2026,
          'The midpoint for prices, distinct from the policy interest rate.',
        ),
      ),
    },
    seen: from.imfAr2026.at(
      'Appendix II.9, pp. 19-23: Canada, row "Free floating", column "Inflation-targeting framework"',
      2026,
      note.monetaryRegime,
    ),
  }),

  money: {
    arrangement: by.money.arrangement.of({ free: 1 }, 2026, {
      at: 'Appendix II.9, pp. 19-23: Canada, row "Free floating", column "Inflation-targeting framework"',
    }),
    inflationThisYear: by.money.inflationThisYear.of(0.02836, 2026, {
      note: note.inflationThisYear2,
    }),
    heldDown: by.money.heldDown.imfInterventions.of({ no: 1 }, 2022, {
      note: 'Its rate was near zero from 2009-03 to 2010-06 and from 2015-07 to 2017-06 and from 2020-03 to 2022-03. It bought 0% and 0% and 0% of GDP a year',
    }),
  },

  banks: {
    capital: by.banks.capital.of(0.0486, 2025),
    capitalForRisk: by.banks.capitalForRisk.of(0.161, 2020),
    badLoans: by.banks.badLoans.of(0.007063757998, 2025),
    officeLoans: estimatedBy(method.officeLoansFromBankCredit),
    officesEmpty: estimatedBy(method.officeVacancyNatural),
    countryOwesBanksAbroad: by.banks.countryOwesBanksAbroad.of(834_800_000_000, 2025, {
      at: 'WS_LBS_D_PUB, 2025-Q4, stocks, claims, loans and deposits (G), all reporting countries (5A), counterparty CA',
    }),
    countryOwesAbroadWithinAYear: by.banks.countryOwesAbroadWithinAYear.wbQeds.of(0.5727, 2025),
  },

  // Trade, and what is owned abroad

  abroad: {
    inWhatHouseholdsBuy: by.abroad.inWhatHouseholdsBuy.figaro.of(0.2878, 2024, {
      at: 'FIGARO naio_10_fcp_ii4, 2024, c_dest CA, column P3_S14 (households), with the imports of every industry for the content of home-made products',
      note: 'Of what households buy, 18.8% is imported as it is or bought abroad and 10.0% is the imported part of things made at home. At basic prices, without taxes on products.',
    }),
    fuel: by.abroad.fuel.of(0.0486, 2025, {
      note: 'Exports of fuel 6.4% of GDP, imports 1.5%. Positive: the country loses when the price falls.',
    }),
    metals: by.abroad.metals.of(0.0094, 2025, {
      note: 'Exports of ores and metals 1.8% of GDP, imports 0.9%. Positive: the country loses when the price falls.',
    }),
    food: by.abroad.food.of(0.009, 2025, {
      note: 'Exports of food 3.3% of GDP, imports 2.4%. Positive: the country loses when the price falls.',
    }),
    visitorsSpend: by.abroad.visitorsSpend.of(0.0219011, 2025),
    travellersSpend: by.abroad.travellersSpend.of(0.0187229, 2025),
    sentHome: by.abroad.sentHome.of(0.000359305, 2025),
    sentAway: by.abroad.sentAway.of(0.00651176, 2025),
    exportsBilledIn: by.abroad.exportsBilledIn.of(
      { other: 0.07, EUR: 0, own: 0.23, USD: 0.7 },
      2001,
      {
        note: 'Trade in goods. The newest figure there is, and old. The share of the euro is not reported and sits inside other.',
      },
    ),
    importsBilledIn: estimatedBy(method.billedFill),
    soldAtWorldPrice: by.abroad.soldAtWorldPrice.of(
      { food: 0.1026, fuel: 0.2043, metals: 0.0557 },
      2025,
    ),
    boughtAtWorldPrice: by.abroad.boughtAtWorldPrice.of(
      { food: 0.0701, fuel: 0.0505, metals: 0.0261 },
      2025,
    ),
    countryOwnsAbroad: by.abroad.countryOwnsAbroad.imfIipKinds.of(
      { all: 3.517, bonds: 0.3616, direct: 1.419, loans: 0.5605, reserves: 0.05505, shares: 1.121 },
      2025,
      {
        at: words(
          'IMF IIP, CAN, A_P, ',
          {
            all: 'IIP,',
            bonds: 'P_F3_MV,',
            direct: 'D,',
            loans: 'O,',
            reserves: 'R,',
            shares: 'P_F5_MV,',
          },
          ' US dollars, 2025',
        ),
      },
    ),
    countryOwesAbroad: by.abroad.countryOwesAbroad.of(
      { all: 2.97, bonds: 0.7818, direct: 1.043, loans: 0.6437, shares: 0.5014 },
      2025,
      {
        at: words(
          'IMF IIP, CAN, L_P, ',
          { all: 'IIP,', bonds: 'P_F3_MV,', direct: 'D,', loans: 'O,', shares: 'P_F5_MV,' },
          ' US dollars, 2025',
        ),
      },
    ),
    earns: by.abroad.earns.of(
      { all: 0.08466, bonds: 0.01091, direct: 0.04428, loans: 0.01796, shares: 0.0115 },
      2025,
      {
        at: words(
          'IMF BOP, CAN, CD_T, ',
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
      { all: 0.08054, bonds: 0.02768, direct: 0.02366, loans: 0.01951, shares: 0.00969 },
      2025,
    ),
    rateOfOtherBanks: estimatedBy(method.policyRateAbroad),
    sellsMachines: by.abroad.sellsMachines.of(0.011423, 2023, {
      at: 'naio_10_fcp_ii4; c_orig=CA; all c_dest but its own; ind_ava=J62_63+C26+C28; all ind_use; 2023',
    }),
    countryDebtAbroadIn: by.abroad.countryDebtAbroadIn.of(
      { other: 0.04903, EUR: 0.09169, own: 0.3079, USD: 0.5514 },
      2025,
    ),
    countryOwnsAbroadIn: estimatedBy(method.currencySharesFilled),
    countryOwesAbroadIn: by.abroad.countryOwesAbroadIn.of(
      { other: 0.01769, EUR: 0.05022, own: 0.6469, USD: 0.2852 },
      2025,
      {
        note: words(
          'Shares and stakes 49%: its own money, in which they are priced; bonds and loans 51%: the IMF by currency, ',
          { own: '2026-Q3. This is its own money', rest: '2026-Q3' },
        ),
      },
    ),
    agreements: joined(
      by.abroad.agreements.nzTradeAgreements.of({ cptpp: 2018 }, 2026),
      by.abroad.agreements.ecTradeAgreements.of({ eu_canada: 2017 }, 2026),
      by.abroad.agreements.ukPreferentialTariffs.of({ uk_canada: 2021 }, 2026),
      by.abroad.agreements.usaCustomsAgreements.of({ usmca: 2020 }, 2026, {
        note: 'United States-Mexico-Canada Agreement (USMCA/CUSMA/T-MEC): free trade in goods.',
      }),
    ),
  },

  links: {
    sellsTo: table.links.sellsTo.CAN,
    holdsStateBondsOf: by.links.holdsStateBondsOf.usTicHolders.of({ USA: 468_300_000_000 }, 2025, {
      at: 'US Treasury TIC, table 3, column for_treas_pos, Canada, 2025-12: 468284 million dollars',
    }),
    holdsBondsOf: table.links.holdsBondsOf.CAN,
    holdsSharesOf: table.links.holdsSharesOf.CAN,
    ownsCompaniesIn: table.links.ownsCompaniesIn.CAN,
    profitsControlledFrom: estimatedBy(method.profitOwnerStock),
    banksLendTo: table.links.banksLendTo.CAN,
  },

  // What the country makes

  economy: {
    gdp: by.economy.gdp.worldBank.of(2_321_181_507_000, 2025),
    gdpAtHomePrices: by.economy.gdpAtHomePrices.of(2_781_609_915_000, 2025),
    growth: by.economy.growth.of(0.01853400226, 2025),
    usualGrowth: by.economy.usualGrowth.of(0.01698, 2031, {
      note: 'Middle of the last three years of the forecast: 1.7, 1.7, 1.8%',
    }),
    usualRiseOfPrices: by.economy.usualRiseOfPrices.of(0.01974, 2031),
    inflation: by.economy.inflation.of(0.02072324111, 2025),
    inflationExpected: by.economy.inflationExpected.of(0.0218241, 2031, {
      note: 'Yearly projections: 2026 2.8%, 2027 2.4%, 2028 2.0%, 2029 2.0%, 2030 2.0%, 2031 2.0%',
    }),
    inflationByYear: joined(
      by.economy.inflationByYear.of({ '2026': 0.028364 }, 2026, {
        note: note.inflationExpectedByYear,
      }),
      by.economy.inflationByYear.of({ '2027': 0.023689 }, 2027),
      by.economy.inflationByYear.of({ '2028': 0.019935 }, 2028),
      by.economy.inflationByYear.of({ '2029': 0.019712 }, 2029),
      by.economy.inflationByYear.of({ '2030': 0.019593 }, 2030),
      by.economy.inflationByYear.of({ '2031': 0.019682 }, 2031),
    ),
    householdsBuy: by.economy.householdsBuy.worldBank.of(0.5576547558, 2025),
    investment: by.economy.investment.worldBank.of(0.2290169931, 2025),
    stateBuys: by.economy.stateBuys.worldBank.of(0.2190991345, 2025),
    exports: by.economy.exports.worldBank.of(0.3131530107, 2025),
    imports: by.economy.imports.worldBank.of(0.3220262679, 2025),
    goesToWorkers: by.economy.goesToWorkers.of(0.58697, 2025, { note: note.labourShare }),
    capitalPerGdp: by.economy.capitalPerGdp.of(4.8719, 2023),
    wearOfCapital: by.economy.wearOfCapital.of(0.0342, 2023),
    wearsOutWithoutHomes: estimatedBy(method.wearWithoutHomes),
    homes: estimatedBy(method.banksFill),
    wearOfHomes: estimatedBy(method.banksFill),
    resourceRents: by.economy.resourceRents.of(0.0495, 2021),
    slumpsLast: estimatedBy(method.slumpMonths),
    miningIsFuel: by.economy.miningIsFuel.of(0.754, 2024),
    miningIsTheStates: estimatedBy(method.miningStateShare),
  },

  industries: {
    valueAdded: table.industries.valueAdded.CAN,
    paysEmployees: table.industries.paysEmployees.CAN,
    workForThemselves: estimatedBy(method.fillMedian),
    placeStaysEmpty: table.industries.placeStaysEmpty.CAN,
    workers: estimatedBy(method.sectorSplitCluster, method.timSplit),
    buysFrom: table.industries.buysFrom.CAN,
    soldToHouseholds: table.industries.soldToHouseholds.CAN,
    soldToTheState: table.industries.soldToTheState.CAN,
    soldAsInvestment: table.industries.soldAsInvestment.CAN,
    soldAbroad: table.industries.soldAbroad.CAN,
    groups: estimatedBy(method.groupBySectorCluster),
    buildsFor: estimatedBy(method.constructionShareFill),
    capital: withRest(table.industries.capital.CAN, estimatedBy(method.capitalFill)),
    householdsBuy: table.industries.householdsBuy.CAN,
    householdsBuyAbroad: table.industries.householdsBuyAbroad.CAN,
  },

  companies: {
    debt: by.companies.debt.of(1.1803, 2024),
    bankLoans: estimatedBy(method.bankLoansCompaniesPart),
    bankLoansOfSmall: by.companies.bankLoansOfSmall.of(0.0965, 2025),
    loanRate: estimatedBy(method.loanRateOwnGap),
    cash: by.companies.cash.oecdFinBs.of(0.2978, 2025),
    profitsOwnedAbroad: by.companies.profitsOwnedAbroad.of(0.0792, 2023, {
      at: 'IMF BOP, debit: D_F5_D4S (direct investment income on equity, with reinvested earnings) + P_F5_D4S (portfolio equity income) when reported for every year, 2021, 2022, 2023, 0.0327 of GDP (World Bank NY.GDP.MKTP.CD); over GDP times one minus the labour share (0.413 of GDP)',
    }),
    profitsFromAbroad: by.companies.profitsFromAbroad.of(0.0433, 2023),
    machinesFromAbroad: by.companies.machinesFromAbroad.of(0.5382, 2023, {
      at: 'naio_10_fcp_ii4; c_dest=CA; ind_ava=J62_63+C26+C28; all ind_use; 2023',
      note: 'Imported over all use of software and computer services, computers and electronics, and machinery (J62_63 0.21, C26 0.90, C28 0.72)',
    }),
    marketValue: by.companies.marketValue.of(1.9909, 2025),
    pricePerProfit: by.companies.pricePerProfit.of(16.96, 2026, {
      note: 'Median of the trailing price-to-earnings ratios of 2392 listed companies; a median of companies, not the price of the whole market over its profits',
    }),
    safeReturn: estimatedBy(method.safeReturn),
    ownersAskForRisk: by.companies.ownersAskForRisk.of(0.0423, 2026),
    lendersAskForRisk: estimatedBy(method.lendersAskRisk),
    lostToCrime: estimatedBy(method.gapMedianPeers),
    theftInsured: estimatedBy(method.gapMedianPeers),
    capital: by.companies.capital.oecdFixedAssets.of(1.1385, 2023),
    borrowed: by.companies.borrowed.of(0.327, 2025, {
      at: 'DSD_NASEC20@DF_T720R_A, CAN, S11, liabilities F3, F4 and F5, 2025',
      note: note.companyCapitalBorrowed3,
    }),
    profitTax: by.companies.profitTax.of(0.26, 2026),
    newCapitalTax: by.companies.newCapitalTax.of(0.1614, 2025),
    debtService: by.companies.debtService.of(0.561, 2026),
    employersClose: measured(
      share({
        agri: 0.06876,
        mining: 0.09313,
        utilities: 0.07093,
        construction: 0.08243,
        info_comms: 0.08964,
        real_estate: 0.1065,
        admin_support: 0.08684,
        education: 0.06491,
        arts_sport: 0.06987,
      }),
      from.oecdBusinessDemography.at(
        words(
          'CAN, ',
          {
            agri: 'A, D_EMPL over ENTR,',
            mining: 'B, D_EMPL over ENTR, 2017, 2018,',
            utilities: 'D+E, D_EMPL over ENTR,',
            construction: 'F, D_EMPL over ENTR, 2017, 2018,',
            info_comms: 'J, D_EMPL over ENTR, 2017, 2018,',
            real_estate: 'L, D_EMPL over ENTR, 2017, 2018,',
            admin_support: 'N, D_EMPL over ENTR, 2017, 2018,',
            education: 'P, D_EMPL over ENTR, 2017, 2018,',
            arts_sport: 'R, D_EMPL over ENTR, 2017, 2018,',
          },
          ' 2019, 2022, 2023',
        ),
        2023,
        words(
          'Only those with employees: opening is the first employee, closing is the end of the last one, with or without the end of the business. Mean of ',
          { 'agri utilities': '2019,', rest: '2017, 2018, 2019,' },
          ' 2022, 2023, years without a slump',
        ),
      ),
      method.businessTurnover,
    ),
    employersCloseBySize: estimatedBy(method.largeClosingElsewhere),
    staffInClosingBySize: estimatedBy(method.largeClosingElsewhere),
    employersOpen: measured(
      share({
        agri: 0.06307,
        mining: 0.06489,
        utilities: 0.05663,
        construction: 0.0813,
        info_comms: 0.08166,
        real_estate: 0.09913,
        admin_support: 0.08131,
        education: 0.06318,
        arts_sport: 0.06582,
      }),
      from.oecdBusinessDemography.at(
        words(
          'CAN, ',
          {
            agri: 'A, B over ENTR,',
            mining: 'B, B over ENTR, 2017, 2018,',
            utilities: 'D+E, B over ENTR,',
            construction: 'F, B over ENTR, 2017, 2018,',
            info_comms: 'J, B over ENTR, 2017, 2018,',
            real_estate: 'L, B over ENTR, 2017, 2018,',
            admin_support: 'N, B over ENTR, 2017, 2018,',
            education: 'P, B over ENTR, 2017, 2018,',
            arts_sport: 'R, B over ENTR, 2017, 2018,',
          },
          ' 2019, 2022, 2023',
        ),
        2023,
        words(
          'Only those with employees: opening is the first employee, closing is the end of the last one, with or without the end of the business. Mean of ',
          { 'agri utilities': '2019,', rest: '2017, 2018, 2019,' },
          ' 2022, 2023, years without a slump',
        ),
      ),
      method.businessTurnover,
    ),
    employersLeftAfter1: joined(
      by.companies.employersLeftAfter1.of({ agri: 0.8103 }, 2016, {
        note: 'Only those with employees: opening is the first employee, closing is the end of the last one, with or without the end of the business. Those that opened in 2015, counted in 2016',
      }),
      by.companies.employersLeftAfter1.of(
        {
          mining: 0.7593,
          construction: 0.8022,
          info_comms: 0.7273,
          real_estate: 0.7689,
          admin_support: 0.7892,
          education: 0.8247,
          arts_sport: 0.8195,
        },
        2019,
        {
          at: words(
            'CAN, ',
            {
              mining: 'B,',
              construction: 'F,',
              info_comms: 'J,',
              real_estate: 'L,',
              admin_support: 'N,',
              education: 'P,',
              arts_sport: 'R,',
            },
            ' YS1 of 2019 over B of 2018',
          ),
        },
      ),
    ),
    cashMonths: estimatedBy(method.cashMonthsCanada),
    leaseYears: withRest(
      measured(
        years({
          agri: 2.9,
          mining: 4.2,
          construction: 3.7,
          wholesale: 4.7,
          retail: 5.7,
          info_comms: 5.1,
          real_estate: 5.1,
          admin_support: 3.9,
          arts_sport: 4.4,
          personal_household: 5,
        }),
        from.statcanLeases.at(
          words('Table 33-10-0817-01, Average length of lease, in years, NAICS ', {
            agri: '11, letter of quality C',
            mining: '21, letter of quality C',
            construction: '23, letter of quality C',
            wholesale: '41, letter of quality B',
            retail: '44-45, letter of quality B',
            info_comms: '51, letter of quality C',
            real_estate: '53, letter of quality C',
            admin_support: '56, letter of quality B',
            arts_sport: '71, letter of quality B',
            personal_household: '81, letter of quality D',
          }),
          2024,
          words(
            '',
            {
              agri: '71.1% of leases were signed for less than five years and 4.7%',
              mining: '62.2% of leases were signed for less than five years and 8.8%',
              construction: '59.2% of leases were signed for less than five years and 8.4%',
              wholesale: '38.3% of leases were signed for less than five years and 10.3%',
              retail: '37.7% of leases were signed for less than five years and 21.3%',
              info_comms: '45% of leases were signed for less than five years and 20.8%',
              real_estate: '43.9% of leases were signed for less than five years and 17.3%',
              admin_support: '57.2% of leases were signed for less than five years and 9.7%',
              arts_sport: '42.7% of leases were signed for less than five years and 10.4%',
              personal_household: '52.3% of leases were signed for less than five years and 12.3%',
            },
            ' for ten or more',
          ),
        ),
      ),
      estimatedBy(method.leaseOfSector),
    ),
    leaseYearsLeft: withRest(
      measured(
        years({
          agri: 1.5,
          mining: 1.9,
          construction: 1.9,
          wholesale: 2.3,
          retail: 2.6,
          info_comms: 2.3,
          real_estate: 3.2,
          admin_support: 1.9,
          arts_sport: 2.4,
          personal_household: 2.8,
        }),
        from.statcanLeases.at(
          words('Table 33-10-0817-01, Average length remaining on lease, in years, NAICS ', {
            agri: '11, letter of quality C',
            mining: '21, letter of quality C',
            construction: '23, letter of quality C',
            wholesale: '41, letter of quality B',
            retail: '44-45, letter of quality B',
            info_comms: '51, letter of quality C',
            real_estate: '53, letter of quality D',
            admin_support: '56, letter of quality C',
            arts_sport: '71, letter of quality C',
            personal_household: '81, letter of quality D',
          }),
          2024,
          words(
            '',
            {
              agri: '71.1% of leases were signed for less than five years and 4.7%',
              mining: '62.2% of leases were signed for less than five years and 8.8%',
              construction: '59.2% of leases were signed for less than five years and 8.4%',
              wholesale: '38.3% of leases were signed for less than five years and 10.3%',
              retail: '37.7% of leases were signed for less than five years and 21.3%',
              info_comms: '45% of leases were signed for less than five years and 20.8%',
              real_estate: '43.9% of leases were signed for less than five years and 17.3%',
              admin_support: '57.2% of leases were signed for less than five years and 9.7%',
              arts_sport: '42.7% of leases were signed for less than five years and 10.4%',
              personal_household: '52.3% of leases were signed for less than five years and 12.3%',
            },
            ' for ten or more',
          ),
        ),
      ),
      estimatedBy(method.leaseOfSector),
    ),
  },

  farms: {
    capitalPerWorker: estimatedBy(method.farmCapital),
    workers: by.farms.workers.of(
      { alone: 0.3356, employees: 0.5047, employers: 0.1369, helping: 0.02272 },
      2025,
      { at: 'EMP_TEMP_SEX_STE_ECO_NB, BA:147, ECO_AGGREGATE_AGR, 2025' },
    ),
  },

  // Households and homes

  households: {
    income: by.households.income.of(
      {
        d1: 0.0294,
        d2: 0.0481,
        d3: 0.0598,
        d4: 0.0699,
        d5: 0.0803,
        d6: 0.0914,
        d7: 0.1045,
        d8: 0.1218,
        d9: 0.1494,
        d10: 0.2455,
      },
      2022,
      {
        at: words('PIP pip endpoint, survey CIS-LIS 2022, welfare_type=income; ', {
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
    inequality: by.households.inequality.of(0.315, 2022, {
      at: 'PIP pip endpoint, survey CIS-LIS 2022, welfare_type=income; gini',
      note: note.gini3,
    }),
    wealth: withRest(
      by.households.wealth.of({ d10: 0.47051 }, 2023),
      estimatedBy(method.wealthDeciles),
    ),
    spend: by.households.spend.oecdDna.of(
      {
        d1: 0.0501,
        d2: 0.08196,
        d3: 0.07386,
        d4: 0.08633,
        d5: 0.09106,
        d6: 0.10365,
        d7: 0.10174,
        d8: 0.11858,
        d9: 0.11074,
        d10: 0.18197,
      },
      2023,
    ),
    save: by.households.save.of(
      {
        d1: -1.1251,
        d2: -1.1251,
        d3: -0.281,
        d4: -0.281,
        d5: -0.1769,
        d6: -0.1769,
        d7: 0.0531,
        d8: 0.0531,
        d9: 0.3118,
        d10: 0.3118,
      },
      2023,
    ),
    payTaxes: by.households.payTaxes.of(
      {
        d1: 0.013504,
        d2: 0.022094,
        d3: 0.024305,
        d4: 0.02841,
        d5: 0.057281,
        d6: 0.065199,
        d7: 0.097345,
        d8: 0.11346,
        d9: 0.21882,
        d10: 0.35958,
      },
      2023,
    ),
    savingsLast: estimatedBy(method.savingsMonthsOecd),
    mortgages: by.households.mortgages.of(0.74618, 2024, {
      at: 'IMF Global Debt Database GDD, F3T4_S14_POGDP_PT (household loans and debt securities, % of GDP): all household debt 1.0007 of GDP, times the share of home loans',
      note: 'Loans for homes are 74.6% of all that households owe on loans, to every lender (OECD table 7HH, F4B long-term over F4), 2026-Q2',
    }),
    otherDebt: by.households.otherDebt.of(0.25452, 2024, {
      at: 'IMF Global Debt Database GDD, F3T4_S14_POGDP_PT (household loans and debt securities, % of GDP): all household debt 1.0007 of GDP, times one minus the share of home loans',
      note: 'Loans for homes are 74.6% of all that households owe on loans, to every lender (OECD table 7HH, F4B long-term over F4), 2026-Q2',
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
    debtService: by.households.debtService.of(0.14, 2026),
    owns: by.households.owns.oecdHouseholdAccounts.of(6.42, 2025),
    holds: by.households.holds.oecdHouseholdAccounts.of(
      {
        bonds: 0.007767,
        business_unlisted: 0.09193,
        deposits: 0.1143,
        equity_listed: 0.1988,
        housing: 0.4321,
        pensions: 0.1551,
      },
      2025,
    ),
    rent: by.households.rent.oecdRentsPaid.of(0.0584, 2025, {
      at: 'Actual rentals for housing (CP041, COICOP 1999), over final consumption of households and those that serve them (P3, S1M), current prices, 2025',
    }),
    rentByIncome: estimatedBy(method.actualRentFilled),
    homes: table.households.homes.CAN,
    tenantsMove: estimatedBy(method.tenantsMovedFilled),
    runningRents: estimatedBy(method.rentRunningRule),
    rentContract: by.households.rentContract.of(1, 2023, {
      note: 'In the words of the OECD: "month to month".',
    }),
    povertyLine: by.households.povertyLine.of(12_430, 2025, {
      at: 'PIP pip endpoint, year 2025, fill_gaps, column spl: 32.886 international dollars of 2021 a day',
      note: '32.89 a day in international dollars of 2021. The newest survey is of 2022, and the World Bank carries it on to 2025. What one person lives on, after taxes and help from the state; pay is before tax, and one pay often feeds a family.',
    }),
    belowPovertyLine: by.households.belowPovertyLine.of(0.1219, 2025, {
      note: note.belowPovertyLine7,
    }),
    livesAs: by.households.livesAs.of(
      {
        alone: 0.1291,
        couple_children: 0.5057,
        couple: 0.1979,
        parent_alone: 0.06534,
        wider: 0.1019,
      },
      2011,
      {
        at: words(
          'GED_TWAP_HHT_NB, AA:976, ',
          {
            alone: 'HHT_AGGREGATE_O,',
            couple_children: 'HHT_AGGREGATE_K,',
            couple: 'HHT_AGGREGATE_C,',
            parent_alone: 'HHT_AGGREGATE_L,',
            wider: 'HHT_AGGREGATE_E,',
          },
          ' 2011',
        ),
      },
    ),
    atWorkByHousehold: by.households.atWorkByHousehold.of(
      {
        men: {
          alone: 0.7957,
          couple_children: 0.9014,
          couple: 0.8744,
          parent_alone: 0.8305,
          wider: 0.7985,
        },
        women: {
          alone: 0.8071,
          couple_children: 0.7598,
          couple: 0.8198,
          parent_alone: 0.7215,
          wider: 0.7065,
        },
      },
      2011,
      {
        at: words(
          'GED_PEPR_SEX_HHT_CHL_RT, AA:976, ',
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
          ' 2011',
        ),
      },
    ),
    otherEarner: estimatedBy(method.otherEarner),
    online: by.households.online.of(0.9435, 2024),
    electricity: by.households.electricity.of(1, 2024),
  },

  homes: {
    tenure: by.homes.tenure.oecdHm13.of(
      { own_mortgage: 0.3822, own_outright: 0.3044, rent_market: 0.3133 },
      2022,
      {
        note: {
          rent_market:
            'Share of households. Tenants who pay a reduced rent are in it too, as this country does not tell them apart.',
          rest: 'Share of households.',
        },
      },
    ),
    regularRises: by.homes.regularRises.of(1, 2023, {
      note: 'The OECD adds: "Rent control applies in cases of subsidised rental units and housing co-operatives. Depending on the province, rent for sitting tenants can by increased by a designated amount once or twice per year. In most cases, rent can also be increased when tenants vacate the property."',
    }),
    land: by.homes.land.of(0.5388, 2025),
    rentYield: by.homes.rentYield.of(0.04103, 2025),
    tax: estimatedBy(method.homeTaxSplit),
    upkeep: estimatedBy(method.homeUpkeepMedian),
    taxOfGdp: estimatedBy(method.homeTaxGdp),
    sold: estimatedBy(method.homeLendingMedian),
    loanYears: estimatedBy(method.homeLendingMedian),
  },

  baskets: {
    spending: estimatedBy(method.spendingShareFill),
    byIndustry: estimatedBy(method.spendingRatioFill),
    incomeFrom: table.baskets.incomeFrom.CAN,
  },

  // Crime

  crime: {
    murders: by.crime.murders.of(1.98, 2023),
    thefts: estimatedBy(method.gapMedianPeers),
  },
});
