import { countryModel } from '../kit/country';
import { estimatedBy, withRest } from '../kit/estimate';
import { joined, words } from '../kit/number';
import * as method from '../methods';
import { peggedCurrency } from '../money/currency';
import * as note from '../notes';
import * as by from '../series';
import * as from from '../sources';
import * as table from '../tables';
import { normalTaxation } from '../taxation/normal';
import { worldSupply } from '../work/supply';
import { euro } from '../money/euro';

export const saoTomeAndPrincipe = countryModel({
  name: 'São Tomé and Principe',
  code: 'STP',
  region: 'Africa',
  incomeLevel: 'Lower-middle income',

  // Who lives there

  population: {
    size: by.population.size.of(240_254, 2025),
    ages: by.population.ages.of(
      { '0_14': 0.3745535974, '15_64': 0.5860006493, '65_plus': 0.03944575324 },
      2025,
    ),
    yearsOfLife: by.population.yearsOfLife.of(69.905, 2024),
    middleAgeOfAdults: by.population.middleAgeOfAdults.of(35, 2026),
    yearsLeftAtMiddleAge: by.population.yearsLeftAtMiddleAge.of(38, 2026, {
      note: 'At the age of 35.0, if people of each age go on dying as often as now',
    }),
    deathsOfWorkingAge: estimatedBy(method.workingAgeDeathsFromAdultMortality),
    suicides: by.population.suicides.of(0.86, 2021),
    beliefs: by.population.beliefs.of(
      { other: 0.149, christian: 0.639, unaffiliated: 0.212 },
      2012,
      {
        at: 'The World Factbook, edition of January 2026, africa/tp, People and Society: Religions',
        note: "The Factbook lists: Catholic 55.7%, Adventist 4.1%, Assembly of God 3.4%, New Apostolic 2.9%, Mana 2.3%, Universal Kingdom of God 2%, Jehovah's Witness 1.2%, other 6.2%, none 21.2%, unspecified 1% (2012 est.). We add up the groups it names into seven.",
      },
    ),
    cameFrom: by.population.cameFrom.of(
      { AGO: 0.1494, CPV: 0.5703, GAB: 0.0982, GNQ: 0.0604, MOZ: 0.0476, PRT: 0.0486 },
      2024,
    ),
    netMigration: by.population.netMigration.of(-0.00527, 2024),
  },

  // Work and pay

  work: {
    force: by.work.force.of(46_954, 2025),
    employed: by.work.employed.of(43_786, 2025),
    unemployed: by.work.unemployed.of(0.06747, 2025),
    outForAYear: by.work.outForAYear.of(0.463356, 2017, {
      at: 'UNE_TUNE_SEX_AGE_DUR_NB_A; sex=SEX_T; DUR_AGGREGATE_MGE12 / the sum of all durations given; survey BB:16233',
    }),
    findWorkInAMonth: estimatedBy(method.jobFindingFromLongTerm),
    takePart: by.work.takePart.of(0.31247, 2025),
    forTheState: by.work.forTheState.workSurveys.of(0.186533, 2017, {
      at: 'EMP_TEMP_SEX_AGE_INS_NB_A; sex=SEX_T; survey BB:16233',
    }),
    selfEmployed: by.work.selfEmployed.of(0.54458, 2025),
    informal: estimatedBy(method.fillClusterMedian),
    averagePay: estimatedBy(method.averagePayFromCostRatio),
    readyForAi: estimatedBy(method.aiPreparednessFill),
    groups: estimatedBy(method.groupSplitOwn),
    payOfGroups: estimatedBy(method.payByGroupCluster),
    payMedian: by.work.payMedian.of(0.6251, 2017, {
      at: 'EAR_EMTM_SEX_NB_A / EAR_EMTA_SEX_NB_A; SEX_T; survey BB:16233',
    }),
    bestPaidTenthFrom: estimatedBy(method.payTopTenth),
    paySpreadWithin: estimatedBy(method.paySpreadWithin),
    payOfTenths: by.work.payOfTenths.of(
      {
        d1: 0.00599,
        d2: 0.01583,
        d3: 0.02487,
        d4: 0.03407,
        d5: 0.04447,
        d6: 0.05575,
        d7: 0.07148,
        d8: 0.1025,
        d9: 0.1663,
        d10: 0.4787,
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
    bornAbroad: estimatedBy(method.migrantsFill),
    withoutCitizenship: estimatedBy(method.migrantsFill),
    bornAbroadByGroup: estimatedBy(method.migrantsFill),
    withoutCitizenshipByGroup: estimatedBy(method.migrantsFill),
    ageWithoutCitizenship: estimatedBy(method.noncitizenAge),
    fullTimeHours: estimatedBy(method.hoursFill),
    payWhereTheyCameFrom: estimatedBy(method.migrantsHome),
    workWhereTheyCameFrom: estimatedBy(method.migrantsHome),
  },

  jobs: {
    workers: estimatedBy(
      method.occupationSplitOwn,
      method.detailPublishedLowered,
      method.detailPublishedNurses,
      method.detailSplitUs,
    ),
    pay: estimatedBy(method.payByOccupationUsSpread, method.healthPayRelation),
    hours: estimatedBy(method.hoursFill),
    byIsco: by.jobs.byIsco.of(
      { '1': 149, '2': 3822, '3': 2245, '4': 712, '5': 13_184, '7': 5213, '8': 2602, '96': 15_861 },
      2025,
    ),
    stateByIsic: by.jobs.stateByIsic.of(
      {
        A: 0.0229,
        B: 0,
        E: 0.6661,
        G: 0,
        I: 0,
        N: 0.8376,
        O: 0.8172,
        P: 0.9324,
        Q: 0.7016,
        S: 0.1238,
      },
      2017,
      {
        at: 'EMP_TEMP_SEX_ECO_INS_NB_A, STP, BB:16233, both sexes, public over all, ISIC rev. 4 sections',
      },
    ),
    byIsic: table.jobs.byIsic.STP,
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
    notice: by.jobLoss.notice.of({ y1: 1, y5: 1, y10: 1 }, 2019, {
      at: words(
        'Panel 2003-2019, EW2020, São Tomé and Príncipe, Notice period for redundancy dismissal, ',
        { y1: '1 year', y5: '5 years', y10: '10 years' },
        ' of tenure: 4.33 weeks',
      ),
    }),
    severance: by.jobLoss.severance.of({ y1: 3, y5: 5, y10: 10 }, 2019, {
      at: words(
        'Panel 2003-2019, EW2020, São Tomé and Príncipe, Severance pay for redundancy dismissal, ',
        {
          y1: '1 year of tenure: 13',
          y5: '5 years of tenure: 21.67',
          y10: '10 years of tenure: 43.33',
        },
        ' weeks',
      ),
    }),
    temporary: estimatedBy(method.fillMedian),
    temporaryLasts: estimatedBy(method.fillMedian),
    shortTimeMonths: estimatedBy(method.lawNotRead),
  },

  leavingWork: {
    pensionAge: estimatedBy(method.pensionAgeFill),
    pension: estimatedBy(method.fillMedian),
    pensionReaches: by.leavingWork.pensionReaches.of(0.548, 2021),
    disabilityReaches: by.leavingWork.disabilityReaches.of(0.109, 2021),
    retireEarly: estimatedBy(method.earlyExitAgeMix),
    retireEarlyYears: estimatedBy(method.earlyExitYears),
    leaveIll: estimatedBy(method.earlyExitAgeMix),
    leaveIllYears: estimatedBy(method.earlyExitYears),
  },

  // The state

  state: {
    income: by.state.income.imfWorld.of(0.0782281, 2025, {
      at: 'IMF WoRLD, sector S1311MIXED, 2024: taxes G11 + social contributions as revenue G1 less taxes G11, grants G13 and other revenue G14, 10.75% of GDP; over IMF WoRLD revenue G1 2024 (25.61% of GDP): 42.0% of the state income; times the state income of the WEO, 18.64% of GDP (2025)',
    }),
    spends: by.state.spends.imfOutlook.of(0.22063062, 2025),
    onWelfare: estimatedBy(method.fillMedian),
    onUnemployment: estimatedBy(method.unemploymentSpending),
    onHealth: by.state.onHealth.of(0.0213394833, 2023),
    onPolice: estimatedBy(method.fillMedian),
    onPrisons: estimatedBy(method.fillMedian),
    balance: by.state.balance.imfOutlook.of(-0.03427748, 2025),
    debt: by.state.debt.imfOutlook.of(0.59127421, 2025),
    interestPaid: by.state.interestPaid.imfOutlook.of(0.0098783, 2025, {
      note: 'Interest bill 0.6% of GDP over gross debt, general government, after the interest the state receives. The World Bank has no interest payments for this country since 2019 to compare it with',
    }),
    yearsUntilRepaid: estimatedBy(method.fillMedian),
    trusted: estimatedBy(method.gapMedianPeers),
    assetsAbroad: by.state.assetsAbroad.of(0, 2024, {
      at: 'IMF IIP, assets, STP, 2024: O_FL1_S13 + P_F3_S13_MV',
      note: 'End of 2024. loans and deposits 0.0, bonds 0.0 billion dollars. Not reported: shares, so the whole may be larger. A fund that the country counts outside the state is not in it, nor are the reserves of the central bank.',
    }),
    stateOwesTo: estimatedBy(method.debtHoldersBooks),
    invests: estimatedBy(method.fillMedian),
  },

  taxation: normalTaxation.adjusted({
    brings: by.taxation.brings.imfWorld.of(
      {
        other: 0.005891,
        consumption: 0.0249984,
        income: 0.01688,
        profit: 0.00561287,
        property: 0,
        social: 1.45518e-9,
        trade: 0.0248458,
      },
      2025,
      {
        at: words(
          'IMF WoRLD, sector S1311MIXED, 2024: taxes G11 + social contributions as revenue G1 less taxes G11, grants G13 and other revenue G14, 10.75% of GDP; this kind is ',
          {
            other: '7.5%',
            consumption: '32.0%',
            income: '21.6%',
            profit: '7.2%',
            trade: '31.8%',
            rest: '0.0%',
          },
          ' of the taxes, applied to tax_revenue',
        ),
      },
    ),
  }),

  // Money and banks

  currency: peggedCurrency({
    name: 'São tomé & príncipe dobra',
    to: euro,
    bank: { rate: by.currency.rate.imfMfsIrMonthly.of(0.1, 2026) },
    seen: from.imfAr2026.at(
      'Appendix II.9, pp. 19-23: São Tomé and Príncipe, row "Conventional peg", column "Exchange rate anchor, euro"',
      2026,
      note.monetaryRegime,
    ),
  }),

  money: {
    arrangement: by.money.arrangement.of({ peg: 1 }, 2026, {
      at: 'Appendix II.9, pp. 19-23: São Tomé and Príncipe, row "Conventional peg", column "Exchange rate anchor, euro"',
    }),
    loansFollowTheRate: estimatedBy(method.loanRateFollows),
    inflationThisYear: by.money.inflationThisYear.of(0.11007, 2026, {
      note: 'From December to December: 11.7%',
    }),
  },

  banks: {
    paysTimeSavers: by.banks.paysTimeSavers.wbDepositRate.of(0.0237, 2025),
    capital: by.banks.capital.of(0.1668, 2025),
    capitalForRisk: estimatedBy(method.banksFill),
    badLoans: by.banks.badLoans.of(0.04811824013, 2025),
    officeLoans: estimatedBy(method.officeLoansFromBankCredit),
    officesEmpty: estimatedBy(method.officeVacancyNatural),
    countryOwesBanksAbroad: by.banks.countryOwesBanksAbroad.of(46_330_000, 2025, {
      at: 'WS_LBS_D_PUB, 2025-Q4, stocks, claims, loans and deposits (G), all reporting countries (5A), counterparty ST',
    }),
    countryOwesAbroadWithinAYear: by.banks.countryOwesAbroadWithinAYear.wbIdsShort.of(
      0.01723,
      2025,
    ),
  },

  // Trade, and what is owned abroad

  abroad: {
    inWhatHouseholdsBuy: by.abroad.inWhatHouseholdsBuy.oecdTiva2026.of(0.3292, 2022),
    fuel: by.abroad.fuel.of(-0.0402, 2025, {
      note: 'Exports of fuel 0.0% of GDP, imports 4.1%. Positive: the country loses when the price falls.',
    }),
    metals: by.abroad.metals.of(-0.0017, 2025),
    food: by.abroad.food.of(-0.0229, 2025, {
      note: 'Exports of food 3.8% of GDP, imports 6.0%. Positive: the country loses when the price falls.',
    }),
    visitorsSpend: by.abroad.visitorsSpend.of(0.0858411, 2025),
    travellersSpend: by.abroad.travellersSpend.of(0.0262256, 2025),
    sentHome: by.abroad.sentHome.of(0.0369618, 2025),
    sentAway: by.abroad.sentAway.of(0.00476445, 2025),
    exportsBilledIn: by.abroad.exportsBilledIn.of(
      { other: 0.0002625, EUR: 0.9584, own: 0.008217, USD: 0.03317 },
      2023,
    ),
    importsBilledIn: by.abroad.importsBilledIn.of(
      { other: 0.05269, EUR: 0.4796, own: 0.009822, USD: 0.4579 },
      2023,
      { note: 'Trade in goods. The Chinese yuan has 3%, inside other.' },
    ),
    soldAtWorldPrice: by.abroad.soldAtWorldPrice.of(
      { food: 0.2443, fuel: 0.0008, metals: 0.0004 },
      2025,
      {
        at: words(
          'World Bank ',
          { food: 'TX.VAL.FOOD.ZS.UN', fuel: 'TX.VAL.FUEL.ZS.UN', metals: 'TX.VAL.MMTL.ZS.UN' },
          ' x TX.VAL.MRCH.CD.WT / BX.GSR.GNFS.CD, mean of 2022, 2024, 2025',
        ),
      },
    ),
    boughtAtWorldPrice: by.abroad.boughtAtWorldPrice.of(
      { food: 0.1729, fuel: 0.1405, metals: 0.0041 },
      2025,
    ),
    countryOwnsAbroad: by.abroad.countryOwnsAbroad.imfIipKinds.of(
      {
        all: 0.2199,
        bonds: 0.001288,
        derivatives: 0,
        direct: 0.004291,
        loans: 0.1761,
        reserves: 0.03826,
        shares: 0,
      },
      2024,
    ),
    countryOwesAbroad: by.abroad.countryOwesAbroad.of(
      {
        all: 0.8218,
        bonds: 0.005771,
        derivatives: 0.0142,
        direct: 0.425,
        loans: 0.3733,
        shares: 0.003521,
      },
      2024,
    ),
    earns: by.abroad.earns.of(
      { all: 0.004383, direct: 0, loans: 0.003599, reserves: 0.0007839, shares: 0 },
      2024,
      {
        at: words(
          'IMF BOP, STP, CD_T, ',
          {
            all: '_T_F_D4P,',
            direct: 'D_F_D4P,',
            loans: 'O_F_D4P,',
            reserves: 'R_F_D4P,',
            shares: 'P_F5_D4S,',
          },
          ' US dollars, 2024',
        ),
      },
    ),
    pays: by.abroad.pays.of(
      { all: -0.002579, direct: -0.009144, loans: 0.006565, shares: 0 },
      2024,
      {
        at: words(
          'IMF BOP, STP, DB_T, ',
          { all: '_T_F_D4P,', direct: 'D_F_D4P,', loans: 'O_F_D4P,', shares: 'P_F5_D4S,' },
          ' US dollars, 2024',
        ),
        note: words('', {
          'loans shares': '',
          rest: 'Below zero, as losses or loans the other way round are taken off.',
        }),
      },
    ),
    rateOfOtherBanks: estimatedBy(method.policyRateAbroad),
    sellsMachines: estimatedBy(method.machineExportSplit),
    countryOwnsAbroadIn: estimatedBy(method.currencySharesFilled),
    countryOwesAbroadIn: estimatedBy(method.currencySharesFilled),
    agreements: by.abroad.agreements.wtoRta.of({ afcfta: 2019 }, 2026, {
      at: 'Export of all agreements, sheet 1, RTA ID 1086, columns Current signatories, Type and Entry into Force',
      note: note.inTradeAgreement8,
    }),
  },

  links: {
    sellsTo: table.links.sellsTo.STP,
    ownsCompaniesIn: joined(
      by.links.ownsCompaniesIn.imfDip.of({ other: 796_200 }, 2025, {
        at: 'IMF DIP, reported by partners, INWD_D_NETLA_FALL_ALL, counterpart STP, sum of 68 small pairs',
        note: 'All pairs come to 0 billion dollars, and the total of direct investment abroad in the record by kind to 0 billion dollars (2024), a difference of 0 billion dollars. Two things make that total larger: it leaves in the loans that companies abroad gave to their owners here, which this table takes off, and some countries value companies there at market prices and here by the books, as the USA does.',
      }),
      by.links.ownsCompaniesIn.imfDipMeasured.of({ PRT: 5_205_000 }, 2025, {
        at: 'IMF DIP, PRT, reported, INWD_D_NETLA_FALL_ALL, counterpart STP, 2025',
        note: 'STP does not report, so this is what PRT reports.',
      }),
    ),
  },

  // What the country makes

  economy: {
    gdp: by.economy.gdp.worldBank.of(971563700.6, 2025),
    gdpAtHomePrices: by.economy.gdpAtHomePrices.of(1_534_857_246, 2025),
    growth: by.economy.growth.of(0.01028474531, 2025),
    usualGrowth: by.economy.usualGrowth.of(0.02751, 2031, {
      note: 'Middle of the last three years of the forecast: 2.8, 2.8, 2.8%',
    }),
    usualRiseOfPrices: by.economy.usualRiseOfPrices.of(0.056, 2031, {
      note: 'Middle of the last three years of the forecast: 5.6, 5.6, 5.6%',
    }),
    inflation: by.economy.inflation.of(0.1104743623, 2025),
    inflationExpected: by.economy.inflationExpected.of(0.0723534, 2031, {
      note: 'Yearly projections: 2026 11.0%, 2027 9.6%, 2028 7.1%, 2029 5.9%, 2030 5.0%, 2031 5.0%',
    }),
    inflationByYear: joined(
      by.economy.inflationByYear.of({ '2026': 0.11007 }, 2026, {
        note: note.inflationExpectedByYear,
      }),
      by.economy.inflationByYear.of({ '2027': 0.0955 }, 2027),
      by.economy.inflationByYear.of({ '2028': 0.071 }, 2028),
      by.economy.inflationByYear.of({ '2029': 0.059 }, 2029),
      by.economy.inflationByYear.of({ '2030': 0.05 }, 2030),
      by.economy.inflationByYear.of({ '2031': 0.05 }, 2031),
    ),
    householdsBuy: by.economy.householdsBuy.worldBank.of(1.010039866, 2025),
    investment: by.economy.investment.worldBank.of(0.08668843465, 2025),
    stateBuys: by.economy.stateBuys.worldBank.of(0.1029522857, 2025),
    exports: by.economy.exports.worldBank.of(0.1326365483, 2025),
    imports: by.economy.imports.worldBank.of(0.3330497607, 2025),
    goesToWorkers: by.economy.goesToWorkers.of(0.43733, 2025),
    capitalPerGdp: by.economy.capitalPerGdp.of(2.7887, 2023),
    wearOfCapital: by.economy.wearOfCapital.of(0.0619, 2023),
    wearsOutWithoutHomes: estimatedBy(method.wearWithoutHomes),
    homes: estimatedBy(method.banksFill),
    wearOfHomes: estimatedBy(method.banksFill),
    resourceRents: by.economy.resourceRents.of(0.0188, 2021),
    slumpsLast: estimatedBy(method.slumpMonths),
    miningIsFuel: by.economy.miningIsFuel.of(0.627, 2024),
    miningIsTheStates: estimatedBy(method.miningStateShareFill),
  },

  industries: {
    valueAdded: withRest(table.industries.valueAdded.STP, estimatedBy(method.tivaSplit)),
    paysEmployees: estimatedBy(method.fillMedian),
    workForThemselves: withRest(
      joined(
        by.industries.workForThemselves.ilostatStatusKind.of(
          {
            agri: 0.7931,
            mining: 0.5799,
            utilities: 0.26,
            construction: 0.5701,
            info_comms: 0.2391,
            education: 0.0479,
            personal_household: 0.5287,
          },
          2017,
          {
            at: words(
              'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 ',
              {
                agri: 'A,',
                mining: 'B,',
                utilities: 'D E,',
                construction: 'F,',
                info_comms: 'J,',
                education: 'P,',
                personal_household: 'S,',
              },
              ' 2017',
            ),
          },
        ),
        by.industries.workForThemselves.ilostatStatusKindStatusByRest.of(
          { admin_support: 0.05871, public_admin: 0.03351 },
          2017,
          {
            at: words(
              'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 ',
              { admin_support: 'N,', public_admin: 'O,' },
              ' 2017',
            ),
          },
        ),
      ),
      estimatedBy(method.fillMedian, method.kindPayGroup),
    ),
    workers: estimatedBy(method.sectorSplitCluster),
    soldToHouseholds: estimatedBy(method.fillMedian),
    soldAbroad: table.industries.soldAbroad.STP,
    groups: estimatedBy(method.groupBySectorCluster),
    buildsFor: estimatedBy(method.constructionShareFill),
    capital: estimatedBy(method.capitalFill),
    /** Nobody publishes what its industries buy from each other, so it has the table of the world. */
    buysFrom: worldSupply,
  },

  companies: {
    debt: by.companies.debt.of(0.0165, 2023),
    bankLoans: estimatedBy(method.bankLoansCompaniesCredit),
    loanRate: by.companies.loanRate.wbLendingRate.of(0.1774, 2025),
    cash: estimatedBy(method.banksFill),
    profitsOwnedAbroad: by.companies.profitsOwnedAbroad.of(0, 2023, {
      at: 'IMF BOP, debit: D_F5_D4S (direct investment income on equity, with reinvested earnings) + P_F5_D4S (portfolio equity income), 2021, 2022, 2023, -0.0678 of GDP (World Bank NY.GDP.MKTP.CD); over GDP times one minus the labour share (0.5627 of GDP)',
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
    workers: by.farms.workers.of(
      { alone: 0.6638, employees: 0.2069, employers: 0.05186, helping: 0.07747 },
      2017,
      { at: 'EMP_TEMP_SEX_STE_ECO_NB, BB:16233, ECO_AGGREGATE_AGR, 2017' },
    ),
  },

  // Households and homes

  households: {
    /** The survey asked what people spend. */
    surveyCounts: 'spending',
    income: by.households.income.of(
      {
        d1: 0.0257,
        d2: 0.0387,
        d3: 0.0475,
        d4: 0.0564,
        d5: 0.067,
        d6: 0.0788,
        d7: 0.0934,
        d8: 0.1136,
        d9: 0.1509,
        d10: 0.328,
      },
      2017,
      {
        at: words('PIP pip endpoint, survey IOF 2017, welfare_type=consumption; ', {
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
    inequality: by.households.inequality.of(0.4073, 2017, {
      at: 'PIP pip endpoint, survey IOF 2017, welfare_type=consumption; gini',
    }),
    wealth: estimatedBy(method.fillMedian),
    spend: by.households.spend.incomeSurveys.of(
      {
        d1: 0.0257,
        d2: 0.0387,
        d3: 0.0475,
        d4: 0.0564,
        d5: 0.067,
        d6: 0.0788,
        d7: 0.0934,
        d8: 0.1136,
        d9: 0.1509,
        d10: 0.328,
      },
      2017,
      {
        at: words(
          'PIP pip endpoint, survey IOF 2017, welfare_type=consumption; ',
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
    rent: estimatedBy(method.actualRentTotal),
    rentByIncome: estimatedBy(method.actualRentFilled),
    homes: estimatedBy(method.tenantsFilled),
    tenantsMove: estimatedBy(method.tenantsMovedFilled),
    runningRents: estimatedBy(method.rentRuleFilled),
    povertyLine: by.households.povertyLine.of(1257, 2025, {
      at: 'PIP pip endpoint, year 2025, fill_gaps, column spl: 4.291 international dollars of 2021 a day',
      note: '4.29 a day in international dollars of 2021. The newest survey is of 2017, and the World Bank carries it on to 2025. What one person lives on, after taxes and help from the state; pay is before tax, and one pay often feeds a family.',
    }),
    belowPovertyLine: by.households.belowPovertyLine.of(0.3119, 2025, {
      note: note.belowPovertyLine2,
    }),
    livesAs: by.households.livesAs.of(
      {
        alone: 0.06494,
        couple_children: 0.5989,
        couple: 0.0405,
        parent_alone: 0.1276,
        wider: 0.168,
      },
      2017,
      {
        at: words(
          'GED_TWAP_HHT_NB, BB:16233, ',
          {
            alone: 'HHT_AGGREGATE_O,',
            couple_children: 'HHT_AGGREGATE_K,',
            couple: 'HHT_AGGREGATE_C,',
            parent_alone: 'HHT_AGGREGATE_L,',
            wider: 'HHT_AGGREGATE_E,',
          },
          ' 2017',
        ),
      },
    ),
    atWorkByHousehold: by.households.atWorkByHousehold.of(
      {
        men: {
          alone: 0.8998,
          couple_children: 0.9352,
          couple: 0.9128,
          parent_alone: 0.8906,
          wider: 0.8266,
        },
        women: {
          alone: 0.5879,
          couple_children: 0.5466,
          couple: 0.5499,
          parent_alone: 0.6672,
          wider: 0.6224,
        },
      },
      2017,
      {
        at: words(
          'GED_PEPR_SEX_HHT_CHL_RT, BB:16233, ',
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
          ' 2017',
        ),
      },
    ),
    otherEarner: estimatedBy(method.otherEarner),
    online: by.households.online.of(0.5912, 2024),
    electricity: by.households.electricity.of(0.777, 2024),
  },

  homes: {
    tenure: by.homes.tenure.undataCensusHomes.of({ rent_market: 0.146 }, 2012),
  },

  baskets: {
    spending: estimatedBy(method.spendingShareFill),
    byIndustry: estimatedBy(method.spendingRatioFill),
    incomeFrom: estimatedBy(method.fillMedian),
  },

  // Crime

  crime: {
    murders: by.crime.murders.of(3.232, 2011),
    thefts: estimatedBy(method.gapMedianPeers),
  },
});
