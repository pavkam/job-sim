import { placeOnMap } from '../kit/country';
import { estimatedBy } from '../kit/estimate';
import { joined, words } from '../kit/number';
import * as method from '../methods';
import * as by from '../series';

export const niue = placeOnMap({
  name: 'Niue',
  code: 'NIU',
  region: 'Asia and the Pacific',
  incomeLevel: 'High income',

  // Who lives there

  population: {
    middleAgeOfAdults: by.population.middleAgeOfAdults.of(48.7, 2026),
    yearsLeftAtMiddleAge: by.population.yearsLeftAtMiddleAge.of(26.5, 2026, {
      note: 'At the age of 48.7, if people of each age go on dying as often as now',
    }),
    beliefs: by.population.beliefs.of(
      { other: 0.837, christian: 0.125, unaffiliated: 0.037 },
      2017,
      {
        at: 'The World Factbook, edition of January 2026, australia-oceania/ne, People and Society: Religions',
        note: "The Factbook lists: Ekalesia Niue 61.7%, Latter Day Saints 8.7%, Roman Catholic 8.4%, other 8.2%, not stated 5.1%, none 3.7%, Jehovah's Witnesses 2.7%, Seventh Day Adventist 1.4% (2017 est.). We add up the groups it names into seven.",
      },
    ),
    cameFrom: by.population.cameFrom.of(
      { AUS: 0.0238, FJI: 0.0663, NZL: 0.5816, TON: 0.0799, TUV: 0.0595, USA: 0.0153, WSM: 0.0748 },
      2024,
    ),
  },

  // Work and pay

  work: {
    bornAbroad: by.work.bornAbroad.of(0.4083, 2022, {
      at: 'ILOSTAT EMP_TEMP_SEX_OCU_CBR_NB_A, 2022, survey AA:1497, OCU_ISCO08_TOTAL, CBR_BIR_FOREIGN / CBR_BIR_TOTAL',
    }),
    bornAbroadByGroup: estimatedBy(method.migrantsByGroup),
    ageWithoutCitizenship: estimatedBy(method.noncitizenAge),
    payWhereTheyCameFrom: estimatedBy(method.migrantsHome),
    workWhereTheyCameFrom: estimatedBy(method.migrantsHome),
  },

  jobs: {
    stateByIsic: by.jobs.stateByIsic.of(
      {
        A: 0.3875,
        D: 0.9375,
        H: 0.6957,
        I: 0,
        J: 0.6444,
        M: 0.8571,
        N: 0.3488,
        O: 0.9259,
        P: 0.95,
        Q: 0.9,
      },
      2022,
      {
        at: 'EMP_TEMP_SEX_ECO_INS_NB_A, NIU, AA:1497, both sexes, public over all, ISIC rev. 4 sections',
      },
    ),
  },

  // Who loses a job, and who leaves work

  leavingWork: {
    pensionReaches: by.leavingWork.pensionReaches.of(1, 2018),
    disabilityReaches: by.leavingWork.disabilityReaches.of(0.216, 2018),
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
      by.links.ownsCompaniesIn.imfDip.of({ other: 0 }, 2025, {
        at: 'IMF DIP, reported by partners, INWD_D_NETLA_FALL_ALL, counterpart NIU, sum of 64 small pairs',
      }),
      by.links.ownsCompaniesIn.imfDipMeasured.of(
        { CHN: 21_090_000, GRC: 74_350, MDA: 102_000 },
        2025,
      ),
    ),
  },

  // What the country makes

  companies: {
    safeReturn: estimatedBy(method.safeReturn),
    lendersAskForRisk: estimatedBy(method.lendersAskRisk),
    newCapitalTax: estimatedBy(method.newCapitalTaxFill),
  },

  farms: {
    workers: by.farms.workers.of({ alone: 0.1646, employees: 0.557, helping: 0.2785 }, 2022, {
      at: 'EMP_TEMP_SEX_STE_ECO_NB, AA:1497, ECO_AGGREGATE_AGR, 2022',
      note: 'Employers are not told apart and stand among those on their own. 1% had no clear status and are spread like the rest',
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
        alone: 0.05937,
        couple_children: 0.3618,
        couple: 0.1039,
        parent_alone: 0.02597,
        wider: 0.449,
      },
      2017,
      {
        at: words(
          'GED_TWAP_HHT_NB, AA:1497, ',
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
          alone: 0.9091,
          couple_children: 0.957,
          couple: 0.8929,
          parent_alone: 1,
          wider: 0.8829,
        },
        women: {
          alone: 1,
          couple_children: 0.7647,
          couple: 0.8929,
          parent_alone: 1,
          wider: 0.8473,
        },
      },
      2017,
      {
        at: words(
          'GED_PEPR_SEX_HHT_CHL_RT, AA:1497, ',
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
  },

  homes: {
    tenure: by.homes.tenure.undataCensusHomes.of({ rent_market: 0.1208 }, 2017),
  },
});
