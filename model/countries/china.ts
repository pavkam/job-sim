import { countryModel } from '../kit/country';
import { estimatedBy, withRest } from '../kit/estimate';
import { joined, measured, months, ofGdp, share, words, years } from '../kit/number';
import * as method from '../methods';
import { stillCurrency } from '../money/currency';
import * as note from '../notes';
import * as by from '../series';
import * as from from '../sources';
import * as table from '../tables';
import { normalTaxation } from '../taxation/normal';

export const china = countryModel({
  name: 'China',
  code: 'CHN',
  region: 'Asia and the Pacific',
  incomeLevel: 'Upper-middle income',

  // Who lives there

  population: {
    size: by.population.size.of(1_406_585_000, 2025),
    ages: by.population.ages.of(
      { '0_14': 0.1540729093, '15_64': 0.6968127765, '65_plus': 0.1491143143 },
      2025,
    ),
    yearsOfLife: by.population.yearsOfLife.of(78.017, 2024),
    middleAgeOfAdults: by.population.middleAgeOfAdults.of(48.3, 2026),
    yearsLeftAtMiddleAge: by.population.yearsLeftAtMiddleAge.of(32.7, 2026, {
      note: 'At the age of 48.3, if people of each age go on dying as often as now',
    }),
    deathsOfWorkingAge: estimatedBy(method.workingAgeDeathsFromAdultMortality),
    suicides: by.population.suicides.of(8.95, 2021),
    beliefs: by.population.beliefs.of(
      {
        other: 0.226,
        buddhist: 0.182,
        christian: 0.051,
        hindu: 0.0005,
        jewish: 0.0005,
        muslim: 0.018,
        unaffiliated: 0.521,
      },
      2021,
      {
        at: 'The World Factbook, edition of January 2026, east-n-southeast-asia/ch, People and Society: Religions',
        note: 'The Factbook lists: folk religion 21.9%, Buddhist 18.2%, Christian 5.1%, Muslim 1.8%, Hindu < 0.1%, Jewish < 0.1%, other 0.7% (includes Daoist (Taoist)), unaffiliated 52.1% (2021 est.). We add up the groups it names into seven.',
      },
    ),
    cameFrom: table.population.cameFrom.CHN,
    netMigration: by.population.netMigration.of(-0.00024, 2024),
  },

  // Work and pay

  work: {
    force: by.work.force.of(764_269_163, 2025),
    employed: by.work.employed.of(728_730_647, 2025),
    unemployed: by.work.unemployed.of(0.0465, 2025),
    outForAYear: estimatedBy(method.fillClusterMedian),
    findWorkInAMonth: estimatedBy(method.jobFindingFromLongTerm),
    takePart: by.work.takePart.of(0.638, 2025),
    forTheState: estimatedBy(method.fillClusterMedian),
    selfEmployed: by.work.selfEmployed.of(0.36119, 2025),
    informal: estimatedBy(method.fillClusterMedian),
    averagePay: by.work.averagePay.of(9682.416, 2022, {
      at: 'EAR_EMTA_SEX_ECO_CUR_NB_A; ECO_SECTOR_TOTAL; CUR_TYPE_USD; survey FX:216 (monthly average of employees times 12)',
    }),
    readyForAi: by.work.readyForAi.of(0.635, 2023),
    groups: estimatedBy(method.groupSplitCluster),
    payOfGroups: estimatedBy(method.payByGroupCluster),
    payMedian: estimatedBy(method.payFromTenths),
    bestPaidTenthFrom: estimatedBy(method.payFromTenths),
    paySpreadWithin: estimatedBy(method.paySpreadWithin),
    payOfTenths: by.work.payOfTenths.of(
      {
        d1: 0.01004,
        d2: 0.02757,
        d3: 0.04441,
        d4: 0.05959,
        d5: 0.07555,
        d6: 0.0919,
        d7: 0.1097,
        d8: 0.1327,
        d9: 0.165,
        d10: 0.2836,
      },
      2025,
    ),
    bornAbroad: estimatedBy(method.migrantsFill),
    withoutCitizenship: estimatedBy(method.migrantsFill),
    bornAbroadByGroup: estimatedBy(method.migrantsFill),
    withoutCitizenshipByGroup: estimatedBy(method.migrantsFill),
    lowestPay: estimatedBy(method.minimumFromAverage),
    fullTimeHours: estimatedBy(method.fullTimeHoursFill),
    agreementsCover: by.work.agreementsCover.ilostatAgreements.of(0.45, 2017, {
      at: 'ILR_CBCT_NOC_RT_A (FI:783), 2017',
    }),
    payWhereTheyCameFrom: estimatedBy(method.migrantsHome),
    workWhereTheyCameFrom: estimatedBy(method.migrantsHome),
    yearsInTheJob: estimatedBy(method.fillMedian),
  },

  jobs: {
    workers: withRest(
      by.jobs.workers.of({ primary_teach: 0.013071 }, 2024, {
        at: 'SE.PRM.TCHR 2024 + SE.PRE.TCHR 2019 Teachers in primary and pre-primary education (number, World Bank WDI from UNESCO)',
        note: 'The newest count of each, from two different years: 6,739,270 primary teachers in 2024 and 2,786,176 pre-primary teachers in 2019, divided by all workers. The year of this record is the newer one. Teaching assistants and private-school teachers are counted differently between countries.',
      }),
      estimatedBy(
        method.occupationSplitCluster,
        method.detailPublishedLowered,
        method.detailPublishedNurses,
        method.detailSplitUs,
      ),
    ),
    pay: estimatedBy(method.payByOccupationUsSpread, method.healthPayRelation),
    hours: estimatedBy(method.hoursFill),
    trainingByLaw: measured(
      years({ nurses: 3 }),
      from.chnNurses2008.at(
        'Article 7 (2): a full-time course of three years or more',
        2026,
        'The course may begin after middle school',
      ),
      method.trainingByLaw,
    ),
    byIsco: by.jobs.byIsco.of(
      {
        '1': 14_663_365,
        '2': 65_897_427,
        '3': 16_224_433,
        '4': 32_352_555,
        '5': 79_934_248,
        '7': 89_642_224,
        '8': 49_641_749,
        '96': 380_374_647,
      },
      2025,
    ),
    stateByIsic: estimatedBy(method.stateStaffEnds),
    byIsic: table.jobs.byIsic.CHN,
    payShare: estimatedBy(method.payShareByGroup),
    gdpShare: estimatedBy(method.gdpShareByGroup),
    spendingShare: estimatedBy(method.consumptionShareByGroup),
    investmentShare: estimatedBy(method.investmentShareByGroup),
    incomeFrom: estimatedBy(method.incomeSourceByGroup),
  },

  // Who loses a job, and who leaves work

  jobLoss: {
    benefit: estimatedBy(method.benefitLaws),
    benefitMonths: estimatedBy(method.benefitLaws),
    benefitPaidMonths: estimatedBy(method.lastPayment),
    benefitReaches: by.jobLoss.benefitReaches.of(0.241, 2019, {
      note: 'ILO also has 2021 (21.9%), a pandemic year, not used',
    }),
    supportMonthsByLaw: measured(
      months(24),
      from.chnUiRegs1999.at(
        'Regulations on Unemployment Insurance 1999, art. 17: at most 12, 18 or 24 months after 1 to 5, 5 to 10, or 10 and more years of contributions',
        1999,
        'The longest term, after ten years of contributions. The benefit lies between the local minimum living allowance and the minimum wage (art. 18), set by each province.',
      ),
    ),
    severanceMonthsPerYear: measured(
      months(1),
      from.chnLabourContractLaw.at(
        'Labour Contract Law, arts 38–41, 46–47 and 97–98, in effect from 1 January 2008. One month per full year.',
        2008,
        'Applies to lawful redundancy, employer-proposed agreement, a qualifying employer breach or non-fault dismissal and qualifying fixed-term expiry. Excludes misconduct and refusing renewal on equivalent or better terms. A partial year pays half a month below six months, otherwise one. Use the previous 12 months’ average pay. Only above three times the local monthly average for the prior year are both pay and service capped, at that multiple and 12 years. Earlier service needs separate rules.',
      ),
    ),
    assistance: estimatedBy(method.assistancePoorestPeers),
    assistanceReaches: estimatedBy(method.assistanceCoverage),
    benefitSteps: withRest(
      measured(
        share({ m25: 0 }),
        from.benefitLawChn.at(
          '"累计缴费十年以上的，领取失业保险金的期限最长为二十四个月"; "满五年不足十年的，领取失业保险金的期限最长为十八个月"; "失业保险金的标准，由省、自治区、直辖市人民政府确定"; benefit_law_chn_level: "逐步将失业保险金标准提高至最低工资标准的 90%"',
          2022,
          'Each province sets the sum. We take the 90% of the minimum wage that the state aims at, so many provinces may pay less. The minimum wage is the middle one of the regional ones, from the ILO. After ten years of insurance; after five years: 18 months',
        ),
        method.benefitLaws,
      ),
      estimatedBy(method.benefitLaws),
    ),
    notice: by.jobLoss.notice.of({ y1: 0.989, y5: 0.989, y10: 0.989 }, 2019, {
      at: words(
        'Panel 2003-2019, EW2020, China Shanghai, Notice period for redundancy dismissal, ',
        { y1: '1 year', y5: '5 years', y10: '10 years' },
        ' of tenure: 4.29 weeks',
      ),
    }),
    severance: by.jobLoss.severance.of({ y1: 1, y5: 5, y10: 10 }, 2019, {
      at: words(
        'Panel 2003-2019, EW2020, China Shanghai, Severance pay for redundancy dismissal, ',
        {
          y1: '1 year of tenure: 4.33',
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
    pension: by.leavingWork.pension.of(0.806, 2024),
    pensionReaches: by.leavingWork.pensionReaches.of(1, 2022),
    disabilityReaches: by.leavingWork.disabilityReaches.of(0.439, 2021),
    retireEarly: estimatedBy(method.fillMedian),
    retireEarlyYears: estimatedBy(method.fillMedian),
    leaveIll: estimatedBy(method.fillMedian),
    leaveIllYears: estimatedBy(method.fillMedian),
  },

  // The state

  state: {
    income: by.state.income.oecdTaxes.of(0.190618, 2025, {
      at: 'OECD Global Revenue Statistics (DF_RSGLOBAL), sector S13, 2024, 19.51% of GDP; over IMF WoRLD revenue G1 2024 (25.60% of GDP): 76.2% of the state income; times the state income of the WEO, 25.01% of GDP (2025)',
    }),
    spends: by.state.spends.imfOutlook.of(0.32878623, 2025),
    onWelfare: by.state.onWelfare.of(0.0811084, 2024),
    onUnemployment: estimatedBy(method.unemploymentSpending),
    onHealth: by.state.onHealth.of(0.0339381886, 2023),
    onPolice: estimatedBy(method.fillMedian),
    onPrisons: estimatedBy(method.fillMedian),
    balance: by.state.balance.imfOutlook.of(-0.07867516, 2025),
    debt: by.state.debt.imfOutlook.of(0.98608625, 2025),
    debtHeldAbroad: by.state.debtHeldAbroad.wbQpsd.of(0.0566496, 2026, {
      at: 'World Bank Quarterly Public Sector Debt, DP.DOD.DECX.CR.CG.CD / (DP.DOD.DECX.CR.CG.CD + DP.DOD.DECD.CR.CG.CD), central government, 2026Q1',
      note: note.publicDebtHeldAbroad2,
    }),
    interestPaid: by.state.interestPaid.imfOutlook.of(0.0097593, 2025, {
      note: "Interest bill 1.0% of GDP over gross debt, general government, after the interest the state receives. The World Bank's interest payments of the central government give less (0.70% in 2021)",
    }),
    yearsUntilRepaid: by.state.yearsUntilRepaid.of(6.4, 2026),
    rateOnNewDebt: by.state.rateOnNewDebt.of(0.0174917, 2025),
    trusted: estimatedBy(method.gapMedianPeers),
    fund: measured(
      ofGdp(0.07949),
      from.cicAr2025.at(
        'release of 14 December 2026: "with net assets of USD 1.56 trillion"',
        2025,
        "China Investment Corporation. Net assets. They also hold the state's stakes in China's own banks and insurers, so much of it is not abroad.",
      ),
      method.swfShareGdp,
    ),
    assetsAbroad: by.state.assetsAbroad.of(0, 2025),
    stateOwesTo: estimatedBy(method.debtHoldersFill),
    invests: by.state.invests.oecdGovernmentAccounts.of(0.06972, 2023),
  },

  taxation: normalTaxation.adjusted({
    brings: by.taxation.brings.oecdTaxes.of(
      {
        other: 0.00456331,
        consumption: 0.0688401,
        income: 0.0105158,
        profit: 0.0296156,
        property: 0.0113982,
        social: 0.0639151,
        trade: 0.00177016,
      },
      2025,
      {
        at: words(
          'OECD Global Revenue Statistics (DF_RSGLOBAL), sector S13, 2024, 19.51% of GDP; this kind is ',
          {
            other: '2.4%',
            consumption: '36.1%',
            income: '5.5%',
            profit: '15.5%',
            property: '6.0%',
            social: '33.5%',
            trade: '0.9%',
          },
          ' of the taxes, applied to tax_revenue',
        ),
        note: {
          other:
            'Income tax without a known payer: 486.87 billion CNY in 2024 for the whole state, published by the OECD under heading 1300. That is 1.85% of all taxes, by our calculation. Nobody says whether people or companies paid it, so it stays here',
          rest: '',
        },
      },
    ),
  }),

  // Money and banks

  currency: stillCurrency({
    name: 'Chinese yuan',
    bank: {
      rate: by.currency.rate.policyRates.of(0.03, 2026, {
        at: 'BIS WS_CBPOL, monthly, end of period, 2026-11, CN China',
      }),
    },
    seen: from.imfAr2026.at(
      'Appendix II.9, pp. 19-23: China, row "Crawl-like arrangement", column "Monetary aggregate target"',
      2026,
      note.monetaryRegime,
    ),
  }),

  money: {
    arrangement: by.money.arrangement.of({ crawl_like: 1 }, 2026, {
      at: 'Appendix II.9, pp. 19-23: China, row "Crawl-like arrangement", column "Monetary aggregate target"',
    }),
    steeredAgainst: by.money.steeredAgainst.of({ USD: 1 }, 2026, {
      at: 'Appendix II.9, pp. 19-23: China, row "Crawl-like arrangement", column "Monetary aggregate target"',
    }),
    bankSteers: by.money.bankSteers.of({ money: 1 }, 2026),
    inflationThisYear: by.money.inflationThisYear.of(0.01028, 2026, {
      note: 'From December to December: 1.3%',
    }),
    aim: measured(
      share({ steered: 1 }),
      from.safeManaged.at(
        '“keeping the RMB exchange rate basically stable at an equilibrium and adaptive level”',
        2019,
        'It calls this a managed floating rate, by the market and a mix of currencies',
      ),
      method.moneyAim,
    ),
    mayLeave: measured(
      share({ permit: 1 }),
      from.safeIndividuals2007.at(
        '“any transfers of foreign exchange items under the capital account shall be subject to examination and verification”',
        2007,
        'People may also buy 50,000 dollars a year for what they spend abroad. An old text, but the report of 2025 says the same',
      ),
      method.moneyMayLeave,
    ),
    priceGoal: measured(
      share(0.02),
      from.chinaPlan2026.at(
        '“CPI increase of around 2 percent”',
        2026,
        'One of the yearly targets of the government, beside growth of 4.5 to 5% and unemployment of about 5.5% in the cities',
      ),
      method.bankLaws,
    ),
    lawfulAim: measured(
      share({ worth: 1 }),
      from.chinaBankLaw.at(
        '“The aim of monetary policies shall be to maintain the stability of the value of the currency and thereby promote economic growth”',
        2003,
        'Article 3. By the news agency Xinhua the parliament changed this law on 31 December 2026. The change holds from 1 April 2027, and we have not read its text',
      ),
      method.bankLaws,
    ),
    decidedBy: measured(
      share({ government: 1 }),
      from.chinaBankLaw.at(
        '“shall report its decisions to the State Council for approval concerning the annual money supply, interest rate, foreign exchange rates”',
        2003,
        'Article 5. By the news agency Xinhua the parliament changed this law on 31 December 2026. The change holds from 1 April 2027, and we have not read its text',
      ),
      method.bankLaws,
    ),
    bankMoves: measured(
      share({ both: 1 }),
      from.chinaBankLaw.at(
        '“shall report its decisions to the State Council for approval concerning the annual money supply, interest rate, foreign exchange rates”',
        2003,
        'Article 5 names the money supply beside the interest rate. By the news agency Xinhua the parliament changed this law on 31 December 2026. The change holds from 1 April 2027, and we have not read its text',
      ),
      method.bankLaws,
    ),
  },

  banks: {
    paysTimeSavers: by.banks.paysTimeSavers.wbDepositRate.of(0.015, 2024),
    capital: by.banks.capital.of(0.0775, 2021),
    capitalForRisk: by.banks.capitalForRisk.of(0.147, 2020),
    badLoans: by.banks.badLoans.of(0.01504552455, 2024),
    officeLoans: estimatedBy(method.officeLoansFromBankCredit),
    officesEmpty: estimatedBy(method.officeVacancyNatural),
    countryOwesBanksAbroad: by.banks.countryOwesBanksAbroad.of(410_000_000_000, 2025, {
      at: 'WS_LBS_D_PUB, 2025-Q4, stocks, claims, loans and deposits (G), all reporting countries (5A), counterparty CN',
    }),
    countryOwesAbroadWithinAYear: by.banks.countryOwesAbroadWithinAYear.wbQeds.of(0.06461, 2025),
  },

  // Trade, and what is owned abroad

  abroad: {
    inWhatHouseholdsBuy: by.abroad.inWhatHouseholdsBuy.figaro.of(0.1518, 2024, {
      at: 'FIGARO naio_10_fcp_ii4, 2024, c_dest CN, column P3_S14 (households), with the imports of every industry for the content of home-made products',
      note: 'Of what households buy, 9.2% is imported as it is or bought abroad and 6.0% is the imported part of things made at home. At basic prices, without taxes on products.',
    }),
    fuel: by.abroad.fuel.of(-0.0213, 2025, {
      note: 'Exports of fuel 0.3% of GDP, imports 2.4%. Positive: the country loses when the price falls.',
    }),
    metals: by.abroad.metals.of(-0.0182, 2025, {
      note: 'Exports of ores and metals 0.3% of GDP, imports 2.1%. Positive: the country loses when the price falls.',
    }),
    food: by.abroad.food.of(-0.0061, 2025, {
      note: 'Exports of food 0.5% of GDP, imports 1.1%. Positive: the country loses when the price falls.',
    }),
    visitorsSpend: by.abroad.visitorsSpend.of(0.00282965, 2025),
    travellersSpend: by.abroad.travellersSpend.of(0.0130268, 2025),
    sentHome: by.abroad.sentHome.of(0.00153875, 2025),
    sentAway: by.abroad.sentAway.of(0.000719902, 2025),
    exportsBilledIn: estimatedBy(method.billedChina),
    importsBilledIn: estimatedBy(method.billedChina),
    soldAtWorldPrice: by.abroad.soldAtWorldPrice.of(
      { food: 0.0224, fuel: 0.0145, metals: 0.0138 },
      2025,
    ),
    boughtAtWorldPrice: by.abroad.boughtAtWorldPrice.of(
      { food: 0.066, fuel: 0.1563, metals: 0.1201 },
      2025,
    ),
    countryOwnsAbroad: by.abroad.countryOwnsAbroad.imfIipKinds.of(
      {
        all: 0.6005,
        bonds: 0.03693,
        derivatives: 0.001332,
        direct: 0.1823,
        loans: 0.1248,
        reserves: 0.1908,
        shares: 0.06434,
      },
      2025,
    ),
    countryOwesAbroad: by.abroad.countryOwesAbroad.of(
      {
        all: 0.3931,
        bonds: 0.03494,
        derivatives: 0.001232,
        direct: 0.2029,
        loans: 0.06919,
        shares: 0.08484,
      },
      2025,
    ),
    earns: by.abroad.earns.of({ all: 0.01565, direct: 0.007547 }, 2025, {
      at: words(
        'IMF BOP, CHN, CD_T, ',
        { all: '_T_F_D4P,', direct: 'D_F_D4P,' },
        ' US dollars, 2025',
      ),
      note: { all: 'The kinds given leave 0.8% of GDP without a name.', direct: '' },
    }),
    pays: by.abroad.pays.of({ all: 0.0222, direct: 0.01822 }, 2025, {
      at: words(
        'IMF BOP, CHN, DB_T, ',
        { all: '_T_F_D4P,', direct: 'D_F_D4P,' },
        ' US dollars, 2025',
      ),
      note: { all: 'The kinds given leave 0.4% of GDP without a name.', direct: '' },
    }),
    rateOfOtherBanks: estimatedBy(method.policyRateAbroad),
    sellsMachines: by.abroad.sellsMachines.of(0.248031, 2023, {
      at: 'naio_10_fcp_ii4; c_orig=CN; all c_dest but its own; ind_ava=J62_63+C26+C28; all ind_use; 2023',
    }),
    stateDebtAbroadIn: by.abroad.stateDebtAbroadIn.of(
      { other: 0.1795, EUR: 0.05077, USD: 0.7697 },
      2025,
      {
        note: words(
          'Long-term debt abroad of the state and public companies, and what the state ',
          {
            other:
              'guarantees. 1% is in yen. Debt in its own money, if any, is in here: the source has no line for it.',
            rest: 'guarantees.',
          },
        ),
      },
    ),
    countryOwnsAbroadIn: estimatedBy(method.currencySharesFilled),
    countryOwesAbroadIn: estimatedBy(method.currencySharesFilled),
    agreements: by.abroad.agreements.nzTradeAgreements.of({ china_new_zealand: 2008 }, 2026, {
      at: 'www.mfat.govt.nz/en/trade/free-trade-agreements/free-trade-agreements-in-force/nz-china-free-trade-agreement/overview, "was signed and entered into force in 2008"',
      note: 'China - New Zealand: free trade in goods.',
    }),
  },

  links: {
    sellsTo: table.links.sellsTo.CHN,
    holdsStateBondsOf: by.links.holdsStateBondsOf.usTicHolders.of({ USA: 684_400_000_000 }, 2025, {
      at: 'US Treasury TIC, table 3, column for_treas_pos, China, Mainland, 2025-12: 684398 million dollars',
      note: 'US Treasury securities held in China, Mainland, by households, companies, banks, funds and the central bank, end of 2025. Counted for all countries by where they are kept, not by who owns them.',
    }),
    holdsBondsOf: joined(
      by.links.holdsBondsOf.imfHoldings.of({ other: 130_800_000_000 }, 2025, {
        at: 'Sum of 217 smaller pairs of the same source',
        note: 'All partners each below 0.1% of the GDP of CHN, 217 of them, added up.',
      }),
      by.links.holdsBondsOf.imfHoldingsMeasured.of(
        {
          AUS: 37_010_000_000,
          CYM: 24_100_000_000,
          DEU: 24_410_000_000,
          FRA: 22_600_000_000,
          GBR: 34_160_000_000,
          HKG: 122_000_000_000,
          SGP: 19_950_000_000,
          USA: 198_700_000_000,
          VGB: 64_300_000_000,
        },
        2025,
        {
          note: words('Bonds of the state, banks and companies of ', {
            AUS: 'AUS held by residents of CHN as portfolio (stakes under 10%), end of 2025.',
            CYM: 'CYM held by residents of CHN as portfolio (stakes under 10%), end of 2025. Many of the companies and funds of CYM only pass the money on to other countries.',
            DEU: 'DEU held by residents of CHN as portfolio (stakes under 10%), end of 2025.',
            FRA: 'FRA held by residents of CHN as portfolio (stakes under 10%), end of 2025.',
            GBR: 'GBR held by residents of CHN as portfolio (stakes under 10%), end of 2025.',
            HKG: 'HKG held by residents of CHN as portfolio (stakes under 10%), end of 2025. Many of the companies and funds of HKG only pass the money on to other countries.',
            SGP: 'SGP held by residents of CHN as portfolio (stakes under 10%), end of 2025. Many of the companies and funds of SGP only pass the money on to other countries.',
            USA: 'USA held by residents of CHN as portfolio (stakes under 10%), end of 2025.',
            VGB: 'VGB held by residents of CHN as portfolio (stakes under 10%), end of 2025. Many of the companies and funds of VGB only pass the money on to other countries.',
          }),
        },
      ),
    ),
    holdsSharesOf: joined(
      by.links.holdsSharesOf.imfHoldings.of({ other: 87_690_000_000 }, 2025, {
        at: 'Sum of 222 smaller pairs of the same source',
        note: 'All partners each below 0.1% of the GDP of CHN, 222 of them, added up.',
      }),
      by.links.holdsSharesOf.imfHoldingsMeasured.of(
        { CYM: 121_000_000_000, HKG: 857_000_000_000, LUX: 31_760_000_000, USA: 165_300_000_000 },
        2025,
        {
          note: words('Shares of companies and funds of ', {
            CYM: 'CYM held by residents of CHN as portfolio (stakes under 10%), end of 2025. Many of the companies and funds of CYM only pass the money on to other countries.',
            HKG: 'HKG held by residents of CHN as portfolio (stakes under 10%), end of 2025. Many of the companies and funds of HKG only pass the money on to other countries.',
            LUX: 'LUX held by residents of CHN as portfolio (stakes under 10%), end of 2025. Many of the companies and funds of LUX only pass the money on to other countries.',
            USA: 'USA held by residents of CHN as portfolio (stakes under 10%), end of 2025.',
          }),
        },
      ),
    ),
    ownsCompaniesIn: table.links.ownsCompaniesIn.CHN,
    banksLendTo: by.links.banksLendTo.bisLbs.of({ other: 1_153_000_000_000 }, 2025, {
      at: 'WS_LBS_D_PUB, 2025-Q4, stocks, claims, loans and deposits (G), reporting CN, all countries (5J)',
      note: 'This country publishes only the total, not the borrowers. All pairs come to 1,153.1 billion dollars. All loans and deposits abroad of the whole country, not only of banks, are 2,433.4 billion dollars in the record by kind (2025).',
    }),
  },

  // What the country makes

  economy: {
    gdp: by.economy.gdp.worldBank.of(19_498_039_390_000, 2025),
    gdpAtHomePrices: by.economy.gdpAtHomePrices.of(41_259_823_530_000, 2025),
    growth: by.economy.growth.of(0.04959948862, 2025),
    usualGrowth: by.economy.usualGrowth.of(0.03348, 2031, {
      note: 'Middle of the last three years of the forecast: 3.7, 3.3, 3.3%',
    }),
    usualRiseOfPrices: by.economy.usualRiseOfPrices.of(0.02, 2031, {
      note: 'Middle of the last three years of the forecast: 1.9, 2.0, 2.0%',
    }),
    inflation: by.economy.inflation.of(0.0005956469166, 2025),
    inflationExpected: by.economy.inflationExpected.of(0.0165134, 2031, {
      note: 'Yearly projections: 2026 1.0%, 2027 1.4%, 2028 1.6%, 2029 1.9%, 2030 2.0%, 2031 2.0%',
    }),
    inflationByYear: joined(
      by.economy.inflationByYear.of({ '2026': 0.010282 }, 2026, {
        note: note.inflationExpectedByYear,
      }),
      by.economy.inflationByYear.of({ '2027': 0.013558 }, 2027),
      by.economy.inflationByYear.of({ '2028': 0.016375 }, 2028),
      by.economy.inflationByYear.of({ '2029': 0.019016 }, 2029),
      by.economy.inflationByYear.of({ '2030': 0.019966 }, 2030),
      by.economy.inflationByYear.of({ '2031': 0.019922 }, 2031),
    ),
    householdsBuy: by.economy.householdsBuy.worldBank.of(0.4003445518, 2025),
    investment: by.economy.investment.worldBank.of(0.3783754692, 2025),
    stateBuys: by.economy.stateBuys.worldBank.of(0.1687698198, 2025),
    exports: by.economy.exports.worldBank.of(0.2107119836, 2025),
    imports: by.economy.imports.worldBank.of(0.1688518951, 2025),
    goesToWorkers: by.economy.goesToWorkers.of(0.51228, 2025),
    capitalPerGdp: by.economy.capitalPerGdp.of(5.5107, 2023),
    wearOfCapital: by.economy.wearOfCapital.of(0.0493, 2023),
    wearsOutWithoutHomes: estimatedBy(method.wearWithoutHomes),
    homes: estimatedBy(method.banksFill),
    wearOfHomes: estimatedBy(method.banksFill),
    resourceRents: by.economy.resourceRents.of(0.0171, 2021),
    slumpsLast: estimatedBy(method.slumpMonths),
    miningIsFuel: by.economy.miningIsFuel.of(0.704, 2024),
    miningIsTheStates: estimatedBy(method.miningStateShareFill),
  },

  industries: {
    valueAdded: withRest(table.industries.valueAdded.CHN, estimatedBy(method.tivaSplit)),
    paysEmployees: estimatedBy(method.fillMedian),
    workForThemselves: estimatedBy(method.fillMedian),
    workers: estimatedBy(method.sectorSplitCluster, method.timSplit),
    buysFrom: table.industries.buysFrom.CHN,
    soldToHouseholds: table.industries.soldToHouseholds.CHN,
    soldToTheState: table.industries.soldToTheState.CHN,
    soldAsInvestment: table.industries.soldAsInvestment.CHN,
    soldAbroad: table.industries.soldAbroad.CHN,
    groups: estimatedBy(method.groupBySectorCluster),
    buildsFor: estimatedBy(method.constructionShareFill),
    capital: estimatedBy(method.capitalFill),
    householdsBuy: table.industries.householdsBuy.CHN,
    householdsBuyAbroad: table.industries.householdsBuyAbroad.CHN,
  },

  companies: {
    debt: by.companies.debt.of(1.4419, 2024),
    bankLoans: estimatedBy(method.bankLoansCompaniesCredit),
    bankLoansOfSmall: by.companies.bankLoansOfSmall.of(0.5366, 2024),
    loanRate: by.companies.loanRate.wbLendingRate.of(0.0435, 2024),
    cash: estimatedBy(method.banksFill),
    profitsOwnedAbroad: estimatedBy(method.profitOwnedAbroadIncome),
    profitsFromAbroad: estimatedBy(method.profitReceivedAbroadIncome),
    machinesFromAbroad: by.companies.machinesFromAbroad.of(0.1722, 2023, {
      at: 'naio_10_fcp_ii4; c_dest=CN; ind_ava=J62_63+C26+C28; all ind_use; 2023',
      note: 'Imported over all use of software and computer services, computers and electronics, and machinery (J62_63 0.11, C26 0.26, C28 0.10)',
    }),
    marketValue: by.companies.marketValue.of(0.795406, 2025),
    pricePerProfit: by.companies.pricePerProfit.of(40.72, 2026, {
      note: 'Median of the trailing price-to-earnings ratios of 6128 listed companies; a median of companies, not the price of the whole market over its profits',
    }),
    safeReturn: estimatedBy(method.safeReturn),
    ownersAskForRisk: by.companies.ownersAskForRisk.of(0.0514, 2026),
    lendersAskForRisk: estimatedBy(method.lendersAskRisk),
    lostToCrime: estimatedBy(method.gapMedianPeers),
    theftInsured: estimatedBy(method.gapMedianPeers),
    capital: estimatedBy(method.capitalFill),
    borrowed: estimatedBy(method.fillMedian),
    profitTax: by.companies.profitTax.of(0.25, 2026),
    newCapitalTax: by.companies.newCapitalTax.of(0.15684, 2025),
    lossesEnd: measured(
      share({ yes: 1 }),
      from.companyLossesChn.at(
        '"the carry-forward period shall not exceed a maximum of five years"',
        2018,
      ),
    ),
    lossesCount: estimatedBy(method.lossLawSilent),
    lossesLast: measured(
      years(5),
      from.companyLossesChn.at(
        '"the carry-forward period shall not exceed a maximum of five years"',
        2018,
      ),
    ),
    employersCloseBySize: estimatedBy(method.largeClosingElsewhere),
    staffInClosingBySize: estimatedBy(method.largeClosingElsewhere),
  },

  farms: {
    capitalPerWorker: estimatedBy(method.farmCapital),
  },

  // Households and homes

  households: {
    /** The survey asked what people spend. */
    surveyCounts: 'spending',
    income: by.households.income.of(
      {
        d1: 0.0309,
        d2: 0.0419,
        d3: 0.0519,
        d4: 0.0618,
        d5: 0.0724,
        d6: 0.0845,
        d7: 0.0994,
        d8: 0.1198,
        d9: 0.1538,
        d10: 0.2836,
      },
      2022,
      {
        at: words('PIP pip endpoint, survey CNIHS 2022, welfare_type=consumption; ', {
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
    inequality: by.households.inequality.of(0.3605, 2022, {
      at: 'PIP pip endpoint, survey CNIHS 2022, welfare_type=consumption; gini',
    }),
    wealth: estimatedBy(method.fillMedian),
    spend: by.households.spend.incomeSurveys.of(
      {
        d1: 0.0309,
        d2: 0.0419,
        d3: 0.0519,
        d4: 0.0618,
        d5: 0.0724,
        d6: 0.0845,
        d7: 0.0994,
        d8: 0.1198,
        d9: 0.1538,
        d10: 0.2836,
      },
      2022,
      {
        at: words(
          'PIP pip endpoint, survey CNIHS 2022, welfare_type=consumption; ',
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
    owns: estimatedBy(method.householdWealthNearest),
    rent: estimatedBy(method.actualRentTotal),
    rentByIncome: estimatedBy(method.actualRentFilled),
    homes: estimatedBy(method.tenantsFilled),
    tenantsMove: estimatedBy(method.tenantsMovedFilled),
    runningRents: estimatedBy(method.rentRuleFilled),
    povertyLine: by.households.povertyLine.of(1886, 2025, {
      at: 'PIP pip endpoint, year 2025, fill_gaps, column spl: 9.037 international dollars of 2021 a day',
      note: '9.04 a day in international dollars of 2021. The newest survey is of 2022, and the World Bank carries it on to 2025. What one person lives on, after taxes and help from the state; pay is before tax, and one pay often feeds a family.',
    }),
    belowPovertyLine: by.households.belowPovertyLine.of(0.1872, 2025, {
      note: note.belowPovertyLine7,
    }),
    otherEarner: estimatedBy(method.otherEarnerFilled),
    online: by.households.online.of(0.918, 2025),
    electricity: by.households.electricity.of(1, 2024),
  },

  homes: {
    tenure: by.homes.tenure.undataCensusHomes.of({ rent_market: 0.1195 }, 2010),
    taxOfGdp: estimatedBy(method.homeTaxGdp),
  },

  baskets: {
    spending: estimatedBy(method.spendingShareFill),
    byIndustry: estimatedBy(method.spendingRatioFill),
    incomeFrom: estimatedBy(method.fillMedian),
  },

  // Crime

  crime: {
    murders: by.crime.murders.of(0.502, 2020),
    thefts: estimatedBy(method.gapMedianPeers),
  },
});
