import { countryModel } from '../kit/country';
import { estimatedBy, withRest } from '../kit/estimate';
import { joined, measured, share, words } from '../kit/number';
import * as method from '../methods';
import { floatingCurrency } from '../money/currency';
import * as note from '../notes';
import * as by from '../series';
import * as from from '../sources';
import * as table from '../tables';
import { normalTaxation } from '../taxation/normal';
import { worldSupply } from '../work/supply';

export const uruguay = countryModel({
  name: 'Uruguay',
  code: 'URY',
  region: 'Americas',
  incomeLevel: 'High income',

  // Who lives there

  population: {
    size: by.population.size.of(3_384_688, 2025),
    ages: by.population.ages.of(
      { '0_14': 0.178970558, '15_64': 0.6582104466, '65_plus': 0.1628189954 },
      2025,
    ),
    yearsOfLife: by.population.yearsOfLife.of(78.287, 2024),
    middleAgeOfAdults: by.population.middleAgeOfAdults.of(46.1, 2026),
    yearsLeftAtMiddleAge: by.population.yearsLeftAtMiddleAge.of(35, 2026, {
      note: 'At the age of 46.1, if people of each age go on dying as often as now',
    }),
    deathsOfWorkingAge: estimatedBy(method.workingAgeDeathsFromAdultMortality),
    suicides: by.population.suicides.of(24.75, 2021),
    beliefs: by.population.beliefs.of({ other: 0.3, christian: 0.57, unaffiliated: 0.13 }, 2023, {
      at: 'The World Factbook, edition of January 2026, south-america/uy, People and Society: Religions',
      note: "The Factbook lists: Roman Catholic 36.5%, Protestant 5% (Evangelical (non-specific) 4.6%, Adventist 0.2%, Protestant (non-specific) 0.3%), African American Cults/Umbanda 2.8%, Jehovah's Witness 0.6%, Church of Jesus Christ 0.2%, other 1%, Believer (not belonging to the church) 1.8%, agnostic 0.3%, atheist 1.3%, none 47.3%, unspecified 3.4%<br><br>Roman Catholic 42%, Protestant 15%, other 6%, agnostic 3%, atheist 10%, unspecified 24% (2023 est.). We add up the groups it names into seven.",
    }),
    cameFrom: table.population.cameFrom.URY,
    netMigration: by.population.netMigration.of(-0.00071, 2024),
  },

  // Work and pay

  work: {
    force: by.work.force.of(1_807_430, 2025),
    employed: by.work.employed.of(1_674_783, 2025),
    unemployed: by.work.unemployed.of(0.07339, 2025),
    outForAYear: by.work.outForAYear.of(0.005121, 2025, {
      at: 'UNE_TUNE_SEX_AGE_DUR_NB_A; sex=SEX_T; DUR_AGGREGATE_MGE12 / the sum of all durations given; survey BA:348',
      note: 'Unemployed for 12 months or more, divided by all unemployed whose duration is known, national labour-force survey. The duration is unknown for 9% of them.',
    }),
    findWorkInAMonth: estimatedBy(method.jobFindingFromLongTerm),
    takePart: by.work.takePart.of(0.65041, 2025),
    forTheState: by.work.forTheState.workSurveys.of(0.154263, 2025, {
      at: 'EMP_TEMP_SEX_AGE_INS_NB_A; sex=SEX_T; survey BA:348',
    }),
    selfEmployed: by.work.selfEmployed.of(0.284406, 2025),
    informal: by.work.informal.of(0.32695, 2025, {
      at: 'EMP_NIFL_SEX_RT_A; sex=SEX_T; survey BA:348',
    }),
    informalOutsideFarms: by.work.informalOutsideFarms.of(0.31311, 2025, {
      at: 'SDG_0831_SEX_ECO_RT_A; sex=SEX_T; classif1=ECO_SECTOR_NAG; survey BA:348',
    }),
    averagePay: estimatedBy(method.averagePayFromCostRatio),
    readyForAi: by.work.readyForAi.of(0.549, 2023),
    groups: estimatedBy(method.groupSplitOwn),
    payOfGroups: estimatedBy(method.payByGroup),
    payMedian: by.work.payMedian.of(0.8245, 2024, {
      at: 'EAR_EMTM_SEX_NB_A / EAR_EMTA_SEX_NB_A; SEX_T; survey BA:16753',
    }),
    bestPaidTenthFrom: estimatedBy(method.payTopTenth),
    paySpreadWithin: estimatedBy(method.paySpreadWithin),
    payOfTenths: by.work.payOfTenths.of(
      {
        d1: 0.01429,
        d2: 0.03194,
        d3: 0.04606,
        d4: 0.05829,
        d5: 0.06991,
        d6: 0.08252,
        d7: 0.09942,
        d8: 0.1214,
        d9: 0.1605,
        d10: 0.3157,
      },
      2025,
    ),
    bornAbroad: by.work.bornAbroad.of(0.0349, 2024, {
      at: 'ILOSTAT EMP_TEMP_SEX_OCU_CBR_NB_A, 2024, survey BA:16753, OCU_ISCO08_TOTAL, CBR_BIR_FOREIGN / CBR_BIR_TOTAL',
    }),
    withoutCitizenship: estimatedBy(method.migrantsFill),
    bornAbroadByGroup: estimatedBy(method.migrantsByGroup),
    withoutCitizenshipByGroup: estimatedBy(method.migrantsFill),
    ageWithoutCitizenship: estimatedBy(method.noncitizenAge),
    lowestPay: estimatedBy(method.minimumToMiddle),
    fullTimeHours: estimatedBy(method.fullTimeHoursByBands),
    agreementsCover: by.work.agreementsCover.ilostatAgreements.of(0.947, 2018, {
      at: 'ILR_CBCT_NOC_RT_A (BA:348), 2018',
    }),
    workplaces: by.work.workplaces.iloWorkplaceSize.of(
      { large: 0.3124, middle: 0.1791, small: 0.5085 },
      2024,
      {
        at: 'EMP_TEMP_SEX_ECO_EST_NB, BA:16753, making, building, mines and power, and market services, 2024',
      },
    ),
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
    hours: withRest(table.jobs.hours.URY, estimatedBy(method.hoursOfGroup)),
    byIsco: by.jobs.byIsco.of(
      {
        '1': 47_690,
        '2': 243_037,
        '3': 145_030,
        '4': 168_426,
        '5': 365_327,
        '7': 217_594,
        '8': 125_530,
        '96': 362_148,
      },
      2025,
    ),
    informalByIsco: by.jobs.informalByIsco.of(
      {
        '1': 0.0063,
        '2': 0.0132,
        '3': 0.0306,
        '4': 0.0145,
        '5': 0.1367,
        '6': 0.171,
        '7': 0.112,
        '8': 0.0616,
        '9': 0.1974,
      },
      2025,
      {
        at: 'EES_TEES_SEX_IFL_OCU_NB_A, URY, BA:348, both sexes, informal over all, ISCO-08 major groups',
      },
    ),
    stateByIsic: table.jobs.stateByIsic.URY,
    byIsic: table.jobs.byIsic.URY,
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
    benefitReaches: by.jobLoss.benefitReaches.of(0.31, 2019, {
      note: 'ILO also has 2021 (31.4%), a pandemic year, not used',
    }),
    assistance: estimatedBy(method.assistancePoorestPeers),
    assistanceReaches: estimatedBy(method.assistanceCoverage),
    haveARight: estimatedBy(method.benefitRightAfterJobLoss),
    notice: by.jobLoss.notice.of({ y1: 0, y5: 0, y10: 0 }, 2019, {
      at: words(
        'Panel 2003-2019, EW2020, Uruguay, Notice period for redundancy dismissal, ',
        { y1: '1 year', y5: '5 years', y10: '10 years' },
        ' of tenure: 0 weeks',
      ),
    }),
    severance: by.jobLoss.severance.of({ y1: 1.2, y5: 6, y10: 7.2 }, 2019, {
      at: words(
        'Panel 2003-2019, EW2020, Uruguay, Severance pay for redundancy dismissal, ',
        {
          y1: '1 year of tenure: 5.2',
          y5: '5 years of tenure: 26',
          y10: '10 years of tenure: 31.2',
        },
        ' weeks',
      ),
    }),
    temporary: by.jobLoss.temporary.ilostatContracts.of(0.0953, 2024, {
      at: 'EES_TEES_SEX_IND_JBC_NB_A, survey BA:16753, 2024: 113.385 with an end date, 1076.14 without, thousand',
    }),
    temporaryByGroup: estimatedBy(method.temporaryByBranch),
    temporaryLasts: estimatedBy(method.fillMedian),
    shortTimeMonths: estimatedBy(method.lawNotRead),
  },

  leavingWork: {
    pensionAge: estimatedBy(method.pensionAgeFill),
    pension: estimatedBy(method.fillMedian),
    pensionReaches: by.leavingWork.pensionReaches.of(1, 2021),
    disabilityReaches: by.leavingWork.disabilityReaches.of(1, 2021),
    retireEarly: estimatedBy(method.earlyExitAgeMix),
    retireEarlyYears: estimatedBy(method.earlyExitYears),
    leaveIll: estimatedBy(method.earlyExitAgeMix),
    leaveIllYears: estimatedBy(method.earlyExitYears),
  },

  // The state

  state: {
    income: by.state.income.oecdTaxes.of(0.213015, 2025, {
      at: 'OECD Global Revenue Statistics (DF_RSGLOBAL), sector S13, 2024, 27.25% of GDP; over IMF WoRLD revenue G1 2024 (35.93% of GDP): 75.8% of the state income; times the state income of the WEO, 28.08% of GDP (2025)',
    }),
    spends: by.state.spends.imfOutlook.of(0.31498111, 2025),
    onWelfare: estimatedBy(method.fillMedian),
    onUnemployment: estimatedBy(method.unemploymentSpending),
    onHealth: by.state.onHealth.of(0.0652589464, 2023),
    onPolice: estimatedBy(method.fillMedian),
    onPrisons: estimatedBy(method.fillMedian),
    balance: by.state.balance.imfOutlook.of(-0.03413399, 2025),
    debt: by.state.debt.imfOutlook.of(0.65609416, 2025),
    debtHeldAbroad: by.state.debtHeldAbroad.wbQpsd.of(0.406325, 2026, {
      at: 'World Bank Quarterly Public Sector Debt, DP.DOD.DECX.CR.CG.CD / (DP.DOD.DECX.CR.CG.CD + DP.DOD.DECD.CR.CG.CD), central government, 2026Q2',
      note: note.publicDebtHeldAbroad2,
    }),
    interestPaid: by.state.interestPaid.worldBank.of(0.03663, 2025, {
      note: "Interest paid by the central government, 2.4% of GDP over all gross debt. Taken because it is higher than the IMF's bill after interest received (3.25% in 2025), which hides what debt costs where the state earns interest itself. What regions and towns pay is not in it",
    }),
    yearsUntilRepaid: by.state.yearsUntilRepaid.of(7.8, 2026),
    trusted: estimatedBy(method.gapMedianPeers),
    fund: by.state.fund.usIcs2025Measured.of(0, 2025),
    assetsAbroad: by.state.assetsAbroad.of(0.0003385, 2025),
    stateOwesTo: by.state.stateOwesTo.imfMfs.of(
      { abroad: 0.4063, banks: 0.05548, central_bank: 0.1103, funds: 0.3789, others: 0.04894 },
      2025,
    ),
    invests: by.state.invests.wbInvestmentByOwner.of(0.04563, 2015),
    stateOwesIn: by.state.stateOwesIn.wbPublicDebtCurrency.of(
      { other: 0.40831, own: 0.59169 },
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
    budgetRule: by.state.budgetRule.imfFiscalRulesWb.of({ unread: 1 }, 2021, {
      at: 'LU_Fiscal_Rules_Thru_2022.dta, uruguay, 2021',
      note: note.budgetRuleState5,
    }),
  },

  taxation: normalTaxation.adjusted({
    brings: by.taxation.brings.oecdTaxes.of(
      {
        other: 0.00484044,
        consumption: 0.0742797,
        income: 0.0302993,
        profit: 0.020627,
        property: 0.0163107,
        social: 0.0578056,
        trade: 0.00885193,
      },
      2025,
      {
        at: words(
          'OECD Global Revenue Statistics (DF_RSGLOBAL), sector S13, 2024, 27.25% of GDP; this kind is ',
          {
            other: '2.3%',
            consumption: '34.9%',
            income: '14.2%',
            profit: '9.7%',
            property: '7.7%',
            social: '27.1%',
            trade: '4.2%',
          },
          ' of the taxes, applied to tax_revenue',
        ),
      },
    ),
  }),

  // Money and banks

  currency: floatingCurrency({
    name: 'Uruguayan peso',
    bank: {
      target: measured(
        share(0.045),
        from.cbTargetUry.at(
          'Central bank page: "inflación objetivo de 4,5%, con una variación de ± 1,5% en torno al objetivo como rango de tolerancia"',
          2026,
          "Band 3% to 6%. Spanish page of the bank for Q1 2025. Its page for Q2 2026 (https://subsitio.bcu.gub.uy/2026T2-Ipom-TPM/) still says 4,5% but not the band. The main site fails curl's certificate check.",
        ),
      ),
    },
    seen: from.imfAr2026.at(
      'Appendix II.9, pp. 19-23: Uruguay, row "Floating", column "Inflation-targeting framework"',
      2026,
      note.monetaryRegime,
    ),
  }),

  money: {
    arrangement: by.money.arrangement.of({ floating: 1 }, 2026),
    loansFollowTheRate: estimatedBy(method.loanRateFollows),
    inflationThisYear: by.money.inflationThisYear.of(0.04044, 2026, {
      note: 'From December to December: 4.5%',
    }),
  },

  banks: {
    paysTimeSavers: by.banks.paysTimeSavers.wbDepositRate.of(0.073, 2025),
    capital: by.banks.capital.of(0.1046, 2024),
    capitalForRisk: by.banks.capitalForRisk.of(0.1768, 2020),
    badLoans: by.banks.badLoans.of(0.01522543176, 2024),
    officeLoans: estimatedBy(method.officeLoansFromBankCredit),
    officesEmpty: estimatedBy(method.officeVacancyNatural),
    countryOwesBanksAbroad: by.banks.countryOwesBanksAbroad.of(5_679_000_000, 2025, {
      at: 'WS_LBS_D_PUB, 2025-Q4, stocks, claims, loans and deposits (G), all reporting countries (5A), counterparty UY',
    }),
    loansInForeignMoney: estimatedBy(method.loansForeignMoneyFilled),
    countryOwesAbroadWithinAYear: by.banks.countryOwesAbroadWithinAYear.wbQeds.of(0.1031, 2025),
  },

  // Trade, and what is owned abroad

  abroad: {
    inWhatHouseholdsBuy: estimatedBy(method.fillMedian),
    fuel: by.abroad.fuel.of(-0.0173, 2025, {
      note: 'Exports of fuel 0.1% of GDP, imports 1.8%. Positive: the country loses when the price falls.',
    }),
    metals: by.abroad.metals.of(-0.0017, 2025, {
      note: 'Exports of ores and metals 0.1% of GDP, imports 0.2%. Positive: the country loses when the price falls.',
    }),
    food: by.abroad.food.of(0.0684, 2025, {
      note: 'Exports of food 9.2% of GDP, imports 2.4%. Positive: the country loses when the price falls.',
    }),
    visitorsSpend: by.abroad.visitorsSpend.of(0.0290691, 2025),
    travellersSpend: by.abroad.travellersSpend.of(0.0146953, 2025),
    sentHome: by.abroad.sentHome.of(0.00175732, 2025),
    sentAway: by.abroad.sentAway.of(0.00155596, 2025),
    exportsBilledIn: by.abroad.exportsBilledIn.of(
      { other: 0.05712, EUR: 0.01209, own: 0.2011, USD: 0.7297 },
      2023,
    ),
    importsBilledIn: by.abroad.importsBilledIn.of(
      { other: 0.2496, EUR: 0.03203, own: 0.2324, USD: 0.486 },
      2023,
      { note: note.importsBilledIn5 },
    ),
    soldAtWorldPrice: by.abroad.soldAtWorldPrice.of(
      { food: 0.2942, fuel: 0.0032, metals: 0.0016 },
      2025,
    ),
    boughtAtWorldPrice: by.abroad.boughtAtWorldPrice.of(
      { food: 0.0984, fuel: 0.0916, metals: 0.0093 },
      2025,
    ),
    countryOwnsAbroad: by.abroad.countryOwnsAbroad.imfIipKinds.of(
      {
        all: 0.9269,
        bonds: 0.2195,
        derivatives: 0.001746,
        direct: 0.2829,
        loans: 0.1692,
        reserves: 0.2219,
        shares: 0.0316,
      },
      2025,
    ),
    countryOwesAbroad: by.abroad.countryOwesAbroad.of(
      {
        all: 1.139,
        bonds: 0.2414,
        derivatives: 0.00009959,
        direct: 0.6644,
        loans: 0.2276,
        shares: 0.005413,
      },
      2025,
    ),
    earns: by.abroad.earns.of(
      {
        all: 0.02781,
        bonds: 0.007098,
        direct: 0.009358,
        loans: 0.004615,
        reserves: 0.006646,
        shares: 0.00009486,
      },
      2025,
    ),
    pays: by.abroad.pays.of(
      { all: 0.08583, bonds: 0.01191, direct: 0.06762, loans: 0.006157, shares: 0.0001371 },
      2025,
    ),
    rateOfOtherBanks: estimatedBy(method.policyRateAbroad),
    countryOwnsAbroadIn: estimatedBy(method.currencySharesFilled),
    countryOwesAbroadIn: estimatedBy(method.currencySharesFilled),
    agreements: joined(
      by.abroad.agreements.wtoRta.of(
        {
          efta_mercosur: 2026,
          laia: 1981,
          mercosur_egypt: 2017,
          mercosur_india: 2009,
          mercosur_israel: 2009,
          mercosur_sacu: 2016,
          mercosur: 1991,
          mexico_uruguay: 2004,
          ptn: 1973,
        },
        2026,
        {
          at: words(
            'Export of all agreements, sheet 1, RTA ID ',
            {
              efta_mercosur: '1022,',
              laia: '135,',
              mercosur_egypt: '722,',
              mercosur_india: '520,',
              mercosur_israel: '521,',
              mercosur_sacu: '752,',
              mercosur: '130,',
              mexico_uruguay: '651,',
              ptn: '147,',
            },
            ' columns Current signatories, Type and Entry into Force',
          ),
          note: {
            efta_mercosur: 'EFTA - MERCOSUR: free trade in goods.',
            laia: 'Latin American Integration Association (LAIA): lower customs on some goods.',
            mercosur_egypt: 'MERCOSUR - Egypt: free trade in goods.',
            mercosur_india: 'MERCOSUR - India: lower customs on some goods.',
            mercosur_israel: 'MERCOSUR - Israel: free trade in goods.',
            mercosur_sacu: 'MERCOSUR - SACU: lower customs on some goods.',
            mercosur: 'Southern Common Market (MERCOSUR): a customs union.',
            mexico_uruguay: 'Mexico - Uruguay: free trade in goods.',
            ptn: 'Protocol on Trade Negotiations (PTN): lower customs on some goods.',
          },
        },
      ),
      by.abroad.agreements.ecMercosurInterim.of({ eu_mercosur: 2026 }, 2026),
    ),
  },

  links: {
    sellsTo: table.links.sellsTo.URY,
    holdsStateBondsOf: by.links.holdsStateBondsOf.usTicHolders.of({ USA: 18_990_000_000 }, 2025, {
      at: 'US Treasury TIC, table 3, column for_treas_pos, Uruguay, 2025-12: 18993 million dollars',
    }),
    holdsBondsOf: table.links.holdsBondsOf.URY,
    holdsSharesOf: joined(
      by.links.holdsSharesOf.imfHoldings.of({ other: 93_960_000 }, 2024, {
        at: 'Sum of 219 smaller pairs of the same source',
        note: 'All partners each below 0.1% of the GDP of URY, 219 of them, added up.',
      }),
      by.links.holdsSharesOf.imfHoldingsMeasured.of(
        {
          BMU: 97_800_000,
          BRA: 180_200_000,
          CYM: 132_400_000,
          GBR: 153_800_000,
          IRL: 341_200_000,
          LUX: 862_000_000,
          USA: 387_300_000,
        },
        2024,
        {
          note: words('Shares of companies and funds of ', {
            BMU: 'BMU held by residents of URY as portfolio (stakes under 10%), end of 2024. Many of the companies and funds of BMU only pass the money on to other countries.',
            BRA: 'BRA held by residents of URY as portfolio (stakes under 10%), end of 2024.',
            CYM: 'CYM held by residents of URY as portfolio (stakes under 10%), end of 2024. Many of the companies and funds of CYM only pass the money on to other countries.',
            GBR: 'GBR held by residents of URY as portfolio (stakes under 10%), end of 2024.',
            IRL: 'IRL held by residents of URY as portfolio (stakes under 10%), end of 2024. Many of the companies and funds of IRL only pass the money on to other countries.',
            LUX: 'LUX held by residents of URY as portfolio (stakes under 10%), end of 2024. Many of the companies and funds of LUX only pass the money on to other countries.',
            USA: 'USA held by residents of URY as portfolio (stakes under 10%), end of 2024.',
          }),
        },
      ),
    ),
    ownsCompaniesIn: table.links.ownsCompaniesIn.URY,
  },

  // What the country makes

  economy: {
    gdp: by.economy.gdp.worldBank.of(85_346_772_170, 2025),
    gdpAtHomePrices: by.economy.gdpAtHomePrices.of(129_683_935_300, 2025),
    growth: by.economy.growth.of(0.01784711171, 2025),
    usualGrowth: by.economy.usualGrowth.of(0.022, 2031, {
      note: 'Middle of the last three years of the forecast: 2.2, 2.2, 2.2%',
    }),
    usualRiseOfPrices: by.economy.usualRiseOfPrices.of(0.04997, 2031, {
      note: 'Middle of the last three years of the forecast: 4.9, 5.0, 5.1%',
    }),
    inflation: by.economy.inflation.of(0.04650327204, 2025),
    inflationExpected: by.economy.inflationExpected.of(0.0442388, 2031, {
      note: 'Yearly projections: 2026 4.0%, 2027 4.5%, 2028 4.5%, 2029 4.5%, 2030 4.5%, 2031 4.5%',
    }),
    inflationByYear: joined(
      by.economy.inflationByYear.of({ '2026': 0.040441 }, 2026, {
        note: note.inflationExpectedByYear,
      }),
      by.economy.inflationByYear.of({ '2027': 0.045 }, 2027),
      by.economy.inflationByYear.of({ '2028': 0.045 }, 2028),
      by.economy.inflationByYear.of({ '2029': 0.045 }, 2029),
      by.economy.inflationByYear.of({ '2030': 0.045 }, 2030),
      by.economy.inflationByYear.of({ '2031': 0.045 }, 2031),
    ),
    householdsBuy: by.economy.householdsBuy.unSnaMainAggregates.of(0.621787, 2024, {
      note: 'All five parts from the same table and year. Investment is gross fixed capital formation; the parts leave out changes in inventories, so they add up to 100.6% of GDP. The UN fills years a country has not reported with its own estimates; the table does not say which.',
    }),
    investment: by.economy.investment.unSnaMainAggregates.of(0.16238, 2024, {
      note: 'All five parts from the same table and year. Investment is gross fixed capital formation; the parts leave out changes in inventories, so they add up to 100.6% of GDP. The UN fills years a country has not reported with its own estimates; the table does not say which.',
    }),
    stateBuys: by.economy.stateBuys.unSnaMainAggregates.of(0.17168, 2024, {
      note: 'All five parts from the same table and year. Investment is gross fixed capital formation; the parts leave out changes in inventories, so they add up to 100.6% of GDP. The UN fills years a country has not reported with its own estimates; the table does not say which.',
    }),
    exports: by.economy.exports.unSnaMainAggregates.of(0.287608, 2024, {
      note: 'All five parts from the same table and year. Investment is gross fixed capital formation; the parts leave out changes in inventories, so they add up to 100.6% of GDP. The UN fills years a country has not reported with its own estimates; the table does not say which.',
    }),
    imports: by.economy.imports.unSnaMainAggregates.of(0.237042, 2024, {
      note: 'All five parts from the same table and year. Investment is gross fixed capital formation; the parts leave out changes in inventories, so they add up to 100.6% of GDP. The UN fills years a country has not reported with its own estimates; the table does not say which.',
    }),
    goesToWorkers: by.economy.goesToWorkers.of(0.56263, 2025, { note: note.labourShare }),
    capitalPerGdp: by.economy.capitalPerGdp.of(4.2174, 2023),
    wearOfCapital: by.economy.wearOfCapital.of(0.0364, 2023),
    wearsOutWithoutHomes: estimatedBy(method.wearWithoutHomes),
    homes: estimatedBy(method.banksFill),
    wearOfHomes: estimatedBy(method.banksFill),
    resourceRents: by.economy.resourceRents.of(0.0193, 2021),
    slumpsLast: estimatedBy(method.slumpMonths),
    miningIsFuel: estimatedBy(method.miningFuelShareRents),
    miningIsTheStates: estimatedBy(method.miningStateShareFill),
  },

  industries: {
    valueAdded: withRest(
      by.industries.valueAdded.undataAccounts.of(
        {
          agri: 0.0638,
          mining: 0.0032285,
          utilities: 0.024226,
          construction: 0.044025,
          info_comms: 0.036784,
          real_estate: 0.096402,
          admin_support: 0.026047,
          public_admin: 0.049698,
          education: 0.044363,
        },
        2024,
      ),
      estimatedBy(method.foodFactories, method.sectorAccounts),
    ),
    paysEmployees: estimatedBy(method.fillMedian),
    workForThemselves: table.industries.workForThemselves.URY,
    workers: estimatedBy(method.sectorSplitOwn),
    soldToHouseholds: estimatedBy(method.fillMedian),
    soldAbroad: estimatedBy(method.fillMedian),
    groups: estimatedBy(method.groupBySector),
    buildsFor: estimatedBy(method.constructionShareFill),
    capital: estimatedBy(method.capitalFill),
    /** Nobody publishes what its industries buy from each other, so it has the table of the world. */
    buysFrom: worldSupply,
  },

  companies: {
    debt: estimatedBy(method.companyDebtFill),
    bankLoans: estimatedBy(method.bankLoansCompaniesCredit),
    loanRate: by.companies.loanRate.wbLendingRate.of(0.1006, 2025),
    cash: estimatedBy(method.banksFill),
    profitsOwnedAbroad: by.companies.profitsOwnedAbroad.of(0.2011, 2023, {
      at: 'IMF BOP, debit: D_F5_D4S (direct investment income on equity, with reinvested earnings) + P_F5_D4S (portfolio equity income), 2021, 2022, 2023, 0.088 of GDP (World Bank NY.GDP.MKTP.CD); over GDP times one minus the labour share (0.4374 of GDP)',
    }),
    profitsFromAbroad: by.companies.profitsFromAbroad.of(0.0074, 2023),
    machinesFromAbroad: estimatedBy(method.machineImportFill),
    pricePerProfit: estimatedBy(method.fillMedian),
    safeReturn: estimatedBy(method.safeReturn),
    ownersAskForRisk: by.companies.ownersAskForRisk.of(0.063, 2026),
    lendersAskForRisk: estimatedBy(method.lendersAskRisk),
    lostToCrime: estimatedBy(method.gapMedianPeers),
    theftInsured: estimatedBy(method.gapMedianPeers),
    capital: estimatedBy(method.capitalFill),
    borrowed: estimatedBy(method.fillMedian),
    profitTax: by.companies.profitTax.of(0.25, 2026),
    newCapitalTax: by.companies.newCapitalTax.of(0.26607, 2025),
    employersCloseBySize: estimatedBy(method.largeClosingElsewhere),
    staffInClosingBySize: estimatedBy(method.largeClosingElsewhere),
  },

  farms: {
    capitalPerWorker: estimatedBy(method.farmCapital),
    workers: by.farms.workers.of(
      { alone: 0.2985, employees: 0.5937, employers: 0.07376, helping: 0.03404 },
      2025,
      {
        at: 'EMP_TEMP_SEX_STE_ECO_NB, BA:348, ECO_AGGREGATE_AGR, 2025',
        note: '4% had no clear status and are spread like the rest',
      },
    ),
  },

  // Households and homes

  households: {
    income: by.households.income.of(
      {
        d1: 0.0216,
        d2: 0.0354,
        d3: 0.0468,
        d4: 0.058,
        d5: 0.07,
        d6: 0.0833,
        d7: 0.1002,
        d8: 0.1236,
        d9: 0.1611,
        d10: 0.2998,
      },
      2024,
      {
        at: words('PIP pip endpoint, survey ECH 2024, welfare_type=income; ', {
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
    inequality: by.households.inequality.of(0.3998, 2024, {
      at: 'PIP pip endpoint, survey ECH 2024, welfare_type=income; gini',
      note: note.gini3,
    }),
    wealth: estimatedBy(method.fillMedian),
    spend: estimatedBy(method.fillMedian),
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
    povertyLine: by.households.povertyLine.of(4741, 2025, {
      at: 'PIP pip endpoint, year 2025, fill_gaps, column spl: 15.075 international dollars of 2021 a day',
      note: '15.07 a day in international dollars of 2021. The newest survey is of 2024, and the World Bank carries it on to 2025. What one person lives on, after taxes and help from the state; pay is before tax, and one pay often feeds a family.',
    }),
    belowPovertyLine: by.households.belowPovertyLine.of(0.2044, 2025, {
      note: note.belowPovertyLine9,
    }),
    livesAs: by.households.livesAs.of(
      {
        alone: 0.06554,
        couple_children: 0.5338,
        couple: 0.1199,
        parent_alone: 0.08593,
        wider: 0.1949,
      },
      2024,
      {
        at: words(
          'GED_TWAP_HHT_NB, BA:16753, ',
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
          alone: 0.9355,
          couple_children: 0.9537,
          couple: 0.9422,
          parent_alone: 0.9184,
          wider: 0.8451,
        },
        women: {
          alone: 0.9096,
          couple_children: 0.7614,
          couple: 0.8325,
          parent_alone: 0.8678,
          wider: 0.7054,
        },
      },
      2024,
      {
        at: words(
          'GED_PEPR_SEX_HHT_CHL_RT, BA:16753, ',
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
    online: by.households.online.of(0.9199, 2024),
    electricity: by.households.electricity.of(1, 2024),
  },

  homes: {
    tenure: by.homes.tenure.undataCensusHomes.of({ rent_market: 0.2075 }, 2011),
    taxOfGdp: estimatedBy(method.homeTaxGdp),
  },

  baskets: {
    spending: estimatedBy(method.spendingShareFill),
    byIndustry: estimatedBy(method.spendingRatioFill),
    incomeFrom: estimatedBy(method.fillMedian),
  },

  // Crime

  crime: {
    murders: by.crime.murders.of(11.245, 2023),
    thefts: estimatedBy(method.gapMedianPeers),
  },
});
