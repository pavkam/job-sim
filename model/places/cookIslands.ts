import { placeOnMap } from '../kit/country';
import { estimatedBy, withRest } from '../kit/estimate';
import { joined, words } from '../kit/number';
import * as method from '../methods';
import * as by from '../series';

export const cookIslands = placeOnMap({
  name: 'Cook Islands',
  code: 'COK',
  region: 'Asia and the Pacific',
  incomeLevel: 'Upper-middle income',

  // Who lives there

  population: {
    middleAgeOfAdults: by.population.middleAgeOfAdults.of(50.8, 2026),
    yearsLeftAtMiddleAge: by.population.yearsLeftAtMiddleAge.of(28.1, 2026, {
      note: 'At the age of 50.8, if people of each age go on dying as often as now',
    }),
    beliefs: by.population.beliefs.of(
      { other: 0.045, christian: 0.799, unaffiliated: 0.156 },
      2021,
      {
        at: 'The World Factbook, edition of January 2026, australia-oceania/cw, People and Society: Religions',
        note: "The Factbook lists: Protestant 55% (Cook Islands Christian Church 43.1%, Seventh Day Adventist 8.3%, Assemblies of God 3.6%), Roman Catholic 16.7%, Church of Jesus Christ 3.9%, Jehovah's Witness 2.2%, Apostolic Church 2.1%, other 4.5%, none/unspecified 15.6% (2021 est.). We add up the groups it names into seven.",
      },
    ),
    cameFrom: by.population.cameFrom.of(
      {
        AUS: 0.093,
        FJI: 0.115,
        GBR: 0.0215,
        NIU: 0.0036,
        NLD: 0.0038,
        NZL: 0.5505,
        PNG: 0.0038,
        PYF: 0.028,
        USA: 0.0071,
        WSM: 0.002,
      },
      2024,
    ),
  },

  // Work and pay

  work: {
    informalOutsideFarms: by.work.informalOutsideFarms.of(0.39336, 2023, {
      at: 'SDG_0831_SEX_ECO_RT_A; sex=SEX_T; classif1=ECO_SECTOR_NAG; survey BA:15665',
    }),
    bornAbroad: by.work.bornAbroad.of(0.3301, 2023, {
      at: 'ILOSTAT EMP_TEMP_SEX_OCU_CBR_NB_A, 2023, survey BA:15665, OCU_ISCO08_TOTAL, CBR_BIR_FOREIGN / CBR_BIR_TOTAL',
    }),
    withoutCitizenship: by.work.withoutCitizenship.of(0.2076, 2023, {
      at: 'ILOSTAT EMP_TEMP_SEX_OCU_CCT_NB_A, 2023, survey BA:15665, OCU_ISCO08_TOTAL, CCT_CIT_NONCIT / CCT_CIT_TOTAL',
    }),
    bornAbroadByGroup: estimatedBy(method.migrantsByGroup),
    withoutCitizenshipByGroup: estimatedBy(method.migrantsByGroup),
    ageWithoutCitizenship: estimatedBy(method.noncitizenAge),
    lowestPay: estimatedBy(method.minimumToMiddle),
    payWhereTheyCameFrom: estimatedBy(method.migrantsHome),
    workWhereTheyCameFrom: estimatedBy(method.migrantsHome),
  },

  jobs: {
    informalByIsco: by.jobs.informalByIsco.of(
      { '1': 0.4025, '2': 0.2631, '3': 0.2132, '5': 0.3442, '7': 0.3369, '9': 0.4381 },
      2023,
      {
        at: 'EES_TEES_SEX_IFL_OCU_NB_A, COK, BA:15665, both sexes, informal over all, ISCO-08 major groups',
      },
    ),
    stateByIsic: by.jobs.stateByIsic.of(
      { A: 0, C: 0, F: 0, G: 0, I: 0, J: 0, N: 0, O: 0.9885, P: 0.9423, Q: 0.8111 },
      2023,
      {
        at: 'EMP_TEMP_SEX_ECO_INS_NB_A, COK, BA:15665, both sexes, public over all, ISIC rev. 4 sections',
      },
    ),
  },

  // Who loses a job, and who leaves work

  jobLoss: {
    temporary: by.jobLoss.temporary.ilostatTemporary.of(0.1574, 2023, {
      at: 'EES_XTMP_SEX_RT_A, survey BA:15665, 2023',
    }),
    temporaryByGroup: estimatedBy(method.temporaryFill),
  },

  leavingWork: {
    pensionReaches: by.leavingWork.pensionReaches.of(0.672, 2022),
    disabilityReaches: by.leavingWork.disabilityReaches.of(0.486, 2022),
    retireEarly: estimatedBy(method.earlyExitAgeMix),
    retireEarlyYears: estimatedBy(method.earlyExitYears),
    leaveIll: estimatedBy(method.earlyExitAgeMix),
    leaveIllYears: estimatedBy(method.earlyExitYears),
  },

  // Trade, and what is owned abroad

  abroad: {
    agreements: by.abroad.agreements.wtoRta.of({ pacer_plus: 2020, picta: 2003 }, 2026, {
      at: words(
        'Export of all agreements, sheet 1, RTA ID ',
        { pacer_plus: '683,', picta: '582,' },
        ' columns Current signatories, Type and Entry into Force',
      ),
      note: words(
        'Pacific ',
        {
          pacer_plus: 'Agreement on Closer Economic Relations Plus (PACER Plus):',
          picta: 'Island Countries Trade Agreement (PICTA):',
        },
        ' free trade in goods.',
      ),
    }),
  },

  links: {
    ownsCompaniesIn: joined(
      by.links.ownsCompaniesIn.imfDip.of({ other: 9_528_000 }, 2025, {
        at: 'IMF DIP, reported by partners, INWD_D_NETLA_FALL_ALL, counterpart COK, sum of 67 small pairs',
      }),
      by.links.ownsCompaniesIn.imfDipMeasured.of({ HKG: 20_510_000_000 }, 2024, {
        at: 'IMF DIP, HKG, reported, INWD_D_NETLA_FALL_ALL, counterpart COK, 2024',
        note: 'COK does not report, so this is what HKG reports. Many companies there only pass the money on to other countries.',
      }),
      by.links.ownsCompaniesIn.imfDipMeasured.of({ SGP: 2_315_000_000 }, 2025, {
        at: 'IMF DIP, SGP, reported, INWD_D_NETLA_FALL_ALL, counterpart COK, 2025',
        note: 'COK does not report, so this is what SGP reports. Many companies there only pass the money on to other countries.',
      }),
    ),
  },

  // What the country makes

  industries: {
    valueAdded: withRest(
      by.industries.valueAdded.undataAccounts.of(
        {
          agri: 0.032956,
          construction: 0.030014,
          info_comms: 0.037487,
          real_estate: 0.09138,
          admin_support: 0.023607,
          public_admin: 0.088378,
          education: 0.028988,
        },
        2022,
        {
          at: words(
            'UNdata, National Accounts Official Country Data, Table 2.4, series 1000, ISIC rev. 4 ',
            {
              agri: 'A',
              construction: 'F',
              info_comms: 'J',
              real_estate: 'L',
              admin_support: 'N',
              public_admin: 'O',
              education: 'P',
            },
            ' over B.1*g, 2022',
          ),
        },
      ),
      estimatedBy(method.sectorAccounts),
    ),
  },

  companies: {
    safeReturn: estimatedBy(method.safeReturn),
    ownersAskForRisk: by.companies.ownersAskForRisk.of(0.101, 2026),
    lendersAskForRisk: estimatedBy(method.lendersAskRisk),
    profitTax: by.companies.profitTax.of(0.2, 2026),
    newCapitalTax: estimatedBy(method.newCapitalTaxFill),
  },

  farms: {
    workers: by.farms.workers.of({ alone: 0.2052, employees: 0.1091, helping: 0.6858 }, 2016, {
      at: 'EMP_TEMP_SEX_STE_ECO_NB, BB:14048, ECO_AGGREGATE_AGR, 2016',
      note: 'Employers are not told apart and stand among those on their own. 1% had no clear status and are spread like the rest. The newer survey of 2023 has too many people without a clear status, or is of another kind',
    }),
  },

  // Households and homes

  households: {
    shortOfMoneyOweHomeLoans: estimatedBy(method.shortOfMoneyLoans),
    shortOfMoneyOweOtherLoans: estimatedBy(method.shortOfMoneyLoans),
    shortOfMoneyIncome: estimatedBy(method.shortOfMoneyLoans),
    shortOfMoneySpending: estimatedBy(method.shortOfMoneyLoans),
    shortOfMoneyOwns: estimatedBy(method.shortOfMoneyLoans),
    rent: estimatedBy(method.actualRentTotal),
    rentByIncome: estimatedBy(method.actualRentFilled),
    homes: estimatedBy(method.tenantsFilled),
    livesAs: by.households.livesAs.of(
      {
        alone: 0.07808,
        couple_children: 0.2899,
        couple: 0.1615,
        parent_alone: 0.02931,
        wider: 0.4412,
      },
      2016,
      {
        at: words(
          'GED_TWAP_HHT_NB, BB:14048, ',
          {
            alone: 'HHT_AGGREGATE_O,',
            couple_children: 'HHT_AGGREGATE_K,',
            couple: 'HHT_AGGREGATE_C,',
            parent_alone: 'HHT_AGGREGATE_L,',
            wider: 'HHT_AGGREGATE_E,',
          },
          ' 2016',
        ),
      },
    ),
    atWorkByHousehold: by.households.atWorkByHousehold.of(
      {
        men: { alone: 1, couple_children: 0.9678, couple: 0.8622, parent_alone: 1, wider: 0.937 },
        women: {
          alone: 0.9613,
          couple_children: 0.8037,
          couple: 0.9217,
          parent_alone: 0.9148,
          wider: 0.8001,
        },
      },
      2016,
      {
        at: words(
          'GED_PEPR_SEX_HHT_CHL_RT, BB:14048, ',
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
          ' 2016',
        ),
      },
    ),
    otherEarner: estimatedBy(method.otherEarner),
  },

  homes: {
    tenure: by.homes.tenure.undataCensusHomes.of({ rent_market: 0.1697 }, 2011),
  },
});
