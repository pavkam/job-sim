import { countryModel } from '../kit/country';
import { estimatedBy, withRest } from '../kit/estimate';
import { joined, measured, share, words } from '../kit/number';
import * as method from '../methods';
import { peggedCurrency } from '../money/currency';
import * as note from '../notes';
import * as by from '../series';
import * as from from '../sources';
import * as table from '../tables';
import { normalTaxation } from '../taxation/normal';
import { worldSupply } from '../work/supply';
import { rupee } from '../money/rupee';

export const bhutan = countryModel({
  name: 'Bhutan',
  code: 'BTN',
  region: 'Asia and the Pacific',
  incomeLevel: 'Lower-middle income',

  // Who lives there

  population: {
    size: by.population.size.of(796_682, 2025),
    ages: by.population.ages.of(
      { '0_14': 0.2036108533, '15_64': 0.7301161129, '65_plus': 0.06627303383 },
      2025,
    ),
    yearsOfLife: by.population.yearsOfLife.of(73.262, 2024),
    middleAgeOfAdults: by.population.middleAgeOfAdults.of(38.2, 2026),
    yearsLeftAtMiddleAge: by.population.yearsLeftAtMiddleAge.of(38.2, 2026, {
      note: 'At the age of 38.2, if people of each age go on dying as often as now',
    }),
    deathsOfWorkingAge: estimatedBy(method.workingAgeDeathsFromAdultMortality),
    suicides: by.population.suicides.of(4.9, 2021),
    beliefs: by.population.beliefs.of({ other: 0.026, buddhist: 0.753, hindu: 0.221 }, 2005, {
      at: 'The World Factbook, edition of January 2026, south-asia/bt, People and Society: Religions',
      note: 'The Factbook lists: Lamaistic Buddhist 75.3%, Indian- and Nepali-influenced Hinduism 22.1%, other 2.6% (2005 est.). We add up the groups it names into seven.',
    }),
    cameFrom: by.population.cameFrom.of(
      { CHN: 0.0177, IND: 0.8762, JPN: 0.0025, NPL: 0.014, THA: 0.0011, USA: 0.0026 },
      2024,
    ),
    netMigration: by.population.netMigration.of(0.00043, 2024),
  },

  // Work and pay

  work: {
    force: by.work.force.of(410_736, 2025),
    employed: by.work.employed.of(396_939, 2025),
    unemployed: by.work.unemployed.of(0.033591, 2025),
    outForAYear: by.work.outForAYear.of(0.196875, 2024, {
      at: 'UNE_TUNE_SEX_AGE_DUR_NB_A; sex=SEX_T; DUR_AGGREGATE_MGE12 / the sum of all durations given; survey BA:625',
      note: 'Unemployed for 12 months or more, divided by all unemployed whose duration is known, national labour-force survey. A newer survey was passed over: in 2025 the duration is unknown for 97% of the unemployed.',
    }),
    findWorkInAMonth: estimatedBy(method.jobFindingFromLongTerm),
    takePart: by.work.takePart.of(0.64737, 2025),
    forTheState: measured(
      share(0.2284),
      from.ilostatStateEmploys.at(
        'EMP_TEMP_SEX_ECO_INS_NB_A, BTN, BA:625, both sexes, public over all',
        2024,
        'In the survey of 2025 hardly anybody in public administration works for the state, so this is the one before',
      ),
    ),
    selfEmployed: by.work.selfEmployed.of(0.59911, 2025),
    informal: estimatedBy(method.fillClusterMedian),
    averagePay: by.work.averagePay.of(3865.056, 2025, {
      at: 'EAR_EMTA_SEX_ECO_CUR_NB_A; ECO_SECTOR_TOTAL; CUR_TYPE_USD; survey BA:625 (monthly average of employees times 12)',
    }),
    readyForAi: by.work.readyForAi.of(0.442, 2023),
    groups: estimatedBy(method.groupSplitOwn),
    payOfGroups: estimatedBy(method.payByGroup),
    payMedian: by.work.payMedian.of(0.8905, 2025, {
      at: 'EAR_EMTM_SEX_NB_A / EAR_EMTA_SEX_NB_A; SEX_T; survey BA:625',
    }),
    bestPaidTenthFrom: estimatedBy(method.payTopTenth),
    paySpreadWithin: estimatedBy(method.paySpreadWithin),
    payOfTenths: by.work.payOfTenths.of(
      {
        d1: 0.01207,
        d2: 0.02142,
        d3: 0.02837,
        d4: 0.03578,
        d5: 0.04577,
        d6: 0.06415,
        d7: 0.09948,
        d8: 0.145,
        d9: 0.206,
        d10: 0.3419,
      },
      2025,
    ),
    bornAbroad: estimatedBy(method.migrantsFill),
    withoutCitizenship: by.work.withoutCitizenship.of(0.0069, 2021, {
      at: 'ILOSTAT EMP_TEMP_SEX_OCU_CCT_NB_A, 2021, survey BA:625, OCU_ISCO08_TOTAL, CCT_CIT_NONCIT / CCT_CIT_TOTAL',
    }),
    bornAbroadByGroup: estimatedBy(method.migrantsFill),
    withoutCitizenshipByGroup: estimatedBy(method.migrantsByGroup),
    ageWithoutCitizenship: estimatedBy(method.noncitizenAge),
    fullTimeHours: estimatedBy(method.fullTimeHoursByBands),
    payWhereTheyCameFrom: estimatedBy(method.migrantsHome),
    workWhereTheyCameFrom: estimatedBy(method.migrantsHome),
  },

  jobs: {
    workers: withRest(
      joined(
        by.jobs.workers.of({ doctors: 0.001088 }, 2022),
        by.jobs.workers.of({ primary_teach: 0.010881 }, 2024, {
          at: 'SE.PRM.TCHR 2024 + SE.PRE.TCHR 2020 Teachers in primary and pre-primary education (number, World Bank WDI from UNESCO)',
          note: 'The newest count of each, from two different years: 3,372 primary teachers in 2024 and 947 pre-primary teachers in 2020, divided by all workers. The year of this record is the newer one. Teaching assistants and private-school teachers are counted differently between countries.',
        }),
      ),
      estimatedBy(method.occupationSplitOwn, method.detailPublishedNurses, method.detailSplitUs),
    ),
    pay: estimatedBy(method.payByOccupationUsSpread, method.healthPayRelation),
    hours: withRest(table.jobs.hours.BTN, estimatedBy(method.hoursOfGroup)),
    byIsco: by.jobs.byIsco.of(
      {
        '1': 46_227,
        '2': 33_798,
        '3': 23_656,
        '4': 10_535,
        '5': 35_139,
        '7': 35_965,
        '8': 28_478,
        '96': 183_140,
      },
      2025,
    ),
    stateByIsic: table.jobs.stateByIsic.BTN,
    byIsic: table.jobs.byIsic.BTN,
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
    benefitReaches: by.jobLoss.benefitReaches.of(0, 2022),
    assistance: estimatedBy(method.assistancePoorestPeers),
    assistanceReaches: estimatedBy(method.assistanceCoverage),
    haveARight: estimatedBy(method.benefitRightAfterJobLoss),
    notice: by.jobLoss.notice.of({ y1: 1.22, y5: 2.143, y10: 2.374 }, 2019, {
      at: words(
        'Panel 2003-2019, EW2020, Bhutan, Notice period for redundancy dismissal, ',
        {
          y1: '1 year of tenure: 5.29',
          y5: '5 years of tenure: 9.29',
          y10: '10 years of tenure: 10.29',
        },
        ' weeks',
      ),
    }),
    severance: by.jobLoss.severance.of({ y1: 0, y5: 0, y10: 0 }, 2019),
    temporary: estimatedBy(method.fillMedian),
    temporaryLasts: estimatedBy(method.fillMedian),
    shortTimeMonths: estimatedBy(method.lawNotRead),
  },

  leavingWork: {
    pensionAge: estimatedBy(method.pensionAgeFill),
    pension: estimatedBy(method.fillMedian),
    pensionReaches: by.leavingWork.pensionReaches.of(0.188, 2019),
    disabilityReaches: by.leavingWork.disabilityReaches.of(0.007, 2021),
    retireEarly: estimatedBy(method.earlyExitAgeMix),
    retireEarlyYears: estimatedBy(method.earlyExitYears),
    leaveIll: estimatedBy(method.earlyExitAgeMix),
    leaveIllYears: estimatedBy(method.earlyExitYears),
  },

  // The state

  state: {
    income: by.state.income.oecdTaxes.of(0.163583, 2025, {
      at: 'OECD Global Revenue Statistics (DF_RSGLOBAL), sector S1311, 2024, 13.17% of GDP; over IMF WoRLD revenue G1 2024 (22.13% of GDP): 59.5% of the state income; times the state income of the WEO, 27.49% of GDP (2025)',
      note: note.taxRevenue2,
    }),
    spends: by.state.spends.imfOutlook.of(0.30162128, 2025),
    onWelfare: estimatedBy(method.fillMedian),
    onUnemployment: estimatedBy(method.unemploymentSpending),
    onHealth: by.state.onHealth.of(0.029429884, 2023),
    onPolice: estimatedBy(method.fillMedian),
    onPrisons: estimatedBy(method.fillMedian),
    balance: by.state.balance.imfOutlook.of(-0.02674683, 2025),
    debt: by.state.debt.imfOutlook.of(1.0256064, 2025),
    interestPaid: by.state.interestPaid.imfOutlook.of(0.018307, 2025, {
      note: "Interest bill 1.9% of GDP over gross debt, general government, after the interest the state receives. The World Bank's interest payments of the central government give less (0.38% in 2020)",
    }),
    yearsUntilRepaid: estimatedBy(method.fillMedian),
    trusted: estimatedBy(method.gapMedianPeers),
    assetsAbroad: by.state.assetsAbroad.of(0, 2023, {
      at: 'IMF IIP, assets, BTN, 2023: O_FL1_S13 + P_F3_S13_MV',
      note: 'End of 2023. loans and deposits 0.0, bonds 0.0 billion dollars. Not reported: shares, so the whole may be larger. A fund that the country counts outside the state is not in it, nor are the reserves of the central bank.',
    }),
    stateOwesTo: estimatedBy(method.debtHoldersBooks),
    invests: by.state.invests.wbInvestmentByOwner.of(0.08178, 2025),
  },

  taxation: normalTaxation.adjusted({
    brings: by.taxation.brings.oecdTaxes.of(
      {
        other: 0.000323214,
        consumption: 0.0635055,
        income: 0.0166564,
        profit: 0.0709218,
        property: 0.00347146,
        social: 0,
        trade: 0.0087048,
      },
      2025,
      {
        at: words(
          'OECD Global Revenue Statistics (DF_RSGLOBAL), sector S1311, 2024, 13.17% of GDP; this kind is ',
          {
            other: '0.2%',
            consumption: '38.8%',
            income: '10.2%',
            profit: '43.4%',
            property: '2.1%',
            social: '0.0%',
            trade: '5.3%',
          },
          ' of the taxes, applied to tax_revenue',
        ),
      },
    ),
  }),

  // Money and banks

  currency: peggedCurrency({
    name: 'Bhutanese ngultrum',
    to: rupee,
    bank: {
      rate: by.currency.rate.policyRatesPolicyRateAnchor.of(0.0525, 2026, {
        at: 'BIS WS_CBPOL, monthly, end of period, 2026-09, IN India',
        note: 'The money is held to the Indian rupee and we found no published rate of its own bank, so we took the rate of the anchor.',
      }),
    },
    seen: from.imfAr2026.at(
      'Appendix II.9, pp. 19-23: Bhutan, row "Conventional peg", column "Exchange rate anchor, other"',
      2026,
      note.monetaryRegime,
    ),
    price: from.imfErAnchor.at(
      'IMF ER, XDC_USD, PA_RT, monthly, BTN over IND, 2024-M01 to 2026-M11',
      2026,
      'In 35 months one unit of the anchor cost 1 of its own money, never more than 0.00% away from that.',
    ),
  }),

  money: {
    arrangement: by.money.arrangement.of({ peg: 1 }, 2026, {
      at: 'Appendix II.9, pp. 19-23: Bhutan, row "Conventional peg", column "Exchange rate anchor, other"',
    }),
    inflationThisYear: by.money.inflationThisYear.of(0.05628, 2026, {
      note: 'From December to December: 7.8%',
    }),
  },

  banks: {
    paysTimeSavers: by.banks.paysTimeSavers.wbDepositRate.of(0.045, 2025),
    capital: by.banks.capital.of(0.079, 2024),
    capitalForRisk: by.banks.capitalForRisk.of(0.1515, 2019),
    badLoans: by.banks.badLoans.of(0.02222298926, 2024),
    officeLoans: estimatedBy(method.officeLoansFromBankCredit),
    officesEmpty: estimatedBy(method.officeVacancyNatural),
    countryOwesBanksAbroad: by.banks.countryOwesBanksAbroad.of(9_597_000, 2025, {
      at: 'WS_LBS_D_PUB, 2025-Q4, stocks, claims, loans and deposits (G), all reporting countries (5A), counterparty BT',
    }),
    countryOwesAbroadWithinAYear: by.banks.countryOwesAbroadWithinAYear.wbIdsShort.of(
      0.001173,
      2025,
    ),
  },

  // Trade, and what is owned abroad

  abroad: {
    inWhatHouseholdsBuy: estimatedBy(method.fillMedian),
    fuel: by.abroad.fuel.of(-0.084, 2025, {
      note: 'Exports of fuel 0.0% of GDP, imports 8.4%. Positive: the country loses when the price falls.',
    }),
    metals: by.abroad.metals.of(0.0432, 2025, {
      note: 'Exports of ores and metals 5.7% of GDP, imports 1.4%. Positive: the country loses when the price falls.',
    }),
    food: by.abroad.food.of(-0.0557, 2025, {
      note: 'Exports of food 1.3% of GDP, imports 6.9%. Positive: the country loses when the price falls.',
    }),
    visitorsSpend: by.abroad.visitorsSpend.of(0.0695799, 2025),
    travellersSpend: by.abroad.travellersSpend.of(0.0232501, 2025),
    sentHome: by.abroad.sentHome.of(0.0693006, 2025),
    sentAway: by.abroad.sentAway.of(0.0179218, 2025),
    exportsBilledIn: estimatedBy(method.billedFill),
    importsBilledIn: estimatedBy(method.billedFill),
    soldAtWorldPrice: by.abroad.soldAtWorldPrice.of(
      { food: 0.0806, fuel: 0, metals: 0.2004 },
      2025,
      {
        at: words(
          'World Bank ',
          { food: 'TX.VAL.FOOD.ZS.UN', fuel: 'TX.VAL.FUEL.ZS.UN', metals: 'TX.VAL.MMTL.ZS.UN' },
          ' x TX.VAL.MRCH.CD.WT / BX.GSR.GNFS.CD, mean of 2022, 2023, 2025',
        ),
      },
    ),
    boughtAtWorldPrice: by.abroad.boughtAtWorldPrice.of(
      { food: 0.1362, fuel: 0.143, metals: 0.0212 },
      2025,
      {
        at: words(
          'World Bank ',
          { food: 'TM.VAL.FOOD.ZS.UN', fuel: 'TM.VAL.FUEL.ZS.UN', metals: 'TM.VAL.MMTL.ZS.UN' },
          ' x TM.VAL.MRCH.CD.WT / BM.GSR.GNFS.CD, mean of 2022, 2023, 2025',
        ),
      },
    ),
    countryOwnsAbroad: by.abroad.countryOwnsAbroad.imfIipKinds.of(
      {
        all: 0.2428,
        bonds: 0,
        derivatives: 0,
        direct: 0,
        loans: 0.05319,
        reserves: 0.1896,
        shares: 0,
      },
      2023,
    ),
    countryOwesAbroad: by.abroad.countryOwesAbroad.of(
      { all: 1.592, bonds: 0, derivatives: 0, direct: 0.05048, loans: 1.542, shares: 0 },
      2023,
    ),
    earns: by.abroad.earns.of(
      { all: 0.01191, bonds: 0.00001569, direct: 0, loans: 0.01189, reserves: 0, shares: 0 },
      2023,
    ),
    pays: by.abroad.pays.of(
      { all: 0.06173, bonds: 0, direct: -0.0004302, loans: 0.06216, shares: 0 },
      2023,
      {
        note: {
          direct: 'Below zero, as losses or loans the other way round are taken off.',
          rest: '',
        },
      },
    ),
    rateOfOtherBanks: estimatedBy(method.policyRateAbroad),
    stateDebtAbroadIn: by.abroad.stateDebtAbroadIn.of(
      { other: 0.6928, EUR: 0.000463, USD: 0.3067 },
      2025,
      {
        note: words(
          'Long-term debt abroad of the state and public companies, and what the state ',
          {
            other:
              'guarantees. 3% is in yen. Debt in its own money, if any, is in here: the source has no line for it.',
            rest: 'guarantees.',
          },
        ),
      },
    ),
    countryOwnsAbroadIn: estimatedBy(method.currencySharesFilled),
    countryOwesAbroadIn: estimatedBy(method.currencySharesFilled),
    agreements: by.abroad.agreements.wtoRta.of(
      { india_bhutan: 2006, safta: 2006, sapta: 1995 },
      2026,
      {
        at: words(
          'Export of all agreements, sheet 1, RTA ID ',
          { india_bhutan: '562,', safta: '188,', sapta: '124,' },
          ' columns Current signatories, Type and Entry into Force',
        ),
        note: {
          india_bhutan: 'India - Bhutan: lower customs on some goods.',
          safta: 'South Asian Free Trade Agreement (SAFTA): free trade in goods.',
          sapta: 'South Asian Preferential Trade Arrangement (SAPTA): lower customs on some goods.',
        },
      },
    ),
  },

  links: {
    sellsTo: table.links.sellsTo.BTN,
  },

  // What the country makes

  economy: {
    gdp: by.economy.gdp.worldBank.of(3_654_054_510, 2025),
    gdpAtHomePrices: by.economy.gdpAtHomePrices.of(15_735_165_060, 2025),
    growth: by.economy.growth.of(0.08521172858, 2025),
    usualGrowth: by.economy.usualGrowth.of(0.06487, 2031, {
      note: 'Middle of the last three years of the forecast: 7.2, 6.5, 5.5%',
    }),
    usualRiseOfPrices: by.economy.usualRiseOfPrices.of(0.04365, 2031, {
      note: 'Middle of the last three years of the forecast: 4.7, 4.4, 4.2%',
    }),
    inflation: by.economy.inflation.of(0.03555136631, 2025),
    inflationExpected: by.economy.inflationExpected.of(0.0486315, 2031, {
      note: 'Yearly projections: 2026 5.6%, 2027 6.5%, 2028 4.8%, 2029 4.3%, 2030 4.0%, 2031 4.0%',
    }),
    inflationByYear: joined(
      by.economy.inflationByYear.of({ '2026': 0.056285 }, 2026, {
        note: note.inflationExpectedByYear,
      }),
      by.economy.inflationByYear.of({ '2027': 0.064677 }, 2027),
      by.economy.inflationByYear.of({ '2028': 0.048271 }, 2028),
      by.economy.inflationByYear.of({ '2029': 0.042793 }, 2029),
      by.economy.inflationByYear.of({ '2030': 0.04 }, 2030),
      by.economy.inflationByYear.of({ '2031': 0.04 }, 2031),
    ),
    householdsBuy: by.economy.householdsBuy.worldBank.of(0.5724758394, 2025),
    investment: by.economy.investment.worldBank.of(0.5436582985, 2025),
    stateBuys: by.economy.stateBuys.worldBank.of(0.1882986251, 2025),
    exports: by.economy.exports.worldBank.of(0.3705653813, 2025),
    imports: by.economy.imports.worldBank.of(0.6756994719, 2025),
    goesToWorkers: by.economy.goesToWorkers.of(0.48314, 2025, { note: note.labourShare }),
    capitalPerGdp: by.economy.capitalPerGdp.of(6.6463, 2023),
    wearOfCapital: by.economy.wearOfCapital.of(0.0483, 2023),
    wearsOutWithoutHomes: estimatedBy(method.fillMedian),
    homes: estimatedBy(method.banksFill),
    wearOfHomes: estimatedBy(method.banksFill),
    resourceRents: by.economy.resourceRents.of(0.0273, 2021),
    slumpsLast: estimatedBy(method.slumpMonths),
    miningIsFuel: estimatedBy(method.miningFuelShareRents),
    miningIsTheStates: estimatedBy(method.miningStateShareFill),
  },

  industries: {
    valueAdded: withRest(
      by.industries.valueAdded.undataAccounts.of(
        {
          agri: 0.14149,
          mining: 0.019624,
          utilities: 0.1181,
          construction: 0.11281,
          info_comms: 0.027828,
          real_estate: 0.03262,
          public_admin: 0.11052,
          education: 0.045913,
        },
        2024,
        {
          at: words(
            'UNdata, National Accounts Official Country Data, Table 2.4, series 1000, ISIC rev. 4 ',
            {
              agri: 'A',
              mining: 'B',
              utilities: 'D+E',
              construction: 'F',
              info_comms: 'J',
              real_estate: 'L',
              public_admin: 'O',
              education: 'P',
            },
            ' over B.1*g, 2024',
          ),
        },
      ),
      estimatedBy(method.sectorAccounts),
    ),
    paysEmployees: estimatedBy(method.fillMedian),
    workForThemselves: withRest(
      table.industries.workForThemselves.BTN,
      estimatedBy(method.kindPayGroup),
    ),
    workers: estimatedBy(method.sectorSplitOwn),
    soldToHouseholds: estimatedBy(method.fillMedian),
    soldAbroad: estimatedBy(method.fillMedian),
    groups: estimatedBy(method.groupBySector, method.groupBySectorCluster),
    buildsFor: estimatedBy(method.constructionShareFill),
    capital: estimatedBy(method.capitalFill),
    /** Nobody publishes what its industries buy from each other, so it has the table of the world. */
    buysFrom: worldSupply,
  },

  companies: {
    debt: estimatedBy(method.companyDebtFill),
    bankLoans: estimatedBy(method.bankLoansCompaniesCredit),
    loanRate: by.companies.loanRate.wbLendingRate.of(0.1176, 2025),
    cash: estimatedBy(method.banksFill),
    profitsOwnedAbroad: by.companies.profitsOwnedAbroad.of(0.001, 2023, {
      at: 'IMF BOP, debit: D_F5_D4S (direct investment income on equity, with reinvested earnings) + P_F5_D4S (portfolio equity income), 2021, 2022, 2023, 0.0005 of GDP (World Bank NY.GDP.MKTP.CD); over GDP times one minus the labour share (0.5169 of GDP)',
    }),
    profitsFromAbroad: by.companies.profitsFromAbroad.of(0, 2023),
    machinesFromAbroad: estimatedBy(method.machineImportFill),
    pricePerProfit: estimatedBy(method.fillMedian),
    safeReturn: estimatedBy(method.safeReturn),
    ownersAskForRisk: estimatedBy(method.fillMedian),
    lendersAskForRisk: estimatedBy(method.lendersAskRisk),
    lostToCrime: estimatedBy(method.gapMedianPeers),
    theftInsured: estimatedBy(method.gapMedianPeers),
    capital: estimatedBy(method.capitalFill),
    borrowed: estimatedBy(method.fillMedian),
    profitTax: estimatedBy(method.fillMedian),
    newCapitalTax: estimatedBy(method.newCapitalTaxFill),
    employersCloseBySize: estimatedBy(method.largeClosingElsewhere),
    staffInClosingBySize: estimatedBy(method.largeClosingElsewhere),
  },

  farms: {
    capitalPerWorker: estimatedBy(method.farmCapital),
    workers: by.farms.workers.of({ alone: 0.4329, employees: 0.01522, helping: 0.5519 }, 2025, {
      at: 'EMP_TEMP_SEX_STE_ECO_NB, BA:625, ECO_AGGREGATE_AGR, 2025',
      note: note.farmWorkersByStatus2,
    }),
  },

  // Households and homes

  households: {
    /** The survey asked what people spend. */
    surveyCounts: 'spending',
    income: by.households.income.of(
      {
        d1: 0.0362,
        d2: 0.0518,
        d3: 0.0621,
        d4: 0.0726,
        d5: 0.0829,
        d6: 0.0936,
        d7: 0.1061,
        d8: 0.1216,
        d9: 0.1462,
        d10: 0.227,
      },
      2022,
      {
        at: words('PIP pip endpoint, survey BLSS 2022, welfare_type=consumption; ', {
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
      },
    ),
    inequality: by.households.inequality.of(0.2845, 2022, {
      at: 'PIP pip endpoint, survey BLSS 2022, welfare_type=consumption; gini',
    }),
    wealth: estimatedBy(method.fillMedian),
    spend: by.households.spend.incomeSurveys.of(
      {
        d1: 0.0362,
        d2: 0.0518,
        d3: 0.0621,
        d4: 0.0726,
        d5: 0.0829,
        d6: 0.0936,
        d7: 0.1061,
        d8: 0.1216,
        d9: 0.1462,
        d10: 0.227,
      },
      2022,
      {
        at: words(
          'PIP pip endpoint, survey BLSS 2022, welfare_type=consumption; ',
          {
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
          },
          ' of consumption',
        ),
      },
    ),
    save: estimatedBy(method.fillMedian),
    payTaxes: estimatedBy(method.taxProgressivity),
    savingsLast: estimatedBy(method.gapMedianPeers),
    mortgages: estimatedBy(method.fillMedian),
    otherDebt: estimatedBy(method.fillMedian),
    shortOfMoney: estimatedBy(method.shortOfMoneyLink),
    shortOfMoneyOweHomeLoans: estimatedBy(method.shortOfMoneyLoans),
    shortOfMoneyOweOtherLoans: estimatedBy(method.shortOfMoneyLoans),
    shortOfMoneyIncome: estimatedBy(method.shortOfMoneyLoans),
    shortOfMoneySpending: estimatedBy(method.shortOfMoneyLoans),
    shortOfMoneyOwns: estimatedBy(method.shortOfMoneyLoans),
    becomesShortOfMoney: estimatedBy(method.becomesShortElsewhere),
    mortgagesUnpaid: estimatedBy(method.mortgageNplFromBankNpl),
    eatOutCheaply: estimatedBy(method.eatingOutCheapFill),
    rent: estimatedBy(method.actualRentTotal),
    rentByIncome: estimatedBy(method.actualRentFilled),
    homes: estimatedBy(method.tenantsFilled),
    tenantsMove: estimatedBy(method.tenantsMovedFilled),
    runningRents: estimatedBy(method.rentRuleFilled),
    povertyLine: by.households.povertyLine.of(1097, 2025, {
      at: 'PIP pip endpoint, year 2025, fill_gaps, column spl: 10.353 international dollars of 2021 a day',
      note: '10.35 a day in international dollars of 2021. The newest survey is of 2022, and the World Bank carries it on to 2025. What one person lives on, after taxes and help from the state; pay is before tax, and one pay often feeds a family.',
    }),
    belowPovertyLine: by.households.belowPovertyLine.of(0.1363, 2025, {
      note: note.belowPovertyLine7,
    }),
    livesAs: by.households.livesAs.of(
      {
        alone: 0.04179,
        couple_children: 0.4275,
        couple: 0.09648,
        parent_alone: 0.03194,
        wider: 0.4023,
      },
      2025,
      {
        at: words(
          'GED_TWAP_HHT_NB, BA:625, ',
          {
            alone: 'HHT_AGGREGATE_O,',
            couple_children: 'HHT_AGGREGATE_K,',
            couple: 'HHT_AGGREGATE_C,',
            parent_alone: 'HHT_AGGREGATE_L,',
            wider: 'HHT_AGGREGATE_E,',
          },
          ' 2025',
        ),
      },
    ),
    atWorkByHousehold: by.households.atWorkByHousehold.of(
      {
        men: {
          alone: 0.9793,
          couple_children: 0.9626,
          couple: 0.945,
          parent_alone: 0.928,
          wider: 0.8948,
        },
        women: {
          alone: 0.9057,
          couple_children: 0.5624,
          couple: 0.6826,
          parent_alone: 0.8322,
          wider: 0.7326,
        },
      },
      2025,
      {
        at: words(
          'GED_PEPR_SEX_HHT_CHL_RT, BA:625, ',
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
      },
    ),
    otherEarner: estimatedBy(method.otherEarner),
    online: by.households.online.of(0.9128, 2024),
    electricity: by.households.electricity.of(1, 2024),
  },

  homes: {
    tenure: by.homes.tenure.undataCensusHomes.of({ rent_market: 0.3491 }, 2017),
    taxOfGdp: by.homes.taxOfGdp.of(0.001946, 2024),
  },

  baskets: {
    spending: estimatedBy(method.spendingShareFill),
    byIndustry: estimatedBy(method.spendingRatioFill),
    incomeFrom: estimatedBy(method.fillMedian),
  },

  // Crime

  crime: {
    murders: by.crime.murders.of(2.468, 2020),
    thefts: estimatedBy(method.gapMedianPeers),
  },
});
