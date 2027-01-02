import { countryModel } from '../kit/country';
import { estimatedBy, withRest } from '../kit/estimate';
import { joined, words } from '../kit/number';
import * as method from '../methods';
import { floatingCurrency } from '../money/currency';
import * as note from '../notes';
import * as by from '../series';
import * as from from '../sources';
import * as table from '../tables';
import { normalTaxation } from '../taxation/normal';
import { worldSupply } from '../work/supply';

export const peru = countryModel({
  name: 'Peru',
  code: 'PER',
  region: 'Americas',
  incomeLevel: 'Upper-middle income',

  // Who lives there

  population: {
    size: by.population.size.of(34_576_665, 2025),
    ages: by.population.ages.of(
      { '0_14': 0.2361406746, '15_64': 0.6691937178, '65_plus': 0.09466560757 },
      2025,
    ),
    births: by.population.births.of(0.015751, 2024),
    boysPerGirl: by.population.boysPerGirl.of(1.041, 2024),
    girlsLostInFirstYear: by.population.girlsLostInFirstYear.of(0.0098, 2024),
    boysLostInFirstYear: by.population.boysLostInFirstYear.of(0.012, 2024),
    yearsOfLife: by.population.yearsOfLife.of(77.941, 2024),
    middleAgeOfAdults: by.population.middleAgeOfAdults.of(40.8, 2026),
    yearsLeftAtMiddleAge: by.population.yearsLeftAtMiddleAge.of(40.2, 2026, {
      note: 'At the age of 40.8, if people of each age go on dying as often as now',
    }),
    deathsOfWorkingAge: estimatedBy(method.workingAgeDeathsFromAdultMortality),
    suicides: by.population.suicides.of(1.54, 2021),
    beliefs: by.population.beliefs.of(
      { other: 0.032, christian: 0.917, unaffiliated: 0.051 },
      2017,
      {
        at: 'The World Factbook, edition of January 2026, south-america/pe, People and Society: Religions',
        note: 'The Factbook lists: Catholic 76%, Evangelical Christian 15.7%, no religion 5.1%, other religions 3.2% (2017 est.). We add up the groups it names into seven.',
      },
    ),
    cameFrom: table.population.cameFrom.PER,
    netMigration: by.population.netMigration.of(0.00247, 2024),
  },

  // Work and pay

  work: {
    force: by.work.force.of(19_091_096, 2025),
    employed: by.work.employed.of(18_266_552, 2025),
    unemployed: by.work.unemployed.of(0.04319, 2025),
    outForAYear: by.work.outForAYear.of(0.003815, 2021, {
      at: 'UNE_TUNE_SEX_AGE_DUR_NB_A; sex=SEX_T; DUR_AGGREGATE_MGE12 / the sum of all durations given; survey BX:375',
      note: 'Unemployed for 12 months or more, divided by all unemployed whose duration is known, national labour-force survey. The duration is unknown for 5% of them. The newer surveys of 2022 to 2025 were passed over. In the newest, the number for 12 months or more is missing.',
    }),
    findWorkInAMonth: estimatedBy(method.jobFindingFromLongTerm),
    takePart: by.work.takePart.of(0.72283, 2025),
    forTheState: by.work.forTheState.workSurveys.of(0.091102, 2025, {
      at: 'EMP_TEMP_SEX_AGE_INS_NB_A; sex=SEX_T; survey BA:16208',
    }),
    selfEmployed: by.work.selfEmployed.of(0.504545, 2025),
    informal: by.work.informal.of(0.70463, 2025, {
      at: 'EMP_NIFL_SEX_RT_A; sex=SEX_T; survey BA:16208',
    }),
    informalOutsideFarms: by.work.informalOutsideFarms.of(0.63403, 2025, {
      at: 'SDG_0831_SEX_ECO_RT_A; sex=SEX_T; classif1=ECO_SECTOR_NAG; survey BA:16208',
    }),
    averagePay: by.work.averagePay.of(6755.184, 2025, {
      at: 'EAR_EMTA_SEX_ECO_CUR_NB_A; ECO_SECTOR_TOTAL; CUR_TYPE_USD; survey BA:16208 (monthly average of employees times 12)',
    }),
    readyForAi: by.work.readyForAi.of(0.491, 2023),
    groups: estimatedBy(method.groupSplitOwn),
    payOfGroups: estimatedBy(method.payByGroup),
    payMedian: by.work.payMedian.of(0.757, 2025, {
      at: 'EAR_EMTM_SEX_NB_A / EAR_EMTA_SEX_NB_A; SEX_T; survey BA:16208',
    }),
    bestPaidTenthFrom: estimatedBy(method.payTopTenth),
    paySpreadWithin: estimatedBy(method.paySpreadWithin),
    payOfTenths: by.work.payOfTenths.of(
      {
        d1: 0.00358,
        d2: 0.01037,
        d3: 0.02116,
        d4: 0.03543,
        d5: 0.05399,
        d6: 0.08017,
        d7: 0.1045,
        d8: 0.1354,
        d9: 0.1874,
        d10: 0.3681,
      },
      2025,
    ),
    bornAbroad: by.work.bornAbroad.of(0.0061, 2017, {
      at: 'ILOSTAT EMP_TEMP_SEX_OCU_CBR_NB_A, 2017, survey AA:1531, by skill level (OCU_SKILL_*), OCU_SKILL_TOTAL, CBR_BIR_FOREIGN / CBR_BIR_TOTAL',
    }),
    withoutCitizenship: estimatedBy(method.migrantsFill),
    bornAbroadByGroup: estimatedBy(method.migrantsByGroup),
    withoutCitizenshipByGroup: estimatedBy(method.migrantsFill),
    ageWithoutCitizenship: estimatedBy(method.noncitizenAge),
    lowestPay: estimatedBy(method.minimumToMiddle),
    fullTimeHours: estimatedBy(method.fullTimeHoursByBands),
    agreementsCover: by.work.agreementsCover.ilostatAgreements.of(0.026, 2020, {
      at: 'ILR_CBCT_NOC_RT_A (FX:379), 2020',
    }),
    workplaces: by.work.workplaces.iloWorkplaceSize.of(
      { large: 0.159, middle: 0.101, small: 0.74 },
      2025,
      {
        at: 'EMP_TEMP_SEX_ECO_EST_NB, BA:16208, making, building, mines and power, and market services, 2025',
      },
    ),
    payWhereTheyCameFrom: estimatedBy(method.migrantsHome),
    workWhereTheyCameFrom: estimatedBy(method.migrantsHome),
    yearsInTheJob: estimatedBy(method.fillMedian),
  },

  jobs: {
    workers: withRest(
      joined(
        by.jobs.workers.of({ doctors: 0.003128 }, 2023),
        by.jobs.workers.of({ primary_teach: 0.015787 }, 2024, {
          at: 'SE.PRM.TCHR 2024 + SE.PRE.TCHR 2019 Teachers in primary and pre-primary education (number, World Bank WDI from UNESCO)',
          note: 'The newest count of each, from two different years: 199,824 primary teachers in 2024 and 88,545 pre-primary teachers in 2019, divided by all workers. The year of this record is the newer one. Teaching assistants and private-school teachers are counted differently between countries.',
        }),
      ),
      estimatedBy(method.occupationSplitOwn, method.detailPublishedNurses, method.detailSplitUs),
    ),
    pay: estimatedBy(method.payByOccupationUsSpread, method.healthPayRelation),
    hours: withRest(table.jobs.hours.PER, estimatedBy(method.hoursOfGroup)),
    byIsco: by.jobs.byIsco.of(
      {
        '1': 123_263,
        '2': 1_611_770,
        '3': 1_323_648,
        '4': 1_046_594,
        '5': 3_253_754,
        '7': 1_711_098,
        '8': 1_503_722,
        '96': 7_692_703,
      },
      2025,
    ),
    informalByIsco: by.jobs.informalByIsco.of(
      {
        '1': 0.0613,
        '2': 0.1621,
        '3': 0.3287,
        '4': 0.2877,
        '5': 0.6446,
        '6': 0.8569,
        '7': 0.7145,
        '8': 0.4659,
        '9': 0.7779,
      },
      2025,
      {
        at: 'EES_TEES_SEX_IFL_OCU_NB_A, PER, BA:16208, both sexes, informal over all, ISCO-08 major groups',
      },
    ),
    stateByIsic: table.jobs.stateByIsic.PER,
    byIsic: table.jobs.byIsic.PER,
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
    benefitReaches: by.jobLoss.benefitReaches.of(0, 2024),
    assistance: estimatedBy(method.assistancePoorestPeers),
    assistanceReaches: estimatedBy(method.assistanceCoverage),
    haveARight: estimatedBy(method.benefitRightAfterJobLoss),
    notice: by.jobLoss.notice.of({ y1: 0, y5: 0, y10: 0 }, 2019, {
      at: words(
        'Panel 2003-2019, EW2020, Peru, Notice period for redundancy dismissal, ',
        { y1: '1 year', y5: '5 years', y10: '10 years' },
        ' of tenure: 0 weeks',
      ),
    }),
    severance: by.jobLoss.severance.of({ y1: 0.659, y5: 3.297, y10: 3.956 }, 2019, {
      at: words(
        'Panel 2003-2019, EW2020, Peru, Severance pay for redundancy dismissal, ',
        {
          y1: '1 year of tenure: 2.86',
          y5: '5 years of tenure: 14.29',
          y10: '10 years of tenure: 17.14',
        },
        ' weeks',
      ),
    }),
    temporary: by.jobLoss.temporary.oecdTemporary.of(0.7883, 2024),
    temporaryByGroup: estimatedBy(method.temporaryByBranch),
    temporaryLasts: estimatedBy(method.fillMedian),
    shortTimeMonths: estimatedBy(method.lawNotRead),
  },

  leavingWork: {
    pensionAge: estimatedBy(method.pensionAgeFill),
    pension: estimatedBy(method.fillMedian),
    pensionReaches: by.leavingWork.pensionReaches.of(0.537, 2024),
    disabilityReaches: by.leavingWork.disabilityReaches.of(0.206, 2024),
    retireEarly: estimatedBy(method.earlyExitAgeMix),
    retireEarlyYears: estimatedBy(method.earlyExitYears),
    leaveIll: estimatedBy(method.earlyExitAgeMix),
    leaveIllYears: estimatedBy(method.earlyExitYears),
  },

  // The state

  state: {
    income: by.state.income.oecdTaxes.of(0.165557, 2025, {
      at: 'OECD Global Revenue Statistics (DF_RSGLOBAL), sector S13, 2024, 16.26% of GDP; over IMF WoRLD revenue G1 2024 (18.68% of GDP): 87.1% of the state income; times the state income of the WEO, 19.01% of GDP (2025)',
    }),
    spends: by.state.spends.imfOutlook.of(0.21367358, 2025),
    onWelfare: estimatedBy(method.fillMedian),
    onUnemployment: estimatedBy(method.unemploymentSpending),
    onHealth: by.state.onHealth.of(0.0358431911, 2023),
    onPolice: estimatedBy(method.fillMedian),
    onPrisons: estimatedBy(method.fillMedian),
    balance: by.state.balance.imfOutlook.of(-0.02354237, 2025),
    debt: by.state.debt.imfOutlook.of(0.30144923, 2025),
    debtHeldAbroad: by.state.debtHeldAbroad.wbQpsd.of(0.409743, 2026),
    interestPaid: by.state.interestPaid.imfOutlook.of(0.044849, 2025, {
      note: "Interest bill 1.4% of GDP over gross debt, general government, after the interest the state receives. The World Bank's interest payments of the central government give less (3.85% in 2021)",
    }),
    yearsUntilRepaid: by.state.yearsUntilRepaid.of(12.6, 2026),
    trusted: estimatedBy(method.gapMedianPeers),
    fund: by.state.fund.usIcs2025.of(0.01084, 2024, {
      at: 'section 6, Sovereign Wealth Funds, PER: "partially recovered to $3.2 billion as of June 2024"',
      note: 'Fiscal Stabilization Fund. As the US State Department reports it.',
    }),
    assetsAbroad: by.state.assetsAbroad.of(0.01244, 2025, {
      note: 'End of 2025. loans and deposits 0.0, bonds 0.1, shares 4.2 billion dollars. A fund that the country counts outside the state is not in it, nor are the reserves of the central bank.',
    }),
    stateOwesTo: by.state.stateOwesTo.imfMfs.of(
      { abroad: 0.4097, banks: 0.1396, central_bank: 0.04265, funds: 0, others: 0.408 },
      2024,
      {
        note: {
          abroad: 'The record public_debt_held_abroad, 2026.',
          funds:
            'Insurers, pension and investment funds do not report to the IMF here. They are among the others.',
          others: 'What is left of the debt. Insurers, pension and investment funds are in it.',
          rest: '',
        },
      },
    ),
    invests: estimatedBy(method.fillMedian),
    stateOwesIn: by.state.stateOwesIn.wbPublicDebtCurrency.of(
      { other: 0.41096, own: 0.58904 },
      2026,
    ),
    budgetRule: by.state.budgetRule.imfFiscalRulesWb.of({ unread: 1 }, 2021, {
      at: 'LU_Fiscal_Rules_Thru_2022.dta, peru, 2021',
      note: note.budgetRuleState5,
    }),
  },

  taxation: normalTaxation.adjusted({
    brings: by.taxation.brings.oecdTaxes.of(
      {
        other: 0.00779925,
        consumption: 0.0737212,
        income: 0.0180349,
        profit: 0.0382161,
        property: 0.00882551,
        social: 0.0186081,
        trade: 0.000351494,
      },
      2025,
      {
        at: words(
          'OECD Global Revenue Statistics (DF_RSGLOBAL), sector S13, 2024, 16.26% of GDP; this kind is ',
          {
            other: '4.7%',
            consumption: '44.5%',
            income: '10.9%',
            profit: '23.1%',
            property: '5.3%',
            social: '11.2%',
            trade: '0.2%',
          },
          ' of the taxes, applied to tax_revenue',
        ),
        note: {
          other:
            'Income tax without a known payer: 3.67 billion PEN in 2024 for the whole state, published by the OECD under heading 1300. That is 2.04% of all taxes, by our calculation. Nobody says whether people or companies paid it, so it stays here',
          rest: '',
        },
      },
    ),
  }),

  // Money and banks

  currency: floatingCurrency({
    name: 'Peruvian sol',
    bank: {
      rate: by.currency.rate.policyRates.of(0.045, 2026, {
        at: 'BIS WS_CBPOL, monthly, end of period, 2026-11, PE Peru',
      }),
    },
    seen: from.imfAr2026.at(
      'Appendix II.9, pp. 19-23: Peru, row "Floating", column "Inflation-targeting framework"',
      2026,
      note.monetaryRegime,
    ),
  }),

  money: {
    arrangement: by.money.arrangement.of({ floating: 1 }, 2026),
    loansFollowTheRate: estimatedBy(method.loanRateFollows),
    inflationThisYear: by.money.inflationThisYear.of(0.03832, 2026, {
      note: note.inflationThisYear7,
    }),
    aim: by.money.aim.bisPaper73.of({ calm: 1 }, 2013, {
      at: '“The main purpose of foreign exchange intervention in Peru is to reduce the volatility of the exchange rate and to accumulate international reserves”',
      note: 'Written in 2013 for the Bank for International Settlements, page 246. The bank may see it in another way today. Many loans there are in dollars',
    }),
  },

  banks: {
    capital: by.banks.capital.of(0.1169, 2024),
    capitalForRisk: by.banks.capitalForRisk.of(0.1559, 2020),
    badLoans: by.banks.badLoans.of(0.03990272411, 2024, { at: 'FB.AST.NPER.ZS' }),
    officeLoans: estimatedBy(method.officeLoansFromBankCredit),
    officesEmpty: estimatedBy(method.officeVacancyNatural),
    countryOwesBanksAbroad: by.banks.countryOwesBanksAbroad.of(29_980_000_000, 2025, {
      at: 'WS_LBS_D_PUB, 2025-Q4, stocks, claims, loans and deposits (G), all reporting countries (5A), counterparty PE',
    }),
    loansInForeignMoney: estimatedBy(method.loansForeignMoneyFilled),
    countryOwesAbroadWithinAYear: by.banks.countryOwesAbroadWithinAYear.wbQeds.of(0.0255, 2025),
  },

  // Trade, and what is owned abroad

  abroad: {
    inWhatHouseholdsBuy: by.abroad.inWhatHouseholdsBuy.oecdTiva2026.of(0.2659, 2022),
    fuel: by.abroad.fuel.of(-0.0135, 2025, {
      note: 'Exports of fuel 1.1% of GDP, imports 2.4%. Positive: the country loses when the price falls.',
    }),
    metals: by.abroad.metals.of(0.1125, 2025, {
      note: 'Exports of ores and metals 11.8% of GDP, imports 0.5%. Positive: the country loses when the price falls.',
    }),
    food: by.abroad.food.of(0.0309, 2025, {
      note: 'Exports of food 5.2% of GDP, imports 2.1%. Positive: the country loses when the price falls.',
    }),
    visitorsSpend: by.abroad.visitorsSpend.of(0.0118365, 2025),
    travellersSpend: by.abroad.travellersSpend.of(0.0117161, 2025),
    sentHome: by.abroad.sentHome.of(0.0158258, 2025),
    sentAway: by.abroad.sentAway.of(0.00101875, 2025),
    exportsBilledIn: by.abroad.exportsBilledIn.of(
      { other: 0.01437, EUR: 0.0109, own: 0.0008419, USD: 0.9739 },
      2023,
    ),
    importsBilledIn: by.abroad.importsBilledIn.of(
      { other: 0.01224, EUR: 0.04539, own: 0.02735, USD: 0.915 },
      2023,
    ),
    soldAtWorldPrice: by.abroad.soldAtWorldPrice.of(
      { food: 0.1793, fuel: 0.0488, metals: 0.4243 },
      2025,
    ),
    boughtAtWorldPrice: by.abroad.boughtAtWorldPrice.of(
      { food: 0.0986, fuel: 0.1299, metals: 0.0191 },
      2025,
    ),
    countryOwnsAbroad: by.abroad.countryOwnsAbroad.imfIipKinds.of(
      {
        all: 0.598,
        bonds: 0.05777,
        derivatives: 0,
        direct: 0.06318,
        loans: 0.1268,
        reserves: 0.264,
        shares: 0.08627,
      },
      2025,
    ),
    countryOwesAbroad: by.abroad.countryOwesAbroad.of(
      {
        all: 0.8645,
        bonds: 0.2305,
        derivatives: 0.0001383,
        direct: 0.4629,
        loans: 0.1136,
        shares: 0.05734,
      },
      2025,
    ),
    earns: by.abroad.earns.of(
      {
        all: 0.0191,
        bonds: 0.002458,
        direct: 0.002154,
        loans: 0.001743,
        reserves: 0.01008,
        shares: 0.002664,
      },
      2025,
    ),
    pays: by.abroad.pays.of(
      { all: 0.08666, bonds: 0.01107, direct: 0.06804, loans: 0.006582, shares: 0.0009662 },
      2025,
    ),
    rateOfOtherBanks: estimatedBy(method.policyRateAbroad),
    sellsMachines: estimatedBy(method.machineExportSplit),
    stateDebtAbroadIn: by.abroad.stateDebtAbroadIn.of(
      { other: 0.00812, EUR: 0.1079, USD: 0.884 },
      2025,
    ),
    countryOwnsAbroadIn: estimatedBy(method.currencySharesFilled),
    countryOwesAbroadIn: estimatedBy(method.currencySharesFilled),
    agreements: joined(
      by.abroad.agreements.nzTradeAgreements.of({ cptpp: 2021 }, 2026),
      by.abroad.agreements.ecTradeAgreements.of({ eu_colombia_ecuador_and_peru: 2013 }, 2026, {
        at: 'Table "Agreements in place"; policy.trade.ec.europa.eu/eu-trade-relationships-country-and-region/countries-and-regions/andean-community_en, "with Colombia since 1 August 2013"; policy.trade.ec.europa.eu/eu-trade-relationships-country-and-region/countries-and-regions/andean-community_en, "has been provisionally applied since 1 January 2017"; policy.trade.ec.europa.eu/eu-trade-relationships-country-and-region/countries-and-regions/andean-community_en, "with Peru since 1 March 2013"',
        note: 'EU - Colombia, Ecuador and Peru: free trade in goods. The first pair applied from March 2013. For each partner use the later of the two dates. Peru joined on 1 March 2013, Colombia on 1 August 2013 and Ecuador on 1 January 2017.',
      }),
      by.abroad.agreements.ukPreferentialTariffs.of({ uk_colombia_ecuador_and_peru: 2021 }, 2026, {
        note: 'United Kingdom - Colombia, Ecuador and Peru: free trade in goods. Lower customs that began on 1 January 2021 are in the law since the evening before.',
      }),
      by.abroad.agreements.usaCustomsAgreements.of({ usa_peru: 2009 }, 2026, {
        at: 'www.cbp.gov/trade/free-trade-agreements/peru, "went into effect on February 1, 2009"',
      }),
    ),
  },

  links: {
    sellsTo: table.links.sellsTo.PER,
    holdsStateBondsOf: by.links.holdsStateBondsOf.usTicHolders.of({ USA: 45_120_000_000 }, 2025, {
      at: 'US Treasury TIC, table 3, column for_treas_pos, Peru, 2025-12: 45115 million dollars',
    }),
    ownsCompaniesIn: joined(
      by.links.ownsCompaniesIn.imfDip.of({ other: 1_111_000_000 }, 2025, {
        at: 'IMF DIP, reported by partners, INWD_D_NETLA_FALL_ALL, counterpart PER, sum of 70 small pairs',
        note: 'All pairs come to 4.5 billion dollars, and the total of direct investment abroad in the record by kind to 21.2 billion dollars (2025), a difference of -16.6 billion dollars. Two things make that total larger: it leaves in the loans that companies abroad gave to their owners here, which this table takes off, and some countries value companies there at market prices and here by the books, as the USA does.',
      }),
      by.links.ownsCompaniesIn.imfDipMeasured.of(
        {
          ARG: 384_300_000,
          BOL: 1_049_000_000,
          CHL: -1663000000,
          ESP: 561_700_000,
          GTM: 344_100_000,
          NLD: 1_680_000_000,
          PAN: 398_800_000,
          URY: -833400000,
        },
        2025,
        {
          note: words('PER does not report, so this is what ', {
            ARG: 'ARG reports.',
            BOL: 'BOL reports.',
            CHL: 'CHL reports. Below zero: the companies there lent more to their owners than the stake is worth.',
            ESP: 'ESP reports.',
            GTM: 'GTM reports.',
            NLD: 'NLD reports. Many companies there only pass the money on to other countries.',
            PAN: 'PAN reports. Many companies there only pass the money on to other countries.',
            URY: 'URY reports. Below zero: the companies there lent more to their owners than the stake is worth.',
          }),
        },
      ),
      by.links.ownsCompaniesIn.imfDipMeasured.of({ LUX: 1_083_000_000 }, 2023, {
        at: 'IMF DIP, LUX, reported, INWD_D_NETLA_FALL_ALL, counterpart PER, 2023',
        note: 'PER does not report, so this is what LUX reports. Many companies there only pass the money on to other countries.',
      }),
      by.links.ownsCompaniesIn.imfDipMeasured.of({ NOR: 402_300_000 }, 2024, {
        at: 'IMF DIP, NOR, reported, INWD_D_NETLA_FALL_ALL, counterpart PER, 2024',
        note: 'PER does not report, so this is what NOR reports.',
      }),
    ),
  },

  // What the country makes

  economy: {
    gdp: by.economy.gdp.worldBank.of(334_854_659_200, 2025),
    gdpAtHomePrices: by.economy.gdpAtHomePrices.of(650_598_143_700, 2025),
    growth: by.economy.growth.of(0.03430563951, 2025),
    usualGrowth: by.economy.usualGrowth.of(0.03, 2031, { note: note.trendGrowthReal3 }),
    usualRiseOfPrices: by.economy.usualRiseOfPrices.of(0.01807, 2031, {
      note: 'Middle of the last three years of the forecast: 1.8, 1.7, 2.2%',
    }),
    inflation: by.economy.inflation.of(0.01531254503, 2025),
    inflationExpected: by.economy.inflationExpected.of(0.0241933, 2031, {
      note: 'Yearly projections: 2026 3.8%, 2027 2.6%, 2028 2.1%, 2029 2.0%, 2030 2.0%, 2031 2.0%',
    }),
    inflationByYear: joined(
      by.economy.inflationByYear.of({ '2026': 0.038321 }, 2026, {
        note: note.inflationExpectedByYear,
      }),
      by.economy.inflationByYear.of({ '2027': 0.026364 }, 2027),
      by.economy.inflationByYear.of({ '2028': 0.020899 }, 2028),
      by.economy.inflationByYear.of({ '2029': 0.019914 }, 2029),
      by.economy.inflationByYear.of({ '2030': 0.019749 }, 2030),
      by.economy.inflationByYear.of({ '2031': 0.020044 }, 2031),
    ),
    householdsBuy: by.economy.householdsBuy.worldBank.of(0.5846257016, 2025),
    investment: by.economy.investment.worldBank.of(0.2051533428, 2025),
    stateBuys: by.economy.stateBuys.worldBank.of(0.1307390527, 2025),
    exports: by.economy.exports.worldBank.of(0.2996982707, 2025),
    imports: by.economy.imports.worldBank.of(0.218456559, 2025),
    goesToWorkers: by.economy.goesToWorkers.of(0.43619, 2025, { note: note.labourShare }),
    capitalPerGdp: by.economy.capitalPerGdp.of(4.7644, 2023),
    wearOfCapital: by.economy.wearOfCapital.of(0.041, 2023),
    wearsOutWithoutHomes: estimatedBy(method.wearWithoutHomes),
    homes: estimatedBy(method.banksFill),
    wearOfHomes: estimatedBy(method.banksFill),
    resourceRents: by.economy.resourceRents.of(0.1272, 2021),
    slumpsLast: estimatedBy(method.slumpMonths),
    miningIsFuel: by.economy.miningIsFuel.of(0.189, 2024),
    miningIsTheStates: estimatedBy(method.miningStateShare),
  },

  industries: {
    valueAdded: withRest(table.industries.valueAdded.PER, estimatedBy(method.tivaSplit)),
    paysEmployees: withRest(table.industries.paysEmployees.PER, estimatedBy(method.kindPayGroup)),
    workForThemselves: table.industries.workForThemselves.PER,
    workers: estimatedBy(method.sectorSplitOwn),
    soldToHouseholds: estimatedBy(method.fillMedian),
    soldAbroad: table.industries.soldAbroad.PER,
    groups: estimatedBy(method.groupBySector),
    buildsFor: estimatedBy(method.constructionShareFill),
    capital: estimatedBy(method.capitalFill),
    /** Nobody publishes what its industries buy from each other, so it has the table of the world. */
    buysFrom: worldSupply,
  },

  companies: {
    debt: by.companies.debt.of(0.3708, 2023),
    bankLoans: estimatedBy(method.bankLoansCompaniesCredit),
    bankLoansOfSmall: by.companies.bankLoansOfSmall.of(0.3556, 2025),
    loanRate: estimatedBy(method.loanRateOwnGap),
    cash: estimatedBy(method.banksFill),
    profitsOwnedAbroad: by.companies.profitsOwnedAbroad.of(0.1074, 2023, {
      at: 'IMF BOP, debit: D_F5_D4S (direct investment income on equity, with reinvested earnings) + P_F5_D4S (portfolio equity income) when reported for every year, 2021, 2022, 2023, 0.0606 of GDP (World Bank NY.GDP.MKTP.CD); over GDP times one minus the labour share (0.5638 of GDP)',
    }),
    profitsFromAbroad: by.companies.profitsFromAbroad.of(0.0038, 2023),
    machinesFromAbroad: estimatedBy(method.machineImportFill),
    marketValue: by.companies.marketValue.of(0.314052, 2025),
    pricePerProfit: by.companies.pricePerProfit.of(9.7, 2026, {
      note: 'Median of the trailing price-to-earnings ratios of 46 listed companies; a median of companies, not the price of the whole market over its profits',
    }),
    safeReturn: estimatedBy(method.safeReturn),
    ownersAskForRisk: by.companies.ownersAskForRisk.of(0.063, 2026),
    lendersAskForRisk: estimatedBy(method.lendersAskRisk),
    lostToCrime: estimatedBy(method.gapMedianPeers),
    theftInsured: estimatedBy(method.gapMedianPeers),
    capital: estimatedBy(method.capitalFill),
    borrowed: estimatedBy(method.fillMedian),
    profitTax: by.companies.profitTax.of(0.295, 2026),
    newCapitalTax: by.companies.newCapitalTax.of(0.38679, 2025),
    employersCloseBySize: estimatedBy(method.largeClosingElsewhere),
    staffInClosingBySize: estimatedBy(method.largeClosingElsewhere),
  },

  farms: {
    capitalPerWorker: estimatedBy(method.farmCapital),
    workers: by.farms.workers.of(
      { alone: 0.4515, employees: 0.2362, employers: 0.03275, helping: 0.2796 },
      2025,
      { at: 'EMP_TEMP_SEX_STE_ECO_NB, BA:16208, ECO_AGGREGATE_AGR, 2025' },
    ),
    eatenAtHome: by.farms.eatenAtHome.of(0.295, 2020),
  },

  // Households and homes

  households: {
    income: by.households.income.of(
      {
        d1: 0.0205,
        d2: 0.0358,
        d3: 0.0474,
        d4: 0.0586,
        d5: 0.0706,
        d6: 0.0839,
        d7: 0.0995,
        d8: 0.1215,
        d9: 0.1591,
        d10: 0.3034,
      },
      2024,
      {
        at: words('PIP pip endpoint, survey ENAHO 2024, welfare_type=income; ', {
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
    inequality: by.households.inequality.of(0.4013, 2024, {
      at: 'PIP pip endpoint, survey ENAHO 2024, welfare_type=income; gini',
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
    mortgagesUnpaid: estimatedBy(method.mortgageNplFromBankNpl),
    eatOutCheaply: estimatedBy(method.eatingOutCheapFill),
    rent: estimatedBy(method.actualRentTotal),
    rentByIncome: estimatedBy(method.actualRentFilled),
    homes: estimatedBy(method.tenantsFilled),
    tenantsMove: estimatedBy(method.tenantsMovedFilled),
    runningRents: estimatedBy(method.rentRuleFilled),
    povertyLine: by.households.povertyLine.of(1575, 2025, {
      at: 'PIP pip endpoint, year 2025, fill_gaps, column spl: 6.737 international dollars of 2021 a day',
      note: '6.74 a day in international dollars of 2021. The newest survey is of 2024, and the World Bank carries it on to 2025. What one person lives on, after taxes and help from the state; pay is before tax, and one pay often feeds a family.',
    }),
    belowPovertyLine: by.households.belowPovertyLine.of(0.2532, 2025, {
      note: note.belowPovertyLine9,
    }),
    livesAs: by.households.livesAs.of(
      {
        alone: 0.04106,
        couple_children: 0.5193,
        couple: 0.03869,
        parent_alone: 0.0818,
        wider: 0.3192,
      },
      2022,
      {
        at: words(
          'GED_TWAP_HHT_NB, BX:375, ',
          {
            alone: 'HHT_AGGREGATE_O,',
            couple_children: 'HHT_AGGREGATE_K,',
            couple: 'HHT_AGGREGATE_C,',
            parent_alone: 'HHT_AGGREGATE_L,',
            wider: 'HHT_AGGREGATE_E,',
          },
          ' 2022',
        ),
      },
    ),
    atWorkByHousehold: by.households.atWorkByHousehold.of(
      {
        men: {
          alone: 0.9531,
          couple_children: 0.9513,
          couple: 0.9378,
          parent_alone: 0.9666,
          wider: 0.8138,
        },
        women: {
          alone: 0.9442,
          couple_children: 0.7077,
          couple: 0.7933,
          parent_alone: 0.8963,
          wider: 0.7122,
        },
      },
      2022,
      {
        at: words(
          'GED_PEPR_SEX_HHT_CHL_RT, BX:375, ',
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
          ' 2022',
        ),
      },
    ),
    otherEarner: estimatedBy(method.otherEarner),
    online: by.households.online.of(0.8196, 2024),
    electricity: by.households.electricity.of(0.965, 2024),
  },

  homes: {
    tenure: by.homes.tenure.undataCensusHomes.of({ rent_market: 0.1632 }, 2017),
    regularRises: by.homes.regularRises.of(1, 2023),
    taxOfGdp: estimatedBy(method.homeTaxGdp),
  },

  baskets: {
    spending: estimatedBy(method.spendingShareFill),
    byIndustry: estimatedBy(method.spendingRatioFill),
    incomeFrom: estimatedBy(method.fillMedian),
  },

  // Crime

  crime: {
    murders: by.crime.murders.of(8.605, 2021),
    thefts: estimatedBy(method.gapMedianPeers),
  },
});
