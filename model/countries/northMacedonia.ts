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
import { euro } from '../money/euro';

export const northMacedonia = countryModel({
  name: 'North Macedonia',
  code: 'MKD',
  region: 'Europe and Central Asia',
  incomeLevel: 'Upper-middle income',

  // Who lives there

  population: {
    size: by.population.size.of(1_820_509, 2025),
    ages: by.population.ages.of(
      { '0_14': 0.1652977107, '15_64': 0.6494651258, '65_plus': 0.1852371635 },
      2025,
    ),
    yearsOfLife: by.population.yearsOfLife.of(76.617, 2024),
    middleAgeOfAdults: by.population.middleAgeOfAdults.of(49.4, 2026),
    yearsLeftAtMiddleAge: by.population.yearsLeftAtMiddleAge.of(30, 2026, {
      note: 'At the age of 49.4, if people of each age go on dying as often as now',
    }),
    deathsOfWorkingAge: estimatedBy(method.workingAgeDeathsFromAdultMortality),
    suicides: by.population.suicides.of(5.78, 2021),
    beliefs: by.population.beliefs.of(
      { other: 0.072, christian: 0.593, muslim: 0.322, unaffiliated: 0.005 },
      2021,
      {
        at: 'The World Factbook, edition of January 2026, europe/mk, People and Society: Religions',
        note: 'The Factbook lists: Orthodox 46.1%, Islam 32.2%, Christian 13.2%, Other 7.2%; less than 1%: atheist, Catholic, other religions, not specified, Protestant (2021 est.). We add up the groups it names into seven.',
      },
    ),
    cameFrom: by.population.cameFrom.of(
      {
        ALB: 0.453,
        BGR: 0.0072,
        BIH: 0.0582,
        EGY: 0.0131,
        GRC: 0.0015,
        HRV: 0.0096,
        MNE: 0.0616,
        RUS: 0.0014,
        SRB: 0.1198,
        SVN: 0.0017,
        TUR: 0.1331,
        UKR: 0.1271,
      },
      2024,
    ),
    netMigration: by.population.netMigration.of(-0.0089, 2024),
  },

  // Work and pay

  work: {
    force: by.work.force.of(786_207, 2025),
    employed: by.work.employed.of(695_550, 2025),
    unemployed: by.work.unemployed.of(0.115309, 2025),
    outForAYear: by.work.outForAYear.of(0.739763, 2025, {
      at: 'UNE_TUNE_SEX_AGE_DUR_NB_A; sex=SEX_T; DUR_AGGREGATE_MGE12 / the sum of all durations given; survey BA:501',
      note: 'Unemployed for 12 months or more, divided by all unemployed whose duration is known, national labour-force survey. The duration is unknown for 25% of them.',
    }),
    findWorkInAMonth: by.work.findWorkInAMonth.of(0.0229, 2026, {
      at: 'Eurostat lfsi_long_q, wstatus=UNE_EMP, unit=PC_UNE, s_adj=SA, sex=T, mean of last 4 quarters (quarterly 6.7%)',
    }),
    placeStaysEmpty: by.work.placeStaysEmpty.of(1.18, 2026, {
      note: '0.728 months in 2016, the shortest year, and 2.32 in 2026, the longest. Open places in all kinds of business.',
    }),
    takePart: by.work.takePart.of(0.5193, 2025),
    forTheState: by.work.forTheState.workSurveys.of(0.234031, 2025, {
      at: 'EMP_TEMP_SEX_AGE_INS_NB_A; sex=SEX_T; survey BA:501',
    }),
    selfEmployed: by.work.selfEmployed.of(0.180717, 2025),
    informal: by.work.informal.of(0.11961, 2025, {
      at: 'EMP_NIFL_SEX_RT_A; sex=SEX_T; survey BA:501',
    }),
    informalOutsideFarms: by.work.informalOutsideFarms.of(0.07424, 2025, {
      at: 'SDG_0831_SEX_ECO_RT_A; sex=SEX_T; classif1=ECO_SECTOR_NAG; survey BA:501',
    }),
    averagePay: estimatedBy(method.averagePayFromCostRatio),
    readyForAi: by.work.readyForAi.of(0.482, 2023),
    groups: estimatedBy(method.groupSplitOwn),
    payOfGroups: estimatedBy(method.payByGroup),
    payMedian: estimatedBy(method.payFromTenths),
    bestPaidTenthFrom: estimatedBy(method.payFromTenths),
    paySpreadWithin: estimatedBy(method.paySpreadWithin),
    payOfTenths: by.work.payOfTenths.of(
      {
        d1: 0.02092,
        d2: 0.03928,
        d3: 0.05194,
        d4: 0.06292,
        d5: 0.07376,
        d6: 0.08678,
        d7: 0.1025,
        d8: 0.1222,
        d9: 0.1565,
        d10: 0.2832,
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
    bornAbroad: by.work.bornAbroad.of(0.022, 2025, {
      at: 'ILOSTAT EMP_TEMP_SEX_OCU_CBR_NB_A, 2025, survey BA:501, OCU_ISCO08_TOTAL, CBR_BIR_FOREIGN / CBR_BIR_TOTAL',
    }),
    withoutCitizenship: by.work.withoutCitizenship.of(0.0158, 2025, {
      at: 'ILOSTAT EMP_TEMP_SEX_OCU_CCT_NB_A, 2025, survey BA:501, OCU_ISCO08_TOTAL, CCT_CIT_NONCIT / CCT_CIT_TOTAL',
    }),
    bornAbroadByGroup: estimatedBy(method.migrantsByGroup),
    withoutCitizenshipByGroup: estimatedBy(method.migrantsByGroup),
    ageWithoutCitizenship: estimatedBy(method.noncitizenAge),
    lowestPay: estimatedBy(method.minimumFromAverage),
    fullTimeHours: by.work.fullTimeHours.of(1.005, 2025, {
      at: 'lfsa_ewhuis, MK, 2025, employees, all occupations: full-time 40.7 over all 40.5 hours',
    }),
    agreementsCover: by.work.agreementsCover.ilostatAgreements.of(0.49, 2013, {
      at: 'ILR_CBCT_NOC_RT_A (FX:3520), 2013',
    }),
    workplaces: by.work.workplaces.eurostatCompanySize.of(
      { large: 0.4669, middle: 0.2076, small: 0.3255 },
      2024,
      { at: 'sbs_sc_ovw, EMP_NR, B-S_X_O_S94, MK, 2024' },
    ),
    payWhereTheyCameFrom: estimatedBy(method.migrantsHome),
    workWhereTheyCameFrom: estimatedBy(method.migrantsHome),
  },

  jobs: {
    workers: withRest(
      by.jobs.workers.of({ doctors: 0.007753 }, 2022),
      estimatedBy(method.occupationSplitOwn, method.detailPublishedNurses, method.detailSplitUs),
    ),
    pay: estimatedBy(method.payByOccupationUsSpread, method.healthPayRelation),
    hours: withRest(table.jobs.hours.MKD, estimatedBy(method.hoursOfGroup)),
    byIsco: by.jobs.byIsco.of(
      {
        '1': 16_895,
        '2': 140_575,
        '3': 80_174,
        '4': 43_994,
        '5': 124_838,
        '7': 78_717,
        '8': 92_152,
        '96': 118_205,
      },
      2025,
    ),
    informalByIsco: by.jobs.informalByIsco.of(
      { '2': 0.0198, '3': 0.0259, '4': 0.023, '5': 0.0514, '7': 0.1849, '8': 0.0252, '9': 0.1323 },
      2025,
      {
        at: 'EES_TEES_SEX_IFL_OCU_NB_A, MKD, BA:501, both sexes, informal over all, ISCO-08 major groups',
      },
    ),
    stateByIsic: table.jobs.stateByIsic.MKD,
    byIsic: table.jobs.byIsic.MKD,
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
    benefitReaches: by.jobLoss.benefitReaches.of(0.04, 2022, { note: '' }),
    assistance: estimatedBy(method.assistancePoorestPeers),
    assistanceReaches: estimatedBy(method.assistanceCoverage),
    haveARight: estimatedBy(method.benefitRightAfterJobLoss),
    notice: by.jobLoss.notice.of({ y1: 1, y5: 1, y10: 1 }, 2019),
    severance: by.jobLoss.severance.of({ y1: 1, y5: 2.5, y10: 3.5 }, 2019, {
      at: words(
        'Panel 2003-2019, EW2020, North Macedonia, Severance pay for redundancy dismissal, ',
        {
          y1: '1 year of tenure: 4.33',
          y5: '5 years of tenure: 10.83',
          y10: '10 years of tenure: 15.17',
        },
        ' weeks',
      ),
    }),
    temporary: by.jobLoss.temporary.eurostatTemporary.of(0.1915, 2025, {
      at: 'lfsa_etgais / lfsa_eegais, 2025, 15 to 74 years: 110 of 574.5 thousand',
    }),
    temporaryByGroup: estimatedBy(method.temporaryByGroup),
    temporaryLasts: estimatedBy(method.fillMedian),
    shortTimeMonths: estimatedBy(method.lawNotRead),
  },

  leavingWork: {
    pensionAge: estimatedBy(method.pensionAgeFill),
    pension: estimatedBy(method.fillMedian),
    pensionReaches: by.leavingWork.pensionReaches.of(0.658, 2021),
    disabilityReaches: by.leavingWork.disabilityReaches.of(0.963, 2021),
    retireEarly: estimatedBy(method.earlyExitAgeMix),
    retireEarlyYears: estimatedBy(method.earlyExitYears),
    leaveIll: estimatedBy(method.earlyExitAgeMix),
    leaveIllYears: estimatedBy(method.earlyExitYears),
  },

  // The state

  state: {
    income: by.state.income.imfWorld.of(0.298488, 2025, {
      at: 'IMF WoRLD, sector S13, 2024: taxes G11 + social security contributions G121, 29.95% of GDP; over IMF WoRLD revenue G1 2024 (32.28% of GDP): 92.8% of the state income; times the state income of the WEO, 32.17% of GDP (2025)',
      note: note.taxRevenue3,
    }),
    spends: by.state.spends.imfOutlook.of(0.36173961, 2025),
    onWelfare: estimatedBy(method.fillMedian),
    onUnemployment: estimatedBy(method.unemploymentSpending),
    onHealth: by.state.onHealth.of(0.0427594757, 2023),
    onPolice: estimatedBy(method.fillMedian),
    onPrisons: estimatedBy(method.fillMedian),
    balance: by.state.balance.imfOutlook.of(-0.04008025, 2025),
    debt: by.state.debt.imfOutlook.of(0.52604857, 2025),
    debtHeldAbroad: by.state.debtHeldAbroad.wbQpsd.of(0.520922, 2026),
    interestPaid: by.state.interestPaid.imfOutlook.of(0.03619, 2025, {
      note: "Interest bill 1.9% of GDP over gross debt, general government, after the interest the state receives. The World Bank's interest payments of the central government give less (3.42% in 2024)",
    }),
    yearsUntilRepaid: estimatedBy(method.fillMedian),
    trusted: estimatedBy(method.gapMedianPeers),
    fund: by.state.fund.usIcs2025Measured.of(0, 2025),
    assetsAbroad: by.state.assetsAbroad.of(0.0007233, 2025),
    stateOwesTo: by.state.stateOwesTo.imfMfs.of(
      { abroad: 0.5209, banks: 0.2059, central_bank: 0.02452, funds: 0.2486, others: 0 },
      2025,
      {
        note: {
          abroad: 'The record public_debt_held_abroad, 2026.',
          funds: '',
          others:
            'The other holders together report 104% of the debt, so nothing is left here and the holders at home were scaled down.',
          rest: 'Scaled down, as all holders together report 104% of the debt.',
        },
      },
    ),
    invests: by.state.invests.wbInvestmentByOwner.of(0.04886, 2017),
    stateOwesIn: by.state.stateOwesIn.wbPublicDebtCurrency.of({ other: 0.6233, own: 0.3767 }, 2026),
  },

  taxation: normalTaxation.adjusted({
    brings: by.taxation.brings.imfWorld.of(
      {
        other: 0.0047424,
        consumption: 0.113724,
        income: 0.0331232,
        profit: 0.0221767,
        property: 0,
        social: 0.110486,
        trade: 0.0142356,
      },
      2025,
      {
        at: words(
          'IMF WoRLD, sector S13, 2024: taxes G11 + social security contributions G121, 29.95% of GDP; this kind is ',
          {
            other: '1.6%',
            consumption: '38.1%',
            income: '11.1%',
            profit: '7.4%',
            property: '0.0%',
            social: '37.0%',
            trade: '4.8%',
          },
          ' of the taxes, applied to tax_revenue',
        ),
      },
    ),
  }),

  // Money and banks

  currency: peggedCurrency({
    name: 'Macedonian denar',
    to: euro,
    bank: {
      rate: by.currency.rate.policyRates.of(0.0425, 2026, {
        at: 'BIS WS_CBPOL, monthly, end of period, 2026-11, MK North Macedonia',
      }),
    },
    seen: from.imfAr2026.at(
      'Appendix II.9, pp. 19-23: North Macedonia, row "Stabilized arrangement", column "Exchange rate anchor, euro"',
      2026,
      note.monetaryRegime,
    ),
  }),

  money: {
    arrangement: by.money.arrangement.of({ stabilised: 1 }, 2026, {
      at: 'Appendix II.9, pp. 19-23: North Macedonia, row "Stabilized arrangement", column "Exchange rate anchor, euro"',
    }),
    loansFollowTheRate: estimatedBy(method.loanRateFollows),
    inflationThisYear: by.money.inflationThisYear.of(0.04, 2026, {
      note: 'From December to December: 4.9%',
    }),
  },

  banks: {
    paysTimeSavers: by.banks.paysTimeSavers.wbDepositRate.of(0.0272, 2025),
    paysTimeSaversFollowsTheRate: estimatedBy(method.bankSavingsFollow),
    capital: by.banks.capital.of(0.1231, 2025),
    capitalForRisk: by.banks.capitalForRisk.of(0.167, 2020),
    badLoans: by.banks.badLoans.of(0.01939870712, 2025),
    officeLoans: estimatedBy(method.officeLoansFromBankCredit),
    officesEmpty: estimatedBy(method.officeVacancyNatural),
    countryOwesBanksAbroad: by.banks.countryOwesBanksAbroad.of(1_525_000_000, 2025, {
      at: 'WS_LBS_D_PUB, 2025-Q4, stocks, claims, loans and deposits (G), all reporting countries (5A), counterparty MK',
    }),
    loansInForeignMoney: estimatedBy(method.loansForeignMoneyFilled),
    countryOwesAbroadWithinAYear: by.banks.countryOwesAbroadWithinAYear.wbQeds.of(0.1054, 2025),
  },

  // Trade, and what is owned abroad

  abroad: {
    inWhatHouseholdsBuy: by.abroad.inWhatHouseholdsBuy.figaro.of(0.4241, 2024, {
      at: 'FIGARO naio_10_fcp_ii4, 2024, c_dest MK, column P3_S14 (households), with the imports of every industry for the content of home-made products',
      note: 'Of what households buy, 26.9% is imported as it is or bought abroad and 15.5% is the imported part of things made at home. At basic prices, without taxes on products.',
    }),
    fuel: by.abroad.fuel.of(-0.0576, 2025, {
      note: 'Exports of fuel 1.2% of GDP, imports 7.0%. Positive: the country loses when the price falls.',
    }),
    metals: by.abroad.metals.of(-0.0628, 2025, {
      note: 'Exports of ores and metals 2.0% of GDP, imports 8.2%. Positive: the country loses when the price falls.',
    }),
    food: by.abroad.food.of(-0.0247, 2025, {
      note: 'Exports of food 5.3% of GDP, imports 7.8%. Positive: the country loses when the price falls.',
    }),
    visitorsSpend: by.abroad.visitorsSpend.of(0.0614051, 2025),
    travellersSpend: by.abroad.travellersSpend.of(0.0552207, 2025),
    sentHome: by.abroad.sentHome.of(0.0992767, 2025),
    sentAway: by.abroad.sentAway.of(0.00528412, 2025),
    exportsBilledIn: by.abroad.exportsBilledIn.of(
      { other: 0.003, EUR: 0.95, own: 0, USD: 0.047 },
      2023,
    ),
    importsBilledIn: by.abroad.importsBilledIn.of(
      { other: 0.009, EUR: 0.896, own: 0, USD: 0.095 },
      2023,
    ),
    soldAtWorldPrice: by.abroad.soldAtWorldPrice.of(
      { food: 0.0783, fuel: 0.0259, metals: 0.0326 },
      2025,
    ),
    boughtAtWorldPrice: by.abroad.boughtAtWorldPrice.of(
      { food: 0.103, fuel: 0.1069, metals: 0.1099 },
      2025,
    ),
    countryOwnsAbroad: by.abroad.countryOwnsAbroad.imfIipKinds.of(
      {
        all: 0.6076,
        bonds: 0.02373,
        derivatives: 0,
        direct: 0.0837,
        loans: 0.1283,
        reserves: 0.3025,
        shares: 0.06936,
      },
      2025,
    ),
    countryOwesAbroad: by.abroad.countryOwesAbroad.of(
      {
        all: 1.131,
        bonds: 0.0959,
        derivatives: 0,
        direct: 0.5974,
        loans: 0.4327,
        shares: 0.005125,
      },
      2025,
    ),
    earns: by.abroad.earns.of(
      {
        all: 0.008025,
        bonds: 0.0003499,
        direct: 0.001448,
        loans: 0.001132,
        reserves: 0.004246,
        shares: 0.0008486,
      },
      2025,
    ),
    pays: by.abroad.pays.of(
      { all: 0.05954, bonds: 0.004755, direct: 0.04379, loans: 0.01083, shares: 0.000164 },
      2025,
    ),
    rateOfOtherBanks: estimatedBy(method.policyRateAbroad),
    sellsMachines: by.abroad.sellsMachines.of(0.000774, 2023, {
      at: 'naio_10_fcp_ii4; c_orig=MK; all c_dest but its own; ind_ava=J62_63+C26+C28; all ind_use; 2023',
    }),
    stateDebtAbroadIn: by.abroad.stateDebtAbroadIn.of(
      { other: 0.002743, EUR: 0.7752, USD: 0.2221 },
      2025,
    ),
    countryOwnsAbroadIn: estimatedBy(method.currencySharesFilled),
    countryOwesAbroadIn: estimatedBy(method.currencySharesFilled),
    agreements: joined(
      by.abroad.agreements.wtoRta.of(
        {
          cefta: 2007,
          efta_north_macedonia: 2002,
          turkey_north_macedonia: 2000,
          ukraine_north_macedonia: 2001,
        },
        2026,
        {
          at: words(
            'Export of all agreements, sheet 1, RTA ID ',
            {
              cefta: '4,',
              efta_north_macedonia: '88,',
              turkey_north_macedonia: '89,',
              ukraine_north_macedonia: '573,',
            },
            ' columns Current signatories, Type and Entry into Force',
          ),
          note: words(
            '',
            {
              cefta: 'Central European Free Trade Agreement (CEFTA) 2006:',
              efta_north_macedonia: 'EFTA - North Macedonia:',
              turkey_north_macedonia: 'Türkiye - North Macedonia:',
              ukraine_north_macedonia: 'Ukraine - North Macedonia:',
            },
            ' free trade in goods.',
          ),
        },
      ),
      by.abroad.agreements.ecTradeAgreements.of({ eu_north_macedonia: 2004 }, 2026),
      by.abroad.agreements.ukPreferentialTariffs.of({ uk_north_macedonia: 2021 }, 2026),
    ),
  },

  links: {
    sellsTo: table.links.sellsTo.MKD,
    holdsStateBondsOf: joined(
      by.links.holdsStateBondsOf.imfHoldings.of({ other: 42_660_000 }, 2025, {
        at: 'Sum of 218 smaller pairs of the same source',
        note: 'All partners each below 0.1% of the GDP of MKD, 218 of them, added up.',
      }),
      by.links.holdsStateBondsOf.imfHoldingsMeasured.of(
        {
          AUT: 51_420_000,
          BEL: 33_750_000,
          DEU: 33_560_000,
          NLD: 31_700_000,
          ROU: 56_720_000,
          SVN: 22_510_000,
          TUR: 21_850_000,
        },
        2025,
      ),
    ),
    holdsBondsOf: joined(
      by.links.holdsBondsOf.imfHoldings.of({ other: 47_630_000 }, 2025, {
        at: 'Sum of 218 smaller pairs of the same source',
        note: 'All partners each below 0.1% of the GDP of MKD, 218 of them, added up.',
      }),
      by.links.holdsBondsOf.imfHoldingsMeasured.of(
        {
          AUT: 51_420_000,
          BEL: 33_750_000,
          DEU: 33_690_000,
          NLD: 31_700_000,
          ROU: 57_230_000,
          SVN: 24_310_000,
          TUR: 23_070_000,
          USA: 151_500_000,
        },
        2025,
        {
          note: words('Bonds of the state, banks and companies of ', {
            AUT: 'AUT held by residents of MKD as portfolio (stakes under 10%), end of 2025.',
            BEL: 'BEL held by residents of MKD as portfolio (stakes under 10%), end of 2025. Many of the companies and funds of BEL only pass the money on to other countries.',
            DEU: 'DEU held by residents of MKD as portfolio (stakes under 10%), end of 2025.',
            NLD: 'NLD held by residents of MKD as portfolio (stakes under 10%), end of 2025. Many of the companies and funds of NLD only pass the money on to other countries.',
            ROU: 'ROU held by residents of MKD as portfolio (stakes under 10%), end of 2025.',
            SVN: 'SVN held by residents of MKD as portfolio (stakes under 10%), end of 2025.',
            TUR: 'TUR held by residents of MKD as portfolio (stakes under 10%), end of 2025.',
            USA: 'USA held by residents of MKD as portfolio (stakes under 10%), end of 2025.',
          }),
        },
      ),
    ),
    holdsSharesOf: joined(
      by.links.holdsSharesOf.imfHoldings.of({ other: 88_610_000 }, 2025, {
        at: 'Sum of 221 smaller pairs of the same source',
        note: 'All partners each below 0.1% of the GDP of MKD, 221 of them, added up.',
      }),
      by.links.holdsSharesOf.imfHoldingsMeasured.of(
        { CHE: 20_570_000, DEU: 95_430_000, FRA: 51_330_000, IRL: 136_600_000, USA: 920_500_000 },
        2025,
        {
          note: words('Shares of companies and funds of ', {
            CHE: 'CHE held by residents of MKD as portfolio (stakes under 10%), end of 2025. Many of the companies and funds of CHE only pass the money on to other countries.',
            DEU: 'DEU held by residents of MKD as portfolio (stakes under 10%), end of 2025.',
            FRA: 'FRA held by residents of MKD as portfolio (stakes under 10%), end of 2025.',
            IRL: 'IRL held by residents of MKD as portfolio (stakes under 10%), end of 2025. Many of the companies and funds of IRL only pass the money on to other countries.',
            USA: 'USA held by residents of MKD as portfolio (stakes under 10%), end of 2025.',
          }),
        },
      ),
    ),
    ownsCompaniesIn: joined(
      by.links.ownsCompaniesIn.imfDip.of({ other: 122_200_000 }, 2025, {
        note: 'All pairs come to 0.6 billion dollars, and the total of direct investment abroad in the record by kind to 1.7 billion dollars (2025), a difference of -1.1 billion dollars. Two things make that total larger: it leaves in the loans that companies abroad gave to their owners here, which this table takes off, and some countries value companies there at market prices and here by the books, as the USA does.',
      }),
      by.links.ownsCompaniesIn.imfDipMeasured.of(
        {
          BGR: 23_010_000,
          CHE: 76_640_000,
          HRV: 27_710_000,
          NLD: 20_980_000,
          RUS: 32_520_000,
          SRB: 127_300_000,
          SVN: 142_100_000,
        },
        2025,
        {
          at: 'IMF DIP, MKD, reported, OTWD_D_NETAL_FALL_ALL, counterpart {cell}, 2025',
          note: words('', {
            'CHE NLD': 'Many companies there only pass the money on to other countries.',
            rest: '',
          }),
        },
      ),
    ),
  },

  // What the country makes

  economy: {
    gdp: by.economy.gdp.worldBank.of(20_222_114_610, 2025),
    gdpAtHomePrices: by.economy.gdpAtHomePrices.of(54_037_408_740, 2025),
    growth: by.economy.growth.of(0.03848302752, 2025),
    usualGrowth: by.economy.usualGrowth.of(0.03, 2031, { note: note.trendGrowthReal3 }),
    usualRiseOfPrices: by.economy.usualRiseOfPrices.of(0.02131, 2031, {
      note: 'Middle of the last three years of the forecast: 2.9, 2.1, 1.9%',
    }),
    inflation: by.economy.inflation.of(0.04072491768, 2025),
    inflationExpected: by.economy.inflationExpected.of(0.0322984, 2031, {
      note: 'Yearly projections: 2026 4.0%, 2027 4.5%, 2028 3.4%, 2029 3.0%, 2030 2.5%, 2031 2.0%',
    }),
    inflationByYear: joined(
      by.economy.inflationByYear.of({ '2026': 0.04 }, 2026, { note: note.inflationExpectedByYear }),
      by.economy.inflationByYear.of({ '2027': 0.045 }, 2027),
      by.economy.inflationByYear.of({ '2028': 0.034 }, 2028),
      by.economy.inflationByYear.of({ '2029': 0.03 }, 2029),
      by.economy.inflationByYear.of({ '2030': 0.025 }, 2030),
      by.economy.inflationByYear.of({ '2031': 0.02 }, 2031),
    ),
    householdsBuy: by.economy.householdsBuy.worldBank.of(0.6610298768, 2025),
    investment: by.economy.investment.worldBank.of(0.2403833017, 2025),
    stateBuys: by.economy.stateBuys.worldBank.of(0.1460308585, 2025),
    exports: by.economy.exports.worldBank.of(0.6080241468, 2025),
    imports: by.economy.imports.worldBank.of(0.7246179333, 2025),
    goesToWorkers: by.economy.goesToWorkers.of(0.45127, 2025),
    capitalPerGdp: by.economy.capitalPerGdp.of(4.4146, 2023),
    wearOfCapital: by.economy.wearOfCapital.of(0.0403, 2023),
    wearsOutWithoutHomes: estimatedBy(method.wearWithoutHomes),
    homes: estimatedBy(method.banksFill),
    wearOfHomes: estimatedBy(method.banksFill),
    resourceRents: by.economy.resourceRents.of(0.0014, 2021),
    slumpsLast: estimatedBy(method.slumpMonths),
    miningIsFuel: estimatedBy(method.miningFuelShareRents),
    miningIsTheStates: estimatedBy(method.miningStateShareFill),
  },

  industries: {
    valueAdded: withRest(
      table.industries.valueAdded.MKD,
      estimatedBy(method.sectorSplit, method.lawFirms),
    ),
    paysEmployees: withRest(table.industries.paysEmployees.MKD, estimatedBy(method.kindPayGroup)),
    workForThemselves: withRest(
      table.industries.workForThemselves.MKD,
      estimatedBy(method.kindPayGroup),
    ),
    peopleInLarge: table.industries.peopleInLarge.MKD,
    salesOfLarge: table.industries.salesOfLarge.MKD,
    workers: estimatedBy(method.sectorSplitOwn),
    buysFrom: table.industries.buysFrom.MKD,
    soldToHouseholds: table.industries.soldToHouseholds.MKD,
    soldToTheState: table.industries.soldToTheState.MKD,
    soldAsInvestment: table.industries.soldAsInvestment.MKD,
    soldAbroad: estimatedBy(method.fillMedian),
    groups: estimatedBy(method.groupBySector),
    buildsFor: withRest(
      by.industries.buildsFor.of({ business: 0.611, state: 0.095 }, 2023),
      estimatedBy(method.constructionShareSplit),
    ),
    capital: estimatedBy(method.capitalFill),
    householdsBuy: table.industries.householdsBuy.MKD,
    householdsBuyAbroad: table.industries.householdsBuyAbroad.MKD,
  },

  companies: {
    debt: by.companies.debt.of(0.6899, 2024),
    bankLoans: estimatedBy(method.bankLoansCompaniesCredit),
    loanRate: by.companies.loanRate.wbLendingRate.of(0.0542, 2025),
    cash: by.companies.cash.eurostatFinAccounts.of(0.1871, 2024),
    profitsOwnedAbroad: by.companies.profitsOwnedAbroad.of(0.0676, 2023, {
      at: 'IMF BOP, debit: D_F5_D4S (direct investment income on equity, with reinvested earnings) + P_F5_D4S (portfolio equity income), 2021, 2022, 2023, 0.0371 of GDP (World Bank NY.GDP.MKTP.CD); over GDP times one minus the labour share (0.5487 of GDP)',
    }),
    profitsFromAbroad: by.companies.profitsFromAbroad.of(0.0025, 2023),
    machinesFromAbroad: by.companies.machinesFromAbroad.of(0.7944, 2023, {
      at: 'naio_10_fcp_ii4; c_dest=MK; ind_ava=J62_63+C26+C28; all ind_use; 2023',
      note: 'Imported over all use of software and computer services, computers and electronics, and machinery (J62_63 0.43, C26 0.81, C28 1.08)',
    }),
    pricePerProfit: estimatedBy(method.fillMedian),
    safeReturn: estimatedBy(method.safeReturn),
    ownersAskForRisk: by.companies.ownersAskForRisk.of(0.0889, 2026, {
      at: 'Damodaran, Country Default Spreads and Risk Premiums, January 5, 2026, column Equity Risk Premium, row Macedonia',
    }),
    lendersAskForRisk: estimatedBy(method.lendersAskRisk),
    lostToCrime: estimatedBy(method.businessCrimeScaled),
    theftInsured: estimatedBy(method.insuredTheftScaled),
    capital: estimatedBy(method.capitalFill),
    borrowed: estimatedBy(method.fillMedian),
    profitTax: by.companies.profitTax.of(0.1, 2026),
    newCapitalTax: by.companies.newCapitalTax.of(0.05922, 2025),
    businessesClose: table.companies.businessesClose.MKD,
    businessesOpen: table.companies.businessesOpen.MKD,
    businessesLeftAfter1: table.companies.businessesLeftAfter1.MKD,
    businessesLeftAfter3: table.companies.businessesLeftAfter3.MKD,
    businessesLeftAfter5: table.companies.businessesLeftAfter5.MKD,
    employersClose: table.companies.employersClose.MKD,
    employersCloseBySize: withRest(
      by.companies.employersCloseBySize.of(
        { '1_4': 0.06799, '5_9': 0.01329, '10_plus': 0.008369, all: 0.05667 },
        2023,
      ),
      estimatedBy(method.largeClosingElsewhere),
    ),
    staffInClosingBySize: withRest(
      by.companies.staffInClosingBySize.of(
        { '1_4': 0.05225, '5_9': 0.01292, '10_plus': 0.004463, all: 0.01623 },
        2023,
      ),
      estimatedBy(method.largeClosingElsewhere),
    ),
    employersOpen: table.companies.employersOpen.MKD,
    employersLeftAfter1: table.companies.employersLeftAfter1.MKD,
    employersLeftAfter3: by.companies.employersLeftAfter3.of(
      {
        mfg_food: 0.5774,
        mfg_light: 0.6078,
        construction: 0.5902,
        wholesale: 0.4753,
        retail: 0.5507,
        transport: 0.6754,
        food_service: 0.4871,
        info_comms: 0.5933,
        legal_account: 0.6291,
        prof_other: 0.6109,
        admin_support: 0.6071,
        personal_household: 0.6058,
      },
      2024,
      {
        at: words(
          'bd_salge1_size, ',
          {
            mfg_food: 'C10-C12,',
            mfg_light: 'C13_C14 + C15 + C16 + C17_C18 + C31_C32,',
            construction: 'F,',
            wholesale: 'G46,',
            retail: 'G45 + G47,',
            transport: 'H49 + H50 + H51,',
            food_service: 'I56,',
            info_comms: 'J,',
            legal_account: 'M69,',
            prof_other: 'M70 + M71 + M72 + M73 + M74 + M75,',
            admin_support: 'N,',
            personal_household: 'S95 + S96,',
          },
          ' MK, opened 2021, counted 2024',
        ),
      },
    ),
    peoplePerPlace: table.companies.peoplePerPlace.MKD,
  },

  farms: {
    capitalPerWorker: estimatedBy(method.farmCapital),
    workers: by.farms.workers.of(
      { alone: 0.4246, employees: 0.182, employers: 0.02715, helping: 0.3662 },
      2025,
      { at: 'EMP_TEMP_SEX_STE_ECO_NB, BA:501, ECO_AGGREGATE_AGR, 2025' },
    ),
  },

  // Households and homes

  households: {
    income: by.households.income.of(
      {
        d1: 0.0188,
        d2: 0.0394,
        d3: 0.0546,
        d4: 0.0685,
        d5: 0.0824,
        d6: 0.0976,
        d7: 0.1143,
        d8: 0.1341,
        d9: 0.1613,
        d10: 0.2289,
      },
      2019,
      {
        at: words('PIP pip endpoint, survey SILC-C 2019, welfare_type=income; ', {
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
    inequality: by.households.inequality.of(0.3351, 2019, {
      at: 'PIP pip endpoint, survey SILC-C 2019, welfare_type=income; gini',
      note: note.gini3,
    }),
    wealth: estimatedBy(method.fillMedian),
    spend: estimatedBy(method.fillMedian),
    save: estimatedBy(method.fillMedian),
    payTaxes: estimatedBy(method.taxProgressivity),
    savingsLast: estimatedBy(method.savingsMonthsFindex),
    mortgages: estimatedBy(method.householdSplit),
    otherDebt: estimatedBy(method.householdSplit),
    shortOfMoney: estimatedBy(method.shortOfMoneyLink),
    shortOfMoneyOweHomeLoans: estimatedBy(method.shortOfMoneyLoans),
    shortOfMoneyOweOtherLoans: estimatedBy(method.shortOfMoneyLoans),
    shortOfMoneyIncome: estimatedBy(method.shortOfMoneyLoans),
    shortOfMoneySpending: estimatedBy(method.shortOfMoneyLoans),
    shortOfMoneyOwns: estimatedBy(method.shortOfMoneyLoans),
    becomesShortOfMoney: estimatedBy(method.becomesShortElsewhere),
    cannotPayAMonthOfBasics: by.households.cannotPayAMonthOfBasics.of(0.458, 2024),
    mortgagesUnpaid: estimatedBy(method.mortgageNplFromBankNpl),
    eatOutCheaply: estimatedBy(method.eatingOutCheapFill),
    rent: by.households.rent.eurostatRentsPaid.of(0.0037, 2023),
    rentByIncome: by.households.rentByIncome.of(
      { q1: 0, q2: 0.008, q3: 0.001, q4: 0.002, q5: 0.003 },
      2015,
    ),
    homes: estimatedBy(method.tenantsFilled),
    tenantsMove: estimatedBy(method.tenantsMovedFilled),
    runningRents: estimatedBy(method.rentRuleFilled),
    povertyLine: by.households.povertyLine.of(1997, 2025, {
      at: 'PIP pip endpoint, year 2025, fill_gaps, column spl: 10.814 international dollars of 2021 a day',
      note: '10.81 a day in international dollars of 2021. The newest survey is of 2019, and the World Bank carries it on to 2025. What one person lives on, after taxes and help from the state; pay is before tax, and one pay often feeds a family.',
    }),
    belowPovertyLine: by.households.belowPovertyLine.of(0.2245, 2025, {
      note: note.belowPovertyLine4,
    }),
    livesAs: by.households.livesAs.of(
      {
        alone: 0.03335,
        couple_children: 0.521,
        couple: 0.06799,
        parent_alone: 0.02194,
        wider: 0.3557,
      },
      2025,
      {
        at: words(
          'GED_TWAP_HHT_NB, BA:501, ',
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
          alone: 0.7984,
          couple_children: 0.8448,
          couple: 0.8652,
          parent_alone: 0.9174,
          wider: 0.7913,
        },
        women: {
          alone: 0.7032,
          couple_children: 0.6698,
          couple: 0.7233,
          parent_alone: 0.5991,
          wider: 0.581,
        },
      },
      2025,
      {
        at: words(
          'GED_PEPR_SEX_HHT_CHL_RT, BA:501, ',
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
    online: by.households.online.of(0.931, 2025),
    electricity: by.households.electricity.of(1, 2024),
  },

  homes: {
    tenure: by.homes.tenure.undataCensusHomes.of({ rent_market: 0.0155 }, 2021),
  },

  baskets: {
    spending: table.baskets.spending.MKD,
    byIndustry: table.baskets.byIndustry.MKD,
    incomeFrom: estimatedBy(method.fillMedian),
  },

  // Crime

  crime: {
    murders: by.crime.murders.of(1.529, 2023),
    thefts: by.crime.thefts.of(452.6, 2024),
    police: by.crime.police.of(470.7, 2017),
  },
});
