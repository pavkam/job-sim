/** What this kind of business adds to GDP. */
import { asEstimated, middle } from '../../kit/estimate';
import { estimated, joined, noneKnown, ofGdp, words } from '../../kit/number';
import { guesses } from '../../kit/series';
import { row } from '../../kit/table';
import * as method from '../../methods';
import * as note from '../../notes';
import * as from from '../../sources';
import type { ByCountry } from '../../kit/estimate';

const columns = [
  'mfg_food',
  'mfg_light',
  'mfg_process',
  'mfg_metal',
  'mfg_elec_veh',
  'wholesale',
  'retail',
  'transport',
  'logistics',
  'hotels',
  'food_service',
  'banking',
  'insurance',
  'legal_account',
  'prof_other',
  'admin_support',
  'health',
  'social_care',
  'arts_sport',
  'personal_household',
] as const;
const columns2 = [
  'mfg_food',
  'mfg_light',
  'mfg_process',
  'mfg_metal',
  'mfg_elec_veh',
  'wholesale',
  'retail',
  'transport',
  'logistics',
  'hotels',
  'food_service',
  'banking',
  'insurance',
  'legal_account',
  'prof_other',
  'admin_support',
  'public_admin',
  'education',
  'health',
  'social_care',
  'arts_sport',
  'personal_household',
] as const;
const columns3 = [
  'wholesale',
  'retail',
  'transport',
  'logistics',
  'hotels',
  'food_service',
  'banking',
  'insurance',
  'legal_account',
  'prof_other',
  'health',
  'social_care',
  'arts_sport',
  'personal_household',
] as const;
const columns4 = [
  'mfg_light',
  'mfg_process',
  'mfg_metal',
  'mfg_elec_veh',
  'wholesale',
  'retail',
  'transport',
  'logistics',
  'hotels',
  'food_service',
  'banking',
  'insurance',
  'legal_account',
  'prof_other',
  'health',
  'social_care',
] as const;
const columns5 = [
  'mining',
  'utilities',
  'wholesale',
  'retail',
  'transport',
  'logistics',
  'hotels',
  'food_service',
  'info_comms',
  'banking',
  'insurance',
  'real_estate',
  'legal_account',
  'prof_other',
  'admin_support',
  'public_admin',
  'education',
  'health',
  'social_care',
  'arts_sport',
  'personal_household',
] as const;
const columns6 = [
  'mfg_food',
  'mfg_light',
  'mfg_process',
  'mfg_metal',
  'mfg_elec_veh',
  'wholesale',
  'retail',
  'transport',
  'logistics',
  'hotels',
  'food_service',
  'banking',
  'insurance',
  'legal_account',
  'prof_other',
  'health',
  'social_care',
  'arts_sport',
  'personal_household',
] as const;
const columns7 = [
  'wholesale',
  'retail',
  'hotels',
  'food_service',
  'banking',
  'insurance',
  'legal_account',
  'prof_other',
  'health',
  'social_care',
] as const;
const columns8 = [
  'wholesale',
  'retail',
  'transport',
  'logistics',
  'hotels',
  'food_service',
  'banking',
  'insurance',
  'legal_account',
  'prof_other',
  'admin_support',
  'health',
  'social_care',
  'arts_sport',
  'personal_household',
] as const;
const columns9 = [
  'wholesale',
  'retail',
  'transport',
  'logistics',
  'banking',
  'insurance',
  'legal_account',
  'prof_other',
  'health',
  'social_care',
] as const;
const columns10 = [
  'mining',
  'mfg_food',
  'mfg_light',
  'mfg_process',
  'mfg_metal',
  'mfg_elec_veh',
  'utilities',
  'wholesale',
  'retail',
  'transport',
  'logistics',
  'hotels',
  'food_service',
  'banking',
  'insurance',
  'legal_account',
  'prof_other',
  'admin_support',
  'public_admin',
  'education',
  'health',
  'social_care',
  'arts_sport',
  'personal_household',
] as const;
const columns11 = [
  'wholesale',
  'retail',
  'transport',
  'logistics',
  'hotels',
  'food_service',
  'banking',
  'insurance',
  'legal_account',
  'prof_other',
  'health',
  'social_care',
] as const;
const columns12 = [
  'mining',
  'mfg_food',
  'mfg_light',
  'mfg_process',
  'mfg_metal',
  'mfg_elec_veh',
  'utilities',
  'wholesale',
  'retail',
  'transport',
  'logistics',
  'hotels',
  'food_service',
  'info_comms',
  'banking',
  'insurance',
  'real_estate',
  'legal_account',
  'prof_other',
  'admin_support',
  'public_admin',
  'education',
  'health',
  'social_care',
  'arts_sport',
  'personal_household',
] as const;
const columns13 = [
  'wholesale',
  'retail',
  'hotels',
  'food_service',
  'banking',
  'insurance',
  'legal_account',
  'prof_other',
] as const;
const columns14 = [
  'wholesale',
  'retail',
  'transport',
  'logistics',
  'health',
  'social_care',
] as const;
const columns15 = [
  'mfg_light',
  'mfg_process',
  'mfg_metal',
  'mfg_elec_veh',
  'wholesale',
  'retail',
  'transport',
  'logistics',
  'hotels',
  'food_service',
  'info_comms',
  'banking',
  'insurance',
  'real_estate',
  'legal_account',
  'prof_other',
  'admin_support',
  'health',
  'social_care',
  'arts_sport',
] as const;
const columns16 = [
  'mining',
  'utilities',
  'wholesale',
  'retail',
  'transport',
  'logistics',
  'hotels',
  'food_service',
  'banking',
  'insurance',
  'legal_account',
  'prof_other',
  'admin_support',
  'public_admin',
  'education',
  'health',
  'social_care',
  'arts_sport',
  'personal_household',
] as const;
const columns17 = [
  'mining',
  'mfg_light',
  'mfg_process',
  'mfg_metal',
  'mfg_elec_veh',
  'wholesale',
  'retail',
  'transport',
  'logistics',
  'hotels',
  'food_service',
  'banking',
  'insurance',
  'legal_account',
  'prof_other',
  'health',
  'social_care',
] as const;
const columns18 = [
  'mining',
  'mfg_food',
  'mfg_light',
  'mfg_process',
  'mfg_metal',
  'mfg_elec_veh',
  'wholesale',
  'retail',
  'transport',
  'logistics',
  'hotels',
  'food_service',
  'banking',
  'insurance',
  'legal_account',
  'prof_other',
  'health',
  'social_care',
  'arts_sport',
  'personal_household',
] as const;
const columns19 = [
  'mining',
  'mfg_light',
  'mfg_process',
  'mfg_metal',
  'mfg_elec_veh',
  'utilities',
  'wholesale',
  'retail',
  'transport',
  'logistics',
  'hotels',
  'food_service',
  'banking',
  'insurance',
  'legal_account',
  'prof_other',
  'health',
  'social_care',
] as const;
const columns20 = [
  'mfg_light',
  'mfg_process',
  'mfg_metal',
  'mfg_elec_veh',
  'wholesale',
  'retail',
  'transport',
  'logistics',
  'hotels',
  'food_service',
  'banking',
  'insurance',
  'real_estate',
  'legal_account',
  'prof_other',
  'admin_support',
  'health',
  'social_care',
  'arts_sport',
  'personal_household',
] as const;
const columns21 = [
  'agri',
  'mining',
  'mfg_light',
  'mfg_process',
  'mfg_metal',
  'mfg_elec_veh',
  'wholesale',
  'retail',
  'transport',
  'logistics',
  'hotels',
  'food_service',
  'banking',
  'insurance',
  'legal_account',
  'prof_other',
  'admin_support',
  'public_admin',
  'education',
  'health',
  'social_care',
  'arts_sport',
  'personal_household',
] as const;
const columns22 = [
  'wholesale',
  'retail',
  'transport',
  'logistics',
  'hotels',
  'food_service',
  'banking',
  'insurance',
  'legal_account',
  'prof_other',
  'admin_support',
  'public_admin',
  'education',
  'health',
  'social_care',
  'arts_sport',
  'personal_household',
] as const;
const columns23 = [
  'mfg_food',
  'mfg_light',
  'mfg_process',
  'mfg_metal',
  'mfg_elec_veh',
  'wholesale',
  'retail',
  'transport',
  'logistics',
  'hotels',
  'food_service',
  'banking',
  'insurance',
  'legal_account',
  'prof_other',
  'admin_support',
  'education',
  'health',
  'social_care',
  'arts_sport',
  'personal_household',
] as const;
const columns24 = [
  'mining',
  'mfg_food',
  'mfg_light',
  'mfg_process',
  'mfg_metal',
  'mfg_elec_veh',
  'wholesale',
  'retail',
  'transport',
  'logistics',
  'hotels',
  'food_service',
  'banking',
  'insurance',
  'legal_account',
  'prof_other',
  'admin_support',
  'public_admin',
  'education',
  'health',
  'social_care',
  'arts_sport',
  'personal_household',
] as const;
const columns25 = [
  'mining',
  'mfg_food',
  'mfg_light',
  'mfg_process',
  'mfg_metal',
  'mfg_elec_veh',
  'wholesale',
  'retail',
  'transport',
  'logistics',
  'hotels',
  'food_service',
  'banking',
  'insurance',
  'legal_account',
  'prof_other',
  'health',
  'social_care',
] as const;
const columns26 = [
  'mining',
  'mfg_light',
  'mfg_process',
  'mfg_metal',
  'mfg_elec_veh',
  'construction',
  'wholesale',
  'retail',
  'transport',
  'logistics',
  'hotels',
  'food_service',
  'banking',
  'insurance',
  'legal_account',
  'prof_other',
  'health',
  'social_care',
] as const;
const columns27 = [
  'mining',
  'mfg_food',
  'mfg_light',
  'mfg_process',
  'mfg_metal',
  'mfg_elec_veh',
  'wholesale',
  'retail',
  'transport',
  'logistics',
  'hotels',
  'food_service',
  'banking',
  'insurance',
  'legal_account',
  'prof_other',
  'admin_support',
  'health',
  'social_care',
  'arts_sport',
  'personal_household',
] as const;
const columns28 = [
  'agri',
  'mining',
  'mfg_food',
  'mfg_light',
  'mfg_process',
  'mfg_metal',
  'mfg_elec_veh',
  'utilities',
  'wholesale',
  'retail',
  'transport',
  'logistics',
  'hotels',
  'food_service',
  'banking',
  'insurance',
  'legal_account',
  'prof_other',
  'admin_support',
  'public_admin',
  'education',
  'health',
  'social_care',
  'arts_sport',
  'personal_household',
] as const;
const columns29 = [
  'mining',
  'mfg_food',
  'mfg_light',
  'mfg_process',
  'mfg_metal',
  'mfg_elec_veh',
  'utilities',
  'wholesale',
  'retail',
  'transport',
  'logistics',
  'hotels',
  'food_service',
  'banking',
  'insurance',
  'legal_account',
  'prof_other',
  'health',
  'social_care',
] as const;
const columns30 = [
  'agri',
  'mining',
  'mfg_food',
  'mfg_light',
  'mfg_process',
  'mfg_metal',
  'mfg_elec_veh',
  'wholesale',
  'retail',
  'transport',
  'logistics',
  'hotels',
  'food_service',
  'banking',
  'insurance',
  'legal_account',
  'prof_other',
  'health',
  'social_care',
] as const;
const listUndataAccounts = guesses(
  'of GDP',
  from.undataAccounts,
  words(
    'UNdata, National Accounts Official Country Data, Table 2.4, series 1000, ISIC rev. 4 ',
    {
      'wholesale retail': 'G',
      'transport logistics': 'H',
      'hotels food_service': 'I',
      'banking insurance': 'K',
      'legal_account prof_other': 'M',
      'health social_care': 'Q',
      'arts_sport personal_household': 'R+S+T',
      rest: 'C',
    },
    ' over B.1*g, {year}',
  ),
  {
    error: noneKnown,
    note: words('The country reports ', {
      mfg_elec_veh:
        'manufacturing as 8.4% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere. Nobody is found here in its survey. We took 0.089 of 1,000 workers, no more than half of the smallest kind of business that it counts',
      'wholesale retail':
        'trade as 8.9% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
      transport:
        'transport and storage as 2.9% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
      logistics:
        'transport and storage as 2.9% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere. The survey finds nobody here, but nearly every country with a similar income has people in it. We took 6.0 of 1,000 workers, by the part of the section that they have',
      'hotels food_service':
        'hotels and restaurants as 2.0% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
      banking:
        'finance and insurance as 1.5% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
      insurance:
        'finance and insurance as 1.5% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere. Nobody is found here in its survey. We took 0.017 of 1,000 workers, no more than half of the smallest kind of business that it counts',
      legal_account:
        'professional services, support services, other services as 0.4% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere. The survey finds nobody here, but nearly every country with a similar income has people in it. We took 0.63 of 1,000 workers, by the part of the section that they have One worker here counts as 0.71 of the average one, the middle of 33 countries',
      prof_other:
        'professional services, support services, other services as 0.4% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere. One worker here counts as 1.09 of the average one, the middle of 33 countries',
      'admin_support arts_sport personal_household':
        'professional services, support services, other services as 0.4% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
      'health social_care':
        'health and social work as 2.9% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
      rest: 'manufacturing as 8.4% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
    }),
    method: method.sectorAccounts,
  },
);
const listOecdSupplyUse = guesses(
  'of GDP',
  from.oecdSupplyUse,
  'OECD DF_USEVA_T1600 (supply-and-use tables), B1G at basic prices, activities A03 A02 A01 B C23 C26 C17 C18 C29 C20 C22 C21 C33 C30 C27 C28 C24 C19 C25 C16 C31_32 C13T15 C10T12 D E36 E37T39 F G47 G45 G46 H52 H50 H51 H49 H53 I J58 J61 J59_60 J62_63 K66 K65 K64 L68B L68A M72 M73 M71 M74_75 M69_70 N79 N78 N77 N80T82 O P Q86 Q87_88 R93 R90T92 S94 S95 S96 T U, over GDP from DF_TABLE1_OUTPUT',
  { error: noneKnown, note: note.sectorValueAdded4, method: method.sectorSplit },
);
const listOecdSupplyUseLawFirms = guesses(
  'of GDP',
  from.oecdSupplyUse,
  'OECD DF_USEVA_T1600 (supply-and-use tables), B1G at basic prices, activities A03 A02 A01 B C23 C26 C17 C18 C29 C20 C22 C21 C33 C30 C27 C28 C24 C19 C25 C16 C31_32 C13T15 C10T12 D E36 E37T39 F G47 G45 G46 H52 H50 H51 H49 H53 I J58 J61 J59_60 J62_63 K66 K65 K64 L68B L68A M72 M73 M71 M74_75 M69_70 N79 N78 N77 N80T82 O P Q86 Q87_88 R93 R90T92 S94 S95 S96 T U, over GDP from DF_TABLE1_OUTPUT',
  {
    error: noneKnown,
    note: words(
      'Law and accounting, head offices and consulting together are 1.6168% of GDP. Law and accounting get 49.3% of that, their part of the value added of the two in the business statistics in ',
      {
        legal_account: '2023',
        prof_other:
          '2023. The rest of it is here, with engineers, researchers, advertising and others',
      },
    ),
    method: method.lawFirms,
  },
);
const listWbWdiUnidoFood = guesses(
  'of GDP',
  from.wbWdiUnidoFood,
  'NV.MNF.FBTO.ZS.UN, mean of 2021, 2022, 2023, times all of manufacturing: UNdata, National Accounts Official Country Data, Table 2.4, series 1000, ISIC rev. 4 C over B.1*g, {year}',
  {
    error: noneKnown,
    note: 'The OECD publishes a group that holds this and another kind of business: the group is split by employment Of what factories add, 36% is from food, drink and tobacco, as UNIDO says; shared by workers it would be 26%',
    method: method.foodFactories,
  },
);
const listUndataAccountsFoodFactories = guesses(
  'of GDP',
  from.undataAccounts,
  'UNdata, National Accounts Official Country Data, Table 2.4, series 1000, ISIC rev. 4 C over B.1*g, {year}',
  {
    error: noneKnown,
    note: words(
      'The country reports manufacturing as 10.4% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere. ',
      {
        mfg_elec_veh:
          'The newest survey finds nobody here. We took 0.27 of 1,000 workers, from its 5 newest surveys, 2019 to 2023 Of',
        rest: 'Of',
      },
      ' what factories add, 53% is from food, drink and tobacco, as UNIDO says; shared by workers it would be 53%',
    ),
    method: method.foodFactories,
  },
);
const listOecdSupplyUseFoodFactories = guesses(
  'of GDP',
  from.oecdSupplyUse,
  'OECD DF_USEVA_T1600 (supply-and-use tables), B1G at basic prices, activities A03 A02 A01 B07 B05 B06 B08 B09 C D E36 E37T39 F42 F43 F41 G46 G45 G47 H49 H50 H53 H51 H52 I55 I56 J63 J62 J60 J58 J59 J61 K65 K64 K66 L68B L68A M N O P Q86 Q87_88 R S, over GDP from DF_TABLE1_OUTPUT',
  {
    error: noneKnown,
    note: 'The OECD publishes a group that holds this and another kind of business: the group is split by employment Of what factories add, 36% is from food, drink and tobacco, as UNIDO says; shared by workers it would be 26%',
    method: method.foodFactories,
  },
);
const listEurostatNama = guesses(
  'of GDP',
  from.eurostatNama,
  'Eurostat nama_10_a64 (B1G, current prices) over nama_10_gdp (B1GQ): NACE I',
  { error: noneKnown, note: note.sectorValueAdded, method: method.sectorSplit },
);
const listEurostatNamaLawFirms = guesses(
  'of GDP',
  from.eurostatNama,
  words('Eurostat nama_10_a64 (B1G, current prices) over nama_10_gdp (B1GQ): NACE ', {
    legal_account: 'M69_M70',
    prof_other: 'M71 + M72 + M73 + M74_M75 + part of M69_M70',
  }),
  {
    error: noneKnown,
    note: words(
      'Law and accounting, head offices and consulting together are 2.6958% of GDP. Law and accounting get 63.0% of that, their part of the value added of the two in the business statistics in ',
      {
        legal_account: '2024',
        prof_other:
          '2024. The rest of it is here, with engineers, researchers, advertising and others',
      },
    ),
    method: method.lawFirms,
  },
);
const listWbWdiUnidoFoodIndustryAccounts = guesses(
  'of GDP',
  from.wbWdiUnidoFood,
  'NV.MNF.FBTO.ZS.UN, mean of 2021, 2022, 2023 from UNIDO applied within manufacturing. UNdata, National Accounts Official Country Data, Table 2.4, series 1000, {year}, ISIC Rev. 4 C over B.1*g.',
  {
    error: noneKnown,
    note: 'The published total is 5.980% of GDP. The split uses jobs in each industry times the median relative output per worker in detailed accounts. UNIDO puts food, drink and tobacco at 26.391% of manufacturing. The other four industries divide the rest.',
    method: method.industryAccounts,
  },
);
const listUndataAccountsIndustryAccounts = guesses(
  'of GDP',
  from.undataAccounts,
  words(
    'UNdata, National Accounts Official Country Data, Table 2.4, series 1000, {year}, ISIC Rev. 4 ',
    {
      mining: 'B+C+D+E less reported components',
      'wholesale retail': 'G',
      'transport logistics': 'H',
      'hotels food_service': 'I',
      'banking insurance': 'K',
      'legal_account prof_other': 'M',
      'health social_care': 'Q',
      rest: 'C',
    },
    ' over B.1*g.',
  ),
  {
    error: noneKnown,
    note: words('The published total is ', {
      'wholesale retail':
        '11.329% of GDP. The split uses jobs in each industry times the median relative output per worker in detailed accounts.',
      'transport logistics':
        '7.054% of GDP. The split uses jobs in each industry times the median relative output per worker in detailed accounts.',
      'hotels food_service':
        '2.768% of GDP. The split uses jobs in each industry times the median relative output per worker in detailed accounts.',
      'banking insurance':
        '2.224% of GDP. The split uses jobs in each industry times the median relative output per worker in detailed accounts.',
      'legal_account prof_other':
        '2.320% of GDP. The split uses jobs in each industry times the median relative output per worker in detailed accounts.',
      'health social_care':
        '2.387% of GDP. The split uses jobs in each industry times the median relative output per worker in detailed accounts.',
      rest: '5.980% of GDP. The split uses jobs in each industry times the median relative output per worker in detailed accounts. UNIDO puts food, drink and tobacco at 26.391% of manufacturing. The other four industries divide the rest.',
    }),
    method: method.industryAccounts,
  },
);
const listUnAmaBranches = guesses(
  'of GDP',
  from.unAmaBranches,
  words(
    'UNdata, National Accounts Estimates of Main Aggregates, value added by economic activity, US dollars: ISIC rev. 3 ',
    {
      'mining utilities': 'C-E less D,',
      'mfg_food mfg_light mfg_process mfg_metal mfg_elec_veh': 'D,',
      'wholesale retail hotels food_service': 'G-H,',
      'transport logistics info_comms': 'I,',
      rest: 'J-P,',
    },
    ' over GDP, {year}',
  ),
  {
    error: noneKnown,
    note: words('', {
      'mining utilities':
        'Mining and utilities together are 1.0% of GDP. What the ground earns is 0.2% of GDP (World Bank, mean of 2015 to 2017); utilities of this size would usually add 0.2%. The branch is too small for both, so each was cut to 89%.',
      'wholesale retail hotels food_service':
        'The branch, trade, hotels and restaurants, is 5.4% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
      'transport logistics info_comms':
        'The branch, transport and communication, is 3.9% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
      legal_account:
        'The branch, all other services, is 31.6% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere. One worker here counts as 0.71 of the average one, the middle of 33 countries',
      prof_other:
        'The branch, all other services, is 31.6% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere. One worker here counts as 1.09 of the average one, the middle of 33 countries',
      social_care:
        'The branch, all other services, is 31.6% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere. Nobody is found here in its 2 newest surveys, 2014 to 2020. We took 0.055 of 1,000 workers, no more than half of the smallest kind of business that it counts',
      rest: 'The branch, all other services, is 31.6% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
    }),
    method: method.sectorUn,
  },
);
const listUnAmaBranchesFoodFactories = guesses(
  'of GDP',
  from.unAmaBranches,
  'UNdata, National Accounts Estimates of Main Aggregates, value added by economic activity, US dollars: ISIC rev. 3 D, over GDP, {year}',
  {
    error: noneKnown,
    note: 'The branch, manufacturing, is 12.0% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere. Of what factories add, 88% is from food, drink and tobacco, as UNIDO says; shared by workers it would be 26%',
    method: method.foodFactories,
  },
);
const listOecdTiva2026 = guesses(
  'of GDP',
  from.oecdTiva2026,
  words(
    'OECD TiVA 2026 edition, DF_MAINLV, VALU, ACTIVITY ',
    {
      'hotels food_service': 'I,',
      'banking insurance': 'K,',
      'legal_account prof_other': 'M,',
      'health social_care': 'Q,',
      rest: 'G,',
    },
    ' {year}, over World Bank NY.GDP.MKTP.CD of the same year',
  ),
  {
    error: noneKnown,
    note: words(
      'TiVA gives ',
      {
        'hotels food_service': 'I',
        'banking insurance': 'K',
        'legal_account prof_other': 'M',
        'health social_care': 'Q',
        rest: 'G',
      },
      ' as one group; split by the number of people who work in each part.',
    ),
    method: method.tivaSplit,
  },
);

export const valueAdded = {
  AFG: listUndataAccounts.of(
    row(columns)([
      0.01264, 0.067871, 0.00046662, 0.0030287, 0.00017269, 0.0046977, 0.08472, 0.025786, 0.0036401,
      0.0052916, 0.014456, 0.014524, 0.00027546, 0.00012734, 0.0006129, 0.0013239, 0.028724,
      0.00051022, 0.000034508, 0.0016364,
    ]),
    2024,
    {
      at: words(
        'UNdata, National Accounts Official Country Data, Table 2.4, series 1100, ISIC rev. 4 ',
        {
          'wholesale retail': 'G',
          'transport logistics': 'H',
          'hotels food_service': 'I',
          'banking insurance': 'K',
          'legal_account prof_other admin_support arts_sport personal_household': 'M+N+R+S+T',
          'health social_care': 'Q',
          rest: 'C',
        },
        ' over B.1*g, 2024',
      ),
    },
  ),
  AGO: listUndataAccounts.of(
    row(columns2)([
      0.015693, 0.01134, 0.024222, 0.0095743, 0.0077371, 0.016709, 0.17604, 0.022494, 0.0058097,
      0.0071283, 0.0076361, 0.016436, 0.00048536, 0.002864, 0.0045, 0.05284, 0.072196, 0.033063,
      0.013517, 0.0012222, 0.00019397, 0.0043768,
    ]),
    2025,
    {
      at: words(
        'UNdata, National Accounts Official Country Data, Table 2.4, series 1000, ISIC rev. 4 ',
        {
          'wholesale retail': 'G',
          'transport logistics': 'H',
          'hotels food_service': 'I',
          'banking insurance': 'K',
          'legal_account prof_other admin_support': 'M+N',
          'public_admin education health social_care': 'O+P+Q',
          'arts_sport personal_household': 'R+S+T',
          rest: 'C',
        },
        ' over B.1*g, 2025',
      ),
      note: words('The country reports ', {
        'wholesale retail':
          'trade as 19.3% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        'transport logistics':
          'transport and storage as 2.8% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        'hotels food_service':
          'hotels and restaurants as 1.5% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        banking:
          'finance and insurance as 1.7% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        insurance:
          'finance and insurance as 1.7% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere. The newest survey finds nobody here. We took 0.18 of 1,000 workers, from its 5 newest surveys, 2021 to 2025',
        legal_account:
          'professional services, support services as 6.0% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere. One worker here counts as 0.71 of the average one, the middle of 33 countries',
        prof_other:
          'professional services, support services as 6.0% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere. One worker here counts as 1.09 of the average one, the middle of 33 countries',
        admin_support:
          'professional services, support services as 6.0% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        'public_admin education health social_care':
          'the state and defence, education, health and social work as 12.0% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        'arts_sport personal_household':
          'other services as 0.5% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        rest: 'manufacturing as 6.9% of GDP; inside it split as in the OECD’s tables on trade in value added (TiVA 2026 edition, 2022).',
      }),
    },
  ),
  ALB: joined(
    listOecdSupplyUse.of({ hotels: 0.011396, food_service: 0.038217 }, 2024),
    listOecdSupplyUseLawFirms.of({ legal_account: 0.0079708, prof_other: 0.023123 }, 2024),
  ),
  ARE: listUndataAccounts.of(
    row(columns)([
      0.010494, 0.011501, 0.040868, 0.012142, 0.017279, 0.067803, 0.06109, 0.050957, 0.021153,
      0.010477, 0.01444, 0.096954, 0.010985, 0.0027241, 0.017816, 0.032234, 0.018788, 0.00065234,
      0.00071264, 0.012227,
    ]),
    2025,
    {
      at: words(
        'UNdata, National Accounts Official Country Data, Table 2.4, series 1100, ISIC rev. 4 ',
        {
          'wholesale retail': 'G',
          'transport logistics': 'H',
          'hotels food_service': 'I',
          'banking insurance': 'K',
          'legal_account prof_other admin_support': 'M+N',
          'health social_care': 'Q',
          'arts_sport personal_household': 'R+S+T',
          rest: 'C',
        },
        ' over B.1*g, 2025',
      ),
      note: words('The country reports ', {
        'wholesale retail':
          'trade as 12.9% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        'transport logistics':
          'transport and storage as 7.2% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        'hotels food_service':
          'hotels and restaurants as 2.5% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        'banking insurance':
          'finance and insurance as 10.8% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        legal_account:
          'professional services, support services as 5.3% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere. One worker here counts as 0.71 of the average one, the middle of 33 countries',
        prof_other:
          'professional services, support services as 5.3% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere. One worker here counts as 1.09 of the average one, the middle of 33 countries',
        admin_support:
          'professional services, support services as 5.3% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        'health social_care':
          'health and social work as 1.9% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        'arts_sport personal_household':
          'other services as 1.3% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        rest: 'manufacturing as 9.2% of GDP; inside it split as in the OECD’s tables on trade in value added (TiVA 2026 edition, 2022).',
      }),
    },
  ),
  ARG: listOecdSupplyUse.of(
    { legal_account: 0.018241, prof_other: 0.026684, health: 0.03843, social_care: 0.0053634 },
    2022,
    {
      at: 'OECD DF_USEVA_T1600 (supply-and-use tables), B1G at basic prices, activities A03 A02 A01 B05 B09 B08 B07 B06 C33 C30 C29 C28 C27 C26 C25 C24 C23 C22 C21 C20 C19 C18 C17 C16 C15 C14 C13 C12 C11 C10 C31_32 D E36 E37T39 F G47 G46 G45 H53 H52 H51 H50 H49 I56 I55 J61 J58 J62_63 J59_60 K66 K65 K64 L68B L68A M N O P Q R S96 S95 S94 T, over GDP from DF_TABLE1_OUTPUT',
    },
  ),
  ARM: joined(
    listWbWdiUnidoFood.of({ mfg_food: 0.05505 }, 2025, {
      note: 'The country reports manufacturing as 10.4% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere. Of what factories add, 53% is from food, drink and tobacco, as UNIDO says; shared by workers it would be 53%',
    }),
    listUndataAccountsFoodFactories.of(
      { mfg_light: 0.025403, mfg_process: 0.011286, mfg_metal: 0.011818, mfg_elec_veh: 0.00037696 },
      2025,
    ),
    listUndataAccounts.of(
      row(columns3)([
        0.018364, 0.12552, 0.032762, 0.0043665, 0.0072134, 0.015128, 0.092206, 0.0047008, 0.0055517,
        0.013369, 0.047786, 0.00042942, 0.015918, 0.018561,
      ]),
      2025,
      {
        at: words(
          'UNdata, National Accounts Official Country Data, Table 2.4, series 1000, ISIC rev. 4 ',
          {
            'transport logistics': 'H',
            'hotels food_service': 'I',
            'banking insurance': 'K',
            'legal_account prof_other': 'M',
            'health social_care': 'Q',
            'arts_sport personal_household': 'R+S+T',
            rest: 'G',
          },
          ' over B.1*g, 2025',
        ),
        note: words('The country reports ', {
          'transport logistics':
            'transport and storage as 3.7% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
          'hotels food_service':
            'hotels and restaurants as 2.2% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
          'banking insurance':
            'finance and insurance as 9.7% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
          legal_account:
            'professional services as 1.9% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere. One worker here counts as 0.71 of the average one, the middle of 33 countries',
          prof_other:
            'professional services as 1.9% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere. One worker here counts as 1.09 of the average one, the middle of 33 countries',
          health:
            'health and social work as 4.8% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
          social_care:
            'health and social work as 4.8% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere. The newest survey finds nobody here. We took 0.72 of 1,000 workers, from its 5 newest surveys, 2019 to 2023',
          'arts_sport personal_household':
            'other services as 3.4% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
          rest: 'trade as 14.4% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        }),
      },
    ),
  ),
  AUS: joined(
    listWbWdiUnidoFood.of({ mfg_food: 0.013566 }, 2023, {
      at: 'NV.MNF.FBTO.ZS.UN, mean of 2022, 2023, 2024, times all of manufacturing: OECD DF_USEVA_T1600 (supply-and-use tables), B1G at basic prices, activities A03 A02 A01 B07 B05 B06 B08 B09 C D E36 E37T39 F42 F43 F41 G46 G45 G47 H49 H50 H53 H51 H52 I55 I56 J63 J62 J60 J58 J59 J61 K65 K64 K66 L68B L68A M N O P Q86 Q87_88 R S, over GDP from DF_TABLE1_OUTPUT',
      note: 'The OECD publishes a group that holds this and another kind of business: the group is split by employment Of what factories add, 24% is from food, drink and tobacco, as UNIDO says; shared by workers it would be 25%',
    }),
    listOecdSupplyUseFoodFactories.of(
      { mfg_light: 0.011105, mfg_process: 0.0076548, mfg_metal: 0.016657, mfg_elec_veh: 0.0078321 },
      2023,
      {
        note: 'The OECD publishes a group that holds this and another kind of business: the group is split by employment Of what factories add, 24% is from food, drink and tobacco, as UNIDO says; shared by workers it would be 25%',
      },
    ),
    listOecdSupplyUse.of({ legal_account: 0.017976, prof_other: 0.038136 }, 2023, {
      at: 'OECD DF_USEVA_T1600 (supply-and-use tables), B1G at basic prices, activities A03 A02 A01 B07 B05 B06 B08 B09 C D E36 E37T39 F42 F43 F41 G46 G45 G47 H49 H50 H53 H51 H52 I55 I56 J63 J62 J60 J58 J59 J61 K65 K64 K66 L68B L68A M N O P Q86 Q87_88 R S, over GDP from DF_TABLE1_OUTPUT',
    }),
  ),
  AUT: joined(
    listEurostatNama.of({ hotels: 0.013738, food_service: 0.02591 }, 2025),
    listEurostatNamaLawFirms.of({ legal_account: 0.016975, prof_other: 0.03429 }, 2025),
  ),
  AZE: joined(
    listWbWdiUnidoFoodIndustryAccounts
      .of({ mfg_food: 0.015780893832664837 }, 2025)
      .between(
        { mfg_food: { low: 0, high: 0.059797511890560366 } },
        'Allocation limits given the published total and separately reported parts. Missing lines allow reclassification within the enclosing account. These are not confidence intervals.',
      ),
    listUndataAccountsIndustryAccounts
      .of(
        row(columns4)([
          0.011899898005269072, 0.011854187913398812, 0.012088125286688952, 0.00817440685253869,
          0.033771081907305024, 0.0795200083060279, 0.04916269106581465, 0.021376605880596505,
          0.008936098629556655, 0.018741407683672464, 0.019569231518919913, 0.0026734753458452945,
          0.006808704438294183, 0.016396092066578237, 0.021706079260885084, 0.0021672223642872695,
        ]),
        2025,
        {
          at: words(
            '',
            {
              'wholesale retail':
                'UNdata, National Accounts Official Country Data, Table 2.4, series 1000, 2025, ISIC Rev. 4 G',
              'transport logistics':
                'UNdata, National Accounts Official Country Data, Table 2.4, series 1000, 2025, ISIC Rev. 4 H',
              'hotels food_service':
                'UNdata, National Accounts Official Country Data, Table 2.4, series 1000, 2025, ISIC Rev. 4 I',
              'banking insurance':
                'UNdata, National Accounts Official Country Data, Table 2.4, series 1000, 2025, ISIC Rev. 4 K',
              'legal_account prof_other':
                'UNdata, National Accounts Official Country Data, Table 2.4, series 1000, 2025, ISIC Rev. 4 M',
              'health social_care':
                'UNdata, National Accounts Official Country Data, Table 2.4, series 1000, 2025, ISIC Rev. 4 Q',
              rest: 'NV.MNF.FBTO.ZS.UN, mean of 2021, 2022, 2023 from UNIDO applied within manufacturing. UNdata, National Accounts Official Country Data, Table 2.4, series 1000, 2025, ISIC Rev. 4 C',
            },
            ' over B.1*g.',
          ),
        },
      )
      .between(
        {
          mfg_light: { low: 0, high: 0.059797511890560366 },
          mfg_process: { low: 0, high: 0.059797511890560366 },
          mfg_metal: { low: 0, high: 0.059797511890560366 },
          mfg_elec_veh: { low: 0, high: 0.059797511890560366 },
          wholesale: { low: 0, high: 0.11329109021333292 },
          retail: { low: 0, high: 0.11329109021333292 },
          transport: { low: 0, high: 0.07053929694641115 },
          logistics: { low: 0, high: 0.07053929694641115 },
          hotels: { low: 0, high: 0.02767750631322912 },
          food_service: { low: 0, high: 0.02767750631322912 },
          banking: { low: 0, high: 0.02224270686476521 },
          insurance: { low: 0, high: 0.02224270686476521 },
          legal_account: { low: 0, high: 0.023204796504872418 },
          prof_other: { low: 0, high: 0.023204796504872418 },
          health: { low: 0, high: 0.023873301625172354 },
          social_care: { low: 0, high: 0.023873301625172354 },
        },
        'Allocation limits given the published total and separately reported parts. Missing lines allow reclassification within the enclosing account. These are not confidence intervals.',
      ),
  ),
  BDI: joined(
    listUnAmaBranches.of(
      row(columns5)([
        0.008907, 0.0015357, 0.011697, 0.03921, 0.033763, 0.0012271, 0.00050242, 0.0021089,
        0.0044423, 0.02091, 0.0021712, 0.010111, 0.0052851, 0.011354, 0.027326, 0.023596, 0.081795,
        0.023858, 0.00018932, 0.0027, 0.10652,
      ]),
      2024,
      {
        at: words(
          'UNdata, National Accounts Estimates of Main Aggregates, value added by economic activity, US dollars: ISIC rev. 3 ',
          {
            'mining utilities': 'C-E less D,',
            'wholesale retail hotels food_service': 'G-H,',
            'transport logistics info_comms': 'I,',
            rest: 'J-P,',
          },
          ' over GDP, 2024',
        ),
      },
    ),
    listWbWdiUnidoFood.of({ mfg_food: 0.10532 }, 2024, {
      at: 'NV.MNF.FBTO.ZS.UN, mean of 2013, 2014, 2015, times all of manufacturing: UNdata, National Accounts Estimates of Main Aggregates, value added by economic activity, US dollars: ISIC rev. 3 D, over GDP, 2024',
      note: 'The branch, manufacturing, is 12.0% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere. Of what factories add, 88% is from food, drink and tobacco, as UNIDO says; shared by workers it would be 26%',
    }),
    listUnAmaBranchesFoodFactories.of(
      {
        mfg_light: 0.0088076,
        mfg_process: 0.0028826,
        mfg_metal: 0.0022638,
        mfg_elec_veh: 0.00091739,
      },
      2024,
    ),
  ),
  BEL: joined(
    listEurostatNama.of({ hotels: 0.0028294, food_service: 0.015532 }, 2024),
    listEurostatNamaLawFirms.of({ legal_account: 0.024038, prof_other: 0.071441 }, 2024, {
      note: words(
        'Law and accounting, head offices and consulting together are 7.2946% of GDP. Law and accounting get 33.0% of that, their part of the value added of the two in the business statistics in ',
        {
          legal_account: '2024',
          prof_other:
            '2024. The rest of it is here, with engineers, researchers, advertising and others',
        },
      ),
    }),
  ),
  BEN: listUndataAccounts.of(
    row(columns6)([
      0.043106, 0.040109, 0.0041712, 0.0071395, 0.00028627, 0.021611, 0.10825, 0.082542, 0.0053591,
      0.00073306, 0.026899, 0.01398, 0.0015295, 0.002834, 0.011546, 0.0092511, 0.0005452, 0.0011563,
      0.012476,
    ]),
    2025,
    {
      note: words('The country reports ', {
        mfg_elec_veh:
          'manufacturing as 9.5% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere. Nobody is found here in its survey. We took 0.33 of 1,000 workers, no more than half of the smallest kind of business that it counts',
        'wholesale retail':
          'trade as 13.0% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        'transport logistics':
          'transport and storage as 8.8% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        'hotels food_service':
          'hotels and restaurants as 2.8% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        'banking insurance':
          'finance and insurance as 1.6% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        legal_account:
          'professional services as 1.4% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere. One worker here counts as 0.71 of the average one, the middle of 33 countries',
        prof_other:
          'professional services as 1.4% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere. One worker here counts as 1.09 of the average one, the middle of 33 countries',
        'health social_care':
          'health and social work as 1.0% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        'arts_sport personal_household':
          'other services as 1.4% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        rest: 'manufacturing as 9.5% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
      }),
    },
  ),
  BFA: joined(
    estimated(
      ofGdp({ mfg_food: 0.040602 }),
      method.foodFactories,
      from.insdBfaAccounts2022.at(
        'value added by branch, base 2022, B2.1 over B2, times all of manufacturing: UNdata, National Accounts Official Country Data, Table 2.4, series 1000, ISIC rev. 4 C over B.1*g, 2025',
        2025,
        'The country reports manufacturing as 6.6% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere. Of what factories add, 61% is from food, drink and tobacco, as the country’s own accounts of 2022 say; shared by workers it would be 55%',
      ),
    ),
    listUndataAccountsFoodFactories.of(
      {
        mfg_light: 0.011734,
        mfg_process: 0.0095429,
        mfg_metal: 0.0034203,
        mfg_elec_veh: 0.00087643,
      },
      2025,
      {
        note: 'The country reports manufacturing as 6.6% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere. Of what factories add, 61% is from food, drink and tobacco, as the country’s own accounts of 2022 say; shared by workers it would be 55%',
      },
    ),
    listUndataAccounts.of(
      row(columns3)([
        0.044336, 0.063399, 0.010075, 0.0015449, 0.00028206, 0.014814, 0.012498, 0.003179,
        0.0017351, 0.0035905, 0.025678, 0.0001405, 0.0019815, 0.024382,
      ]),
      2025,
      {
        at: words(
          'UNdata, National Accounts Official Country Data, Table 2.4, series 1000, ISIC rev. 4 ',
          {
            'transport logistics': 'H',
            'hotels food_service': 'I',
            'banking insurance': 'K',
            'legal_account prof_other': 'M',
            'health social_care': 'Q',
            'arts_sport personal_household': 'R+S+T',
            rest: 'G',
          },
          ' over B.1*g, 2025',
        ),
        note: words('The country reports ', {
          'transport logistics':
            'transport and storage as 1.2% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
          'hotels food_service':
            'hotels and restaurants as 1.5% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
          'banking insurance':
            'finance and insurance as 1.6% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
          legal_account:
            'professional services as 0.5% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere. One worker here counts as 0.71 of the average one, the middle of 33 countries',
          prof_other:
            'professional services as 0.5% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere. One worker here counts as 1.09 of the average one, the middle of 33 countries',
          health:
            'health and social work as 2.6% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
          social_care:
            'health and social work as 2.6% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere. Nobody is found here in its 2 newest surveys, 2018 to 2023. We took 0.083 of 1,000 workers, no more than half of the smallest kind of business that it counts',
          'arts_sport personal_household':
            'other services as 2.6% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
          rest: 'trade as 10.8% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        }),
      },
    ),
  ),
  BGD: listOecdTiva2026.of(
    row(columns7)([
      0.010406, 0.083503, 0.0008808, 0.020774, 0.030561, 0.0027844, 0.0083148, 0.017295, 0.03503,
      0.00018386,
    ]),
    2022,
  ),
  BHR: listUndataAccounts.of(
    row(columns6)([
      0.036359, 0.029002, 0.048561, 0.050683, 0.034062, 0.016036, 0.016702, 0.023403, 0.018624,
      0.006106, 0.010346, 0.14064, 0.024478, 0.0046246, 0.015741, 0.02115, 0.0069776, 0.0025877,
      0.024163,
    ]),
    2024,
    {
      at: words(
        'UNdata, National Accounts Official Country Data, Table 2.4, series 100, ISIC rev. 4 ',
        {
          'wholesale retail': 'G',
          'transport logistics': 'H',
          'hotels food_service': 'I',
          'banking insurance': 'K',
          'legal_account prof_other': 'M',
          'health social_care': 'Q',
          'arts_sport personal_household': 'R+S+T',
          rest: 'C',
        },
        ' over B.1*g, 2024',
      ),
      note: words('The country reports ', {
        'wholesale retail':
          'trade as 3.3% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        'transport logistics':
          'transport and storage as 4.2% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        'hotels food_service':
          'hotels and restaurants as 1.6% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        'banking insurance':
          'finance and insurance as 16.5% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        legal_account:
          'professional services as 2.0% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere. One worker here counts as 0.71 of the average one, the middle of 33 countries',
        prof_other:
          'professional services as 2.0% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere. One worker here counts as 1.09 of the average one, the middle of 33 countries',
        'health social_care':
          'health and social work as 2.8% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        'arts_sport personal_household':
          'other services as 2.7% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        rest: 'manufacturing as 19.9% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
      }),
    },
  ),
  BHS: listUndataAccounts.of(
    row(columns6)([
      0.0025028, 0.001521, 0.00017879, 0.0020294, 0.00006617, 0.028093, 0.083054, 0.022947,
      0.022542, 0.083939, 0.040444, 0.062951, 0.01921, 0.013697, 0.019384, 0.019335, 0.00093456,
      0.033356, 0.046413,
    ]),
    2024,
    {
      note: words('The country reports ', {
        mfg_elec_veh:
          'manufacturing as 0.6% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere. Nobody is found here in its 3 newest surveys, 2019 to 2024. We took 0.30 of 1,000 workers, no more than half of the smallest kind of business that it counts',
        'wholesale retail':
          'trade as 11.1% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        'transport logistics':
          'transport and storage as 4.5% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        'hotels food_service':
          'hotels and restaurants as 12.4% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        'banking insurance':
          'finance and insurance as 8.2% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        legal_account:
          'professional services as 3.3% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere. One worker here counts as 0.71 of the average one, the middle of 33 countries',
        prof_other:
          'professional services as 3.3% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere. One worker here counts as 1.09 of the average one, the middle of 33 countries',
        'health social_care':
          'health and social work as 2.0% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        'arts_sport personal_household':
          'other services as 8.0% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        rest: 'manufacturing as 0.6% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
      }),
    },
  ),
  BIH: joined(
    listWbWdiUnidoFood.of({ mfg_food: 0.019283 }, 2024, {
      at: 'NV.MNF.FBTO.ZS.UN, mean of 2021, 2022, 2023, times all of manufacturing: UNdata, National Accounts Official Country Data, Table 2.4, series 1100, ISIC rev. 4 C over B.1*g, 2024',
      note: 'The country reports manufacturing as 12.7% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere. Of what factories add, 15% is from food, drink and tobacco, as UNIDO says; shared by workers it would be 16%',
    }),
    listUndataAccountsFoodFactories.of(
      { mfg_light: 0.038783, mfg_process: 0.022921, mfg_metal: 0.032378, mfg_elec_veh: 0.013618 },
      2024,
      {
        at: 'UNdata, National Accounts Official Country Data, Table 2.4, series 1100, ISIC rev. 4 C over B.1*g, 2024',
        note: 'The country reports manufacturing as 12.7% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere. Of what factories add, 15% is from food, drink and tobacco, as UNIDO says; shared by workers it would be 16%',
      },
    ),
    listUndataAccounts.of(
      row(columns3)([
        0.045061, 0.10611, 0.02358, 0.010986, 0.0055002, 0.015482, 0.029244, 0.0077668, 0.011591,
        0.01989, 0.044994, 0.0045042, 0.010398, 0.017192,
      ]),
      2024,
      {
        at: words(
          'UNdata, National Accounts Official Country Data, Table 2.4, series 1100, ISIC rev. 4 ',
          {
            'transport logistics': 'H',
            'hotels food_service': 'I',
            'banking insurance': 'K',
            'legal_account prof_other': 'M',
            'health social_care': 'Q',
            'arts_sport personal_household': 'R+S+T',
            rest: 'G',
          },
          ' over B.1*g, 2024',
        ),
        note: words('The country reports ', {
          'transport logistics':
            'transport and storage as 3.5% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
          'hotels food_service':
            'hotels and restaurants as 2.1% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
          'banking insurance':
            'finance and insurance as 3.7% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
          legal_account:
            'professional services as 3.1% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere. One worker here counts as 0.71 of the average one, the middle of 33 countries',
          prof_other:
            'professional services as 3.1% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere. One worker here counts as 1.09 of the average one, the middle of 33 countries',
          'health social_care':
            'health and social work as 4.9% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
          'arts_sport personal_household':
            'other services as 2.8% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
          rest: 'trade as 15.1% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        }),
      },
    ),
  ),
  BLR: joined(
    listWbWdiUnidoFood.of({ mfg_food: 0.057381 }, 2025, {
      at: 'NV.MNF.FBTO.ZS.UN, mean of 2020, 2021, 2022, times all of manufacturing: UNdata, National Accounts Official Country Data, Table 2.4, series 1100, ISIC rev. 4 C over B.1*g, 2025',
      note: 'The country reports manufacturing as 20.5% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere. Of what factories add, 28% is from food, drink and tobacco, as UNIDO says; shared by workers it would be 23%',
    }),
    listUndataAccountsFoodFactories.of(
      { mfg_light: 0.031019, mfg_process: 0.051433, mfg_metal: 0.038272, mfg_elec_veh: 0.026956 },
      2025,
      {
        at: 'UNdata, National Accounts Official Country Data, Table 2.4, series 1100, ISIC rev. 4 C over B.1*g, 2025',
        note: 'The country reports manufacturing as 20.5% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere. Of what factories add, 28% is from food, drink and tobacco, as UNIDO says; shared by workers it would be 23%',
      },
    ),
    listUndataAccounts.of(
      row(columns3)([
        0.025112, 0.069748, 0.040842, 0.011173, 0.0025948, 0.010173, 0.031155, 0.0048934, 0.0053569,
        0.020623, 0.038977, 0.0038916, 0.011195, 0.010632,
      ]),
      2025,
      {
        at: words(
          'UNdata, National Accounts Official Country Data, Table 2.4, series 1100, ISIC rev. 4 ',
          {
            'transport logistics': 'H',
            'hotels food_service': 'I',
            'banking insurance': 'K',
            'legal_account prof_other': 'M',
            'health social_care': 'Q',
            'arts_sport personal_household': 'R+S+T',
            rest: 'G',
          },
          ' over B.1*g, 2025',
        ),
        note: words('The country reports ', {
          'transport logistics':
            'transport and storage as 5.2% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
          'hotels food_service':
            'hotels and restaurants as 1.3% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
          'banking insurance':
            'finance and insurance as 3.6% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
          legal_account:
            'professional services as 2.6% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere. One worker here counts as 0.71 of the average one, the middle of 33 countries',
          prof_other:
            'professional services as 2.6% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere. One worker here counts as 1.09 of the average one, the middle of 33 countries',
          'health social_care':
            'health and social work as 4.3% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
          'arts_sport personal_household':
            'other services as 2.2% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
          rest: 'trade as 9.5% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        }),
      },
    ),
  ),
  BLZ: listUndataAccounts.of(
    row(columns6)([
      0.022363, 0.017362, 0.013214, 0.010673, 0.0023276, 0.038039, 0.099992, 0.03242, 0.012967,
      0.010743, 0.065058, 0.073166, 0.0088729, 0.0024983, 0.0045691, 0.015909, 0.0017074, 0.0054894,
      0.021174,
    ]),
    2024,
    {
      note: words('The country reports ', {
        'wholesale retail':
          'trade as 13.8% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        'transport logistics':
          'transport and storage as 4.5% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        'hotels food_service':
          'hotels and restaurants as 7.6% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        'banking insurance':
          'finance and insurance as 8.2% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        legal_account:
          'professional services as 0.7% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere. One worker here counts as 0.71 of the average one, the middle of 33 countries',
        prof_other:
          'professional services as 0.7% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere. One worker here counts as 1.09 of the average one, the middle of 33 countries',
        'health social_care':
          'health and social work as 1.8% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        'arts_sport personal_household':
          'other services as 2.7% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        rest: 'manufacturing as 6.6% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
      }),
    },
  ),
  BOL: joined(
    listWbWdiUnidoFood.of({ mfg_food: 0.064533 }, 2024, {
      at: 'NV.MNF.FBTO.ZS.UN, mean of 2017, 2018, 2019, times all of manufacturing: UNdata, National Accounts Official Country Data, Table 2.4, series 1000, ISIC rev. 4 C over B.1*g, 2024',
      note: 'The country reports manufacturing as 13.1% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere. Of what factories add, 49% is from food, drink and tobacco, as UNIDO says; shared by workers it would be 43%',
    }),
    listUndataAccountsFoodFactories.of(
      { mfg_light: 0.037918, mfg_process: 0.013799, mfg_metal: 0.01346, mfg_elec_veh: 0.00095091 },
      2024,
      {
        note: 'The country reports manufacturing as 13.1% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere. Of what factories add, 49% is from food, drink and tobacco, as UNIDO says; shared by workers it would be 43%',
      },
    ),
    listUndataAccounts.of(
      row(columns8)([
        0.015319, 0.065496, 0.04058, 0.0047552, 0.0025841, 0.04776, 0.042679, 0.00455, 0.0062728,
        0.0083541, 0.016137, 0.03784, 0.002453, 0.0062893, 0.023301,
      ]),
      2024,
      {
        at: words(
          'UNdata, National Accounts Official Country Data, Table 2.4, series 1000, ISIC rev. 4 ',
          {
            'wholesale retail': 'G',
            'transport logistics': 'H',
            'hotels food_service': 'I',
            'banking insurance': 'K',
            'health social_care': 'Q',
            'arts_sport personal_household': 'R+S+T',
            rest: 'M+N',
          },
          ' over B.1*g, 2024',
        ),
        note: words('The country reports ', {
          'transport logistics':
            'transport and storage as 4.5% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
          'hotels food_service':
            'hotels and restaurants as 5.0% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
          'banking insurance':
            'finance and insurance as 4.7% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
          legal_account:
            'professional services, support services as 3.1% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere. One worker here counts as 0.71 of the average one, the middle of 33 countries',
          prof_other:
            'professional services, support services as 3.1% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere. One worker here counts as 1.09 of the average one, the middle of 33 countries',
          admin_support:
            'professional services, support services as 3.1% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
          'health social_care':
            'health and social work as 4.0% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
          'arts_sport personal_household':
            'other services as 3.0% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
          rest: 'trade as 8.1% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        }),
      },
    ),
  ),
  BRA: listOecdSupplyUse.of(
    row(columns9)([
      0.03042, 0.076735, 0.025634, 0.008103, 0.043151, 0.0064539, 0.016157, 0.017023, 0.035683,
      0.0065834,
    ]),
    2021,
    {
      at: 'OECD DF_USEVA_T1600 (supply-and-use tables), B1G at basic prices, activities A B C17 C13 C16 C20 C33 C11 C23 C27 C25 C19 C12 C29 C22 C18 C15 C21 C26 C24 C30 C10 C28 C14 C31_32 D E F G H I55 I56 J61 J58 J59_60 J62_63 K L M N O P Q R S T, over GDP from DF_TABLE1_OUTPUT',
    },
  ),
  BRB: listUndataAccounts.of(
    row(columns)([
      0.024284, 0.0090309, 0.0097877, 0.0059807, 0.00041209, 0.045158, 0.10985, 0.029389, 0.024787,
      0.080392, 0.03137, 0.057204, 0.0048772, 0.0077971, 0.010504, 0.040343, 0.023305, 0.0076946,
      0.0077403, 0.017646,
    ]),
    2024,
    {
      at: words(
        'UNdata, National Accounts Official Country Data, Table 2.4, series 1100, ISIC rev. 4 ',
        {
          'wholesale retail': 'G',
          'transport logistics': 'H',
          'hotels food_service': 'I',
          'banking insurance': 'K',
          'legal_account prof_other admin_support': 'M+N',
          'health social_care': 'Q',
          'arts_sport personal_household': 'R+S+T',
          rest: 'C',
        },
        ' over B.1*g, 2024',
      ),
      note: words('The country reports ', {
        mfg_elec_veh:
          'manufacturing as 4.9% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere. The newest survey finds nobody here. We took 0.56 of 1,000 workers, from its 5 newest surveys, 2018 to 2024',
        'wholesale retail':
          'trade as 15.5% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        'transport logistics':
          'transport and storage as 5.4% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        'hotels food_service':
          'hotels and restaurants as 11.2% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        'banking insurance':
          'finance and insurance as 6.2% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        legal_account:
          'professional services, support services as 5.9% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere. One worker here counts as 0.71 of the average one, the middle of 33 countries',
        prof_other:
          'professional services, support services as 5.9% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere. One worker here counts as 1.09 of the average one, the middle of 33 countries',
        admin_support:
          'professional services, support services as 5.9% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        'health social_care':
          'health and social work as 3.1% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        'arts_sport personal_household':
          'other services as 2.5% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        rest: 'manufacturing as 4.9% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
      }),
    },
  ),
  BRN: listUndataAccounts.of(
    row(columns6)([
      0.053627, 0.036462, 0.05707, 0.021907, 0.001286, 0.030675, 0.028908, 0.0073242, 0.010805,
      0.0022226, 0.011496, 0.051374, 0.0092881, 0.001964, 0.013648, 0.016523, 0.00037037, 0.0018358,
      0.0072054,
    ]),
    2025,
    {
      note: words('The country reports ', {
        mfg_elec_veh:
          'manufacturing as 17.0% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere. The newest survey finds nobody here. We took 0.47 of 1,000 workers, from its 5 newest surveys, 2021 to 2025',
        'wholesale retail':
          'trade as 6.0% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        'transport logistics':
          'transport and storage as 1.8% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        'hotels food_service':
          'hotels and restaurants as 1.4% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        'banking insurance':
          'finance and insurance as 6.1% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        legal_account:
          'professional services as 1.6% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere. One worker here counts as 0.71 of the average one, the middle of 33 countries',
        prof_other:
          'professional services as 1.6% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere. One worker here counts as 1.09 of the average one, the middle of 33 countries',
        'health social_care':
          'health and social work as 1.7% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        'arts_sport personal_household':
          'other services as 0.9% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        rest: 'manufacturing as 17.0% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
      }),
    },
  ),
  BTN: listUndataAccounts.of(
    row(columns)([
      0.0083737, 0.028881, 0.018346, 0.010076, 0.0005029, 0.03111, 0.083208, 0.064633, 0.0063754,
      0.01095, 0.009146, 0.049141, 0.0066426, 0.00079149, 0.0036962, 0.014369, 0.016124, 0.00038234,
      0.00057865, 0.0011856,
    ]),
    2024,
    {
      at: words(
        'UNdata, National Accounts Official Country Data, Table 2.4, series 1000, ISIC rev. 4 ',
        {
          'wholesale retail': 'G',
          'transport logistics': 'H',
          'hotels food_service': 'I',
          'banking insurance': 'K',
          'legal_account prof_other admin_support': 'M+N',
          'health social_care': 'Q',
          'arts_sport personal_household': 'R+S+T',
          rest: 'C',
        },
        ' over B.1*g, 2024',
      ),
      note: words('The country reports ', {
        mfg_elec_veh:
          'manufacturing as 6.6% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere. Nobody is found here in its 5 newest surveys, 2021 to 2025. We took 0.40 of 1,000 workers, no more than half of the smallest kind of business that it counts',
        'wholesale retail':
          'trade as 11.4% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        'transport logistics':
          'transport and storage as 7.1% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        'hotels food_service':
          'hotels and restaurants as 2.0% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        'banking insurance':
          'finance and insurance as 5.6% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        legal_account:
          'professional services, support services as 1.9% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere. One worker here counts as 0.71 of the average one, the middle of 33 countries',
        prof_other:
          'professional services, support services as 1.9% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere. One worker here counts as 1.09 of the average one, the middle of 33 countries',
        admin_support:
          'professional services, support services as 1.9% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        'health social_care':
          'health and social work as 1.7% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        'arts_sport personal_household':
          'other services as 0.2% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        rest: 'manufacturing as 6.6% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
      }),
    },
  ),
  BWA: joined(
    listWbWdiUnidoFood.of({ mfg_food: 0.016419 }, 2025, {
      note: 'The country reports manufacturing as 5.7% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere. Of what factories add, 29% is from food, drink and tobacco, as UNIDO says; shared by workers it would be 33%',
    }),
    listUndataAccountsFoodFactories.of(
      { mfg_light: 0.015201, mfg_process: 0.015341, mfg_metal: 0.0064896, mfg_elec_veh: 0.003462 },
      2025,
      {
        note: 'The country reports manufacturing as 5.7% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere. Of what factories add, 29% is from food, drink and tobacco, as UNIDO says; shared by workers it would be 33%',
      },
    ),
    listUndataAccounts.of(
      row(columns3)([
        0.024713, 0.1116, 0.017439, 0.005671, 0.0091933, 0.0088511, 0.055558, 0.0089014, 0.0057333,
        0.014818, 0.028097, 0.0017938, 0.0025835, 0.021825,
      ]),
      2025,
      {
        at: words(
          'UNdata, National Accounts Official Country Data, Table 2.4, series 1000, ISIC rev. 4 ',
          {
            'transport logistics': 'H',
            'hotels food_service': 'I',
            'banking insurance': 'K',
            'legal_account prof_other': 'M',
            'health social_care': 'Q',
            'arts_sport personal_household': 'R+S+T',
            rest: 'G',
          },
          ' over B.1*g, 2025',
        ),
        note: words('The country reports ', {
          'transport logistics':
            'transport and storage as 2.3% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
          'hotels food_service':
            'hotels and restaurants as 1.8% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
          'banking insurance':
            'finance and insurance as 6.4% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
          legal_account:
            'professional services as 2.1% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere. One worker here counts as 0.71 of the average one, the middle of 33 countries',
          prof_other:
            'professional services as 2.1% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere. One worker here counts as 1.09 of the average one, the middle of 33 countries',
          'health social_care':
            'health and social work as 3.0% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
          'arts_sport personal_household':
            'other services as 2.4% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
          rest: 'trade as 13.6% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        }),
      },
    ),
  ),
  CHE: listUndataAccounts.of(
    row(columns10)([
      0.00071271, 0.02234, 0.022212, 0.043418, 0.052279, 0.049004, 0.015073, 0.07846, 0.047897,
      0.023494, 0.023752, 0.010098, 0.011696, 0.072789, 0.013652, 0.01109, 0.070738, 0.027233,
      0.047733, 0.043662, 0.059779, 0.029129, 0.0085664, 0.014271,
    ]),
    2025,
    {
      at: words(
        'UNdata, National Accounts Official Country Data, Table 2.4, series 1000, ISIC rev. 4 ',
        {
          'mining utilities': 'B+D+E',
          'mfg_food mfg_light mfg_process mfg_metal mfg_elec_veh': 'C',
          'banking insurance': 'K',
          'legal_account prof_other admin_support': 'M+N',
          'public_admin education health social_care': 'O+P+Q',
          'arts_sport personal_household': 'R+S+T',
          rest: 'G+H+I',
        },
        ' over B.1*g, 2025',
      ),
      note: words('The country reports ', {
        'mining utilities':
          'mining, electricity, gas, water and waste as 1.6% of GDP; inside it split by what the ground earns, 0.0% of GDP.',
        'mfg_food mfg_light mfg_process mfg_metal mfg_elec_veh':
          'manufacturing as 18.9% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        'banking insurance':
          'finance and insurance as 8.6% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        legal_account:
          'professional services, support services as 10.9% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere. One worker here counts as 0.71 of the average one, the middle of 33 countries',
        prof_other:
          'professional services, support services as 10.9% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere. One worker here counts as 1.09 of the average one, the middle of 33 countries',
        admin_support:
          'professional services, support services as 10.9% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        'public_admin education health social_care':
          'the state and defence, education, health and social work as 18.0% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        'arts_sport personal_household':
          'other services as 2.3% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        rest: 'trade, transport and storage, hotels and restaurants as 19.5% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
      }),
    },
  ),
  CHL: listOecdSupplyUse.of(
    { legal_account: 0.028447, prof_other: 0.03064, health: 0.04714, social_care: 0.014115 },
    2023,
    {
      at: 'OECD DF_USEVA_T1600 (supply-and-use tables), B1G at basic prices, activities A01 A02 A03 B07 B06 B08 B05 B09 C21 C25 C31 C19 C20 C13 C15 C23 C28 C12 C33 C14 C16 C22 C24 C27 C11 C18 C10 C30 C17 C26 C32 C29 D E F41 F42 F43 G46 G47 G45 H53 H49 H52 H50 H51 I56 I55 J61 J58 J60 J59 J62_63 K64 K65 K66 L68B L68A M N O P Q R S T97 T98 U, over GDP from DF_TABLE1_OUTPUT',
    },
  ),
  CHN: listOecdTiva2026.of(
    row(columns7)([
      0.014044, 0.080823, 0.0031527, 0.013116, 0.054067, 0.0062146, 0.0095614, 0.018233, 0.019348,
      0.0015613,
    ]),
    2022,
  ),
  CIV: listOecdTiva2026.of(
    row(columns7)([
      0.0098048, 0.12835, 0.00021805, 0.0076949, 0.025884, 0.0029365, 0.0064525, 0.0091629,
      0.00851164, 0.00016956,
    ]),
    2022,
    {
      note: words('', {
        'hotels food_service':
          'TiVA gives I as one group; split by the number of people who work in each part.',
        'banking insurance':
          'TiVA gives K as one group; split by the number of people who work in each part.',
        'legal_account prof_other':
          'TiVA gives M as one group; split by the number of people who work in each part.',
        'health social_care':
          'The OECD reports health and social care together. The split uses employment in both, including an estimate for the missing social care count.',
        rest: 'TiVA gives G as one group; split by the number of people who work in each part.',
      }),
    },
  ),
  CMR: joined(
    estimated(
      ofGdp({ mfg_food: 0.067766 }),
      method.foodFactories,
      from.insCmrAccounts2024.at(
        'Table 4, p. 11, industries agro-alimentaires over these and the other factories, times all of manufacturing: OECD DF_USEVA_T1600 (supply-and-use tables), B1G at basic prices, activities A01 A03 A02 B C D E F G H I J K L M N O P Q R S T, over GDP from DF_TABLE1_OUTPUT',
        2024,
        'The OECD publishes a group that holds this and another kind of business: the group is split by employment Of what factories add, 53% is from food, drink and tobacco, as the country’s own accounts of 2024 say; shared by workers it would be 30%',
      ),
    ),
    listOecdSupplyUseFoodFactories.of(
      {
        mfg_light: 0.045105,
        mfg_process: 0.0061273,
        mfg_metal: 0.0092055,
        mfg_elec_veh: 0.00060035,
      },
      2024,
      {
        at: 'OECD DF_USEVA_T1600 (supply-and-use tables), B1G at basic prices, activities A01 A03 A02 B C D E F G H I J K L M N O P Q R S T, over GDP from DF_TABLE1_OUTPUT',
        note: 'The OECD publishes a group that holds this and another kind of business: the group is split by employment Of what factories add, 53% is from food, drink and tobacco, as the country’s own accounts of 2024 say; shared by workers it would be 30%',
      },
    ),
    listOecdSupplyUse.of(
      row(columns11)([
        0.0087921, 0.099812, 0.10305, 0.010052, 0.0067729, 0.044539, 0.020012, 0.0022462, 0.0068058,
        0.010154, 0.0084483, 0.0012699,
      ]),
      2024,
      {
        at: 'OECD DF_USEVA_T1600 (supply-and-use tables), B1G at basic prices, activities A01 A03 A02 B C D E F G H I J K L M N O P Q R S T, over GDP from DF_TABLE1_OUTPUT',
      },
    ),
  ),
  COD: joined(
    listUnAmaBranches.of(
      row(columns5)([
        0.25716811858108113, 0.00624818141891892, 0.033437, 0.11502, 0.075937, 0.012189, 0.00078253,
        0.0063976, 0.013531, 0.010863545522746135, 0.00039864879662604587, 0.031965807205304085,
        0.0017902495401537137, 0.007461135635256522, 0.02126220621099223, 0.030331740827951842,
        0.0446003801879515, 0.017539885235054873, 0.0008049131461341894, 0.0024643099968915845,
        0.008471767694937333,
      ]),
      2024,
      {
        at: words(
          'UNdata, National Accounts Estimates of Main Aggregates, value added by economic activity, US dollars: ISIC rev. 3 ',
          {
            'mining utilities': 'C-E less D,',
            'wholesale retail hotels food_service': 'G-H,',
            'transport logistics info_comms': 'I,',
            rest: 'J-P,',
          },
          ' over GDP, 2024',
        ),
        note: words('The ', {
          'mining utilities':
            'published branch covers mining and utilities together. The World Bank estimate for oil, gas, coal and ores averaged 13.240% of GDP in 2019–2021. At current employment, utilities alone would normally add 0.625% of GDP. Mining takes the remainder because resource rents exceed 1% of GDP.',
          'wholesale retail hotels food_service':
            'branch, trade, hotels and restaurants, is 15.6% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
          'transport logistics info_comms':
            'branch, transport and communication, is 10.2% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
          rest: 'branch, all other services, is 17.8% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        }),
      },
    ),
    listWbWdiUnidoFood.of({ mfg_food: 0.044512 }, 2024, {
      at: 'NV.MNF.FBTO.ZS.UN, mean of 2020, 2021, 2022, times all of manufacturing: UNdata, National Accounts Estimates of Main Aggregates, value added by economic activity, US dollars: ISIC rev. 3 D, over GDP, 2024',
      note: 'The branch, manufacturing, is 8.2% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere. Of what factories add, 54% is from food, drink and tobacco, as UNIDO says; shared by workers it would be 1%',
    }),
    listUnAmaBranchesFoodFactories.of(
      {
        mfg_light: 0.02092761077760919,
        mfg_process: 0.010005697911921175,
        mfg_metal: 0.006635724763044767,
        mfg_elec_veh: 0.00024949654742485744,
      },
      2024,
      {
        note: 'The branch, manufacturing, is 8.2% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere. Of what factories add, 54% is from food, drink and tobacco, as UNIDO says; shared by workers it would be 1%',
      },
    ),
  ),
  COG: listUnAmaBranches.of(
    row(columns12)([
      0.26907, 0.037592, 0.044594, 0.013174, 0.012956, 0.00095625, 0.0038913, 0.026028, 0.10145,
      0.045443, 0.0055718, 0.0031452, 0.011235, 0.012718, 0.029027, 0.0023758, 0.052469, 0.0059426,
      0.013509, 0.0285, 0.031356, 0.0318, 0.015072, 0.0012827, 0.0035205, 0.029564,
    ]),
    2024,
    {
      note: words('', {
        'mining utilities':
          'Mining and utilities together are 27.3% of GDP. What the ground earns is 31.2% of GDP (World Bank, mean of 2019 to 2021); utilities of this size would usually add 0.5%. The branch is too small for both, so each was cut to 86%.',
        'mfg_food mfg_light mfg_process mfg_metal mfg_elec_veh':
          'The branch, manufacturing, is 10.9% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        'wholesale retail hotels food_service':
          'The branch, trade, hotels and restaurants, is 14.2% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        'transport logistics info_comms':
          'The branch, transport and communication, is 6.4% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        legal_account:
          'The branch, all other services, is 24.4% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere. One worker here counts as 0.71 of the average one, the middle of 33 countries',
        prof_other:
          'The branch, all other services, is 24.4% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere. One worker here counts as 1.09 of the average one, the middle of 33 countries',
        rest: 'The branch, all other services, is 24.4% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
      }),
    },
  ),
  COL: joined(
    listWbWdiUnidoFood.of({ mfg_food: 0.038778 }, 2023, {
      at: 'NV.MNF.FBTO.ZS.UN, mean of 2021, 2022, 2023, times all of manufacturing: OECD DF_USEVA_T1600 (supply-and-use tables), B1G at basic prices, activities A03 A02 A01 B06 B07 B08 B09 B05 C D E37 E36 E38 E39 F42 F41 F43 G H51 H53 H50 H49 H52 I J K L M N79 N77 N78 N80T82 O P Q86 Q87_88 R S T, over GDP from DF_TABLE1_OUTPUT',
    }),
    listOecdSupplyUseFoodFactories.of(
      { mfg_light: 0.041292, mfg_process: 0.013717, mfg_metal: 0.011551, mfg_elec_veh: 0.0031711 },
      2023,
      {
        at: 'OECD DF_USEVA_T1600 (supply-and-use tables), B1G at basic prices, activities A03 A02 A01 B06 B07 B08 B09 B05 C D E37 E36 E38 E39 F42 F41 F43 G H51 H53 H50 H49 H52 I J K L M N79 N77 N78 N80T82 O P Q86 Q87_88 R S T, over GDP from DF_TABLE1_OUTPUT',
      },
    ),
    listOecdSupplyUse.of(
      row(columns13)([
        0.011586, 0.088176, 0.0033338, 0.036702, 0.02822, 0.011385, 0.010263, 0.0191,
      ]),
      2023,
      {
        at: 'OECD DF_USEVA_T1600 (supply-and-use tables), B1G at basic prices, activities A03 A02 A01 B06 B07 B08 B09 B05 C D E37 E36 E38 E39 F42 F41 F43 G H51 H53 H50 H49 H52 I J K L M N79 N77 N78 N80T82 O P Q86 Q87_88 R S T, over GDP from DF_TABLE1_OUTPUT',
      },
    ),
  ),
  COM: listUnAmaBranches.of(
    row(columns12)([
      0.0037823, 0.015429, 0.057492, 0.0015682, 0.011578, 0.0013768, 0.008758, 0.075368, 0.11094,
      0.04232, 0.0028212, 0.002605, 0.013214, 0.0087698, 0.024927, 0.001979, 0.041399, 0.00074189,
      0.0013065, 0.023378, 0.05228, 0.031582, 0.010987, 0.000084452, 0.0021772, 0.057474,
    ]),
    2024,
    {
      note: words('', {
        'mining utilities':
          'Mining and utilities together are 1.3% of GDP. What the ground earns is 0.0% of GDP (World Bank, mean of 2019 to 2021); utilities of this size would usually add 2.3%. The branch is too small for both, so each was cut to 38%.',
        'mfg_food mfg_light mfg_process mfg_metal mfg_elec_veh':
          'The branch, manufacturing, is 8.7% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        'wholesale retail food_service':
          'The branch, trade, hotels and restaurants, is 20.2% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        'transport logistics info_comms':
          'The branch, transport and communication, is 5.4% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        hotels:
          'The branch, trade, hotels and restaurants, is 20.2% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere. The survey finds nobody here, but nearly every country with a similar income has people in it. We took 1.2 of 1,000 workers, by the part of the section that they have',
        legal_account:
          'The branch, all other services, is 24.8% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere. One worker here counts as 0.71 of the average one, the middle of 33 countries',
        prof_other:
          'The branch, all other services, is 24.8% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere. One worker here counts as 1.09 of the average one, the middle of 33 countries',
        social_care:
          'The branch, all other services, is 24.8% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere. Nobody is found here in its survey. We took 0.25 of 1,000 workers, no more than half of the smallest kind of business that it counts',
        rest: 'The branch, all other services, is 24.8% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
      }),
    },
  ),
  CPV: joined(
    listWbWdiUnidoFood.of({ mfg_food: 0.031138 }, 2023, {
      at: 'NV.MNF.FBTO.ZS.UN, mean of 2021, 2022, 2023, times all of manufacturing: OECD DF_USEVA_T1600 (supply-and-use tables), B1G at basic prices, activities A B C D E F G46 G47 G45 H52 H50 H49 H51 H53 I56 I55 J K64 K66 K65 L M N O P Q R S T U, over GDP from DF_TABLE1_OUTPUT',
      note: 'The OECD publishes a group that holds this and another kind of business: the group is split by employment Of what factories add, 63% is from food, drink and tobacco, as UNIDO says; shared by workers it would be 33%',
    }),
    listOecdSupplyUseFoodFactories.of(
      { mfg_light: 0.012553, mfg_process: 0.0022834, mfg_metal: 0.003072, mfg_elec_veh: 0.0004382 },
      2023,
      {
        at: 'OECD DF_USEVA_T1600 (supply-and-use tables), B1G at basic prices, activities A B C D E F G46 G47 G45 H52 H50 H49 H51 H53 I56 I55 J K64 K66 K65 L M N O P Q R S T U, over GDP from DF_TABLE1_OUTPUT',
        note: 'The OECD publishes a group that holds this and another kind of business: the group is split by employment Of what factories add, 63% is from food, drink and tobacco, as UNIDO says; shared by workers it would be 33%',
      },
    ),
    listOecdSupplyUse.of(
      { legal_account: 0.0039318, prof_other: 0.0079506, health: 0.01926, social_care: 0.0013613 },
      2023,
      {
        at: 'OECD DF_USEVA_T1600 (supply-and-use tables), B1G at basic prices, activities A B C D E F G46 G47 G45 H52 H50 H49 H51 H53 I56 I55 J K64 K66 K65 L M N O P Q R S T U, over GDP from DF_TABLE1_OUTPUT',
      },
    ),
  ),
  CRI: joined(
    listWbWdiUnidoFood.of({ mfg_food: 0.049843 }, 2021, {
      at: 'NV.MNF.FBTO.ZS.UN, mean of 2021, 2022, 2023, times all of manufacturing: OECD DF_USEVA_T1600 (supply-and-use tables), B1G at basic prices, activities A01 A02 A03 B C D E36 E37T39 F43 F41 F42 G H I56 I55 J K64 K66 K65 L68B L68A M71 M69 M74 M70 M75 M72 M73 N79 N81 N80 N78 N77 N82 O P Q R S96 S94 S95 T97 T98 U, over GDP from DF_TABLE1_OUTPUT',
    }),
    listOecdSupplyUseFoodFactories.of(
      { mfg_light: 0.053062, mfg_process: 0.01684, mfg_metal: 0.011949, mfg_elec_veh: 0.005639 },
      2021,
      {
        at: 'OECD DF_USEVA_T1600 (supply-and-use tables), B1G at basic prices, activities A01 A02 A03 B C D E36 E37T39 F43 F41 F42 G H I56 I55 J K64 K66 K65 L68B L68A M71 M69 M74 M70 M75 M72 M73 N79 N81 N80 N78 N77 N82 O P Q R S96 S94 S95 T97 T98 U, over GDP from DF_TABLE1_OUTPUT',
      },
    ),
    listOecdSupplyUse.of(
      row(columns14)([0.016222, 0.078001, 0.027117, 0.012172, 0.058491, 0.0085915]),
      2021,
      {
        at: 'OECD DF_USEVA_T1600 (supply-and-use tables), B1G at basic prices, activities A01 A02 A03 B C D E36 E37T39 F43 F41 F42 G H I56 I55 J K64 K66 K65 L68B L68A M71 M69 M74 M70 M75 M72 M73 N79 N81 N80 N78 N77 N82 O P Q R S96 S94 S95 T97 T98 U, over GDP from DF_TABLE1_OUTPUT',
      },
    ),
  ),
  CUB: listUnAmaBranches.of(
    row(columns12)([
      0.0016474, 0.028505, 0.022132, 0.016842, 0.013605, 0.0029662, 0.0070255, 0.040441, 0.1063,
      0.040409, 0.016161, 0.016828, 0.10191, 0.014449, 0.022114, 0.0026813, 0.12184, 0.0020076,
      0.0036719, 0.013105, 0.048522, 0.035804, 0.14104, 0.015136, 0.013331, 0.022683,
    ]),
    2024,
    {
      note: words('', {
        'mining utilities':
          'Mining and utilities together are 0.9% of GDP. What the ground earns is 0.8% of GDP (World Bank, mean of 2018 to 2020); utilities of this size would usually add 3.7%. The branch is too small for both, so each was cut to 19%.',
        'mfg_food mfg_light mfg_process mfg_metal mfg_elec_veh':
          'The branch, manufacturing, is 8.4% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        'wholesale retail hotels food_service':
          'The branch, trade, hotels and restaurants, is 26.5% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        'transport logistics info_comms':
          'The branch, transport and communication, is 7.1% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        legal_account:
          'The branch, all other services, is 44.2% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere. One worker here counts as 0.71 of the average one, the middle of 33 countries',
        prof_other:
          'The branch, all other services, is 44.2% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere. One worker here counts as 1.09 of the average one, the middle of 33 countries',
        rest: 'The branch, all other services, is 44.2% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
      }),
    },
  ),
  CYP: joined(
    listEurostatNama.of({ hotels: 0.023477, food_service: 0.033641 }, 2024),
    listEurostatNamaLawFirms.of({ legal_account: 0.028191, prof_other: 0.039113 }, 2024, {
      note: words(
        'Law and accounting, head offices and consulting together are 4.7790% of GDP. Law and accounting get 59.0% of that, their part of the value added of the two in the business statistics in ',
        {
          legal_account: '2024',
          prof_other:
            '2024. The rest of it is here, with engineers, researchers, advertising and others',
        },
      ),
    }),
  ),
  CZE: joined(
    listEurostatNama.of({ hotels: 0.0045731, food_service: 0.012903 }, 2025),
    listEurostatNamaLawFirms.of({ legal_account: 0.0093026, prof_other: 0.039234 }, 2025, {
      note: words(
        'Law and accounting, head offices and consulting together are 1.5782% of GDP. Law and accounting get 58.9% of that, their part of the value added of the two in the business statistics in ',
        {
          legal_account: '2024',
          prof_other:
            '2024. The rest of it is here, with engineers, researchers, advertising and others',
        },
      ),
    }),
  ),
  DEU: joined(
    listEurostatNama.of({ hotels: 0.003612, food_service: 0.012407 }, 2024),
    listEurostatNamaLawFirms.of({ legal_account: 0.017892, prof_other: 0.045108 }, 2024, {
      note: words(
        'Law and accounting, head offices and consulting together are 3.1086% of GDP. Law and accounting get 57.6% of that, their part of the value added of the two in the business statistics in ',
        {
          legal_account: '2024',
          prof_other:
            '2024. The rest of it is here, with engineers, researchers, advertising and others',
        },
      ),
    }),
  ),
  DJI: joined(
    listUnAmaBranches.of(
      row(columns5)([
        0.0024217, 0.044567, 0.043507, 0.16958, 0.14716, 0.018043, 0.011581, 0.041368, 0.044862,
        0.011601, 0.00094935, 0.013267, 0.0040887, 0.0092939, 0.04812, 0.1328, 0.038317, 0.012838,
        0.0010926, 0.0020719, 0.010306,
      ]),
      2024,
      {
        at: words(
          'UNdata, National Accounts Estimates of Main Aggregates, value added by economic activity, US dollars: ISIC rev. 3 ',
          {
            'mining utilities': 'C-E less D,',
            'wholesale retail hotels food_service': 'G-H,',
            'transport logistics info_comms': 'I,',
            rest: 'J-P,',
          },
          ' over GDP, 2024',
        ),
        note: words('', {
          'mining utilities':
            'Mining and utilities together are 4.7% of GDP. What the ground earns is 0.0% of GDP (World Bank, mean of 2019 to 2021); utilities of this size would usually add 3.3%.',
          'wholesale retail hotels food_service':
            'The branch, trade, hotels and restaurants, is 26.6% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
          'transport logistics info_comms':
            'The branch, transport and communication, is 21.0% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
          legal_account:
            'The branch, all other services, is 28.5% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere. One worker here counts as 0.71 of the average one, the middle of 33 countries',
          prof_other:
            'The branch, all other services, is 28.5% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere. One worker here counts as 1.09 of the average one, the middle of 33 countries',
          rest: 'The branch, all other services, is 28.5% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        }),
      },
    ),
    listWbWdiUnidoFood.of({ mfg_food: 0.039574 }, 2024, {
      at: 'NV.MNF.FBTO.ZS.UN, mean of 2022, 2023, 2024, times all of manufacturing: UNdata, National Accounts Estimates of Main Aggregates, value added by economic activity, US dollars: ISIC rev. 3 D, over GDP, 2024',
      note: 'The branch, manufacturing, is 5.3% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere. Of what factories add, 75% is from food, drink and tobacco, as UNIDO says; shared by workers it would be 34%',
    }),
    listUnAmaBranchesFoodFactories.of(
      {
        mfg_light: 0.0082563,
        mfg_process: 0.0024391,
        mfg_metal: 0.0023986,
        mfg_elec_veh: 0.00017692,
      },
      2024,
      {
        note: 'The branch, manufacturing, is 5.3% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere. Of what factories add, 75% is from food, drink and tobacco, as UNIDO says; shared by workers it would be 34%',
      },
    ),
  ),
  DNK: joined(
    listEurostatNama.of({ hotels: 0.002657, food_service: 0.011224 }, 2025),
    listEurostatNamaLawFirms.of({ legal_account: 0.011332, prof_other: 0.050851 }, 2025, {
      note: words(
        'Law and accounting, head offices and consulting together are 2.3719% of GDP. Law and accounting get 47.8% of that, their part of the value added of the two in the business statistics in ',
        {
          legal_account: '2024',
          prof_other:
            '2024. The rest of it is here, with engineers, researchers, advertising and others',
        },
      ),
    }),
  ),
  DOM: listUndataAccounts.of(
    row(columns)([
      0.043491, 0.031301, 0.024781, 0.019369, 0.0037043, 0.029846, 0.087938, 0.062786, 0.011037,
      0.030901, 0.052361, 0.038471, 0.0042244, 0.0053796, 0.0066011, 0.015138, 0.030836, 0.0034817,
      0.013439, 0.029136,
    ]),
    2025,
    {
      at: words(
        'UNdata, National Accounts Official Country Data, Table 2.4, series 1100, ISIC rev. 4 ',
        {
          'wholesale retail': 'G',
          'transport logistics': 'H',
          'hotels food_service': 'I',
          'banking insurance': 'K',
          'legal_account prof_other admin_support arts_sport personal_household': 'M+N+R+S+T',
          'health social_care': 'Q',
          rest: 'C',
        },
        ' over B.1*g, 2025',
      ),
      note: words('The country reports ', {
        'wholesale retail':
          'trade as 11.8% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        'transport logistics':
          'transport and storage as 7.4% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        'hotels food_service':
          'hotels and restaurants as 8.3% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        'banking insurance':
          'finance and insurance as 4.3% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        legal_account:
          'professional services, support services, other services as 7.0% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere. One worker here counts as 0.71 of the average one, the middle of 33 countries',
        prof_other:
          'professional services, support services, other services as 7.0% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere. One worker here counts as 1.09 of the average one, the middle of 33 countries',
        'admin_support arts_sport personal_household':
          'professional services, support services, other services as 7.0% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        'health social_care':
          'health and social work as 3.4% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        rest: 'manufacturing as 12.3% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
      }),
    },
  ),
  DZA: joined(
    listWbWdiUnidoFoodIndustryAccounts
      .of({ mfg_food: 0.01003900969964303 }, 2024, {
        at: 'NV.MNF.FBTO.ZS.UN, mean of 2015, 2016, 2017 from UNIDO applied within manufacturing. UNdata, National Accounts Official Country Data, Table 2.4, series 1000, 2024, ISIC Rev. 4 C over B.1*g.',
        note: 'The published total is 9.455% of GDP. The split uses jobs in each industry times the median relative output per worker in detailed accounts. UNIDO puts food, drink and tobacco at 10.618% of manufacturing. The other four industries divide the rest.',
      })
      .between(
        { mfg_food: { low: 0, high: 0.09454622505697158 } },
        'Allocation limits given the published total and separately reported parts. Missing lines allow reclassification within the enclosing account. These are not confidence intervals.',
      ),
    listUndataAccountsIndustryAccounts
      .of(
        row(columns15)([
          0.04690863876344056, 0.018557834422290143, 0.016342526883467167, 0.0026982152881306863,
          0.019328901069199423, 0.09236312900265645, 0.05527636803684886, 0.019609134059102678,
          0.005911325206170587, 0.009249299691259788, 0.0187992835309367, 0.024291939435198705,
          0.001794986979881261, 0.050207026612370455, 0.0006000715599725466, 0.0018484704457312142,
          0.020417877811325685, 0.015434337203298305, 0.0006173087232421088, 0,
        ]),
        2024,
        {
          at: words(
            '',
            {
              'wholesale retail':
                'UNdata, National Accounts Official Country Data, Table 2.4, series 1000, 2024, ISIC Rev. 4 G',
              'transport logistics info_comms':
                'UNdata, National Accounts Official Country Data, Table 2.4, series 1000, 2024, ISIC Rev. 4 H',
              'hotels food_service':
                'UNdata, National Accounts Official Country Data, Table 2.4, series 1000, 2024, ISIC Rev. 4 I',
              'banking insurance':
                'UNdata, National Accounts Official Country Data, Table 2.4, series 1000, 2024, ISIC Rev. 4 K',
              'real_estate legal_account prof_other admin_support':
                'UNdata, National Accounts Official Country Data, Table 2.4, series 1000, 2024, ISIC Rev. 4 L',
              'health social_care':
                'UNdata, National Accounts Official Country Data, Table 2.4, series 1000, 2024, ISIC Rev. 4 Q',
              arts_sport:
                'UNdata, National Accounts Official Country Data, Table 2.4, series 1000, 2024, ISIC Rev. 4 R+S+T less S and T',
              rest: 'NV.MNF.FBTO.ZS.UN, mean of 2015, 2016, 2017 from UNIDO applied within manufacturing. UNdata, National Accounts Official Country Data, Table 2.4, series 1000, 2024, ISIC Rev. 4 C',
            },
            ' over B.1*g.',
          ),
          note: words('', {
            'wholesale retail':
              'The published total is 11.169% of GDP. The split uses jobs in each industry times the median relative output per worker in detailed accounts.',
            'transport logistics info_comms':
              'Transport and storage include information and communication. The published total is 9.368% of GDP. The split uses jobs in each industry times the median relative output per worker in detailed accounts.',
            'hotels food_service':
              'The published total is 1.516% of GDP. The split uses jobs in each industry times the median relative output per worker in detailed accounts.',
            'banking insurance':
              'The published total is 2.609% of GDP. The split uses jobs in each industry times the median relative output per worker in detailed accounts.',
            'real_estate legal_account prof_other admin_support':
              'Real estate includes professional and support services. The published total is 7.307% of GDP. The split uses jobs in each industry times the median relative output per worker in detailed accounts.',
            'health social_care':
              'The published total is 1.605% of GDP. The split uses jobs in each industry times the median relative output per worker in detailed accounts.',
            arts_sport:
              'Arts and recreation have no separate line. No amount is left to assign separately. Zero here is an estimate.',
            rest: 'The published total is 9.455% of GDP. The split uses jobs in each industry times the median relative output per worker in detailed accounts. UNIDO puts food, drink and tobacco at 10.618% of manufacturing. The other four industries divide the rest.',
          }),
        },
      )
      .between(
        {
          mfg_light: { low: 0, high: 0.09454622505697158 },
          mfg_process: { low: 0, high: 0.09454622505697158 },
          mfg_metal: { low: 0, high: 0.09454622505697158 },
          mfg_elec_veh: { low: 0, high: 0.09454622505697158 },
          wholesale: { low: 0, high: 0.11169203007185587 },
          retail: { low: 0, high: 0.11169203007185587 },
          transport: { low: 0, high: 0.09368478562688823 },
          logistics: { low: 0, high: 0.09368478562688823 },
          hotels: { low: 0, high: 0.015160624897430376 },
          food_service: { low: 0, high: 0.015160624897430376 },
          info_comms: { low: 0, high: 0.09368478562688823 },
          banking: { low: 0, high: 0.026086926415079967 },
          insurance: { low: 0, high: 0.026086926415079967 },
          real_estate: { low: 0, high: 0.0730734464293999 },
          legal_account: { low: 0, high: 0.0730734464293999 },
          prof_other: { low: 0, high: 0.0730734464293999 },
          admin_support: { low: 0, high: 0.0730734464293999 },
          health: { low: 0, high: 0.016051645926540414 },
          social_care: { low: 0, high: 0.016051645926540414 },
          arts_sport: { low: 0, high: 0.007507300187447071 },
        },
        'Allocation limits given the published total and separately reported parts. Missing lines allow reclassification within the enclosing account. These are not confidence intervals.',
      ),
  ),
  ECU: joined(
    listWbWdiUnidoFood.of({ mfg_food: 0.065792 }, 2025, {
      at: 'NV.MNF.FBTO.ZS.UN, mean of 2021, 2022, 2023, times all of manufacturing: UNdata, National Accounts Official Country Data, Table 2.4, series 1100, ISIC rev. 4 C over B.1*g, 2025',
      note: 'The country reports manufacturing as 13.2% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere. Of what factories add, 50% is from food, drink and tobacco, as UNIDO says; shared by workers it would be 39%',
    }),
    listUndataAccountsFoodFactories.of(
      { mfg_light: 0.028491, mfg_process: 0.021039, mfg_metal: 0.015295, mfg_elec_veh: 0.0017424 },
      2025,
      {
        at: 'UNdata, National Accounts Official Country Data, Table 2.4, series 1100, ISIC rev. 4 C over B.1*g, 2025',
        note: 'The country reports manufacturing as 13.2% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere. Of what factories add, 50% is from food, drink and tobacco, as UNIDO says; shared by workers it would be 39%',
      },
    ),
    listUndataAccounts.of(
      row(columns8)([
        0.037606, 0.10912, 0.03033, 0.012212, 0.0012665, 0.011859, 0.042406, 0.00652, 0.0096506,
        0.016656, 0.042612, 0.034674, 0.0028665, 0.0023458, 0.013319,
      ]),
      2025,
      {
        at: words(
          'UNdata, National Accounts Official Country Data, Table 2.4, series 1100, ISIC rev. 4 ',
          {
            'wholesale retail': 'G',
            'transport logistics': 'H',
            'hotels food_service': 'I',
            'banking insurance': 'K',
            'health social_care': 'Q',
            'arts_sport personal_household': 'R+S+T',
            rest: 'M+N',
          },
          ' over B.1*g, 2025',
        ),
        note: words('The country reports ', {
          'transport logistics':
            'transport and storage as 4.3% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
          'hotels food_service':
            'hotels and restaurants as 1.3% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
          'banking insurance':
            'finance and insurance as 4.9% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
          legal_account:
            'professional services, support services as 6.9% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere. One worker here counts as 0.71 of the average one, the middle of 33 countries',
          prof_other:
            'professional services, support services as 6.9% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere. One worker here counts as 1.09 of the average one, the middle of 33 countries',
          admin_support:
            'professional services, support services as 6.9% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
          'health social_care':
            'health and social work as 3.8% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
          'arts_sport personal_household':
            'other services as 1.6% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
          rest: 'trade as 14.7% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        }),
      },
    ),
  ),
  EGY: listOecdTiva2026.of(
    row(columns7)([
      0.0097537, 0.10349, 0.0042051, 0.014901, 0.031315, 0.0090069, 0.010932, 0.0098101, 0.023082,
      0.0032578,
    ]),
    2022,
  ),
  ESP: joined(
    listEurostatNama.of({ hotels: 0.01544, food_service: 0.044161 }, 2024),
    listEurostatNamaLawFirms.of({ legal_account: 0.01272, prof_other: 0.037311 }, 2024, {
      note: words(
        'Law and accounting, head offices and consulting together are 2.3651% of GDP. Law and accounting get 53.8% of that, their part of the value added of the two in the business statistics in ',
        {
          legal_account: '2024',
          prof_other:
            '2024. The rest of it is here, with engineers, researchers, advertising and others',
        },
      ),
    }),
  ),
  EST: joined(
    listEurostatNama.of({ hotels: 0.0039616, food_service: 0.012566 }, 2025),
    listEurostatNamaLawFirms.of({ legal_account: 0.011489, prof_other: 0.044359 }, 2025, {
      note: words(
        'Law and accounting, head offices and consulting together are 2.4824% of GDP. Law and accounting get 46.3% of that, their part of the value added of the two in the business statistics in ',
        {
          legal_account: '2024',
          prof_other:
            '2024. The rest of it is here, with engineers, researchers, advertising and others',
        },
      ),
    }),
  ),
  ETH: joined(
    listUnAmaBranches.of(
      row(columns5)([
        0.0043847, 0.005348, 0.041338, 0.10479, 0.020319, 0.0058985, 0.00091375, 0.012588,
        0.0062435, 0.021653, 0.00040973, 0.0075441, 0.0020813, 0.0059377, 0.0097087, 0.013572,
        0.022344, 0.0072258, 0.00031796, 0.0010755, 0.091797,
      ]),
      2024,
      {
        at: words(
          'UNdata, National Accounts Estimates of Main Aggregates, value added by economic activity, US dollars: ISIC rev. 3 ',
          {
            'mining utilities': 'C-E less D,',
            'wholesale retail hotels food_service': 'G-H,',
            'transport logistics info_comms': 'I,',
            rest: 'J-P,',
          },
          ' over GDP, 2024',
        ),
        note: words('', {
          'mining utilities':
            'Mining and utilities together are 1.0% of GDP. What the ground earns is 0.1% of GDP (World Bank, mean of 2019 to 2021); utilities of this size would usually add 1.2%. The branch is too small for both, so each was cut to 45%.',
          'wholesale retail hotels food_service':
            'The branch, trade, hotels and restaurants, is 16.0% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
          'transport logistics info_comms':
            'The branch, transport and communication, is 3.2% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
          legal_account:
            'The branch, all other services, is 18.4% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere. One worker here counts as 0.71 of the average one, the middle of 33 countries',
          prof_other:
            'The branch, all other services, is 18.4% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere. One worker here counts as 1.09 of the average one, the middle of 33 countries',
          rest: 'The branch, all other services, is 18.4% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        }),
      },
    ),
    listWbWdiUnidoFood.of({ mfg_food: 0.016345 }, 2024, {
      at: 'NV.MNF.FBTO.ZS.UN, mean of 2013, 2014, 2015, times all of manufacturing: UNdata, National Accounts Estimates of Main Aggregates, value added by economic activity, US dollars: ISIC rev. 3 D, over GDP, 2024',
      note: 'The branch, manufacturing, is 4.4% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere. Of what factories add, 37% is from food, drink and tobacco, as UNIDO says; shared by workers it would be 35%',
    }),
    listUnAmaBranchesFoodFactories.of(
      {
        mfg_light: 0.013726,
        mfg_process: 0.0088722,
        mfg_metal: 0.0041849,
        mfg_elec_veh: 0.00093207,
      },
      2024,
      {
        note: 'The branch, manufacturing, is 4.4% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere. Of what factories add, 37% is from food, drink and tobacco, as UNIDO says; shared by workers it would be 35%',
      },
    ),
  ),
  FIN: joined(
    listEurostatNama.of({ hotels: 0.0024201, food_service: 0.012975 }, 2025),
    listEurostatNamaLawFirms.of({ legal_account: 0.0097572, prof_other: 0.037305 }, 2025, {
      note: words(
        'Law and accounting, head offices and consulting together are 1.7986% of GDP. Law and accounting get 54.2% of that, their part of the value added of the two in the business statistics in ',
        {
          legal_account: '2024',
          prof_other:
            '2024. The rest of it is here, with engineers, researchers, advertising and others',
        },
      ),
    }),
  ),
  FJI: joined(
    listWbWdiUnidoFood.of({ mfg_food: 0.064236 }, 2024, {
      note: 'The country reports manufacturing as 11.3% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere. Of what factories add, 57% is from food, drink and tobacco, as UNIDO says; shared by workers it would be 50%',
    }),
    listUndataAccountsFoodFactories.of(
      { mfg_light: 0.027576, mfg_process: 0.015983, mfg_metal: 0.0044677, mfg_elec_veh: 0.0011318 },
      2024,
      {
        note: words(
          'The country reports manufacturing as 11.3% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere. ',
          {
            mfg_elec_veh:
              'Nobody is found here in its 2 newest surveys, 2016 to 2024. We took 0.61 of 1,000 workers, no more than half of the smallest kind of business that it counts Of',
            rest: 'Of',
          },
          ' what factories add, 57% is from food, drink and tobacco, as UNIDO says; shared by workers it would be 50%',
        ),
      },
    ),
    listUndataAccounts.of(
      row(columns3)([
        0.02863, 0.072574, 0.05754, 0.0092396, 0.041582, 0.0088724, 0.05154, 0.0089609, 0.0099066,
        0.0044245, 0.029352, 0.00086162, 0.0014636, 0.010873,
      ]),
      2024,
      {
        at: words(
          'UNdata, National Accounts Official Country Data, Table 2.4, series 1000, ISIC rev. 4 ',
          {
            'transport logistics': 'H',
            'hotels food_service': 'I',
            'banking insurance': 'K',
            'legal_account prof_other': 'M',
            'health social_care': 'Q',
            'arts_sport personal_household': 'R+S+T',
            rest: 'G',
          },
          ' over B.1*g, 2024',
        ),
        note: words('The country reports ', {
          'transport logistics':
            'transport and storage as 6.7% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
          'hotels food_service':
            'hotels and restaurants as 5.0% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
          'banking insurance':
            'finance and insurance as 6.1% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
          legal_account:
            'professional services as 1.4% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere. One worker here counts as 0.71 of the average one, the middle of 33 countries',
          prof_other:
            'professional services as 1.4% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere. One worker here counts as 1.09 of the average one, the middle of 33 countries',
          'health social_care':
            'health and social work as 3.0% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
          'arts_sport personal_household':
            'other services as 1.2% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
          rest: 'trade as 10.1% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        }),
      },
    ),
  ),
  FRA: joined(
    listEurostatNama.of({ hotels: 0.0052225, food_service: 0.01819 }, 2024),
    listEurostatNamaLawFirms.of({ legal_account: 0.020072, prof_other: 0.054867 }, 2024, {
      note: words(
        'Law and accounting, head offices and consulting together are 3.5833% of GDP. Law and accounting get 56.0% of that, their part of the value added of the two in the business statistics in ',
        {
          legal_account: '2024',
          prof_other:
            '2024. The rest of it is here, with engineers, researchers, advertising and others',
        },
      ),
    }),
  ),
  GAB: listUnAmaBranches.of(
    row(columns12)([
      0.38661, 0.03331, 0.018952, 0.012407, 0.0068925, 0.0028064, 0.014956, 0.0041314, 0.02936,
      0.057229, 0.022057, 0.0021985, 0.0090928, 0.029417, 0.0035174, 0.00033797, 0.012092,
      0.0016874, 0.0064121, 0.019912, 0.084136, 0.033145, 0.019531, 0.001354, 0.0026851, 0.022121,
    ]),
    2024,
    {
      note: words('', {
        'mining utilities':
          'Mining and utilities together are 40.2% of GDP. What the ground earns is 14.3% of GDP (World Bank, mean of 2019 to 2021); utilities of this size would usually add 1.5%.',
        'mfg_food mfg_light mfg_metal':
          'The branch, manufacturing, is 7.4% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        mfg_process:
          'The branch, manufacturing, is 7.4% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere. The survey finds nobody here, but nearly every country with a similar income has people in it. We took 10 of 1,000 workers, by the part of the section that they have',
        mfg_elec_veh:
          'The branch, manufacturing, is 7.4% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere. The survey finds nobody here, but nearly every country with a similar income has people in it. We took 3.2 of 1,000 workers, by the part of the section that they have',
        'wholesale retail hotels food_service':
          'The branch, trade, hotels and restaurants, is 4.5% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        'transport logistics info_comms':
          'The branch, transport and communication, is 10.9% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        insurance:
          'The branch, all other services, is 20.7% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere. The survey finds nobody here, but nearly every country with a similar income has people in it. We took 0.33 of 1,000 workers, by the part of the section that they have',
        legal_account:
          'The branch, all other services, is 20.7% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere. One worker here counts as 0.71 of the average one, the middle of 33 countries',
        prof_other:
          'The branch, all other services, is 20.7% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere. One worker here counts as 1.09 of the average one, the middle of 33 countries',
        social_care:
          'The branch, all other services, is 20.7% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere. The survey finds nobody here, but nearly every country with a similar income has people in it. We took 4.6 of 1,000 workers, by the part of the section that they have',
        rest: 'The branch, all other services, is 20.7% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
      }),
    },
  ),
  GBR: joined(
    listOecdSupplyUse.of({ hotels: 0.005005, food_service: 0.020303 }, 2024, {
      at: 'OECD DF_USEVA_T1600 (supply-and-use tables), B1G at basic prices, activities A02 A03 A01 B C27 C23 C17 C30 C26 C33 C16 C29 C21 C25 C19 C22 C24 C20 C18 C28 C31_32 C10T12 C13T15 D E36 E37T39 F G46 G47 G45 H53 H49 H52 H51 H50 I J58 J61 J59_60 J62_63 K65 K64 K66 L68B L68A M71 M72 M73 M69_70 M74_75 N77 N78 N79 N80T82 O P Q86 Q87_88 R93 R90T92 S96 S94 S95 T U, over GDP from DF_TABLE1_OUTPUT',
    }),
    listOecdSupplyUseLawFirms.of({ legal_account: 0.020067, prof_other: 0.058129 }, 2024, {
      at: 'OECD DF_USEVA_T1600 (supply-and-use tables), B1G at basic prices, activities A02 A03 A01 B C27 C23 C17 C30 C26 C33 C16 C29 C21 C25 C19 C22 C24 C20 C18 C28 C31_32 C10T12 C13T15 D E36 E37T39 F G46 G47 G45 H53 H49 H52 H51 H50 I J58 J61 J59_60 J62_63 K65 K64 K66 L68B L68A M71 M72 M73 M69_70 M74_75 N77 N78 N79 N80T82 O P Q86 Q87_88 R93 R90T92 S96 S94 S95 T U, over GDP from DF_TABLE1_OUTPUT',
      note: words(
        'Law and accounting, head offices and consulting together are 4.0365% of GDP. Law and accounting get 49.7% of that, their part of the people at work in the two in ',
        {
          legal_account: '2025',
          prof_other:
            '2025. The rest of it is here, with engineers, researchers, advertising and others',
        },
      ),
    }),
  ),
  GEO: joined(
    listOecdSupplyUse.of({ hotels: 0.011417, food_service: 0.021856 }, 2023, {
      at: 'OECD DF_USEVA_T1600 (supply-and-use tables), B1G at basic prices, activities A01 A03 A02 B C27 C25 C19 C23 C28 C33 C26 C17 C16 C22 C20 C29 C21 C24 C18 C30 C31_32 C10T12 C13T15 D E36 E37T39 F G47 G45 G46 H50 H52 H49 H51 H53 I J61 J58 J62_63 J59_60 K65 K66 K64 L M73 M71 M72 M69_70 M74_75 N78 N79 N77 N80T82 O P Q86 Q87_88 R93 R90T92 S94 S95 S96 T, over GDP from DF_TABLE1_OUTPUT',
    }),
    listOecdSupplyUseLawFirms.of({ legal_account: 0.005414, prof_other: 0.014478 }, 2023, {
      at: 'OECD DF_USEVA_T1600 (supply-and-use tables), B1G at basic prices, activities A01 A03 A02 B C27 C25 C19 C23 C28 C33 C26 C17 C16 C22 C20 C29 C21 C24 C18 C30 C31_32 C10T12 C13T15 D E36 E37T39 F G47 G45 G46 H50 H52 H49 H51 H53 I J61 J58 J62_63 J59_60 K65 K66 K64 L M73 M71 M72 M69_70 M74_75 N78 N79 N77 N80T82 O P Q86 Q87_88 R93 R90T92 S94 S95 S96 T, over GDP from DF_TABLE1_OUTPUT',
      note: words(
        'Law and accounting, head offices and consulting together are 0.61804% of GDP. Law and accounting get 87.6% of that, their part of the people at work in the two in ',
        {
          legal_account: '2025',
          prof_other:
            '2025. The rest of it is here, with engineers, researchers, advertising and others',
        },
      ),
    }),
  ),
  GHA: joined(
    listWbWdiUnidoFood.of({ mfg_food: 0.034952 }, 2025, {
      at: 'NV.MNF.FBTO.ZS.UN, mean of 2013, 2014, 2015, times all of manufacturing: UNdata, National Accounts Official Country Data, Table 2.4, series 1000, ISIC rev. 4 C over B.1*g, 2025',
      note: 'The country reports manufacturing as 10.1% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere. Of what factories add, 35% is from food, drink and tobacco, as UNIDO says; shared by workers it would be 41%',
    }),
    listUndataAccountsFoodFactories.of(
      {
        mfg_light: 0.047191,
        mfg_process: 0.010638,
        mfg_metal: 0.0081908,
        mfg_elec_veh: 0.000093824,
      },
      2025,
      {
        note: words(
          'The country reports manufacturing as 10.1% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere. ',
          {
            mfg_elec_veh:
              'The newest survey finds nobody here. We took 0.077 of 1,000 workers, from its 4 newest surveys, 2013 to 2025 Of',
            rest: 'Of',
          },
          ' what factories add, 35% is from food, drink and tobacco, as UNIDO says; shared by workers it would be 41%',
        ),
      },
    ),
    listUndataAccounts.of(
      row(columns8)([
        0.033708, 0.17174, 0.042793, 0.0097676, 0.0013226, 0.014018, 0.030663, 0.0034928,
        0.00046347, 0.0051186, 0.004634, 0.014013, 0.00067583, 0.0006555, 0.004891,
      ]),
      2025,
      {
        at: words(
          'UNdata, National Accounts Official Country Data, Table 2.4, series 1000, ISIC rev. 4 ',
          {
            'wholesale retail': 'G',
            'transport logistics': 'H',
            'hotels food_service': 'I',
            'banking insurance': 'K',
            'health social_care': 'Q',
            'arts_sport personal_household': 'R+S+T',
            rest: 'M+N',
          },
          ' over B.1*g, 2025',
        ),
        note: words('The country reports ', {
          'transport logistics':
            'transport and storage as 5.3% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
          'hotels food_service':
            'hotels and restaurants as 1.5% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
          'banking insurance':
            'finance and insurance as 3.4% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
          legal_account:
            'professional services, support services as 1.0% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere. One worker here counts as 0.71 of the average one, the middle of 33 countries',
          prof_other:
            'professional services, support services as 1.0% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere. One worker here counts as 1.09 of the average one, the middle of 33 countries',
          admin_support:
            'professional services, support services as 1.0% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
          'health social_care':
            'health and social work as 1.5% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
          'arts_sport personal_household':
            'other services as 0.6% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
          rest: 'trade as 20.5% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        }),
      },
    ),
  ),
  GIN: listUndataAccounts.of(
    row(columns6)([
      0.033053, 0.03921, 0.011583, 0.011392, 0.00084089, 0.017542, 0.068374, 0.021946, 0.0026909,
      0.0012706, 0.0045419, 0.028799, 0.0023488, 0.002863, 0.006507, 0.0078604, 0.00066884,
      0.00077105, 0.010497,
    ]),
    2024,
    {
      note: words('The country reports ', {
        'wholesale retail':
          'trade as 8.6% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        'transport logistics':
          'transport and storage as 2.5% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        'hotels food_service':
          'hotels and restaurants as 0.6% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        'banking insurance':
          'finance and insurance as 3.1% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        legal_account:
          'professional services as 0.9% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere. One worker here counts as 0.71 of the average one, the middle of 33 countries',
        prof_other:
          'professional services as 0.9% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere. One worker here counts as 1.09 of the average one, the middle of 33 countries',
        'health social_care':
          'health and social work as 0.9% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        'arts_sport personal_household':
          'other services as 1.1% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        rest: 'manufacturing as 9.6% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
      }),
    },
  ),
  GMB: listUndataAccounts.of(
    row(columns6)([
      0.002559, 0.0046602, 0.002083, 0.0025144, 0.000031686, 0.042761, 0.29557, 0.016058, 0.0034217,
      0.0030744, 0.017348, 0.026722, 0.00071677, 0.000088158, 0.00081288, 0.0097129, 0.00073908,
      0.0020031, 0.0071222,
    ]),
    2025,
    {
      note: words('The country reports ', {
        mfg_elec_veh:
          'manufacturing as 1.2% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere. The newest survey finds nobody here. We took 0.17 of 1,000 workers, from its 3 newest surveys, 2023 to 2026',
        'wholesale retail':
          'trade as 33.8% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        'transport logistics':
          'transport and storage as 1.9% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        'hotels food_service':
          'hotels and restaurants as 2.0% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        'banking insurance':
          'finance and insurance as 2.7% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        legal_account:
          'professional services as 0.1% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere. One worker here counts as 0.71 of the average one, the middle of 33 countries',
        prof_other:
          'professional services as 0.1% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere. One worker here counts as 1.09 of the average one, the middle of 33 countries',
        'health social_care':
          'health and social work as 1.0% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        'arts_sport personal_household':
          'other services as 0.9% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        rest: 'manufacturing as 1.2% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
      }),
    },
  ),
  GNB: joined(
    listUnAmaBranches.of(
      row(columns5)([
        0.0074614, 0.007738, 0.014145, 0.12164, 0.026773, 0.0026526, 0.0014636, 0.010294, 0.0077156,
        0.0025134, 0.000047669, 0.046826, 0.0011086, 0.0010656, 0.0041163, 0.020336, 0.014934,
        0.0059238, 0.00022614, 0.0016534, 0.012377,
      ]),
      2024,
      {
        at: words(
          'UNdata, National Accounts Estimates of Main Aggregates, value added by economic activity, US dollars: ISIC rev. 3 ',
          {
            'mining utilities': 'C-E less D,',
            'wholesale retail hotels food_service': 'G-H,',
            'transport logistics info_comms': 'I,',
            rest: 'J-P,',
          },
          ' over GDP, 2024',
        ),
        note: words('', {
          'mining utilities':
            'Mining and utilities together are 1.5% of GDP. What the ground earns is 0.0% of GDP (World Bank, mean of 2019 to 2021); utilities of this size would usually add 1.0%. The branch is too small for both, so each was cut to 78%.',
          'wholesale retail hotels food_service':
            'The branch, trade, hotels and restaurants, is 14.8% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
          'transport logistics info_comms':
            'The branch, transport and communication, is 3.7% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
          insurance:
            'The branch, all other services, is 11.1% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere. Nobody is found here in its survey. We took 0.041 of 1,000 workers, no more than half of the smallest kind of business that it counts',
          legal_account:
            'The branch, all other services, is 11.1% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere. One worker here counts as 0.71 of the average one, the middle of 33 countries',
          prof_other:
            'The branch, all other services, is 11.1% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere. One worker here counts as 1.09 of the average one, the middle of 33 countries',
          rest: 'The branch, all other services, is 11.1% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        }),
      },
    ),
    listWbWdiUnidoFood.of({ mfg_food: 0.068253 }, 2024, {
      at: 'NV.MNF.FBTO.ZS.UN, mean of 2022, 2023, 2024, times all of manufacturing: UNdata, National Accounts Estimates of Main Aggregates, value added by economic activity, US dollars: ISIC rev. 3 D, over GDP, 2024',
      note: 'The branch, manufacturing, is 11.8% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere. Of what factories add, 58% is from food, drink and tobacco, as UNIDO says; shared by workers it would be 60%',
    }),
    listUnAmaBranchesFoodFactories.of(
      {
        mfg_light: 0.034881,
        mfg_process: 0.0074912,
        mfg_metal: 0.0066552,
        mfg_elec_veh: 0.00042434,
      },
      2024,
      {
        note: words(
          'The branch, manufacturing, is 11.8% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere. ',
          {
            mfg_elec_veh:
              'Nobody is found here in its survey. We took 0.14 of 1,000 workers, no more than half of the smallest kind of business that it counts Of',
            rest: 'Of',
          },
          ' what factories add, 58% is from food, drink and tobacco, as UNIDO says; shared by workers it would be 60%',
        ),
      },
    ),
  ),
  GRC: joined(
    listEurostatNama.of({ hotels: 0.018932, food_service: 0.048847 }, 2025),
    listEurostatNamaLawFirms.of({ legal_account: 0.0081172, prof_other: 0.029841 }, 2025, {
      note: words(
        'Law and accounting, head offices and consulting together are 1.7723% of GDP. Law and accounting get 45.8% of that, their part of the value added of the two in the business statistics in ',
        {
          legal_account: '2024',
          prof_other:
            '2024. The rest of it is here, with engineers, researchers, advertising and others',
        },
      ),
    }),
  ),
  GTM: listUndataAccounts.of(
    row(columns6)([
      0.043692, 0.04857, 0.018554, 0.011868, 0.00926, 0.037018, 0.17274, 0.024112, 0.0069759,
      0.0031168, 0.031128, 0.043976, 0.0021461, 0.0090406, 0.013016, 0.023832, 0.0042353, 0.0023109,
      0.031268,
    ]),
    2025,
    {
      note: words('The country reports ', {
        'wholesale retail':
          'trade as 21.0% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        'transport logistics':
          'transport and storage as 3.1% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        'hotels food_service':
          'hotels and restaurants as 3.4% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        'banking insurance':
          'finance and insurance as 4.6% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        legal_account:
          'professional services as 2.2% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere. One worker here counts as 0.71 of the average one, the middle of 33 countries',
        prof_other:
          'professional services as 2.2% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere. One worker here counts as 1.09 of the average one, the middle of 33 countries',
        'health social_care':
          'health and social work as 2.8% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        'arts_sport personal_household':
          'other services as 3.4% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        rest: 'manufacturing as 13.2% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
      }),
    },
  ),
  GUM: asEstimated(
    middle(
      'sector_value_added',
      'of GDP',
      [
        'agri',
        'mining',
        'mfg_food',
        'mfg_light',
        'mfg_process',
        'mfg_metal',
        'mfg_elec_veh',
        'utilities',
        'construction',
        'wholesale',
        'retail',
        'transport',
        'logistics',
        'hotels',
        'food_service',
        'info_comms',
        'banking',
        'insurance',
        'real_estate',
        'legal_account',
        'prof_other',
        'admin_support',
        'public_admin',
        'education',
        'health',
        'social_care',
        'arts_sport',
        'personal_household',
      ],
      (value, where) =>
        estimated(
          value,
          method.fillMedian,
          from.ourFill.at(
            where,
            2022,
            'The source shows no value added for this kind of business, which cannot be true for a whole economy. Scaled with the other kinds of business to the median total of countries with their own figures',
          ),
        ),
    ),
  ),
  GUY: listUndataAccounts.of(
    row(columns6)([
      0.0090431, 0.0048261, 0.0016359, 0.002756, 0.00072561, 0.0070697, 0.018182, 0.0089622,
      0.0023251, 0.00041912, 0.0012569, 0.01328, 0.0036325, 0.0011075, 0.0018159, 0.0055471,
      0.00023026, 0.00034581, 0.0014518,
    ]),
    2025,
    {
      note: words('The country reports ', {
        'wholesale retail':
          'trade as 2.5% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        'transport logistics':
          'transport and storage as 1.1% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        'hotels food_service':
          'hotels and restaurants as 0.2% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        'banking insurance':
          'finance and insurance as 1.7% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        legal_account:
          'professional services as 0.3% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere. One worker here counts as 0.71 of the average one, the middle of 33 countries',
        prof_other:
          'professional services as 0.3% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere. One worker here counts as 1.09 of the average one, the middle of 33 countries',
        'health social_care':
          'health and social work as 0.6% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        'arts_sport personal_household':
          'other services as 0.2% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        rest: 'manufacturing as 1.9% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
      }),
    },
  ),
  HKG: listOecdTiva2026.of(
    row(columns7)([
      0.036678, 0.18255, 0.0046369, 0.029525, 0.16599, 0.018376, 0.0028863, 0.01591, 0.031002,
      0.0095438,
    ]),
    2022,
  ),
  HND: listUnAmaBranches.of(
    row(columns12)([
      0.0032757, 0.076219, 0.038509, 0.012757, 0.013192, 0.0079888, 0.041675, 0.039974, 0.12096,
      0.037687, 0.0081395, 0.0018723, 0.018066, 0.016425, 0.038457, 0.0018575, 0.011495, 0.011155,
      0.017105, 0.043635, 0.060095, 0.050535, 0.034234, 0.003278, 0.0048744, 0.064243,
    ]),
    2024,
    {
      note: words('', {
        'mining utilities':
          'Mining and utilities together are 4.5% of GDP. What the ground earns is 0.1% of GDP (World Bank, mean of 2019 to 2021); utilities of this size would usually add 1.4%.',
        'mfg_food mfg_light mfg_process mfg_metal mfg_elec_veh':
          'The branch, manufacturing, is 14.9% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        'wholesale retail hotels food_service':
          'The branch, trade, hotels and restaurants, is 18.1% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        'transport logistics info_comms':
          'The branch, transport and communication, is 6.2% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        legal_account:
          'The branch, all other services, is 34.1% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere. One worker here counts as 0.71 of the average one, the middle of 33 countries',
        prof_other:
          'The branch, all other services, is 34.1% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere. One worker here counts as 1.09 of the average one, the middle of 33 countries',
        rest: 'The branch, all other services, is 34.1% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
      }),
    },
  ),
  HRV: joined(
    listEurostatNama.of({ hotels: 0.018371, food_service: 0.041465 }, 2025),
    listEurostatNamaLawFirms.of({ legal_account: 0.009828, prof_other: 0.035308 }, 2025, {
      note: words(
        'Law and accounting, head offices and consulting together are 1.5927% of GDP. Law and accounting get 61.7% of that, their part of the value added of the two in the business statistics in ',
        {
          legal_account: '2024',
          prof_other:
            '2024. The rest of it is here, with engineers, researchers, advertising and others',
        },
      ),
    }),
  ),
  HTI: listUndataAccounts.of(
    row(columns6)([
      0.085627, 0.104, 0.036847, 0.033305, 0.0025388, 0.043607, 0.15604, 0.029377, 0.0036016,
      0.0037696, 0.017073, 0.022685, 0.0015684, 0.0039075, 0.009146, 0.035826, 0.0019303, 0.0023373,
      0.017038,
    ]),
    2024,
    {
      note: words('The country reports ', {
        'wholesale retail':
          'trade as 20.0% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        'transport logistics':
          'transport and storage as 3.3% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        'hotels food_service':
          'hotels and restaurants as 2.1% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        'banking insurance':
          'finance and insurance as 2.4% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        legal_account:
          'professional services as 1.3% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere. One worker here counts as 0.71 of the average one, the middle of 33 countries',
        prof_other:
          'professional services as 1.3% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere. One worker here counts as 1.09 of the average one, the middle of 33 countries',
        'health social_care':
          'health and social work as 3.8% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        'arts_sport personal_household':
          'other services as 1.9% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        rest: 'manufacturing as 26.2% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
      }),
    },
  ),
  HUN: joined(
    listEurostatNama.of({ hotels: 0.0046032, food_service: 0.016264 }, 2025),
    listEurostatNamaLawFirms.of({ legal_account: 0.012683, prof_other: 0.041505 }, 2025, {
      note: words(
        'Law and accounting, head offices and consulting together are 2.4631% of GDP. Law and accounting get 51.5% of that, their part of the value added of the two in the business statistics in ',
        {
          legal_account: '2024',
          prof_other:
            '2024. The rest of it is here, with engineers, researchers, advertising and others',
        },
      ),
    }),
  ),
  IDN: joined(
    listWbWdiUnidoFood.of({ mfg_food: 0.054237 }, 2025, {
      at: 'NV.MNF.FBTO.ZS.UN, mean of 2020, 2021, 2022, times all of manufacturing: UNdata, National Accounts Official Country Data, Table 2.4, series 1000, ISIC rev. 4 C over B.1*g, 2025',
      note: 'The country reports manufacturing as 19.1% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere. Of what factories add, 28% is from food, drink and tobacco, as UNIDO says; shared by workers it would be 38%',
    }),
    listUndataAccountsFoodFactories.of(
      { mfg_light: 0.072626, mfg_process: 0.038829, mfg_metal: 0.015062, mfg_elec_veh: 0.0098957 },
      2025,
      {
        note: 'The country reports manufacturing as 19.1% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere. Of what factories add, 28% is from food, drink and tobacco, as UNIDO says; shared by workers it would be 38%',
      },
    ),
    listUndataAccounts.of(
      row(columns8)([
        0.029123, 0.10255, 0.039704, 0.021849, 0.0034467, 0.02338, 0.038917, 0.0022118, 0.0014848,
        0.0051515, 0.013166, 0.012399, 0.0001808, 0.0027186, 0.018644,
      ]),
      2025,
      {
        at: words(
          'UNdata, National Accounts Official Country Data, Table 2.4, series 1000, ISIC rev. 4 ',
          {
            'wholesale retail': 'G',
            'transport logistics': 'H',
            'hotels food_service': 'I',
            'banking insurance': 'K',
            'health social_care': 'Q',
            'arts_sport personal_household': 'R+S+T',
            rest: 'M+N',
          },
          ' over B.1*g, 2025',
        ),
        note: words('The country reports ', {
          'transport logistics':
            'transport and storage as 6.2% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
          'hotels food_service':
            'hotels and restaurants as 2.7% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
          'banking insurance':
            'finance and insurance as 4.1% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
          legal_account:
            'professional services, support services as 2.0% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere. One worker here counts as 0.71 of the average one, the middle of 33 countries',
          prof_other:
            'professional services, support services as 2.0% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere. One worker here counts as 1.09 of the average one, the middle of 33 countries',
          admin_support:
            'professional services, support services as 2.0% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
          'health social_care':
            'health and social work as 1.3% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
          'arts_sport personal_household':
            'other services as 2.1% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
          rest: 'trade as 13.2% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        }),
      },
    ),
  ),
  IND: joined(
    listWbWdiUnidoFood.of({ mfg_food: 0.01421 }, 2021, {
      at: 'NV.MNF.FBTO.ZS.UN, mean of 2021, 2022, 2023, times all of manufacturing: OECD DF_USEVA_T1600 (supply-and-use tables), B1G at basic prices, activities A02 A03 A01 B C D E F G H I J K L68B L68A M N O P Q R S, over GDP from DF_TABLE1_OUTPUT',
      note: 'The OECD publishes a group that holds this and another kind of business: the group is split by employment Of what factories add, 10% is from food, drink and tobacco, as UNIDO says; shared by workers it would be 16%',
    }),
    listOecdSupplyUseFoodFactories.of(
      { mfg_light: 0.071432, mfg_process: 0.024112, mfg_metal: 0.023847, mfg_elec_veh: 0.01017 },
      2021,
      {
        at: 'OECD DF_USEVA_T1600 (supply-and-use tables), B1G at basic prices, activities A02 A03 A01 B C D E F G H I J K L68B L68A M N O P Q R S, over GDP from DF_TABLE1_OUTPUT',
        note: 'The OECD publishes a group that holds this and another kind of business: the group is split by employment Of what factories add, 10% is from food, drink and tobacco, as UNIDO says; shared by workers it would be 16%',
      },
    ),
    listOecdSupplyUse.of(
      row(columns11)([
        0.013429, 0.078547, 0.036428, 0.005584, 0.00061238, 0.0052656, 0.045899, 0.0038196,
        0.014379, 0.016241, 0.013354, 0.0029255,
      ]),
      2021,
      {
        at: 'OECD DF_USEVA_T1600 (supply-and-use tables), B1G at basic prices, activities A02 A03 A01 B C D E F G H I J K L68B L68A M N O P Q R S, over GDP from DF_TABLE1_OUTPUT',
      },
    ),
  ),
  IRL: joined(
    listUndataAccounts.of(
      row(columns16)([
        0.0016305, 0.011677, 0.018811, 0.028998, 0.010993, 0.010737, 0.0064537, 0.0092725, 0.037502,
        0.0080227, 0.016412, 0.049795, 0.029607, 0.022456, 0.024197, 0.026653, 0.011197, 0.0057158,
        0.003821,
      ]),
      2025,
      {
        at: words(
          'UNdata, National Accounts Official Country Data, Table 2.4, series 1000, ISIC rev. 4 ',
          {
            'mining utilities': 'B+D+E',
            'banking insurance': 'K',
            'legal_account prof_other admin_support': 'M+N',
            'public_admin education health social_care': 'O+P+Q',
            'arts_sport personal_household': 'R+S+T',
            rest: 'G+H+I',
          },
          ' over B.1*g, 2025',
        ),
        note: words('The country reports ', {
          'mining utilities':
            'mining, electricity, gas, water and waste as 1.3% of GDP; inside it split by what the ground earns, 0.1% of GDP.',
          'banking insurance':
            'finance and insurance as 4.6% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
          legal_account:
            'professional services, support services as 9.6% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere. One worker here counts as 0.71 of the average one, the middle of 33 countries',
          prof_other:
            'professional services, support services as 9.6% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere. One worker here counts as 1.09 of the average one, the middle of 33 countries',
          admin_support:
            'professional services, support services as 9.6% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
          'public_admin education health social_care':
            'the state and defence, education, health and social work as 8.5% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
          'arts_sport personal_household':
            'other services as 1.0% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
          rest: 'trade, transport and storage, hotels and restaurants as 8.5% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        }),
      },
    ),
    listWbWdiUnidoFood.of({ mfg_food: 0.019581 }, 2025, {
      at: 'NV.MNF.FBTO.ZS.UN, mean of 2019, 2021, 2022, times all of manufacturing: UNdata, National Accounts Official Country Data, Table 2.4, series 1000, ISIC rev. 4 C over B.1*g, 2025',
      note: 'The country reports manufacturing as 33.9% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere. Of what factories add, 6% is from food, drink and tobacco, as UNIDO says; shared by workers it would be 20%',
    }),
    listUndataAccountsFoodFactories.of(
      { mfg_light: 0.072461, mfg_process: 0.17906, mfg_metal: 0.038488, mfg_elec_veh: 0.029666 },
      2025,
      {
        note: 'The country reports manufacturing as 33.9% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere. Of what factories add, 6% is from food, drink and tobacco, as UNIDO says; shared by workers it would be 20%',
      },
    ),
  ),
  IRN: joined(
    listWbWdiUnidoFood.of({ mfg_food: 0.023946 }, 2024, {
      at: 'NV.MNF.FBTO.ZS.UN, mean of 2020, 2021, 2022, times all of manufacturing: UNdata, National Accounts Official Country Data, Table 2.4, series 1000, ISIC rev. 4 C over B.1*g, 2024',
      note: 'The country reports manufacturing as 21.1% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere. Of what factories add, 11% is from food, drink and tobacco, as UNIDO says; shared by workers it would be 16%',
    }),
    listUndataAccountsFoodFactories.of(
      { mfg_light: 0.060127, mfg_process: 0.058313, mfg_metal: 0.042232, mfg_elec_veh: 0.026561 },
      2024,
      {
        note: 'The country reports manufacturing as 21.1% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere. Of what factories add, 11% is from food, drink and tobacco, as UNIDO says; shared by workers it would be 16%',
      },
    ),
    listUndataAccounts.of(
      row(columns3)([
        0.033336, 0.10493, 0.082096, 0.0070282, 0.001467, 0.0070309, 0.020576, 0.0017246, 0.0023284,
        0.0064427, 0.023814, 0.0014009, 0.001979, 0.0065235,
      ]),
      2024,
      {
        at: words(
          'UNdata, National Accounts Official Country Data, Table 2.4, series 1000, ISIC rev. 4 ',
          {
            'transport logistics': 'H',
            'hotels food_service': 'I',
            'banking insurance': 'K',
            'legal_account prof_other': 'M',
            'health social_care': 'Q',
            'arts_sport personal_household': 'R+S+T',
            rest: 'G',
          },
          ' over B.1*g, 2024',
        ),
        note: words('The country reports ', {
          'transport logistics':
            'transport and storage as 8.9% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
          'hotels food_service':
            'hotels and restaurants as 0.8% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
          'banking insurance':
            'finance and insurance as 2.2% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
          legal_account:
            'professional services as 0.9% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere. One worker here counts as 0.71 of the average one, the middle of 33 countries',
          prof_other:
            'professional services as 0.9% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere. One worker here counts as 1.09 of the average one, the middle of 33 countries',
          'health social_care':
            'health and social work as 2.5% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
          'arts_sport personal_household':
            'other services as 0.9% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
          rest: 'trade as 13.8% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        }),
      },
    ),
  ),
  IRQ: joined(
    listUnAmaBranches.of(
      row(columns5)([
        0.35174, 0.0493, 0.015382, 0.05822, 0.083372, 0.0064804, 0.00042967, 0.0058867, 0.0042536,
        0.0064908, 0.0014592, 0.019252, 0.0061575, 0.0071973, 0.027179, 0.12947, 0.048782, 0.022378,
        0.00093661, 0.0015284, 0.0094879,
      ]),
      2024,
      {
        at: words(
          'UNdata, National Accounts Estimates of Main Aggregates, value added by economic activity, US dollars: ISIC rev. 3 ',
          {
            'mining utilities': 'C-E less D,',
            'wholesale retail hotels food_service': 'G-H,',
            'transport logistics info_comms': 'I,',
            rest: 'J-P,',
          },
          ' over GDP, 2024',
        ),
        note: words('', {
          'mining utilities':
            'Mining and utilities together are 40.1% of GDP. What the ground earns is 37.2% of GDP (World Bank, mean of 2019 to 2021); utilities of this size would usually add 5.2%. The branch is too small for both, so each was cut to 95%.',
          'wholesale retail hotels food_service':
            'The branch, trade, hotels and restaurants, is 8.0% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
          'transport logistics info_comms':
            'The branch, transport and communication, is 9.4% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
          legal_account:
            'The branch, all other services, is 28.0% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere. One worker here counts as 0.71 of the average one, the middle of 33 countries',
          prof_other:
            'The branch, all other services, is 28.0% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere. One worker here counts as 1.09 of the average one, the middle of 33 countries',
          rest: 'The branch, all other services, is 28.0% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        }),
      },
    ),
    listWbWdiUnidoFood.of({ mfg_food: 0.012447 }, 2024, {
      at: 'NV.MNF.FBTO.ZS.UN, mean of 2020, 2021, 2022, times all of manufacturing: UNdata, National Accounts Estimates of Main Aggregates, value added by economic activity, US dollars: ISIC rev. 3 D, over GDP, 2024',
      note: 'The branch, manufacturing, is 4.1% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere. Of what factories add, 31% is from food, drink and tobacco, as UNIDO says; shared by workers it would be 18%',
    }),
    listUnAmaBranchesFoodFactories.of(
      { mfg_light: 0.00573, mfg_process: 0.012419, mfg_metal: 0.0096094, mfg_elec_veh: 0.00036872 },
      2024,
      {
        note: 'The branch, manufacturing, is 4.1% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere. Of what factories add, 31% is from food, drink and tobacco, as UNIDO says; shared by workers it would be 18%',
      },
    ),
  ),
  ISL: joined(
    listEurostatNama.of({ hotels: 0.011372, food_service: 0.023642 }, 2025),
    listEurostatNamaLawFirms.of({ legal_account: 0.010201, prof_other: 0.027764 }, 2025, {
      note: words(
        'Law and accounting, head offices and consulting together are 1.4403% of GDP. Law and accounting get 70.8% of that, their part of the value added of the two in the business statistics in ',
        {
          legal_account: '2024',
          prof_other:
            '2024. The rest of it is here, with engineers, researchers, advertising and others',
        },
      ),
    }),
  ),
  ISR: joined(
    listUndataAccountsIndustryAccounts
      .of(
        row(columns17)([
          0.0017550652108261871, 0.012483213286539297, 0.02661746048953786, 0.018271019736793532,
          0.039105154596667586, 0.04503566817949647, 0.041241596212171244, 0.018444069066068033,
          0.01344213811651703, 0.005441027507338152, 0.014474806834290699, 0.04126384827263136,
          0.008097169376971467, 0.015227298404463189, 0.04990384700263942, 0.03752033180541041,
          0.018518187471295418,
        ]),
        2024,
        {
          at: words(
            '',
            {
              mining:
                'UNdata, National Accounts Official Country Data, Table 2.4, series 1100, 2024, ISIC Rev. 4 C',
              'wholesale retail':
                'UNdata, National Accounts Official Country Data, Table 2.4, series 1100, 2024, ISIC Rev. 4 G',
              'transport logistics':
                'UNdata, National Accounts Official Country Data, Table 2.4, series 1100, 2024, ISIC Rev. 4 H',
              'hotels food_service':
                'UNdata, National Accounts Official Country Data, Table 2.4, series 1100, 2024, ISIC Rev. 4 I',
              'banking insurance':
                'UNdata, National Accounts Official Country Data, Table 2.4, series 1100, 2024, ISIC Rev. 4 K',
              'legal_account prof_other':
                'UNdata, National Accounts Official Country Data, Table 2.4, series 1100, 2024, ISIC Rev. 4 M',
              'health social_care':
                'UNdata, National Accounts Official Country Data, Table 2.4, series 1100, 2024, ISIC Rev. 4 Q',
              rest: 'NV.MNF.FBTO.ZS.UN, mean of 2019, 2020, 2021 from UNIDO applied within manufacturing. UNdata, National Accounts Official Country Data, Table 2.4, series 1100, 2024, ISIC Rev. 4 C',
            },
            ' over B.1*g.',
          ),
          note: words('', {
            mining:
              'Manufacturing includes mining. The published total is 11.242% of GDP. The split uses jobs in each industry times the median relative output per worker in detailed accounts.',
            'wholesale retail':
              'The published total is 8.628% of GDP. The split uses jobs in each industry times the median relative output per worker in detailed accounts.',
            'transport logistics':
              'The published total is 3.189% of GDP. The split uses jobs in each industry times the median relative output per worker in detailed accounts.',
            'hotels food_service':
              'The published total is 1.992% of GDP. The split uses jobs in each industry times the median relative output per worker in detailed accounts.',
            'banking insurance':
              'The published total is 4.936% of GDP. The split uses jobs in each industry times the median relative output per worker in detailed accounts.',
            'legal_account prof_other':
              'The published total is 6.513% of GDP. The split uses jobs in each industry times the median relative output per worker in detailed accounts.',
            'health social_care':
              'The published total is 5.604% of GDP. The split uses jobs in each industry times the median relative output per worker in detailed accounts.',
            rest: 'Manufacturing includes mining. The published total is 11.242% of GDP. The split uses jobs in each industry times the median relative output per worker in detailed accounts. UNIDO puts food, drink and tobacco at 12.822% of manufacturing. The other four industries divide the rest.',
          }),
        },
      )
      .between(
        {
          mining: { low: 0, high: 0.11242197313966738 },
          mfg_light: { low: 0, high: 0.11242197313966738 },
          mfg_process: { low: 0, high: 0.11242197313966738 },
          mfg_metal: { low: 0, high: 0.11242197313966738 },
          mfg_elec_veh: { low: 0, high: 0.11242197313966738 },
          wholesale: { low: 0, high: 0.08627726439166772 },
          retail: { low: 0, high: 0.08627726439166772 },
          transport: { low: 0, high: 0.031886207182585065 },
          logistics: { low: 0, high: 0.031886207182585065 },
          hotels: { low: 0, high: 0.01991583434162885 },
          food_service: { low: 0, high: 0.01991583434162885 },
          banking: { low: 0, high: 0.04936101764960282 },
          insurance: { low: 0, high: 0.04936101764960282 },
          legal_account: { low: 0, high: 0.0651311454071026 },
          prof_other: { low: 0, high: 0.0651311454071026 },
          health: { low: 0, high: 0.05603851927670582 },
          social_care: { low: 0, high: 0.05603851927670582 },
        },
        'Allocation limits given the published total and separately reported parts. Missing lines allow reclassification within the enclosing account. These are not confidence intervals.',
      ),
    listWbWdiUnidoFoodIndustryAccounts
      .of({ mfg_food: 0.01419005981930291 }, 2024, {
        at: 'NV.MNF.FBTO.ZS.UN, mean of 2019, 2020, 2021 from UNIDO applied within manufacturing. UNdata, National Accounts Official Country Data, Table 2.4, series 1100, 2024, ISIC Rev. 4 C over B.1*g.',
        note: 'Manufacturing includes mining. The published total is 11.242% of GDP. The split uses jobs in each industry times the median relative output per worker in detailed accounts. UNIDO puts food, drink and tobacco at 12.822% of manufacturing. The other four industries divide the rest.',
      })
      .between(
        { mfg_food: { low: 0, high: 0.11242197313966738 } },
        'Allocation limits given the published total and separately reported parts. Missing lines allow reclassification within the enclosing account. These are not confidence intervals.',
      ),
  ),
  ITA: joined(
    listEurostatNama.of({ hotels: 0.0071707, food_service: 0.028255 }, 2024),
    listEurostatNamaLawFirms.of({ legal_account: 0.018918, prof_other: 0.045492 }, 2024, {
      note: words(
        'Law and accounting, head offices and consulting together are 3.2055% of GDP. Law and accounting get 59.0% of that, their part of the value added of the two in the business statistics in ',
        {
          legal_account: '2024',
          prof_other:
            '2024. The rest of it is here, with engineers, researchers, advertising and others',
        },
      ),
    }),
  ),
  JAM: listUndataAccounts.of(
    row(columns6)([
      0.032444, 0.020768, 0.013619, 0.012163, 0.00037811, 0.027988, 0.11373, 0.028835, 0.01254,
      0.032557, 0.029369, 0.052679, 0.01151, 0.0020383, 0.0039508, 0.021421, 0.0030841, 0.008185,
      0.021005,
    ]),
    2023,
    {
      note: words('The country reports ', {
        'wholesale retail':
          'trade as 14.2% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        'transport logistics':
          'transport and storage as 4.1% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        'hotels food_service':
          'hotels and restaurants as 6.2% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        'banking insurance':
          'finance and insurance as 6.4% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        legal_account:
          'professional services as 0.6% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere. One worker here counts as 0.71 of the average one, the middle of 33 countries',
        prof_other:
          'professional services as 0.6% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere. One worker here counts as 1.09 of the average one, the middle of 33 countries',
        'health social_care':
          'health and social work as 2.5% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        'arts_sport personal_household':
          'other services as 2.9% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        rest: 'manufacturing as 7.9% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
      }),
    },
  ),
  JOR: listOecdTiva2026.of(
    row(columns7)([
      0.0086227, 0.063267, 0.0022868, 0.01101, 0.050146, 0.0057077, 0.0047168, 0.0043396, 0.03098,
      0.0010921,
    ]),
    2022,
  ),
  JPN: joined(
    listUndataAccounts.of(
      row(columns16)([
        0.00053807, 0.026226, 0.073763, 0.056098, 0.029336, 0.012847, 0.0053157, 0.01681, 0.03164,
        0.012161, 0.0031876, 0.029233, 0.059139, 0.048304, 0.028893, 0.047347, 0.02757, 0.020747,
        0.023327,
      ]),
      2024,
      {
        at: words(
          'UNdata, National Accounts Official Country Data, Table 2.4, series 1000, ISIC rev. 4 ',
          {
            'mining utilities': 'B+D+E',
            'banking insurance': 'K',
            'legal_account prof_other admin_support': 'M+N',
            'public_admin education health social_care': 'O+P+Q',
            'arts_sport personal_household': 'R+S+T',
            rest: 'G+H+I',
          },
          ' over B.1*g, 2024',
        ),
        note: words('The country reports ', {
          'mining utilities':
            'mining, electricity, gas, water and waste as 2.7% of GDP; inside it split by what the ground earns, 0.1% of GDP.',
          'banking insurance':
            'finance and insurance as 4.4% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
          'legal_account prof_other admin_support':
            'professional services, support services as 9.2% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
          'public_admin education health social_care':
            'the state and defence, education, health and social work as 15.2% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
          'arts_sport personal_household':
            'other services as 4.4% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
          rest: 'trade, transport and storage, hotels and restaurants as 19.4% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        }),
      },
    ),
    listWbWdiUnidoFood.of({ mfg_food: 0.022809 }, 2024, {
      note: 'The country reports manufacturing as 18.8% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere. Of what factories add, 12% is from food, drink and tobacco, as UNIDO says; shared by workers it would be 14%',
    }),
    listUndataAccountsFoodFactories.of(
      { mfg_light: 0.021862, mfg_process: 0.048142, mfg_metal: 0.049464, mfg_elec_veh: 0.045897 },
      2024,
      {
        note: 'The country reports manufacturing as 18.8% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere. Of what factories add, 12% is from food, drink and tobacco, as UNIDO says; shared by workers it would be 14%',
      },
    ),
  ),
  KEN: listOecdTiva2026.of(
    row(columns7)([
      0.0072445, 0.073369, 0.0010305, 0.010625, 0.07181, 0.0051379, 0.0058085, 0.0087562, 0.014348,
      0.0042947,
    ]),
    2022,
  ),
  KGZ: joined(
    listWbWdiUnidoFood.of({ mfg_food: 0.02508 }, 2025, {
      note: 'The country reports manufacturing as 13.7% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere. Of what factories add, 18% is from food, drink and tobacco, as UNIDO says; shared by workers it would be 24%',
    }),
    listUndataAccountsFoodFactories.of(
      { mfg_light: 0.054026, mfg_process: 0.032326, mfg_metal: 0.023073, mfg_elec_veh: 0.0024734 },
      2025,
      {
        note: 'The country reports manufacturing as 13.7% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere. Of what factories add, 18% is from food, drink and tobacco, as UNIDO says; shared by workers it would be 24%',
      },
    ),
    listUndataAccounts.of(
      row(columns3)([
        0.066268, 0.11225, 0.028429, 0.0029654, 0.0034184, 0.017628, 0.07077, 0.00014469, 0.0040429,
        0.009791, 0.01913, 0.0013633, 0.0038567, 0.010558,
      ]),
      2025,
      {
        at: words(
          'UNdata, National Accounts Official Country Data, Table 2.4, series 1000, ISIC rev. 4 ',
          {
            'transport logistics': 'H',
            'hotels food_service': 'I',
            'banking insurance': 'K',
            'legal_account prof_other': 'M',
            'health social_care': 'Q',
            'arts_sport personal_household': 'R+S+T',
            rest: 'G',
          },
          ' over B.1*g, 2025',
        ),
        note: words('The country reports ', {
          'transport logistics':
            'transport and storage as 3.1% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
          'hotels food_service':
            'hotels and restaurants as 2.1% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
          banking:
            'finance and insurance as 7.1% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
          insurance:
            'finance and insurance as 7.1% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere. The newest survey finds nobody here. We took 0.053 of 1,000 workers, from its 5 newest surveys, 2019 to 2023',
          legal_account:
            'professional services as 1.4% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere. One worker here counts as 0.71 of the average one, the middle of 33 countries',
          prof_other:
            'professional services as 1.4% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere. One worker here counts as 1.09 of the average one, the middle of 33 countries',
          'health social_care':
            'health and social work as 2.0% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
          'arts_sport personal_household':
            'other services as 1.4% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
          rest: 'trade as 17.9% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        }),
      },
    ),
  ),
  KHM: listUnAmaBranches.of(
    row(columns12)([
      0.0023621, 0.031724, 0.19617, 0.017419, 0.02402, 0.011382, 0.031433, 0.03727, 0.083773,
      0.030893, 0.010009, 0.0022891, 0.012234, 0.0047188, 0.026595, 0.00087599, 0.037558, 0.0041896,
      0.0037362, 0.030074, 0.031841, 0.015682, 0.0061528, 0.00030618, 0.0083137, 0.01284,
    ]),
    2024,
    {
      note: words('', {
        'mining utilities':
          'Mining and utilities together are 3.4% of GDP. What the ground earns is 0.0% of GDP (World Bank, mean of 2019 to 2021); utilities of this size would usually add 1.3%.',
        'mfg_food mfg_light mfg_process mfg_metal mfg_elec_veh':
          'The branch, manufacturing, is 28.1% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        'wholesale retail hotels food_service':
          'The branch, trade, hotels and restaurants, is 13.6% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        'transport logistics info_comms':
          'The branch, transport and communication, is 4.6% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        legal_account:
          'The branch, all other services, is 17.8% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere. One worker here counts as 0.71 of the average one, the middle of 33 countries',
        prof_other:
          'The branch, all other services, is 17.8% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere. One worker here counts as 1.09 of the average one, the middle of 33 countries',
        rest: 'The branch, all other services, is 17.8% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
      }),
    },
  ),
  KOR: joined(
    listUndataAccounts.of(
      row(columns16)([
        0.00079835, 0.02411, 0.047828, 0.032347, 0.023928, 0.016169, 0.003459, 0.020266, 0.034207,
        0.020441, 0.0048003, 0.040284, 0.033174, 0.047353, 0.044277, 0.04386, 0.025623, 0.010783,
        0.015871,
      ]),
      2024,
      {
        at: words(
          'UNdata, National Accounts Official Country Data, Table 2.4, series 1100, ISIC rev. 4 ',
          {
            'mining utilities': 'B+D+E',
            'banking insurance': 'K',
            'legal_account prof_other admin_support': 'M+N',
            'public_admin education health social_care': 'O+P+Q',
            'arts_sport personal_household': 'R+S+T',
            rest: 'G+H+I',
          },
          ' over B.1*g, 2024',
        ),
        note: words('The country reports ', {
          'mining utilities':
            'mining, electricity, gas, water and waste as 2.5% of GDP; inside it split by what the ground earns, 0.1% of GDP.',
          'banking insurance':
            'finance and insurance as 5.5% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
          legal_account:
            'professional services, support services as 7.8% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere. One worker here counts as 0.71 of the average one, the middle of 33 countries',
          prof_other:
            'professional services, support services as 7.8% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere. One worker here counts as 1.09 of the average one, the middle of 33 countries',
          admin_support:
            'professional services, support services as 7.8% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
          'public_admin education health social_care':
            'the state and defence, education, health and social work as 16.1% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
          'arts_sport personal_household':
            'other services as 2.7% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
          rest: 'trade, transport and storage, hotels and restaurants as 14.4% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        }),
      },
    ),
    listWbWdiUnidoFood.of({ mfg_food: 0.018442 }, 2024, {
      at: 'NV.MNF.FBTO.ZS.UN, mean of 2021, 2022, 2023, times all of manufacturing: UNdata, National Accounts Official Country Data, Table 2.4, series 1100, ISIC rev. 4 C over B.1*g, 2024',
      note: 'The country reports manufacturing as 26.6% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere. Of what factories add, 7% is from food, drink and tobacco, as UNIDO says; shared by workers it would be 8%',
    }),
    listUndataAccountsFoodFactories.of(
      { mfg_light: 0.033544, mfg_process: 0.054355, mfg_metal: 0.060871, mfg_elec_veh: 0.098966 },
      2024,
      {
        at: 'UNdata, National Accounts Official Country Data, Table 2.4, series 1100, ISIC rev. 4 C over B.1*g, 2024',
        note: 'The country reports manufacturing as 26.6% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere. Of what factories add, 7% is from food, drink and tobacco, as UNIDO says; shared by workers it would be 8%',
      },
    ),
  ),
  KWT: joined(
    listUnAmaBranches.of(
      row(columns5)([
        0.39442, 0.0090033, 0.020213, 0.021052, 0.018801, 0.014961, 0.0017088, 0.0028953, 0.026107,
        0.011518, 0.0020041, 0.058843, 0.0054213, 0.018455, 0.017869, 0.16468, 0.0057766, 0.003876,
        0.0012785, 0.0063422, 0.090412,
      ]),
      2024,
      {
        at: words(
          'UNdata, National Accounts Estimates of Main Aggregates, value added by economic activity, US dollars: ISIC rev. 3 ',
          {
            'mining utilities': 'C-E less D,',
            'wholesale retail hotels food_service': 'G-H,',
            'transport logistics info_comms': 'I,',
            rest: 'J-P,',
          },
          ' over GDP, 2024',
        ),
        note: words('', {
          'mining utilities':
            'Mining and utilities together are 40.3% of GDP. What the ground earns is 38.1% of GDP (World Bank, mean of 2018 to 2020); utilities of this size would usually add 0.9%.',
          'wholesale retail hotels food_service':
            'The branch, trade, hotels and restaurants, is 4.6% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
          'transport logistics info_comms':
            'The branch, transport and communication, is 6.0% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
          legal_account:
            'The branch, all other services, is 38.6% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere. One worker here counts as 0.71 of the average one, the middle of 33 countries',
          prof_other:
            'The branch, all other services, is 38.6% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere. One worker here counts as 1.09 of the average one, the middle of 33 countries',
          rest: 'The branch, all other services, is 38.6% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        }),
      },
    ),
    listWbWdiUnidoFood.of({ mfg_food: 0.0054261 }, 2024, {
      at: 'NV.MNF.FBTO.ZS.UN, mean of 2019, 2020, 2021, times all of manufacturing: UNdata, National Accounts Estimates of Main Aggregates, value added by economic activity, US dollars: ISIC rev. 3 D, over GDP, 2024',
      note: 'The branch, manufacturing, is 7.0% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere. Of what factories add, 8% is from food, drink and tobacco, as UNIDO says; shared by workers it would be 18%',
    }),
    listUnAmaBranchesFoodFactories.of(
      { mfg_light: 0.011626, mfg_process: 0.019465, mfg_metal: 0.020316, mfg_elec_veh: 0.013652 },
      2024,
      {
        note: 'The branch, manufacturing, is 7.0% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere. Of what factories add, 8% is from food, drink and tobacco, as UNIDO says; shared by workers it would be 18%',
      },
    ),
  ),
  LAO: listUndataAccounts.of(
    row(columns)([
      0.043155, 0.038943, 0.021361, 0.0047602, 0.00093235, 0.010033, 0.11158, 0.016338, 0.0018653,
      0.013512, 0.0041041, 0.018192, 0.00087115, 0.0005391, 0.011113, 0.0028076, 0.004414,
      0.00017236, 0.0031507, 0.015511,
    ]),
    2024,
    {
      at: words(
        'UNdata, National Accounts Official Country Data, Table 2.4, series 1000, ISIC rev. 4 ',
        {
          'wholesale retail': 'G',
          'transport logistics': 'H',
          'hotels food_service': 'I',
          'banking insurance': 'K',
          'legal_account prof_other admin_support': 'M+N',
          'health social_care': 'Q',
          'arts_sport personal_household': 'R+S+T',
          rest: 'C',
        },
        ' over B.1*g, 2024',
      ),
      note: words('The country reports ', {
        'wholesale retail':
          'trade as 12.2% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        transport:
          'transport and storage as 1.8% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        logistics:
          'transport and storage as 1.8% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere. The newest survey finds nobody here. We took 1.6 of 1,000 workers, from its 3 newest surveys, 2010 to 2022',
        'hotels food_service':
          'hotels and restaurants as 1.8% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        'banking insurance':
          'finance and insurance as 1.9% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        legal_account:
          'professional services, support services as 1.4% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere. One worker here counts as 0.71 of the average one, the middle of 33 countries',
        prof_other:
          'professional services, support services as 1.4% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere. One worker here counts as 1.09 of the average one, the middle of 33 countries',
        admin_support:
          'professional services, support services as 1.4% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        health:
          'health and social work as 0.5% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        social_care:
          'health and social work as 0.5% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere. The newest survey finds nobody here. We took 0.30 of 1,000 workers, from its 3 newest surveys, 2010 to 2022',
        'arts_sport personal_household':
          'other services as 1.9% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        rest: 'manufacturing as 10.9% of GDP; inside it split as in the OECD’s tables on trade in value added (TiVA 2026 edition, 2022).',
      }),
    },
  ),
  LBN: joined(
    listWbWdiUnidoFood.of({ mfg_food: 0.0485 }, 2020, {
      at: 'NV.MNF.FBTO.ZS.UN, mean of 2018, 2019, 2020, times all of manufacturing: UNdata, National Accounts Official Country Data, Table 2.4, series 1000, ISIC rev. 4 C over B.1*g, 2020',
      note: 'The country reports manufacturing as 12.1% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere. Of what factories add, 40% is from food, drink and tobacco, as UNIDO says; shared by workers it would be 34%',
    }),
    listUndataAccountsFoodFactories.of(
      { mfg_light: 0.028131, mfg_process: 0.019719, mfg_metal: 0.021294, mfg_elec_veh: 0.0033394 },
      2020,
      {
        note: 'The country reports manufacturing as 12.1% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere. Of what factories add, 40% is from food, drink and tobacco, as UNIDO says; shared by workers it would be 34%',
      },
    ),
    listUndataAccounts.of(
      row(columns3)([
        0.033162, 0.11817, 0.02721, 0.0042133, 0.0051129, 0.014495, 0.073369, 0.017724, 0.010608,
        0.032121, 0.017806, 0.0015097, 0.0073441, 0.05649,
      ]),
      2020,
      {
        at: words(
          'UNdata, National Accounts Official Country Data, Table 2.4, series 1000, ISIC rev. 4 ',
          {
            'transport logistics': 'H',
            'hotels food_service': 'I',
            'banking insurance': 'K',
            'legal_account prof_other': 'M',
            'health social_care': 'Q',
            'arts_sport personal_household': 'R+S+T',
            rest: 'G',
          },
          ' over B.1*g, 2020',
        ),
        note: words('The country reports ', {
          'transport logistics':
            'transport and storage as 3.1% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
          'hotels food_service':
            'hotels and restaurants as 2.0% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
          'banking insurance':
            'finance and insurance as 9.1% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
          legal_account:
            'professional services as 4.3% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere. One worker here counts as 0.71 of the average one, the middle of 33 countries',
          prof_other:
            'professional services as 4.3% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere. One worker here counts as 1.09 of the average one, the middle of 33 countries',
          'health social_care':
            'health and social work as 1.9% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
          'arts_sport personal_household':
            'other services as 6.4% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
          rest: 'trade as 15.1% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        }),
      },
    ),
  ),
  LBR: listUndataAccounts.of(
    row(columns6)([
      0.017723, 0.017044, 0.0070695, 0.0051965, 0.00035518, 0.058794, 0.20765, 0.0091137, 0.0014495,
      0.003529, 0.024813, 0.027582, 0.00055182, 0.0011215, 0.0042883, 0.0098649, 0.0004394,
      0.00088581, 0.0080162,
    ]),
    2024,
    {
      note: words('The country reports ', {
        'wholesale retail':
          'trade as 26.6% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        'transport logistics':
          'transport and storage as 1.1% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        'hotels food_service':
          'hotels and restaurants as 2.8% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        'banking insurance':
          'finance and insurance as 2.8% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        legal_account:
          'professional services as 0.5% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere. One worker here counts as 0.71 of the average one, the middle of 33 countries',
        prof_other:
          'professional services as 0.5% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere. One worker here counts as 1.09 of the average one, the middle of 33 countries',
        'health social_care':
          'health and social work as 1.0% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        'arts_sport personal_household':
          'other services as 0.9% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        rest: 'manufacturing as 4.7% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
      }),
    },
  ),
  LBY: listUnAmaBranches.of(
    row(columns12)([
      0.37479, 0.0095684, 0.009405, 0.003721, 0.0032767, 0.00052837, 0.0066804, 0.010882, 0.052,
      0.017359, 0.0061579, 0.0026318, 0.0041178, 0.012775, 0.020909, 0.0015083, 0.049723, 0.0054068,
      0.016648, 0.021749, 0.16679, 0.072769, 0.042113, 0.0016847, 0.0051026, 0.014286,
    ]),
    2024,
    {
      note: words('', {
        'mining utilities':
          'Mining and utilities together are 38.1% of GDP. What the ground earns is 35.6% of GDP (World Bank, mean of 2019 to 2021); utilities of this size would usually add 0.7%.',
        'mfg_food mfg_light mfg_process mfg_metal mfg_elec_veh':
          'The branch, manufacturing, is 2.6% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        'wholesale retail hotels food_service':
          'The branch, trade, hotels and restaurants, is 7.0% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        'transport logistics info_comms':
          'The branch, transport and communication, is 3.6% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        legal_account:
          'The branch, all other services, is 41.9% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere. One worker here counts as 0.71 of the average one, the middle of 33 countries',
        prof_other:
          'The branch, all other services, is 41.9% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere. One worker here counts as 1.09 of the average one, the middle of 33 countries',
        rest: 'The branch, all other services, is 41.9% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
      }),
    },
  ),
  LCA: listUndataAccounts.of(
    row(columns6)([
      0.012128, 0.0094158, 0.0071656, 0.0057885, 0.0012619, 0.034763, 0.091381, 0.035281, 0.014111,
      0.029587, 0.17918, 0.051127, 0.0061996, 0.0028245, 0.0051656, 0.021737, 0.0023325, 0.0080608,
      0.020895,
    ]),
    2025,
    {
      note: words('The country reports ', {
        'wholesale retail':
          'trade as 12.6% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        'transport logistics':
          'transport and storage as 4.9% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        'hotels food_service':
          'hotels and restaurants as 20.9% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        'banking insurance':
          'finance and insurance as 5.7% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        legal_account:
          'professional services as 0.8% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere. One worker here counts as 0.71 of the average one, the middle of 33 countries',
        prof_other:
          'professional services as 0.8% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere. One worker here counts as 1.09 of the average one, the middle of 33 countries',
        'health social_care':
          'health and social work as 2.4% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        'arts_sport personal_household':
          'other services as 2.9% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        rest: 'manufacturing as 3.6% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
      }),
    },
  ),
  LKA: joined(
    listWbWdiUnidoFood.of({ mfg_food: 0.05517 }, 2025, {
      at: 'NV.MNF.FBTO.ZS.UN, mean of 2020, 2021, 2022, times all of manufacturing: UNdata, National Accounts Official Country Data, Table 2.4, series 1000, ISIC rev. 4 C over B.1*g, 2025',
      note: 'The country reports manufacturing as 17.1% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere. Of what factories add, 32% is from food, drink and tobacco, as UNIDO says; shared by workers it would be 29%',
    }),
    listUndataAccountsFoodFactories.of(
      { mfg_light: 0.07437, mfg_process: 0.028205, mfg_metal: 0.010031, mfg_elec_veh: 0.0033822 },
      2025,
      {
        note: 'The country reports manufacturing as 17.1% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere. Of what factories add, 32% is from food, drink and tobacco, as UNIDO says; shared by workers it would be 29%',
      },
    ),
    listUndataAccounts.of(
      row(columns3)([
        0.044025, 0.079933, 0.093821, 0.018893, 0.011004, 0.013647, 0.05882, 0.0074294, 0.0030058,
        0.0096545, 0.018899, 0.00071698, 0.010551, 0.05348,
      ]),
      2025,
      {
        at: words(
          'UNdata, National Accounts Official Country Data, Table 2.4, series 1000, ISIC rev. 4 ',
          {
            'transport logistics': 'H',
            'hotels food_service': 'I',
            'banking insurance': 'K',
            'legal_account prof_other': 'M',
            'health social_care': 'Q',
            'arts_sport personal_household': 'R+S+T',
            rest: 'G',
          },
          ' over B.1*g, 2025',
        ),
        note: words('The country reports ', {
          'transport logistics':
            'transport and storage as 11.3% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
          'hotels food_service':
            'hotels and restaurants as 2.5% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
          'banking insurance':
            'finance and insurance as 6.6% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
          legal_account:
            'professional services as 1.3% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere. One worker here counts as 0.71 of the average one, the middle of 33 countries',
          prof_other:
            'professional services as 1.3% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere. One worker here counts as 1.09 of the average one, the middle of 33 countries',
          'health social_care':
            'health and social work as 2.0% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
          'arts_sport personal_household':
            'other services as 6.4% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
          rest: 'trade as 12.4% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        }),
      },
    ),
  ),
  LSO: joined(
    listWbWdiUnidoFood.of({ mfg_food: 0.0059416 }, 2024, {
      at: 'NV.MNF.FBTO.ZS.UN, mean of 2022, 2023, 2024, times all of manufacturing: UNdata, National Accounts Official Country Data, Table 2.4, series 300, ISIC rev. 4 C over B.1*g, 2024',
      note: 'The country reports manufacturing as 12.1% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere. Of what factories add, 5% is from food, drink and tobacco, as UNIDO says; shared by workers it would be 28%',
    }),
    listUndataAccountsFoodFactories.of(
      { mfg_light: 0.088428, mfg_process: 0.018115, mfg_metal: 0.0063002, mfg_elec_veh: 0.0018956 },
      2024,
      {
        at: 'UNdata, National Accounts Official Country Data, Table 2.4, series 300, ISIC rev. 4 C over B.1*g, 2024',
        note: 'The country reports manufacturing as 12.1% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere. Of what factories add, 5% is from food, drink and tobacco, as UNIDO says; shared by workers it would be 28%',
      },
    ),
    listUndataAccounts.of(
      row(columns3)([
        0.0053119, 0.073609, 0.015708, 0.0011453, 0.0011498, 0.002767, 0.11823, 0.02166, 0.0026462,
        0.0027805, 0.011318, 0.0014862, 0.00019627, 0.0083713,
      ]),
      2024,
      {
        at: words(
          'UNdata, National Accounts Official Country Data, Table 2.4, series 300, ISIC rev. 4 ',
          {
            'transport logistics': 'H',
            'hotels food_service': 'I',
            'banking insurance': 'K',
            'legal_account prof_other': 'M',
            'health social_care': 'Q',
            'arts_sport personal_household': 'R+S+T',
            rest: 'G',
          },
          ' over B.1*g, 2024',
        ),
        note: words('The country reports ', {
          'transport logistics':
            'transport and storage as 1.7% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
          'hotels food_service':
            'hotels and restaurants as 0.4% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
          'banking insurance':
            'finance and insurance as 14.0% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
          legal_account:
            'professional services as 0.5% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere. One worker here counts as 0.71 of the average one, the middle of 33 countries',
          prof_other:
            'professional services as 0.5% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere. One worker here counts as 1.09 of the average one, the middle of 33 countries',
          'health social_care':
            'health and social work as 1.3% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
          'arts_sport personal_household':
            'other services as 0.9% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
          rest: 'trade as 7.9% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        }),
      },
    ),
  ),
  LTU: joined(
    listWbWdiUnidoFood.of({ mfg_food: 0.02208 }, 2023, {
      at: 'NV.MNF.FBTO.ZS.UN, mean of 2021, 2022, 2023, times all of manufacturing: OECD DF_USEVA_T1600 (supply-and-use tables), B1G at basic prices, activities A03 A01 A02 B C D E F43 F42 F41 G45 G46 G47 H52 H53 H50 H51 H49 I56 I55 J61 J58 J63 J62 J60 J59 K65 K66 K64 L68B L68A M73 M71 M72 M70 M69 M75 M74 N79 N78 N77 N81 N80 N82 O P Q86 Q88 Q87 R93 R92 R91 R90 S94 S96 S95 T, over GDP from DF_TABLE1_OUTPUT',
      note: 'The OECD publishes a group that holds this and another kind of business: the group is split by employment Of what factories add, 15% is from food, drink and tobacco, as UNIDO says; shared by workers it would be 17%',
    }),
    listOecdSupplyUseFoodFactories.of(
      { mfg_light: 0.063031, mfg_process: 0.016023, mfg_metal: 0.032966, mfg_elec_veh: 0.016173 },
      2023,
      {
        at: 'OECD DF_USEVA_T1600 (supply-and-use tables), B1G at basic prices, activities A03 A01 A02 B C D E F43 F42 F41 G45 G46 G47 H52 H53 H50 H51 H49 I56 I55 J61 J58 J63 J62 J60 J59 K65 K66 K64 L68B L68A M73 M71 M72 M70 M69 M75 M74 N79 N78 N77 N81 N80 N82 O P Q86 Q88 Q87 R93 R92 R91 R90 S94 S96 S95 T, over GDP from DF_TABLE1_OUTPUT',
        note: 'The OECD publishes a group that holds this and another kind of business: the group is split by employment Of what factories add, 15% is from food, drink and tobacco, as UNIDO says; shared by workers it would be 17%',
      },
    ),
  ),
  LUX: joined(
    listUndataAccounts.of(
      row(columns16)([
        0.00035351285202487914, 0.008314787147975122, 0.042114, 0.032824, 0.036468, 0.0034426,
        0.0068774, 0.0097153, 0.23231586627147063, 0.016910133728529397, 0.047766, 0.031731,
        0.04789, 0.068268, 0.036265, 0.040221, 0.033952, 0.006662, 0.010473,
      ]),
      2025,
      {
        at: words(
          'UNdata, National Accounts Official Country Data, Table 2.4, series 1000, ISIC rev. 4 ',
          {
            'mining utilities': 'B+D+E',
            'banking insurance': 'K',
            'legal_account prof_other admin_support': 'M+N',
            'public_admin education health social_care': 'O+P+Q',
            'arts_sport personal_household': 'R+S+T',
            rest: 'G+H+I',
          },
          ' over B.1*g, 2025',
        ),
        note: words('The ', {
          'mining utilities':
            'published branch covers mining and utilities together. The World Bank estimate for oil, gas, coal and ores averaged 0.069% of GDP in 2012–2014. Mining jobs times what a miner usually adds give 0.084%, which is more, so the split starts from that. At current employment, utilities alone would normally add 1.976% of GDP. The estimates from jobs are scaled to 42.1% to fit the published branch.',
          'banking insurance':
            'country reports finance and insurance as 24.9% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
          'legal_account prof_other admin_support':
            'country reports professional services, support services as 12.7% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
          'public_admin education health social_care':
            'country reports the state and defence, education, health and social work as 17.9% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
          'arts_sport personal_household':
            'country reports other services as 1.7% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
          rest: 'country reports trade, transport and storage, hotels and restaurants as 13.1% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        }),
      },
    ),
    listWbWdiUnidoFood.of({ mfg_food: 0.0032501 }, 2025, {
      note: 'The country reports manufacturing as 3.7% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere. Of what factories add, 9% is from food, drink and tobacco, as UNIDO says; shared by workers it would be 17%',
    }),
    listUndataAccountsFoodFactories.of(
      {
        mfg_light: 0.0016575940175779101,
        mfg_process: 0.015042329115406665,
        mfg_metal: 0.014448326384606441,
        mfg_elec_veh: 0.002832550482408986,
      },
      2025,
      {
        note: 'The country reports manufacturing as 3.7% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere. Of what factories add, 9% is from food, drink and tobacco, as UNIDO says; shared by workers it would be 17%',
      },
    ),
  ),
  LVA: joined(
    listEurostatNama.of({ hotels: 0.0026547, food_service: 0.014636 }, 2024),
    listEurostatNamaLawFirms.of({ legal_account: 0.010578, prof_other: 0.031947 }, 2024, {
      note: words(
        'Law and accounting, head offices and consulting together are 1.8048% of GDP. Law and accounting get 58.6% of that, their part of the value added of the two in the business statistics in ',
        {
          legal_account: '2024',
          prof_other:
            '2024. The rest of it is here, with engineers, researchers, advertising and others',
        },
      ),
    }),
  ),
  MAC: joined(
    listUnAmaBranches.of(
      row(columns5)([
        0.00028584, 0.0076752, 0.028677, 0.049004, 0.0057074, 0.0057534, 0.012694, 0.043907,
        0.015456, 0.047585, 0.0038403, 0.089698, 0.014927, 0.12528, 0.034651, 0.065599, 0.053791,
        0.047969, 0.0083595, 0.014031, 0.014941,
      ]),
      2024,
      {
        at: words(
          'UNdata, National Accounts Estimates of Main Aggregates, value added by economic activity, US dollars: ISIC rev. 3 ',
          {
            'mining utilities': 'C-E less D,',
            'wholesale retail hotels food_service': 'G-H,',
            'transport logistics info_comms': 'I,',
            rest: 'J-P,',
          },
          ' over GDP, 2024',
        ),
        note: words('', {
          'mining utilities':
            'Mining and utilities together are 0.8% of GDP. What the ground earns is 0.0% of GDP (World Bank, mean of 2019 to 2021); utilities of this size would usually add 0.7%.',
          'wholesale retail hotels food_service':
            'The branch, trade, hotels and restaurants, is 13.4% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
          'transport logistics info_comms':
            'The branch, transport and communication, is 2.7% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
          legal_account:
            'The branch, all other services, is 52.1% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere. One worker here counts as 0.71 of the average one, the middle of 33 countries',
          prof_other:
            'The branch, all other services, is 52.1% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere. One worker here counts as 1.09 of the average one, the middle of 33 countries',
          rest: 'The branch, all other services, is 52.1% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        }),
      },
    ),
    listWbWdiUnidoFood.of({ mfg_food: 0.0030483 }, 2024, {
      at: 'NV.MNF.FBTO.ZS.UN, mean of 2022, 2023, 2024, times all of manufacturing: UNdata, National Accounts Estimates of Main Aggregates, value added by economic activity, US dollars: ISIC rev. 3 D, over GDP, 2024',
      note: 'The branch, manufacturing, is 0.6% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere. Of what factories add, 47% is from food, drink and tobacco, as UNIDO says; shared by workers it would be 25%',
    }),
    listUnAmaBranchesFoodFactories.of(
      {
        mfg_light: 0.00063096,
        mfg_process: 0.00099245,
        mfg_metal: 0.0010791,
        mfg_elec_veh: 0.00071623,
      },
      2024,
      {
        note: 'The branch, manufacturing, is 0.6% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere. Of what factories add, 47% is from food, drink and tobacco, as UNIDO says; shared by workers it would be 25%',
      },
    ),
  ),
  MAR: listOecdTiva2026.of(
    row(columns7)([
      0.0067488, 0.076616, 0.0030611, 0.020132, 0.039906, 0.0044777, 0.01202, 0.017945, 0.028309,
      0.0042552,
    ]),
    2022,
  ),
  MDA: joined(
    listWbWdiUnidoFood.of({ mfg_food: 0.027419 }, 2025, {
      note: 'The country reports manufacturing as 7.4% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere. Of what factories add, 37% is from food, drink and tobacco, as UNIDO says; shared by workers it would be 24%',
    }),
    listUndataAccountsFoodFactories.of(
      { mfg_light: 0.012672, mfg_process: 0.012623, mfg_metal: 0.012874, mfg_elec_veh: 0.008502 },
      2025,
      {
        note: 'The country reports manufacturing as 7.4% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere. Of what factories add, 37% is from food, drink and tobacco, as UNIDO says; shared by workers it would be 24%',
      },
    ),
    listUndataAccounts.of(
      row(columns3)([
        0.045447, 0.10701, 0.029259, 0.012723, 0.0055016, 0.011538, 0.028332, 0.0037787, 0.0054017,
        0.013005, 0.054383, 0.0054296, 0.011126, 0.013131,
      ]),
      2025,
      {
        at: words(
          'UNdata, National Accounts Official Country Data, Table 2.4, series 1000, ISIC rev. 4 ',
          {
            'transport logistics': 'H',
            'hotels food_service': 'I',
            'banking insurance': 'K',
            'legal_account prof_other': 'M',
            'health social_care': 'Q',
            'arts_sport personal_household': 'R+S+T',
            rest: 'G',
          },
          ' over B.1*g, 2025',
        ),
        note: words('The country reports ', {
          'transport logistics':
            'transport and storage as 4.2% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
          'hotels food_service':
            'hotels and restaurants as 1.7% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
          'banking insurance':
            'finance and insurance as 3.2% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
          legal_account:
            'professional services as 1.8% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere. One worker here counts as 0.71 of the average one, the middle of 33 countries',
          prof_other:
            'professional services as 1.8% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere. One worker here counts as 1.09 of the average one, the middle of 33 countries',
          'health social_care':
            'health and social work as 6.0% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
          'arts_sport personal_household':
            'other services as 2.4% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
          rest: 'trade as 15.2% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        }),
      },
    ),
  ),
  MDG: joined(
    listUnAmaBranches.of(
      row(columns5)([
        0.01, 0.034159, 0.019361, 0.072903, 0.056403, 0.03118, 0.0013657, 0.013279, 0.012937,
        0.014335, 0.00050806, 0.019776, 0.0014175, 0.0074492, 0.021648, 0.032893, 0.073201,
        0.018117, 0.0015023, 0.0019696, 0.063958,
      ]),
      2024,
      {
        at: words(
          'UNdata, National Accounts Estimates of Main Aggregates, value added by economic activity, US dollars: ISIC rev. 3 ',
          {
            'mining utilities': 'C-E less D,',
            'wholesale retail hotels food_service': 'G-H,',
            'transport logistics info_comms': 'I,',
            rest: 'J-P,',
          },
          ' over GDP, 2024',
        ),
        note: words('', {
          'mining utilities':
            'Mining and utilities together are 4.4% of GDP. What the ground earns is 0.1% of GDP (World Bank, mean of 2019 to 2021); utilities of this size would usually add 0.3%.',
          'wholesale retail hotels food_service':
            'The branch, trade, hotels and restaurants, is 10.7% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
          'transport logistics info_comms':
            'The branch, transport and communication, is 10.1% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
          insurance:
            'The branch, all other services, is 25.7% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere. The newest survey finds nobody here. We took 0.076 of 1,000 workers, from its 3 newest surveys, 2012 to 2022',
          legal_account:
            'The branch, all other services, is 25.7% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere. One worker here counts as 0.71 of the average one, the middle of 33 countries',
          prof_other:
            'The branch, all other services, is 25.7% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere. One worker here counts as 1.09 of the average one, the middle of 33 countries',
          rest: 'The branch, all other services, is 25.7% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        }),
      },
    ),
    estimated(
      ofGdp({ mfg_food: 0.080823 }),
      method.foodFactories,
      from.instatMdgTbe61.at(
        'printed p. 10, value added by branch at current prices, branch 15 over branches 15 to 36, times all of manufacturing: UNdata, National Accounts Estimates of Main Aggregates, value added by economic activity, US dollars: ISIC rev. 3 D, over GDP, 2024',
        2024,
        'The branch, manufacturing, is 12.2% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere. Of what factories add, 66% is from food, drink and tobacco, as the country’s own accounts of 2024 say; shared by workers it would be 24%',
      ),
    ),
    listUnAmaBranchesFoodFactories.of(
      {
        mfg_light: 0.03046,
        mfg_process: 0.0062574,
        mfg_metal: 0.0042526,
        mfg_elec_veh: 0.00041392,
      },
      2024,
      {
        note: 'The branch, manufacturing, is 12.2% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere. Of what factories add, 66% is from food, drink and tobacco, as the country’s own accounts of 2024 say; shared by workers it would be 24%',
      },
    ),
  ),
  MDV: listUndataAccountsIndustryAccounts
    .of(
      row(columns18)([
        0, 0.010083283527825384, 0.0025157715689654745, 0.0008448143550217517,
        0.0016138597052376294, 0.0007247807123799231, 0.05181459872280996, 0.03620371327528927,
        0.019548761532037322, 0.033321133586532624, 0.07906080170518788, 0.12395441740340098,
        0.061569791995091695, 0.006979340514582869, 0.0007005347590099706, 0.008967619314285271,
        0.03350658159627473, 0.0008153838692140446, 0.008138099148899354, 0.016432036333660294,
      ]),
      2024,
      {
        at: words(
          'UNdata, National Accounts Official Country Data, Table 2.4, series 1000, 2024, ISIC Rev. 4 ',
          {
            mining: 'B+C+D+E less reported components',
            'wholesale retail': 'G',
            'transport logistics': 'H',
            'hotels food_service': 'I',
            'banking insurance': 'K',
            'legal_account prof_other': 'M',
            'health social_care': 'Q',
            'arts_sport personal_household': 'R+S+T',
            rest: 'C',
          },
          ' over B.1*g.',
        ),
        note: words('', {
          mining:
            'Mining has no separate line. No amount is left to assign separately. Zero here is an estimate.',
          'wholesale retail':
            'The published total is 8.802% of GDP. The split uses jobs in each industry times the median relative output per worker in detailed accounts.',
          'transport logistics':
            'The published total is 5.287% of GDP. The split uses jobs in each industry times the median relative output per worker in detailed accounts.',
          'hotels food_service':
            'The published total is 20.302% of GDP. The split uses jobs in each industry times the median relative output per worker in detailed accounts.',
          'banking insurance':
            'The published total is 6.855% of GDP. The split uses jobs in each industry times the median relative output per worker in detailed accounts.',
          'legal_account prof_other':
            'The published total is 0.967% of GDP. The split uses jobs in each industry times the median relative output per worker in detailed accounts.',
          'health social_care':
            'The published total is 3.432% of GDP. The split uses jobs in each industry times the median relative output per worker in detailed accounts.',
          'arts_sport personal_household':
            'Only the combined amount for arts and other services is usable. The published total is 2.457% of GDP. The split uses jobs in each industry times the median relative output per worker in detailed accounts.',
          rest: 'The published total is 1.578% of GDP. The split uses jobs in each industry times the median relative output per worker in detailed accounts.',
        }),
      },
    )
    .between(
      {
        mining: { low: 0, high: 0.037416623970426124 },
        mfg_food: { low: 0, high: 0.015782509869430163 },
        mfg_light: { low: 0, high: 0.015782509869430163 },
        mfg_process: { low: 0, high: 0.015782509869430163 },
        mfg_metal: { low: 0, high: 0.015782509869430163 },
        mfg_elec_veh: { low: 0, high: 0.015782509869430163 },
        wholesale: { low: 0, high: 0.08801831199809923 },
        retail: { low: 0, high: 0.08801831199809923 },
        transport: { low: 0, high: 0.05286989511856994 },
        logistics: { low: 0, high: 0.05286989511856994 },
        hotels: { low: 0, high: 0.20301521910858886 },
        food_service: { low: 0, high: 0.20301521910858886 },
        banking: { low: 0, high: 0.06854913250967457 },
        insurance: { low: 0, high: 0.06854913250967457 },
        legal_account: { low: 0, high: 0.00966815407329524 },
        prof_other: { low: 0, high: 0.00966815407329524 },
        health: { low: 0, high: 0.034321965465488775 },
        social_care: { low: 0, high: 0.034321965465488775 },
        arts_sport: { low: 0, high: 0.024570135482559645 },
        personal_household: { low: 0, high: 0.024570135482559645 },
      },
      'Allocation limits given the published total and separately reported parts. Missing lines allow reclassification within the enclosing account. These are not confidence intervals.',
    ),
  MEX: joined(
    listUndataAccounts.of(
      row(columns16)([
        0.027718, 0.015534, 0.062892, 0.13176, 0.044853, 0.011394, 0.0074335, 0.031705, 0.041299,
        0.0033958, 0.0013164, 0.021087, 0.013817, 0.03736, 0.031126, 0.025558, 0.00090925,
        0.0034413, 0.018132,
      ]),
      2024,
      {
        at: words(
          'UNdata, National Accounts Official Country Data, Table 2.4, series 1000, ISIC rev. 4 ',
          {
            'mining utilities': 'B+D+E',
            'banking insurance': 'K',
            'legal_account prof_other admin_support': 'M+N',
            'public_admin education health social_care': 'O+P+Q',
            'arts_sport personal_household': 'R+S+T',
            rest: 'G+H+I',
          },
          ' over B.1*g, 2024',
        ),
        note: words('The country reports ', {
          'mining utilities':
            'mining, electricity, gas, water and waste as 4.3% of GDP; inside it split by what the ground earns, 2.3% of GDP.',
          'banking insurance':
            'finance and insurance as 4.5% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
          legal_account:
            'professional services, support services as 3.6% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere. One worker here counts as 0.71 of the average one, the middle of 33 countries',
          prof_other:
            'professional services, support services as 3.6% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere. One worker here counts as 1.09 of the average one, the middle of 33 countries',
          admin_support:
            'professional services, support services as 3.6% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
          'public_admin education health social_care':
            'the state and defence, education, health and social work as 9.5% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
          'arts_sport personal_household':
            'other services as 2.2% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
          rest: 'trade, transport and storage, hotels and restaurants as 29.0% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        }),
      },
    ),
    listWbWdiUnidoFood.of({ mfg_food: 0.044462 }, 2024, {
      at: 'NV.MNF.FBTO.ZS.UN, mean of 2022, 2023, 2024, times all of manufacturing: UNdata, National Accounts Official Country Data, Table 2.4, series 1000, ISIC rev. 4 C over B.1*g, 2024',
      note: 'The country reports manufacturing as 20.3% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere. Of what factories add, 22% is from food, drink and tobacco, as UNIDO says; shared by workers it would be 19%',
    }),
    listUndataAccountsFoodFactories.of(
      { mfg_light: 0.032358, mfg_process: 0.038742, mfg_metal: 0.030366, mfg_elec_veh: 0.056645 },
      2024,
      {
        note: 'The country reports manufacturing as 20.3% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere. Of what factories add, 22% is from food, drink and tobacco, as UNIDO says; shared by workers it would be 19%',
      },
    ),
  ),
  MKD: joined(
    listOecdSupplyUse.of({ hotels: 0.0036859, food_service: 0.014076 }, 2023, {
      at: 'OECD DF_USEVA_T1600 (supply-and-use tables), B1G at basic prices, activities A02 A01 A03 B C19 C22 C24 C30 C25 C29 C20 C17 C26 C28 C33 C21 C16 C23 C27 C18 C31_32 C10T12 C13T15 D E36 E37T39 F G45 G47 G46 H50 H49 H51 H53 H52 I J61 J58 J59_60 J62_63 K66 K64 K65 L68A L68B M71 M72 M73 M69_70 M74_75 N79 N77 N78 N80T82 O P Q86 Q87_88 R93 R90T92 S96 S95 S94 T U, over GDP from DF_TABLE1_OUTPUT',
    }),
    listOecdSupplyUseLawFirms.of({ legal_account: 0.0092345, prof_other: 0.017976 }, 2023, {
      at: 'OECD DF_USEVA_T1600 (supply-and-use tables), B1G at basic prices, activities A02 A01 A03 B C19 C22 C24 C30 C25 C29 C20 C17 C26 C28 C33 C21 C16 C23 C27 C18 C31_32 C10T12 C13T15 D E36 E37T39 F G45 G47 G46 H50 H49 H51 H53 H52 I J61 J58 J59_60 J62_63 K66 K64 K65 L68A L68B M71 M72 M73 M69_70 M74_75 N79 N77 N78 N80T82 O P Q86 Q87_88 R93 R90T92 S96 S95 S94 T U, over GDP from DF_TABLE1_OUTPUT',
      note: words(
        'Law and accounting, head offices and consulting together are 1.2359% of GDP. Law and accounting get 74.7% of that, their part of the value added of the two in the business statistics in ',
        {
          legal_account: '2024',
          prof_other:
            '2024. The rest of it is here, with engineers, researchers, advertising and others',
        },
      ),
    }),
  ),
  MLI: joined(
    estimated(
      ofGdp({ mfg_food: 0.039934 }),
      method.foodFactories,
      from.instatMli2024q4.at(
        'Table 3, current prices, agroalimentaire over the five kinds of factories, four quarters, times all of manufacturing: UNdata, National Accounts Official Country Data, Table 2.4, series 1000, ISIC rev. 4 C over B.1*g, 2025',
        2025,
        'The country reports manufacturing as 5.7% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere. Of what factories add, 71% is from food, drink and tobacco, as the country’s own accounts of 2024 say; shared by workers it would be 27%',
      ),
    ),
    listUndataAccountsFoodFactories.of(
      {
        mfg_light: 0.0090669,
        mfg_process: 0.0036588,
        mfg_metal: 0.0030631,
        mfg_elec_veh: 0.00083152,
      },
      2025,
      {
        note: 'The country reports manufacturing as 5.7% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere. Of what factories add, 71% is from food, drink and tobacco, as the country’s own accounts of 2024 say; shared by workers it would be 27%',
      },
    ),
    listUndataAccounts.of(
      row(columns8)([
        0.030576, 0.068815, 0.0074941, 0.00020908, 0.000021986, 0.0006849, 0.016189, 0.00094566,
        0.0024388, 0.0024829, 0.014232, 0.011219, 0.00017218, 0.00097165, 0.011188,
      ]),
      2025,
      {
        at: words(
          'UNdata, National Accounts Official Country Data, Table 2.4, series 1000, ISIC rev. 4 ',
          {
            'wholesale retail': 'G',
            'transport logistics': 'H',
            'hotels food_service': 'I',
            'banking insurance': 'K',
            'health social_care': 'Q',
            'arts_sport personal_household': 'R+S+T',
            rest: 'M+N',
          },
          ' over B.1*g, 2025',
        ),
        note: words('The country reports ', {
          'transport logistics':
            'transport and storage as 0.8% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
          hotels:
            'hotels and restaurants as 0.1% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere. Nobody is found here in its 5 newest surveys, 2018 to 2024. We took 0.042 of 1,000 workers, no more than half of the smallest kind of business that it counts',
          food_service:
            'hotels and restaurants as 0.1% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
          'banking insurance':
            'finance and insurance as 1.7% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
          legal_account:
            'professional services, support services as 1.9% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere. One worker here counts as 0.71 of the average one, the middle of 33 countries',
          prof_other:
            'professional services, support services as 1.9% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere. One worker here counts as 1.09 of the average one, the middle of 33 countries',
          admin_support:
            'professional services, support services as 1.9% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
          'health social_care':
            'health and social work as 1.1% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
          'arts_sport personal_household':
            'other services as 1.2% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
          rest: 'trade as 9.9% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        }),
      },
    ),
  ),
  MLT: joined(
    listUndataAccountsIndustryAccounts
      .of(
        row(columns19)([
          0.00038388674389195656, 0.008695137840093162, 0.013836726667747044, 0.011345006914035961,
          0.011351583445284093, 0.012866106112101044, 0.04211542746270026, 0.029919978827924694,
          0.026083237836620313, 0.021177753854696824, 0.027213803971120512, 0.01945697386479321,
          0.06821482170044231, 0.008557174672769948, 0.03887722023139798, 0.05361077325527866,
          0.03385970346127414, 0.016082862006616797,
        ]),
        2025,
        {
          at: words(
            '',
            {
              'mining utilities':
                'UNdata, National Accounts Official Country Data, Table 2.4, series 1000, 2025, ISIC Rev. 4 B+C+D+E less C',
              'wholesale retail':
                'UNdata, National Accounts Official Country Data, Table 2.4, series 1000, 2025, ISIC Rev. 4 G',
              'transport logistics':
                'UNdata, National Accounts Official Country Data, Table 2.4, series 1000, 2025, ISIC Rev. 4 H',
              'hotels food_service':
                'UNdata, National Accounts Official Country Data, Table 2.4, series 1000, 2025, ISIC Rev. 4 I',
              'banking insurance':
                'UNdata, National Accounts Official Country Data, Table 2.4, series 1000, 2025, ISIC Rev. 4 K',
              'legal_account prof_other':
                'UNdata, National Accounts Official Country Data, Table 2.4, series 1000, 2025, ISIC Rev. 4 M',
              'health social_care':
                'UNdata, National Accounts Official Country Data, Table 2.4, series 1000, 2025, ISIC Rev. 4 Q',
              rest: 'NV.MNF.FBTO.ZS.UN, mean of 2021, 2022, 2023 from UNIDO applied within manufacturing. UNdata, National Accounts Official Country Data, Table 2.4, series 1000, 2025, ISIC Rev. 4 C',
            },
            ' over B.1*g.',
          ),
          note: words('', {
            'mining utilities':
              'Water and waste alone account for 0.482% of GDP. Only the remaining 0.843% is divided between mining and electricity or gas. The published total is 1.325% of GDP. The split uses jobs in each industry times the median relative output per worker in detailed accounts.',
            'wholesale retail':
              'The published total is 7.204% of GDP. The split uses jobs in each industry times the median relative output per worker in detailed accounts.',
            'transport logistics':
              'The published total is 4.726% of GDP. The split uses jobs in each industry times the median relative output per worker in detailed accounts.',
            'hotels food_service':
              'The published total is 4.667% of GDP. The split uses jobs in each industry times the median relative output per worker in detailed accounts.',
            'banking insurance':
              'The published total is 7.677% of GDP. The split uses jobs in each industry times the median relative output per worker in detailed accounts.',
            'legal_account prof_other':
              'The published total is 9.249% of GDP. The split uses jobs in each industry times the median relative output per worker in detailed accounts.',
            'health social_care':
              'The published total is 4.994% of GDP. The split uses jobs in each industry times the median relative output per worker in detailed accounts.',
            rest: 'The published total is 5.241% of GDP. The split uses jobs in each industry times the median relative output per worker in detailed accounts. UNIDO puts food, drink and tobacco at 13.696% of manufacturing. The other four industries divide the rest.',
          }),
        },
      )
      .between(
        {
          mining: { low: 0, high: 0.00843270837625008 },
          mfg_light: { low: 0, high: 0.052405803835071624 },
          mfg_process: { low: 0, high: 0.052405803835071624 },
          mfg_metal: { low: 0, high: 0.052405803835071624 },
          mfg_elec_veh: { low: 0, high: 0.052405803835071624 },
          utilities: { low: 0.0048172844797429205, high: 0.013249992855993 },
          wholesale: { low: 0, high: 0.07203540629062495 },
          retail: { low: 0, high: 0.07203540629062495 },
          transport: { low: 0, high: 0.04726099169131714 },
          logistics: { low: 0, high: 0.04726099169131714 },
          hotels: { low: 0, high: 0.046670777835913724 },
          food_service: { low: 0, high: 0.046670777835913724 },
          banking: { low: 0, high: 0.07677199637321226 },
          insurance: { low: 0, high: 0.07677199637321226 },
          legal_account: { low: 0, high: 0.09248799348667665 },
          prof_other: { low: 0, high: 0.09248799348667665 },
          health: { low: 0, high: 0.04994256546789094 },
          social_care: { low: 0, high: 0.04994256546789094 },
        },
        'Allocation limits given the published total and separately reported parts. Missing lines allow reclassification within the enclosing account. These are not confidence intervals.',
      ),
    listWbWdiUnidoFoodIndustryAccounts
      .of({ mfg_food: 0.007177348967911368 }, 2025, {
        note: 'The published total is 5.241% of GDP. The split uses jobs in each industry times the median relative output per worker in detailed accounts. UNIDO puts food, drink and tobacco at 13.696% of manufacturing. The other four industries divide the rest.',
      })
      .between(
        { mfg_food: { low: 0, high: 0.052405803835071624 } },
        'Allocation limits given the published total and separately reported parts. Missing lines allow reclassification within the enclosing account. These are not confidence intervals.',
      ),
  ),
  MMR: listUnAmaBranches.of(
    row(columns12)([
      0.054375, 0.039526, 0.11066, 0.076489, 0.029329, 0.0010485, 0.0051263, 0.048586, 0.14981,
      0.1051, 0.0099528, 0.0030349, 0.007987, 0.0063359, 0.01162, 0.00025201, 0.0042986, 0.00037443,
      0.00043235, 0.0085347, 0.0070416, 0.015813, 0.0038334, 0.00012567, 0.00069057, 0.012868,
    ]),
    2024,
    {
      note: words('', {
        'mining utilities':
          'Mining and utilities together are 6.0% of GDP. What the ground earns is 4.4% of GDP (World Bank, mean of 2019 to 2021); utilities of this size would usually add 0.5%.',
        'mfg_food mfg_light mfg_process mfg_metal mfg_elec_veh':
          'The branch, manufacturing, is 25.7% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        'wholesale retail hotels food_service':
          'The branch, trade, hotels and restaurants, is 20.9% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        'transport logistics info_comms':
          'The branch, transport and communication, is 12.1% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        insurance:
          'The branch, all other services, is 6.6% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere. Nobody is found here in its 5 newest surveys, 2015 to 2020. We took 0.18 of 1,000 workers, no more than half of the smallest kind of business that it counts',
        legal_account:
          'The branch, all other services, is 6.6% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere. One worker here counts as 0.71 of the average one, the middle of 33 countries',
        prof_other:
          'The branch, all other services, is 6.6% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere. One worker here counts as 1.09 of the average one, the middle of 33 countries',
        social_care:
          'The branch, all other services, is 6.6% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere. The newest survey finds nobody here. We took 0.31 of 1,000 workers, from its 5 newest surveys, 2015 to 2020',
        rest: 'The branch, all other services, is 6.6% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
      }),
    },
  ),
  MNE: joined(
    listUndataAccounts.of(
      row(columns16)([
        0.006635, 0.0368, 0.045067, 0.10612, 0.043849, 0.019067, 0.014546, 0.030506, 0.036282,
        0.0048401, 0.010979, 0.026439, 0.017448, 0.065985, 0.032667, 0.030951, 0.0030904, 0.023272,
        0.019687,
      ]),
      2025,
      {
        at: words(
          'UNdata, National Accounts Official Country Data, Table 2.4, series 1000, ISIC rev. 4 ',
          {
            'mining utilities': 'B+C+D+E',
            'banking insurance': 'K',
            'legal_account prof_other admin_support': 'M+N',
            'public_admin education health social_care': 'O+P+Q',
            'arts_sport personal_household': 'R+S+T',
            rest: 'G+H+I',
          },
          ' over B.1*g, 2025',
        ),
        note: words('The country reports ', {
          'mining utilities':
            'mining, manufacturing, electricity, gas, water and waste as 7.5% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
          'banking insurance':
            'finance and insurance as 4.1% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
          legal_account:
            'professional services, support services as 5.5% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere. One worker here counts as 0.71 of the average one, the middle of 33 countries',
          prof_other:
            'professional services, support services as 5.5% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere. One worker here counts as 1.09 of the average one, the middle of 33 countries',
          admin_support:
            'professional services, support services as 5.5% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
          'public_admin education health social_care':
            'the state and defence, education, health and social work as 13.3% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
          'arts_sport personal_household':
            'other services as 4.3% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
          rest: 'trade, transport and storage, hotels and restaurants as 25.9% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        }),
      },
    ),
    listWbWdiUnidoFood.of({ mfg_food: 0.011608 }, 2025, {
      at: 'NV.MNF.FBTO.ZS.UN, mean of 2020, 2021, 2022, times all of manufacturing: UNdata, National Accounts Official Country Data, Table 2.4, series 1000, ISIC rev. 4 B+C+D+E over B.1*g, 2025',
      note: 'The country reports mining, manufacturing, electricity, gas, water and waste as 7.5% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere. Of what factories add, 37% is from food, drink and tobacco, as UNIDO says; shared by workers it would be 24%',
    }),
    listUndataAccountsFoodFactories.of(
      {
        mfg_light: 0.0053521,
        mfg_process: 0.0053318,
        mfg_metal: 0.0054373,
        mfg_elec_veh: 0.0035909,
      },
      2025,
      {
        at: 'UNdata, National Accounts Official Country Data, Table 2.4, series 1000, ISIC rev. 4 B+C+D+E over B.1*g, 2025',
        note: 'The country reports mining, manufacturing, electricity, gas, water and waste as 7.5% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere. Of what factories add, 37% is from food, drink and tobacco, as UNIDO says; shared by workers it would be 24%',
      },
    ),
  ),
  MNG: joined(
    listWbWdiUnidoFood.of({ mfg_food: 0.034955 }, 2025, {
      at: 'NV.MNF.FBTO.ZS.UN, mean of 2021, 2022, 2023, times all of manufacturing: UNdata, National Accounts Official Country Data, Table 2.4, series 1100, ISIC rev. 4 C over B.1*g, 2025',
      note: 'The country reports manufacturing as 5.9% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere. Of what factories add, 59% is from food, drink and tobacco, as UNIDO says; shared by workers it would be 38%',
    }),
    listUndataAccountsFoodFactories.of(
      {
        mfg_light: 0.01236,
        mfg_process: 0.0080319,
        mfg_metal: 0.0030349,
        mfg_elec_veh: 0.00037196,
      },
      2025,
      {
        at: 'UNdata, National Accounts Official Country Data, Table 2.4, series 1100, ISIC rev. 4 C over B.1*g, 2025',
        note: 'The country reports manufacturing as 5.9% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere. Of what factories add, 59% is from food, drink and tobacco, as UNIDO says; shared by workers it would be 38%',
      },
    ),
    listUndataAccounts.of(
      row(columns3)([
        0.036274, 0.063454, 0.044941, 0.0026069, 0.0037712, 0.008158, 0.055127, 0.0024079,
        0.0024251, 0.013022, 0.023483, 0.00055128, 0.0032933, 0.0064245,
      ]),
      2025,
      {
        at: words(
          'UNdata, National Accounts Official Country Data, Table 2.4, series 1100, ISIC rev. 4 ',
          {
            'transport logistics': 'H',
            'hotels food_service': 'I',
            'banking insurance': 'K',
            'legal_account prof_other': 'M',
            'health social_care': 'Q',
            'arts_sport personal_household': 'R+S+T',
            rest: 'G',
          },
          ' over B.1*g, 2025',
        ),
        note: words('The country reports ', {
          'transport logistics':
            'transport and storage as 4.8% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
          'hotels food_service':
            'hotels and restaurants as 1.2% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
          'banking insurance':
            'finance and insurance as 5.8% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
          legal_account:
            'professional services as 1.5% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere. One worker here counts as 0.71 of the average one, the middle of 33 countries',
          prof_other:
            'professional services as 1.5% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere. One worker here counts as 1.09 of the average one, the middle of 33 countries',
          'health social_care':
            'health and social work as 2.4% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
          'arts_sport personal_household':
            'other services as 1.0% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
          rest: 'trade as 10.0% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        }),
      },
    ),
  ),
  MOZ: listUndataAccounts.of(
    row(columns6)([
      0.021461, 0.021394, 0.010067, 0.0092593, 0.00016852, 0.0018154, 0.06928, 0.051328, 0.0084567,
      0.0035468, 0.0039336, 0.054677, 0.0027675, 0.0016476, 0.0034814, 0.023785, 0.0010729,
      0.00029497, 0.0056752,
    ]),
    2025,
    {
      note: words('The country reports ', {
        mfg_elec_veh:
          'manufacturing as 6.2% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere. Nobody is found here in its 2 newest surveys, 2015 to 2022. We took 0.060 of 1,000 workers, no more than half of the smallest kind of business that it counts',
        'wholesale retail':
          'trade as 7.1% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        'transport logistics':
          'transport and storage as 6.0% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        'hotels food_service':
          'hotels and restaurants as 0.7% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        'banking insurance':
          'finance and insurance as 5.7% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        legal_account:
          'professional services as 0.5% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere. One worker here counts as 0.71 of the average one, the middle of 33 countries',
        prof_other:
          'professional services as 0.5% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere. One worker here counts as 1.09 of the average one, the middle of 33 countries',
        'health social_care':
          'health and social work as 2.5% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        'arts_sport personal_household':
          'other services as 0.6% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        rest: 'manufacturing as 6.2% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
      }),
    },
  ),
  MRT: listUndataAccounts.of(
    row(columns6)([
      0.029247, 0.020987, 0.0011176, 0.011502, 0.00052172, 0.045024, 0.075022, 0.036548, 0.0072657,
      0.0013858, 0.0041343, 0.034532, 0.0010871, 0.00042566, 0.0099573, 0.0127, 0.0015213,
      0.00023958, 0.0155,
    ]),
    2018,
    {
      note: words('The country reports ', {
        mfg_elec_veh:
          'manufacturing as 6.3% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere. The newest survey finds nobody here. We took 0.42 of 1,000 workers, from its 2 newest surveys, 2017 to 2019',
        'wholesale retail':
          'trade as 12.0% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        'transport logistics':
          'transport and storage as 4.4% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        'hotels food_service':
          'hotels and restaurants as 0.6% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        banking:
          'finance and insurance as 3.6% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        insurance:
          'finance and insurance as 3.6% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere. The newest survey finds nobody here. We took 0.27 of 1,000 workers, from its 2 newest surveys, 2017 to 2019',
        legal_account:
          'professional services as 1.0% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere. One worker here counts as 0.71 of the average one, the middle of 33 countries',
        prof_other:
          'professional services as 1.0% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere. One worker here counts as 1.09 of the average one, the middle of 33 countries',
        'health social_care':
          'health and social work as 1.4% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        'arts_sport personal_household':
          'other services as 1.6% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        rest: 'manufacturing as 6.3% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
      }),
    },
  ),
  MUS: joined(
    listWbWdiUnidoFood.of({ mfg_food: 0.052909 }, 2025, {
      at: 'NV.MNF.FBTO.ZS.UN, mean of 2021, 2022, 2023, times all of manufacturing: UNdata, National Accounts Official Country Data, Table 2.4, series 1100, ISIC rev. 4 C over B.1*g, 2025',
      note: 'The country reports manufacturing as 11.2% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere. Of what factories add, 47% is from food, drink and tobacco, as UNIDO says; shared by workers it would be 31%',
    }),
    listUndataAccountsFoodFactories.of(
      { mfg_light: 0.030138, mfg_process: 0.011945, mfg_metal: 0.014178, mfg_elec_veh: 0.0031955 },
      2025,
      {
        at: 'UNdata, National Accounts Official Country Data, Table 2.4, series 1100, ISIC rev. 4 C over B.1*g, 2025',
        note: 'The country reports manufacturing as 11.2% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere. Of what factories add, 47% is from food, drink and tobacco, as UNIDO says; shared by workers it would be 31%',
      },
    ),
    listUndataAccounts.of(
      row(columns3)([
        0.038313, 0.058759, 0.032592, 0.014926, 0.050356, 0.015145, 0.083698, 0.023255, 0.012298,
        0.038368, 0.03823, 0.0034777, 0.0083493, 0.027169,
      ]),
      2025,
      {
        at: words(
          'UNdata, National Accounts Official Country Data, Table 2.4, series 1100, ISIC rev. 4 ',
          {
            'transport logistics': 'H',
            'hotels food_service': 'I',
            'banking insurance': 'K',
            'legal_account prof_other': 'M',
            'health social_care': 'Q',
            'arts_sport personal_household': 'R+S+T',
            rest: 'G',
          },
          ' over B.1*g, 2025',
        ),
        note: words('The country reports ', {
          'transport logistics':
            'transport and storage as 4.8% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
          'hotels food_service':
            'hotels and restaurants as 6.6% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
          'banking insurance':
            'finance and insurance as 10.7% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
          legal_account:
            'professional services as 5.1% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere. One worker here counts as 0.71 of the average one, the middle of 33 countries',
          prof_other:
            'professional services as 5.1% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere. One worker here counts as 1.09 of the average one, the middle of 33 countries',
          'health social_care':
            'health and social work as 4.2% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
          'arts_sport personal_household':
            'other services as 3.6% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
          rest: 'trade as 9.7% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        }),
      },
    ),
  ),
  MWI: joined(
    listWbWdiUnidoFood.of({ mfg_food: 0.091713 }, 2024, {
      at: 'NV.MNF.FBTO.ZS.UN, mean of 2019, 2020, 2021, times all of manufacturing: UNdata, National Accounts Official Country Data, Table 2.4, series 1000, ISIC rev. 4 C over B.1*g, 2024',
      note: 'The country reports manufacturing as 11.0% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere. Of what factories add, 83% is from food, drink and tobacco, as UNIDO says; shared by workers it would be 37%',
    }),
    listUndataAccountsFoodFactories.of(
      {
        mfg_light: 0.010418,
        mfg_process: 0.0043224,
        mfg_metal: 0.0031763,
        mfg_elec_veh: 0.00021817,
      },
      2024,
      {
        note: 'The country reports manufacturing as 11.0% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere. Of what factories add, 83% is from food, drink and tobacco, as UNIDO says; shared by workers it would be 37%',
      },
    ),
    listUndataAccounts.of(
      row(columns3)([
        0.020331, 0.071803, 0.033163, 0.0052741, 0.0012409, 0.0087257, 0.056135, 0.0011213,
        0.00045706, 0.0017474, 0.049015, 0.002184, 0.00091623, 0.015336,
      ]),
      2024,
      {
        at: words(
          'UNdata, National Accounts Official Country Data, Table 2.4, series 1000, ISIC rev. 4 ',
          {
            'transport logistics': 'H',
            'hotels food_service': 'I',
            'banking insurance': 'K',
            'legal_account prof_other': 'M',
            'health social_care': 'Q',
            'arts_sport personal_household': 'R+S+T',
            rest: 'G',
          },
          ' over B.1*g, 2024',
        ),
        note: words('The country reports ', {
          'transport logistics':
            'transport and storage as 3.8% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
          'hotels food_service':
            'hotels and restaurants as 1.0% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
          'banking insurance':
            'finance and insurance as 5.7% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
          legal_account:
            'professional services as 0.2% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere. One worker here counts as 0.71 of the average one, the middle of 33 countries',
          prof_other:
            'professional services as 0.2% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere. One worker here counts as 1.09 of the average one, the middle of 33 countries',
          'health social_care':
            'health and social work as 5.1% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
          'arts_sport personal_household':
            'other services as 1.6% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
          rest: 'trade as 9.2% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        }),
      },
    ),
  ),
  MYS: listOecdTiva2026.of(
    row(columns7)([
      0.031737, 0.18264, 0.0053876, 0.022414, 0.055644, 0.0063955, 0.0059686, 0.01138, 0.0095119,
      0.00076738,
    ]),
    2022,
  ),
  NAM: joined(
    listWbWdiUnidoFood.of({ mfg_food: 0.059726 }, 2025, {
      note: 'The country reports manufacturing as 10.0% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere. Of what factories add, 60% is from food, drink and tobacco, as UNIDO says; shared by workers it would be 38%',
    }),
    listUndataAccountsFoodFactories.of(
      { mfg_light: 0.014877, mfg_process: 0.0080032, mfg_metal: 0.015274, mfg_elec_veh: 0.0022842 },
      2025,
      {
        note: 'The country reports manufacturing as 10.0% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere. Of what factories add, 60% is from food, drink and tobacco, as UNIDO says; shared by workers it would be 38%',
      },
    ),
    listUndataAccounts.of(
      row(columns3)([
        0.043505, 0.073529, 0.018417, 0.013258, 0.0041526, 0.01206, 0.075938, 0.0085772, 0.0017108,
        0.0024893, 0.032711, 0.0032093, 0.0013695, 0.019372,
      ]),
      2025,
      {
        at: words(
          'UNdata, National Accounts Official Country Data, Table 2.4, series 1000, ISIC rev. 4 ',
          {
            'transport logistics': 'H',
            'hotels food_service': 'I',
            'banking insurance': 'K',
            'legal_account prof_other': 'M',
            'health social_care': 'Q',
            'arts_sport personal_household': 'R+S+T',
            rest: 'G',
          },
          ' over B.1*g, 2025',
        ),
        note: words('The country reports ', {
          'transport logistics':
            'transport and storage as 3.2% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
          'hotels food_service':
            'hotels and restaurants as 1.6% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
          'banking insurance':
            'finance and insurance as 8.5% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
          legal_account:
            'professional services as 0.4% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere. One worker here counts as 0.71 of the average one, the middle of 33 countries',
          prof_other:
            'professional services as 0.4% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere. One worker here counts as 1.09 of the average one, the middle of 33 countries',
          'health social_care':
            'health and social work as 3.6% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
          'arts_sport personal_household':
            'other services as 2.1% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
          rest: 'trade as 11.7% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        }),
      },
    ),
  ),
  NCL: listUnAmaBranches.of(
    row(columns12)([
      0.014099, 0.02318, 0.013158, 0.020692, 0.022503, 0.014938, 0.0049129, 0.033448, 0.057154,
      0.021472, 0.021645, 0.0030917, 0.010694, 0.028792, 0.048021, 0.0038763, 0.12248, 0.0029929,
      0.025119, 0.085745, 0.092226, 0.04457, 0.046909, 0.008175, 0.008881, 0.022225,
    ]),
    2024,
    {
      note: words('', {
        'mining utilities':
          'Mining and utilities together are 1.9% of GDP. What the ground earns is 7.3% of GDP (World Bank, mean of 2011 to 2021); utilities of this size would usually add 2.5%. The branch is too small for both, so each was cut to 19%.',
        'mfg_food mfg_light mfg_process mfg_metal mfg_elec_veh':
          'The branch, manufacturing, is 9.4% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        'wholesale retail hotels food_service':
          'The branch, trade, hotels and restaurants, is 10.4% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        'transport logistics info_comms':
          'The branch, transport and communication, is 7.2% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        legal_account:
          'The branch, all other services, is 51.1% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere. One worker here counts as 0.71 of the average one, the middle of 33 countries',
        prof_other:
          'The branch, all other services, is 51.1% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere. One worker here counts as 1.09 of the average one, the middle of 33 countries',
        rest: 'The branch, all other services, is 51.1% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
      }),
    },
  ),
  NER: joined(
    listWbWdiUnidoFood.of({ mfg_food: 0.031442 }, 2025, {
      at: 'NV.MNF.FBTO.ZS.UN, mean of 2014, 2015, 2016, times all of manufacturing: UNdata, National Accounts Official Country Data, Table 2.4, series 1100, ISIC rev. 4 C over B.1*g, 2025',
      note: 'The country reports manufacturing as 7.1% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere. Of what factories add, 44% is from food, drink and tobacco, as UNIDO says; shared by workers it would be 54%',
    }),
    listUndataAccountsFoodFactories.of(
      { mfg_light: 0.026682, mfg_process: 0.007102, mfg_metal: 0.0055158, mfg_elec_veh: 0.0001914 },
      2025,
      {
        at: 'UNdata, National Accounts Official Country Data, Table 2.4, series 1100, ISIC rev. 4 C over B.1*g, 2025',
        note: words(
          'The country reports manufacturing as 7.1% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere. ',
          {
            mfg_elec_veh:
              'Nobody is found here in its 2 newest surveys, 2012 to 2017. We took 0.14 of 1,000 workers, no more than half of the smallest kind of business that it counts Of',
            rest: 'Of',
          },
          ' what factories add, 44% is from food, drink and tobacco, as UNIDO says; shared by workers it would be 54%',
        ),
      },
    ),
    listUndataAccounts.of(
      row(columns3)([
        0.058957, 0.060812, 0.019602, 0.004626, 0.000133, 0.0054534, 0.0081443, 0.0014317,
        0.0021587, 0.003009, 0.012185, 0.00026997, 0.00028534, 0.022752,
      ]),
      2025,
      {
        at: words(
          'UNdata, National Accounts Official Country Data, Table 2.4, series 1100, ISIC rev. 4 ',
          {
            'transport logistics': 'H',
            'hotels food_service': 'I',
            'banking insurance': 'K',
            'legal_account prof_other': 'M',
            'health social_care': 'Q',
            'arts_sport personal_household': 'R+S+T',
            rest: 'G',
          },
          ' over B.1*g, 2025',
        ),
        note: words('The country reports ', {
          'transport logistics':
            'transport and storage as 2.4% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
          hotels:
            'hotels and restaurants as 0.6% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere. Nobody is found here in its 2 newest surveys, 2012 to 2017. We took 0.14 of 1,000 workers, no more than half of the smallest kind of business that it counts',
          food_service:
            'hotels and restaurants as 0.6% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
          banking:
            'finance and insurance as 1.0% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
          insurance:
            'finance and insurance as 1.0% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere. The newest survey finds nobody here. We took 0.17 of 1,000 workers, from its 2 newest surveys, 2012 to 2017',
          legal_account:
            'professional services as 0.5% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere. One worker here counts as 0.71 of the average one, the middle of 33 countries',
          prof_other:
            'professional services as 0.5% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere. One worker here counts as 1.09 of the average one, the middle of 33 countries',
          health:
            'health and social work as 1.2% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
          social_care:
            'health and social work as 1.2% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere. Nobody is found here in its 2 newest surveys, 2012 to 2017. We took 0.14 of 1,000 workers, no more than half of the smallest kind of business that it counts',
          'arts_sport personal_household':
            'other services as 2.3% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
          rest: 'trade as 12.0% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        }),
      },
    ),
  ),
  NGA: listUndataAccounts.of(
    row(columns6)([
      0.038613, 0.013175, 0.02937, 0.0010112, 0.0044042, 0.037134, 0.1452, 0.0097276, 0.00041414,
      0.0001988, 0.0067916, 0.027338, 0.00020423, 0.0086218, 0.020595, 0.014673, 0.00048093,
      0.001857, 0.018088,
    ]),
    2024,
    {
      at: words(
        'UNdata, National Accounts Official Country Data, Table 2.4, series 1100, ISIC rev. 4 ',
        {
          'wholesale retail': 'G',
          'transport logistics': 'H',
          'hotels food_service': 'I',
          'banking insurance': 'K',
          'legal_account prof_other': 'M',
          'health social_care': 'Q',
          'arts_sport personal_household': 'R+S+T',
          rest: 'C',
        },
        ' over B.1*g, 2024',
      ),
      note: words('The country reports ', {
        'wholesale retail':
          'trade as 18.2% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        'transport logistics':
          'transport and storage as 1.0% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        'hotels food_service':
          'hotels and restaurants as 0.7% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        banking:
          'finance and insurance as 2.8% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        insurance:
          'finance and insurance as 2.8% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere. The newest survey finds nobody here. We took 0.047 of 1,000 workers, from its 4 newest surveys, 2019 to 2025',
        legal_account:
          'professional services as 2.9% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere. One worker here counts as 0.71 of the average one, the middle of 33 countries',
        prof_other:
          'professional services as 2.9% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere. One worker here counts as 1.09 of the average one, the middle of 33 countries',
        'health social_care':
          'health and social work as 1.5% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        'arts_sport personal_household':
          'other services as 2.0% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        rest: 'manufacturing as 8.7% of GDP; inside it split as in the OECD’s tables on trade in value added (TiVA 2026 edition, 2022).',
      }),
    },
  ),
  NIC: joined(
    listUnAmaBranches.of(
      row(columns5)([
        0.01, 0.075055, 0.03029, 0.10839, 0.030218, 0.0037048, 0.0038253, 0.017326, 0.01475,
        0.022535, 0.0015576, 0.023208, 0.0098276, 0.023002, 0.025048, 0.045846, 0.036014, 0.022207,
        0.0011967, 0.0051638, 0.044172,
      ]),
      2024,
      {
        at: words(
          'UNdata, National Accounts Estimates of Main Aggregates, value added by economic activity, US dollars: ISIC rev. 3 ',
          {
            'mining utilities': 'C-E less D,',
            'wholesale retail hotels food_service': 'G-H,',
            'transport logistics info_comms': 'I,',
            rest: 'J-P,',
          },
          ' over GDP, 2024',
        ),
        note: words('', {
          'mining utilities':
            'Mining and utilities together are 8.5% of GDP. What the ground earns is 0.9% of GDP (World Bank, mean of 2019 to 2021); utilities of this size would usually add 1.1%.',
          'wholesale retail hotels food_service':
            'The branch, trade, hotels and restaurants, is 16.0% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
          'transport logistics info_comms':
            'The branch, transport and communication, is 4.9% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
          legal_account:
            'The branch, all other services, is 26.0% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere. One worker here counts as 0.71 of the average one, the middle of 33 countries',
          prof_other:
            'The branch, all other services, is 26.0% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere. One worker here counts as 1.09 of the average one, the middle of 33 countries',
          rest: 'The branch, all other services, is 26.0% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        }),
      },
    ),
    listWbWdiUnidoFood.of({ mfg_food: 0.06724 }, 2024, {
      at: 'NV.MNF.FBTO.ZS.UN, mean of 2022, 2023, 2024, times all of manufacturing: UNdata, National Accounts Estimates of Main Aggregates, value added by economic activity, US dollars: ISIC rev. 3 D, over GDP, 2024',
      note: 'The branch, manufacturing, is 13.5% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere. Of what factories add, 50% is from food, drink and tobacco, as UNIDO says; shared by workers it would be 33%',
    }),
    listUnAmaBranchesFoodFactories.of(
      { mfg_light: 0.039916, mfg_process: 0.014144, mfg_metal: 0.012782, mfg_elec_veh: 0.0009733 },
      2024,
      {
        note: 'The branch, manufacturing, is 13.5% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere. Of what factories add, 50% is from food, drink and tobacco, as UNIDO says; shared by workers it would be 33%',
      },
    ),
  ),
  NLD: joined(
    listEurostatNama.of({ hotels: 0.0035862, food_service: 0.014132 }, 2025),
    listEurostatNamaLawFirms.of({ legal_account: 0.018685, prof_other: 0.063349 }, 2025, {
      note: words(
        'Law and accounting, head offices and consulting together are 5.3824% of GDP. Law and accounting get 34.7% of that, their part of the value added of the two in the business statistics in ',
        {
          legal_account: '2024',
          prof_other:
            '2024. The rest of it is here, with engineers, researchers, advertising and others',
        },
      ),
    }),
  ),
  NOR: joined(
    listWbWdiUnidoFood.of({ mfg_food: 0.011286 }, 2023, {
      at: 'NV.MNF.FBTO.ZS.UN, mean of 2021, 2022, 2023, times all of manufacturing: OECD DF_USEVA_T1600 (supply-and-use tables), B1G at basic prices, activities A03 A02 A01 B C D E36 E37T39 F G45 G47 G46 H51 H49 H50 H53 H52 I J61 J58 J59_60 J62_63 K65 K64 K66 L68A L68B M72 M73 M71 M74_75 M69_70 N79 N77 N78 N80T82 O P Q86 Q87_88 R93 R90T92 S94 S96 S95 T U, over GDP from DF_TABLE1_OUTPUT',
      note: 'The OECD publishes a group that holds this and another kind of business: the group is split by employment Of what factories add, 20% is from food, drink and tobacco, as UNIDO says; shared by workers it would be 25%',
    }),
    listOecdSupplyUseFoodFactories.of(
      { mfg_light: 0.0057656, mfg_process: 0.0057502, mfg_metal: 0.02375, mfg_elec_veh: 0.0098567 },
      2023,
      {
        at: 'OECD DF_USEVA_T1600 (supply-and-use tables), B1G at basic prices, activities A03 A02 A01 B C D E36 E37T39 F G45 G47 G46 H51 H49 H50 H53 H52 I J61 J58 J59_60 J62_63 K65 K64 K66 L68A L68B M72 M73 M71 M74_75 M69_70 N79 N77 N78 N80T82 O P Q86 Q87_88 R93 R90T92 S94 S96 S95 T U, over GDP from DF_TABLE1_OUTPUT',
        note: 'The OECD publishes a group that holds this and another kind of business: the group is split by employment Of what factories add, 20% is from food, drink and tobacco, as UNIDO says; shared by workers it would be 25%',
      },
    ),
    listOecdSupplyUse.of({ hotels: 0.0029316, food_service: 0.0091439 }, 2023, {
      at: 'OECD DF_USEVA_T1600 (supply-and-use tables), B1G at basic prices, activities A03 A02 A01 B C D E36 E37T39 F G45 G47 G46 H51 H49 H50 H53 H52 I J61 J58 J59_60 J62_63 K65 K64 K66 L68A L68B M72 M73 M71 M74_75 M69_70 N79 N77 N78 N80T82 O P Q86 Q87_88 R93 R90T92 S94 S96 S95 T U, over GDP from DF_TABLE1_OUTPUT',
    }),
    listOecdSupplyUseLawFirms.of({ legal_account: 0.007716, prof_other: 0.031958 }, 2023, {
      at: 'OECD DF_USEVA_T1600 (supply-and-use tables), B1G at basic prices, activities A03 A02 A01 B C D E36 E37T39 F G45 G47 G46 H51 H49 H50 H53 H52 I J61 J58 J59_60 J62_63 K65 K64 K66 L68A L68B M72 M73 M71 M74_75 M69_70 N79 N77 N78 N80T82 O P Q86 Q87_88 R93 R90T92 S94 S96 S95 T U, over GDP from DF_TABLE1_OUTPUT',
      note: words(
        'Law and accounting, head offices and consulting together are 1.3754% of GDP. Law and accounting get 56.1% of that, their part of the value added of the two in the business statistics in ',
        {
          legal_account: '2024',
          prof_other:
            '2024. The rest of it is here, with engineers, researchers, advertising and others',
        },
      ),
    }),
  ),
  NPL: joined(
    listWbWdiUnidoFood.of({ mfg_food: 0.01436 }, 2025, {
      at: 'NV.MNF.FBTO.ZS.UN, mean of 2020, 2021, 2022, times all of manufacturing: UNdata, National Accounts Official Country Data, Table 2.4, series 1000, ISIC rev. 4 C over B.1*g, 2025',
      note: 'The country reports manufacturing as 4.4% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere. Of what factories add, 33% is from food, drink and tobacco, as UNIDO says; shared by workers it would be 23%',
    }),
    listUndataAccountsFoodFactories.of(
      {
        mfg_light: 0.014414,
        mfg_process: 0.0073562,
        mfg_metal: 0.0064111,
        mfg_elec_veh: 0.0013102,
      },
      2025,
      {
        note: 'The country reports manufacturing as 4.4% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere. Of what factories add, 33% is from food, drink and tobacco, as UNIDO says; shared by workers it would be 23%',
      },
    ),
    listUndataAccounts.of(
      row(columns3)([
        0.041748, 0.086454, 0.046169, 0.017294, 0.008235, 0.013468, 0.055027, 0.0035356, 0.0030333,
        0.005495, 0.016098, 0.00070793, 0.0011273, 0.0051544,
      ]),
      2025,
      {
        at: words(
          'UNdata, National Accounts Official Country Data, Table 2.4, series 1000, ISIC rev. 4 ',
          {
            'transport logistics': 'H',
            'hotels food_service': 'I',
            'banking insurance': 'K',
            'legal_account prof_other': 'M',
            'health social_care': 'Q',
            'arts_sport personal_household': 'R+S+T',
            rest: 'G',
          },
          ' over B.1*g, 2025',
        ),
        note: words('The country reports ', {
          'transport logistics':
            'transport and storage as 6.3% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
          'hotels food_service':
            'hotels and restaurants as 2.2% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
          'banking insurance':
            'finance and insurance as 5.9% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
          legal_account:
            'professional services as 0.9% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere. One worker here counts as 0.71 of the average one, the middle of 33 countries',
          prof_other:
            'professional services as 0.9% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere. One worker here counts as 1.09 of the average one, the middle of 33 countries',
          'health social_care':
            'health and social work as 1.7% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
          'arts_sport personal_household':
            'other services as 0.6% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
          rest: 'trade as 12.8% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        }),
      },
    ),
  ),
  NZL: joined(
    listWbWdiUnidoFood.of({ mfg_food: 0.037135 }, 2019, {
      at: 'NV.MNF.FBTO.ZS.UN, mean of 2022, 2023, 2024, times all of manufacturing: OECD DF_USEVA_T1600 (supply-and-use tables), B1G at basic prices, activities A03 A02 A01 B C D E F42 F43 F41 G45 G46 G47 H50 H49 H52 H51 H53 I56 I55 J61 J58 J62 J59 J63 J60 K65 K66 K64 L68B L68A M N79 N78 N77 N80T82 O P Q86 Q87_88 R S T, over GDP from DF_TABLE1_OUTPUT',
      note: 'The OECD publishes a group that holds this and another kind of business: the group is split by employment Of what factories add, 38% is from food, drink and tobacco, as UNIDO says; shared by workers it would be 25%',
    }),
    listOecdSupplyUseFoodFactories.of(
      { mfg_light: 0.016909, mfg_process: 0.012228, mfg_metal: 0.020315, mfg_elec_veh: 0.011926 },
      2019,
      {
        at: 'OECD DF_USEVA_T1600 (supply-and-use tables), B1G at basic prices, activities A03 A02 A01 B C D E F42 F43 F41 G45 G46 G47 H50 H49 H52 H51 H53 I56 I55 J61 J58 J62 J59 J63 J60 K65 K66 K64 L68B L68A M N79 N78 N77 N80T82 O P Q86 Q87_88 R S T, over GDP from DF_TABLE1_OUTPUT',
        note: 'The OECD publishes a group that holds this and another kind of business: the group is split by employment Of what factories add, 38% is from food, drink and tobacco, as UNIDO says; shared by workers it would be 25%',
      },
    ),
    listOecdSupplyUse.of({ legal_account: 0.009298, prof_other: 0.051254 }, 2019, {
      at: 'OECD DF_USEVA_T1600 (supply-and-use tables), B1G at basic prices, activities A03 A02 A01 B C D E F42 F43 F41 G45 G46 G47 H50 H49 H52 H51 H53 I56 I55 J61 J58 J62 J59 J63 J60 K65 K66 K64 L68B L68A M N79 N78 N77 N80T82 O P Q86 Q87_88 R S T, over GDP from DF_TABLE1_OUTPUT',
    }),
  ),
  OMN: joined(
    listWbWdiUnidoFoodIndustryAccounts
      .of({ mfg_food: 0.006411665830090202 }, 2024, {
        at: 'NV.MNF.FBTO.ZS.UN, mean of 2021, 2022, 2023 from UNIDO applied within manufacturing. UNdata, National Accounts Official Country Data, Table 2.4, series 400, 2024, ISIC Rev. 4 C over B.1*g.',
        note: 'These figures are provisional. The published total is 10.002% of GDP. The split uses jobs in each industry times the median relative output per worker in detailed accounts. UNIDO puts food, drink and tobacco at 6.410% of manufacturing. The other four industries divide the rest.',
      })
      .between(
        { mfg_food: { low: 0, high: 0.10002118779111858 } },
        'Allocation limits given the published total and separately reported parts. Missing lines allow reclassification within the enclosing account. These are not confidence intervals.',
      ),
    listUndataAccountsIndustryAccounts
      .of(
        row(columns20)([
          0.016643384629146222, 0.0278683010443319, 0.029085533317967628, 0.020012302969582636,
          0.03969638936740941, 0.04134215545944042, 0.023105322186997512, 0.01838675251514049,
          0.005157098852553234, 0.008738006740052836, 0.05617978173106914, 0.01001477924093552,
          0.029412162372273794, 0.001811503993773162, 0.00616638923816857, 0.01775391101537589,
          0.02301788513910231, 0.007592137586302926, 0.0002974643573708992, 0.017875840873377236,
        ]),
        2024,
        {
          at: words(
            '',
            {
              'wholesale retail':
                'UNdata, National Accounts Official Country Data, Table 2.4, series 400, 2024, ISIC Rev. 4 G',
              'transport logistics':
                'UNdata, National Accounts Official Country Data, Table 2.4, series 400, 2024, ISIC Rev. 4 H',
              'hotels food_service':
                'UNdata, National Accounts Official Country Data, Table 2.4, series 400, 2024, ISIC Rev. 4 I',
              'banking insurance':
                'UNdata, National Accounts Official Country Data, Table 2.4, series 400, 2024, ISIC Rev. 4 K',
              'real_estate legal_account prof_other admin_support':
                'UNdata, National Accounts Official Country Data, Table 2.4, series 400, 2024, ISIC Rev. 4 M',
              'health social_care':
                'UNdata, National Accounts Official Country Data, Table 2.4, series 400, 2024, ISIC Rev. 4 Q',
              'arts_sport personal_household':
                'UNdata, National Accounts Official Country Data, Table 2.4, series 400, 2024, ISIC Rev. 4 S and T',
              rest: 'NV.MNF.FBTO.ZS.UN, mean of 2021, 2022, 2023 from UNIDO applied within manufacturing. UNdata, National Accounts Official Country Data, Table 2.4, series 400, 2024, ISIC Rev. 4 C',
            },
            ' over B.1*g.',
          ),
          note: words('These figures are provisional. ', {
            'wholesale retail':
              'The published total is 8.104% of GDP. The split uses jobs in each industry times the median relative output per worker in detailed accounts.',
            'transport logistics':
              'The published total is 4.149% of GDP. The split uses jobs in each industry times the median relative output per worker in detailed accounts.',
            'hotels food_service':
              'The published total is 1.390% of GDP. The split uses jobs in each industry times the median relative output per worker in detailed accounts.',
            'banking insurance':
              'The published total is 6.619% of GDP. The split uses jobs in each industry times the median relative output per worker in detailed accounts.',
            'real_estate legal_account prof_other admin_support':
              'The provisional figure for professional services includes real estate and support services. The published total is 5.514% of GDP. The split uses jobs in each industry times the median relative output per worker in detailed accounts.',
            'health social_care':
              'The published total is 3.061% of GDP. The split uses jobs in each industry times the median relative output per worker in detailed accounts.',
            'arts_sport personal_household':
              'Other services include arts and recreation. Household work is added separately. The published total is 1.817% of GDP. The split uses jobs in each industry times the median relative output per worker in detailed accounts.',
            rest: 'The published total is 10.002% of GDP. The split uses jobs in each industry times the median relative output per worker in detailed accounts. UNIDO puts food, drink and tobacco at 6.410% of manufacturing. The other four industries divide the rest.',
          }),
        },
      )
      .between(
        {
          mfg_light: { low: 0, high: 0.10002118779111858 },
          mfg_process: { low: 0, high: 0.10002118779111858 },
          mfg_metal: { low: 0, high: 0.10002118779111858 },
          mfg_elec_veh: { low: 0, high: 0.10002118779111858 },
          wholesale: { low: 0, high: 0.08103854482684983 },
          retail: { low: 0, high: 0.08103854482684983 },
          transport: { low: 0, high: 0.041492074702138 },
          logistics: { low: 0, high: 0.041492074702138 },
          hotels: { low: 0, high: 0.01389510559260607 },
          food_service: { low: 0, high: 0.01389510559260607 },
          banking: { low: 0, high: 0.06619456097200466 },
          insurance: { low: 0, high: 0.06619456097200466 },
          real_estate: { low: 0, high: 0.055143966619591415 },
          legal_account: { low: 0, high: 0.055143966619591415 },
          prof_other: { low: 0, high: 0.055143966619591415 },
          admin_support: { low: 0, high: 0.055143966619591415 },
          health: { low: 0, high: 0.030610022725405236 },
          social_care: { low: 0, high: 0.030610022725405236 },
          arts_sport: { low: 0, high: 0.010741557149881086 },
          personal_household: { low: 0.0074317480808670485, high: 0.018173305230748133 },
        },
        'Allocation limits given the published total and separately reported parts. Missing lines allow reclassification within the enclosing account. These are not confidence intervals.',
      ),
  ),
  PAK: listUndataAccounts.of(
    row(columns6)([
      0.026168, 0.048404, 0.027149, 0.014643, 0.013699, 0.041063, 0.13384, 0.080751, 0.0062726,
      0.0025287, 0.012908, 0.01721, 0.0013525, 0.017928, 0.042797, 0.014952, 0.00055692, 0.00086065,
      0.013603,
    ]),
    2025,
    {
      at: words(
        'UNdata, National Accounts Official Country Data, Table 2.4, series 1100, ISIC rev. 4 ',
        {
          'wholesale retail': 'G',
          'transport logistics': 'H',
          'hotels food_service': 'I',
          'banking insurance': 'K',
          'legal_account prof_other': 'M',
          'health social_care': 'Q',
          'arts_sport personal_household': 'R+S+T',
          rest: 'C',
        },
        ' over B.1*g, 2025',
      ),
      note: words('The country reports ', {
        'wholesale retail':
          'trade as 17.5% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        'transport logistics':
          'transport and storage as 8.7% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        'hotels food_service':
          'hotels and restaurants as 1.5% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        'banking insurance':
          'finance and insurance as 1.9% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        legal_account:
          'professional services as 6.1% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere. One worker here counts as 0.71 of the average one, the middle of 33 countries',
        prof_other:
          'professional services as 6.1% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere. One worker here counts as 1.09 of the average one, the middle of 33 countries',
        'health social_care':
          'health and social work as 1.6% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        'arts_sport personal_household':
          'other services as 1.4% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        rest: 'manufacturing as 13.0% of GDP; inside it split as in the OECD’s tables on trade in value added (TiVA 2026 edition, 2022).',
      }),
    },
  ),
  PAN: joined(
    listWbWdiUnidoFood.of({ mfg_food: 0.027131 }, 2025, {
      at: 'NV.MNF.FBTO.ZS.UN, mean of 2019, 2020, times all of manufacturing: UNdata, National Accounts Official Country Data, Table 2.4, series 1000, ISIC rev. 4 C over B.1*g, 2025',
      note: 'The country reports manufacturing as 4.8% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere. Of what factories add, 57% is from food, drink and tobacco, as UNIDO says; shared by workers it would be 42%',
    }),
    listUndataAccountsFoodFactories.of(
      {
        mfg_light: 0.010548,
        mfg_process: 0.0041978,
        mfg_metal: 0.0059304,
        mfg_elec_veh: 0.00015903,
      },
      2025,
      {
        note: words(
          'The country reports manufacturing as 4.8% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere. ',
          {
            mfg_elec_veh:
              'The newest survey finds nobody here. We took 0.28 of 1,000 workers, from its 5 newest surveys, 2013 to 2025 Of',
            rest: 'Of',
          },
          ' what factories add, 57% is from food, drink and tobacco, as UNIDO says; shared by workers it would be 42%',
        ),
      },
    ),
    listUndataAccounts.of(
      row(columns3)([
        0.073078, 0.12934, 0.089378, 0.05093, 0.0061047, 0.013034, 0.051602, 0.0051144, 0.011723,
        0.018643, 0.027823, 0.0047163, 0.0025209, 0.012984,
      ]),
      2025,
      {
        at: words(
          'UNdata, National Accounts Official Country Data, Table 2.4, series 1000, ISIC rev. 4 ',
          {
            'transport logistics': 'H',
            'hotels food_service': 'I',
            'banking insurance': 'K',
            'legal_account prof_other': 'M',
            'health social_care': 'Q',
            'arts_sport personal_household': 'R+S+T',
            rest: 'G',
          },
          ' over B.1*g, 2025',
        ),
        note: words('The country reports ', {
          'transport logistics':
            'transport and storage as 14.0% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
          'hotels food_service':
            'hotels and restaurants as 1.9% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
          'banking insurance':
            'finance and insurance as 5.7% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
          legal_account:
            'professional services as 3.0% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere. One worker here counts as 0.71 of the average one, the middle of 33 countries',
          prof_other:
            'professional services as 3.0% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere. One worker here counts as 1.09 of the average one, the middle of 33 countries',
          'health social_care':
            'health and social work as 3.3% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
          'arts_sport personal_household':
            'other services as 1.6% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
          rest: 'trade as 20.2% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        }),
      },
    ),
  ),
  PER: listOecdTiva2026.of(
    row(columns7)([
      0.017721, 0.085952, 0.0018829, 0.035092, 0.036632, 0.0066835, 0.010689, 0.019482, 0.030067,
      0.0027294,
    ]),
    2022,
  ),
  PHL: listOecdTiva2026.of(
    row(columns7)([
      0.0098254, 0.15997, 0.0020799, 0.014845, 0.081635, 0.011385, 0.0065075, 0.0078853, 0.015797,
      0.0012743,
    ]),
    2022,
  ),
  PNG: listUndataAccounts.of(
    row(columns6)([
      0.0089711, 0.0026503, 0.0020862, 0.0033958, 0.00013921, 0.004527, 0.088275, 0.018957,
      0.0033713, 0.015033, 0.0030983, 0.024477, 0.0016684, 0.0053275, 0.0028221, 0.018683,
      0.00040663, 0.0010208, 0.0053145,
    ]),
    2018,
    {
      note: words('The country reports ', {
        mfg_process:
          'manufacturing as 1.7% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere. The survey finds nobody here, but nearly every country with a similar income has people in it. We took 1.0 of 1,000 workers, by the part of the section that they have',
        mfg_elec_veh:
          'manufacturing as 1.7% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere. Nobody is found here in its survey. We took 0.094 of 1,000 workers, no more than half of the smallest kind of business that it counts',
        'wholesale retail':
          'trade as 9.3% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        'transport logistics':
          'transport and storage as 2.2% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        'hotels food_service':
          'hotels and restaurants as 1.8% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        banking:
          'finance and insurance as 2.6% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        insurance:
          'finance and insurance as 2.6% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere. Nobody is found here in its survey. We took 0.53 of 1,000 workers, no more than half of the smallest kind of business that it counts',
        legal_account:
          'professional services as 0.8% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere. One worker here counts as 0.71 of the average one, the middle of 33 countries',
        prof_other:
          'professional services as 0.8% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere. One worker here counts as 1.09 of the average one, the middle of 33 countries',
        health:
          'health and social work as 1.9% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        social_care:
          'health and social work as 1.9% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere. Nobody is found here in its survey. We took 0.72 of 1,000 workers, no more than half of the smallest kind of business that it counts',
        'arts_sport personal_household':
          'other services as 0.6% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        rest: 'manufacturing as 1.7% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
      }),
    },
  ),
  POL: joined(
    listOecdSupplyUse.of(
      { transport: 0.039137, logistics: 0.018997, hotels: 0.0037415, food_service: 0.010567 },
      2022,
      {
        at: 'OECD DF_USEVA_T1600 (supply-and-use tables), B1G at basic prices, activities A01 A03 A02 B C28 C26 C33 C23 C24 C19 C18 C30 C25 C17 C21 C22 C29 C27 C20 C16 C31_32 C13T15 C10T12 D E36 E37T39 F G47 G45 G46 H I J58 J61 J62_63 J59_60 K65 K66 K64 L68B L68A M73 M72 M71 M74_75 M69_70 N77 N79 N78 N80T82 O P Q86 Q87_88 R93 R90T92 S95 S94 S96 T, over GDP from DF_TABLE1_OUTPUT',
      },
    ),
    listOecdSupplyUseLawFirms.of({ legal_account: 0.013361, prof_other: 0.033314 }, 2022, {
      at: 'OECD DF_USEVA_T1600 (supply-and-use tables), B1G at basic prices, activities A01 A03 A02 B C28 C26 C33 C23 C24 C19 C18 C30 C25 C17 C21 C22 C29 C27 C20 C16 C31_32 C13T15 C10T12 D E36 E37T39 F G47 G45 G46 H I J58 J61 J62_63 J59_60 K65 K66 K64 L68B L68A M73 M72 M71 M74_75 M69_70 N77 N79 N78 N80T82 O P Q86 Q87_88 R93 R90T92 S95 S94 S96 T, over GDP from DF_TABLE1_OUTPUT',
      note: words(
        'Law and accounting, head offices and consulting together are 2.3705% of GDP. Law and accounting get 56.4% of that, their part of the value added of the two in the business statistics in ',
        {
          legal_account: '2024',
          prof_other:
            '2024. The rest of it is here, with engineers, researchers, advertising and others',
        },
      ),
    }),
  ),
  PRI: listUnAmaBranches.of(
    row(columns12)([
      0.00058571, 0.177, 0.10162, 0.090147, 0.061637, 0.010784, 0.021103, 0.028391, 0.06295,
      0.016561, 0.010301, 0.0091138, 0.019459, 0.014681, 0.049708, 0.010251, 0.046325, 0.0078696,
      0.012904, 0.021306, 0.074877, 0.041275, 0.051788, 0.0087783, 0.0095328, 0.018261,
    ]),
    2024,
    {
      note: words('', {
        'mining utilities':
          'Mining and utilities together are 2.2% of GDP. What the ground earns is 0.0% of GDP (World Bank, mean of 2019 to 2021); utilities of this size would usually add 1.9%.',
        'mfg_food mfg_light mfg_process mfg_metal mfg_elec_veh':
          'The branch, manufacturing, is 44.1% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        'wholesale retail hotels food_service':
          'The branch, trade, hotels and restaurants, is 12.0% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        'transport logistics info_comms':
          'The branch, transport and communication, is 4.2% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        legal_account:
          'The branch, all other services, is 35.3% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere. One worker here counts as 0.71 of the average one, the middle of 33 countries',
        prof_other:
          'The branch, all other services, is 35.3% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere. One worker here counts as 1.09 of the average one, the middle of 33 countries',
        rest: 'The branch, all other services, is 35.3% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
      }),
    },
  ),
  PRT: joined(
    listEurostatNama.of({ hotels: 0.015203, food_service: 0.039532 }, 2024),
    listEurostatNamaLawFirms.of({ legal_account: 0.0091944, prof_other: 0.036321 }, 2024, {
      note: words(
        'Law and accounting, head offices and consulting together are 2.3601% of GDP. Law and accounting get 39.0% of that, their part of the value added of the two in the business statistics in ',
        {
          legal_account: '2024',
          prof_other:
            '2024. The rest of it is here, with engineers, researchers, advertising and others',
        },
      ),
    }),
  ),
  PRY: joined(
    listUndataAccountsIndustryAccounts
      .of(
        row(columns21)([
          0.1134303189118272, 0.006044717377953209, 0.03743899661102711, 0.028491503791907655,
          0.023015141243816904, 0.005137361897846056, 0.0321454030681344, 0.08450057422643763,
          0.028498599868004647, 0.011398112519225113, 0.003843653740989995, 0.023278933253717795,
          0.04954320239068181, 0.006155159086545598, 0.003973861722111655, 0.007267545718110915,
          0.012880466613320233, 0.03982393256677562, 0.026606912313211953, 0.018705195343313035,
          0.0020074008668298886, 0.010195675361907235, 0.04190809750575036,
        ]),
        2025,
        {
          at: words(
            '',
            {
              'agri mining':
                'UNdata, National Accounts Official Country Data, Table 2.4, series 1000, 2025, ISIC Rev. 4 A',
              'wholesale retail':
                'UNdata, National Accounts Official Country Data, Table 2.4, series 1000, 2025, ISIC Rev. 4 G',
              'transport logistics':
                'UNdata, National Accounts Official Country Data, Table 2.4, series 1000, 2025, ISIC Rev. 4 H',
              'hotels food_service':
                'UNdata, National Accounts Official Country Data, Table 2.4, series 1000, 2025, ISIC Rev. 4 I',
              'banking insurance':
                'UNdata, National Accounts Official Country Data, Table 2.4, series 1000, 2025, ISIC Rev. 4 K',
              'legal_account prof_other admin_support':
                'UNdata, National Accounts Official Country Data, Table 2.4, series 1000, 2025, ISIC Rev. 4 M+N',
              'public_admin education health social_care':
                'UNdata, National Accounts Official Country Data, Table 2.4, series 1000, 2025, ISIC Rev. 4 O+P+Q',
              'arts_sport personal_household':
                'UNdata, National Accounts Official Country Data, Table 2.4, series 1000, 2025, ISIC Rev. 4 R+S+T',
              rest: 'NV.MNF.FBTO.ZS.UN, mean of 2022, 2023, 2024 from UNIDO applied within manufacturing. UNdata, National Accounts Official Country Data, Table 2.4, series 1000, 2025, ISIC Rev. 4 C',
            },
            ' over B.1*g.',
          ),
          note: words('', {
            'agri mining':
              'Agriculture includes mining. The published total is 11.948% of GDP. The split uses jobs in each industry times the median relative output per worker in detailed accounts.',
            'wholesale retail':
              'The published total is 11.665% of GDP. The split uses jobs in each industry times the median relative output per worker in detailed accounts.',
            'transport logistics':
              'The published total is 3.990% of GDP. The split uses jobs in each industry times the median relative output per worker in detailed accounts.',
            'hotels food_service':
              'The published total is 2.712% of GDP. The split uses jobs in each industry times the median relative output per worker in detailed accounts.',
            'banking insurance':
              'The published total is 5.570% of GDP. The split uses jobs in each industry times the median relative output per worker in detailed accounts.',
            'legal_account prof_other admin_support':
              'The account gives no separate total for professional services. The published total is 2.412% of GDP. The split uses jobs in each industry times the median relative output per worker in detailed accounts.',
            'public_admin education health social_care':
              'The account does not separate public administration, education and health. The published total is 8.714% of GDP. The split uses jobs in each industry times the median relative output per worker in detailed accounts.',
            'arts_sport personal_household':
              'Only the combined amount for arts and other services is usable. The published total is 5.210% of GDP. The split uses jobs in each industry times the median relative output per worker in detailed accounts.',
            rest: 'The published total is 19.427% of GDP. The split uses jobs in each industry times the median relative output per worker in detailed accounts. UNIDO puts food, drink and tobacco at 51.572% of manufacturing. The other four industries divide the rest.',
          }),
        },
      )
      .between(
        {
          agri: { low: 0, high: 0.1194750362897804 },
          mining: { low: 0, high: 0.1194750362897804 },
          mfg_light: { low: 0, high: 0.1942740591894298 },
          mfg_process: { low: 0, high: 0.1942740591894298 },
          mfg_metal: { low: 0, high: 0.1942740591894298 },
          mfg_elec_veh: { low: 0, high: 0.1942740591894298 },
          wholesale: { low: 0, high: 0.11664597729457202 },
          retail: { low: 0, high: 0.11664597729457202 },
          transport: { low: 0, high: 0.03989671238722976 },
          logistics: { low: 0, high: 0.03989671238722976 },
          hotels: { low: 0, high: 0.02712258699470779 },
          food_service: { low: 0, high: 0.02712258699470779 },
          banking: { low: 0, high: 0.055698361477227405 },
          insurance: { low: 0, high: 0.055698361477227405 },
          legal_account: { low: 0, high: 0.0241218740535428 },
          prof_other: { low: 0, high: 0.0241218740535428 },
          admin_support: { low: 0, high: 0.0241218740535428 },
          public_admin: { low: 0, high: 0.0871434410901305 },
          education: { low: 0, high: 0.0871434410901305 },
          health: { low: 0, high: 0.0871434410901305 },
          social_care: { low: 0, high: 0.0871434410901305 },
          arts_sport: { low: 0, high: 0.052103772867657584 },
          personal_household: { low: 0, high: 0.052103772867657584 },
        },
        'Allocation limits given the published total and separately reported parts. Missing lines allow reclassification within the enclosing account. These are not confidence intervals.',
      ),
    listWbWdiUnidoFoodIndustryAccounts
      .of({ mfg_food: 0.10019105564483208 }, 2025, {
        at: 'NV.MNF.FBTO.ZS.UN, mean of 2022, 2023, 2024 from UNIDO applied within manufacturing. UNdata, National Accounts Official Country Data, Table 2.4, series 1000, 2025, ISIC Rev. 4 C over B.1*g.',
        note: 'The published total is 19.427% of GDP. The split uses jobs in each industry times the median relative output per worker in detailed accounts. UNIDO puts food, drink and tobacco at 51.572% of manufacturing. The other four industries divide the rest.',
      })
      .between(
        { mfg_food: { low: 0, high: 0.1942740591894298 } },
        'Allocation limits given the published total and separately reported parts. Missing lines allow reclassification within the enclosing account. These are not confidence intervals.',
      ),
  ),
  PSE: joined(
    listWbWdiUnidoFood.of({ mfg_food: 0.026756 }, 2024, {
      at: 'NV.MNF.FBTO.ZS.UN, mean of 2019, 2020, 2021, times all of manufacturing: UNdata, National Accounts Official Country Data, Table 2.4, series 1000, ISIC rev. 4 C over B.1*g, 2024',
      note: 'The country reports manufacturing as 11.3% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere. Of what factories add, 24% is from food, drink and tobacco, as UNIDO says; shared by workers it would be 27%',
    }),
    listUndataAccountsFoodFactories.of(
      { mfg_light: 0.024673, mfg_process: 0.039667, mfg_metal: 0.021648, mfg_elec_veh: 0.00043696 },
      2024,
      {
        note: 'The country reports manufacturing as 11.3% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere. Of what factories add, 24% is from food, drink and tobacco, as UNIDO says; shared by workers it would be 27%',
      },
    ),
    listUndataAccounts.of(
      row(columns3)([
        0.063128, 0.11473, 0.0066321, 0.00067266, 0.0012995, 0.0064861, 0.042376, 0.0093758,
        0.0024667, 0.0041638, 0.074173, 0.0057304, 0.0033599, 0.015189,
      ]),
      2024,
      {
        at: words(
          'UNdata, National Accounts Official Country Data, Table 2.4, series 1000, ISIC rev. 4 ',
          {
            'transport logistics': 'H',
            'hotels food_service': 'I',
            'banking insurance': 'K',
            'legal_account prof_other': 'M',
            'health social_care': 'Q',
            'arts_sport personal_household': 'R+S+T',
            rest: 'G',
          },
          ' over B.1*g, 2024',
        ),
        note: words('The country reports ', {
          'transport logistics':
            'transport and storage as 0.7% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
          'hotels food_service':
            'hotels and restaurants as 0.8% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
          'banking insurance':
            'finance and insurance as 5.2% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
          legal_account:
            'professional services as 0.7% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere. One worker here counts as 0.71 of the average one, the middle of 33 countries',
          prof_other:
            'professional services as 0.7% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere. One worker here counts as 1.09 of the average one, the middle of 33 countries',
          'health social_care':
            'health and social work as 8.0% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
          'arts_sport personal_household':
            'other services as 1.9% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
          rest: 'trade as 17.8% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        }),
      },
    ),
  ),
  PYF: listUnAmaBranches.of(
    row(columns12)([
      0.0025496, 0.011876, 0.0067412, 0.010601, 0.011529, 0.007654, 0.021858, 0.03658, 0.062506,
      0.039029, 0.039343, 0.0093967, 0.032502, 0.027553, 0.049496, 0.0039956, 0.11925, 0.0039735,
      0.033345, 0.04584, 0.19201, 0.004206, 0.032703, 0.0056991, 0.0041287, 0.019657,
    ]),
    2024,
    {
      note: words('', {
        'mining utilities':
          'Mining and utilities together are 2.4% of GDP. What the ground earns is 0.0% of GDP (World Bank, mean of 2019 to 2021); utilities of this size would usually add 2.6%. The branch is too small for both, so each was cut to 84%.',
        'mfg_food mfg_light mfg_process mfg_metal mfg_elec_veh':
          'The branch, manufacturing, is 4.8% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        'wholesale retail hotels food_service':
          'The branch, trade, hotels and restaurants, is 14.1% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        'transport logistics info_comms':
          'The branch, transport and communication, is 10.6% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        legal_account:
          'The branch, all other services, is 51.4% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere. One worker here counts as 0.71 of the average one, the middle of 33 countries',
        prof_other:
          'The branch, all other services, is 51.4% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere. One worker here counts as 1.09 of the average one, the middle of 33 countries',
        rest: 'The branch, all other services, is 51.4% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
      }),
    },
  ),
  QAT: joined(
    listWbWdiUnidoFood.of({ mfg_food: 0.0031871 }, 2024, {
      at: 'NV.MNF.FBTO.ZS.UN, mean of 2020, 2021, 2022, times all of manufacturing: UNdata, National Accounts Official Country Data, Table 2.4, series 100, ISIC rev. 4 C over B.1*g, 2024',
      note: 'The country reports manufacturing as 8.1% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere. Of what factories add, 4% is from food, drink and tobacco, as UNIDO says; shared by workers it would be 18%',
    }),
    listUndataAccountsFoodFactories.of(
      { mfg_light: 0.013856, mfg_process: 0.023201, mfg_metal: 0.024214, mfg_elec_veh: 0.016274 },
      2024,
      {
        at: 'UNdata, National Accounts Official Country Data, Table 2.4, series 100, ISIC rev. 4 C over B.1*g, 2024',
        note: 'The country reports manufacturing as 8.1% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere. Of what factories add, 4% is from food, drink and tobacco, as UNIDO says; shared by workers it would be 18%',
      },
    ),
    listUndataAccounts.of(
      row(columns8)([
        0.036198, 0.0377, 0.027034, 0.021513, 0.0034706, 0.0058807, 0.087047, 0.01515, 0.0011226,
        0.0038211, 0.025318, 0.013862, 0.0045723, 0.0016014, 0.013972,
      ]),
      2024,
      {
        at: words(
          'UNdata, National Accounts Official Country Data, Table 2.4, series 100, ISIC rev. 4 ',
          {
            'wholesale retail': 'G',
            'transport logistics': 'H',
            'hotels food_service': 'I',
            'banking insurance': 'K',
            'health social_care': 'Q',
            'arts_sport personal_household': 'R+S+T',
            rest: 'M+N',
          },
          ' over B.1*g, 2024',
        ),
        note: words('The country reports ', {
          'transport logistics':
            'transport and storage as 4.9% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
          'hotels food_service':
            'hotels and restaurants as 0.9% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
          'banking insurance':
            'finance and insurance as 10.2% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
          legal_account:
            'professional services, support services as 3.0% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere. One worker here counts as 0.71 of the average one, the middle of 33 countries',
          prof_other:
            'professional services, support services as 3.0% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere. One worker here counts as 1.09 of the average one, the middle of 33 countries',
          admin_support:
            'professional services, support services as 3.0% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
          'health social_care':
            'health and social work as 1.8% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
          'arts_sport personal_household':
            'other services as 1.6% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
          rest: 'trade as 7.4% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        }),
      },
    ),
  ),
  ROU: joined(
    listEurostatNama.of({ hotels: 0.0029059, food_service: 0.011231 }, 2025),
    listEurostatNamaLawFirms.of({ legal_account: 0.0062541, prof_other: 0.043798 }, 2025, {
      note: words(
        'Law and accounting, head offices and consulting together are 2.1267% of GDP. Law and accounting get 29.4% of that, their part of the value added of the two in the business statistics in ',
        {
          legal_account: '2024',
          prof_other:
            '2024. The rest of it is here, with engineers, researchers, advertising and others',
        },
      ),
    }),
  ),
  RUS: joined(
    listUnAmaBranches.of({ mining: 0.076103, utilities: 0.034827 }, 2024, {
      at: 'UNdata, National Accounts Estimates of Main Aggregates, value added by economic activity, US dollars: ISIC rev. 3 C-E less D, over GDP, 2024',
      note: 'Mining and utilities together are 11.1% of GDP. What the ground earns is 12.4% of GDP (World Bank, mean of 2019 to 2021); utilities of this size would usually add 5.7%. The branch is too small for both, so each was cut to 61%.',
    }),
    listWbWdiUnidoFood.of({ mfg_food: 0.017963 }, 2020, {
      at: 'NV.MNF.FBTO.ZS.UN, mean of 2021, 2022, 2023, times all of manufacturing: OECD DF_TABLE1_OUTPUT (T0101), value added of ISIC group C, current prices, divided by GDP',
      note: 'Group value added is measured; the split between the kinds of business inside the group follows employment Of what factories add, 14% is from food, drink and tobacco, as UNIDO says; shared by workers it would be 17%',
    }),
    estimated(
      ofGdp({
        mfg_light: 0.026811,
        mfg_process: 0.023264,
        mfg_metal: 0.039182,
        mfg_elec_veh: 0.025338,
      }),
      method.foodFactories,
      from.oecdNamain10.at(
        'OECD DF_TABLE1_OUTPUT (T0101), value added of ISIC group C, current prices, divided by GDP',
        2020,
        'Group value added is measured; the split between the kinds of business inside the group follows employment Of what factories add, 14% is from food, drink and tobacco, as UNIDO says; shared by workers it would be 17%',
      ),
    ),
    estimated(
      ofGdp(
        row(columns22)([
          0.02736, 0.073638, 0.038113, 0.02408, 0.0050326, 0.014304, 0.03519, 0.0085003, 0.010792,
          0.025772, 0.02222, 0.039001, 0.055508, 0.027353, 0.019073, 0.0071789, 0.010439,
        ]),
      ),
      method.sectorSplit,
      from.oecdNamain10.at(
        words(
          'OECD DF_TABLE1_OUTPUT (T0101), value added of ISIC group ',
          {
            'banking insurance': 'K,',
            'legal_account prof_other admin_support': 'M_N,',
            'public_admin education health social_care': 'OTQ,',
            'arts_sport personal_household': 'RTU,',
            rest: 'GTI,',
          },
          ' current prices, divided by GDP',
        ),
        2020,
        'Group value added is measured; the split between the kinds of business inside the group follows employment',
      ),
    ),
  ),
  RWA: joined(
    estimated(
      ofGdp({ mfg_food: 0.044667 }),
      method.foodFactories,
      from.nisrGdp2026q1.at(
        'table of GDP by activity at current prices, 2024, CA and CB over C, times all of manufacturing: UNdata, National Accounts Official Country Data, Table 2.4, series 1000, ISIC rev. 4 C over B.1*g, 2025',
        2025,
        'The country reports manufacturing as 8.3% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere. Of what factories add, 54% is from food, drink and tobacco, as the country’s own accounts of 2024 say; shared by workers it would be 32%',
      ),
    ),
    listUndataAccountsFoodFactories.of(
      {
        mfg_light: 0.021238,
        mfg_process: 0.012603,
        mfg_metal: 0.0045624,
        mfg_elec_veh: 0.000095294,
      },
      2025,
      {
        note: words(
          'The country reports manufacturing as 8.3% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere. ',
          {
            mfg_elec_veh:
              'The newest survey finds nobody here. We took 0.058 of 1,000 workers, from its 5 newest surveys, 2021 to 2025 Of',
            rest: 'Of',
          },
          ' what factories add, 54% is from food, drink and tobacco, as the country’s own accounts of 2024 say; shared by workers it would be 32%',
        ),
      },
    ),
    listUndataAccounts.of(
      row(columns3)([
        0.034463, 0.068372, 0.055909, 0.030207, 0.0060046, 0.032307, 0.024439, 0.00048935,
        0.0038341, 0.027893, 0.011249, 0.0018776, 0.0013983, 0.030756,
      ]),
      2025,
      {
        at: words(
          'UNdata, National Accounts Official Country Data, Table 2.4, series 1000, ISIC rev. 4 ',
          {
            'transport logistics': 'H',
            'hotels food_service': 'I',
            'banking insurance': 'K',
            'legal_account prof_other': 'M',
            'health social_care': 'Q',
            'arts_sport personal_household': 'R+S+T',
            rest: 'G',
          },
          ' over B.1*g, 2025',
        ),
        note: words('The country reports ', {
          'transport logistics':
            'transport and storage as 8.6% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
          'hotels food_service':
            'hotels and restaurants as 3.8% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
          'banking insurance':
            'finance and insurance as 2.5% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
          legal_account:
            'professional services as 3.2% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere. One worker here counts as 0.71 of the average one, the middle of 33 countries',
          prof_other:
            'professional services as 3.2% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere. One worker here counts as 1.09 of the average one, the middle of 33 countries',
          'health social_care':
            'health and social work as 1.3% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
          'arts_sport personal_household':
            'other services as 3.2% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
          rest: 'trade as 10.3% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        }),
      },
    ),
  ),
  SAU: joined(
    listUnAmaBranches.of({ mining: 0.20068, utilities: 0.013873 }, 2024, {
      at: 'UNdata, National Accounts Estimates of Main Aggregates, value added by economic activity, US dollars: ISIC rev. 3 C-E less D, over GDP, 2024',
      note: 'Mining and utilities together are 21.5% of GDP. What the ground earns is 22.8% of GDP (World Bank, mean of 2019 to 2021); utilities of this size would usually add 1.6%. The branch is too small for both, so each was cut to 88%.',
    }),
    listWbWdiUnidoFood.of({ mfg_food: 0.017428 }, 2024, {
      at: 'NV.MNF.FBTO.ZS.UN, mean of 2020, 2021, 2022, times all of manufacturing: OECD DF_TABLE1_OUTPUT (T0101), value added of ISIC group C, current prices, divided by GDP',
      note: 'Group value added is measured; the split between the kinds of business inside the group follows employment Of what factories add, 11% is from food, drink and tobacco, as UNIDO says; shared by workers it would be 19%',
    }),
    estimated(
      ofGdp({
        mfg_light: 0.038532,
        mfg_process: 0.029667,
        mfg_metal: 0.047303,
        mfg_elec_veh: 0.028114,
      }),
      method.foodFactories,
      from.oecdNamain10.at(
        'OECD DF_TABLE1_OUTPUT (T0101), value added of ISIC group C, current prices, divided by GDP',
        2024,
        'Group value added is measured; the split between the kinds of business inside the group follows employment Of what factories add, 11% is from food, drink and tobacco, as UNIDO says; shared by workers it would be 19%',
      ),
    ),
    estimated(
      ofGdp(
        row(columns22)([
          0.022162, 0.067226, 0.014113, 0.0089353, 0.0083232, 0.025963, 0.033392, 0.0079701,
          0.0032116, 0.0071807, 0.013996, 0.075302, 0.044846, 0.020509, 0.01195, 0.00033676,
          0.019755,
        ]),
      ),
      method.sectorSplit,
      from.oecdNamain10.at(
        words(
          'OECD DF_TABLE1_OUTPUT (T0101), value added of ISIC group ',
          {
            'banking insurance': 'K,',
            'legal_account prof_other admin_support': 'M_N,',
            'public_admin education health social_care': 'OTQ,',
            'arts_sport personal_household': 'RTU,',
            rest: 'GTI,',
          },
          ' current prices, divided by GDP',
        ),
        2024,
        'Group value added is measured; the split between the kinds of business inside the group follows employment',
      ),
    ),
  ),
  SDN: listUnAmaBranches.of(
    row(columns12)([
      0.061904, 0.045511, 0.043766, 0.018156, 0.013344, 0.00091333, 0.019922, 0.024157, 0.085313,
      0.093806, 0.014919, 0.0018852, 0.013258, 0.0089528, 0.012756, 0.00025481, 0.064136, 0.0061858,
      0.023649, 0.011944, 0.062855, 0.036593, 0.01567, 0.00069843, 0.00059505, 0.071194,
    ]),
    2024,
    {
      note: words('', {
        'mining utilities':
          'Mining and utilities together are 8.2% of GDP. What the ground earns is 7.2% of GDP (World Bank, mean of 2019 to 2021); utilities of this size would usually add 2.3%. The branch is too small for both, so each was cut to 86%.',
        'mfg_food mfg_light mfg_process mfg_metal mfg_elec_veh':
          'The branch, manufacturing, is 12.2% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        'wholesale retail hotels food_service':
          'The branch, trade, hotels and restaurants, is 12.5% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        'transport logistics info_comms':
          'The branch, transport and communication, is 11.8% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        legal_account:
          'The branch, all other services, is 30.7% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere. One worker here counts as 0.71 of the average one, the middle of 33 countries',
        prof_other:
          'The branch, all other services, is 30.7% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere. One worker here counts as 1.09 of the average one, the middle of 33 countries',
        rest: 'The branch, all other services, is 30.7% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
      }),
    },
  ),
  SEN: joined(
    estimated(
      ofGdp({ mfg_food: 0.070281 }),
      method.foodFactories,
      from.ansdAccounts2024.at(
        'Table 9, current prices, C01 to C03 over C01 to C13, times all of manufacturing: OECD DF_USEVA_T1600 (supply-and-use tables), B1G at basic prices, activities A01 A02 A03 B C D E36 E37T39 F43 F42 F41 G46 G47 G45 H50 H53 H51 H52 H49 I55 I56 J59 J58 J60 J61 J63 J62 K65 K66 K64 L M N O P Q86 Q87_88 R S T, over GDP from DF_TABLE1_OUTPUT',
        2023,
        'The OECD publishes a group that holds this and another kind of business: the group is split by employment Of what factories add, 48% is from food, drink and tobacco, as the country’s own accounts of 2024 say; shared by workers it would be 24%',
      ),
    ),
    listOecdSupplyUseFoodFactories.of(
      { mfg_light: 0.055687, mfg_process: 0.0067242, mfg_metal: 0.01199, mfg_elec_veh: 0.00050702 },
      2023,
      {
        at: 'OECD DF_USEVA_T1600 (supply-and-use tables), B1G at basic prices, activities A01 A02 A03 B C D E36 E37T39 F43 F42 F41 G46 G47 G45 H50 H53 H51 H52 H49 I55 I56 J59 J58 J60 J61 J63 J62 K65 K66 K64 L M N O P Q86 Q87_88 R S T, over GDP from DF_TABLE1_OUTPUT',
        note: 'The OECD publishes a group that holds this and another kind of business: the group is split by employment Of what factories add, 48% is from food, drink and tobacco, as the country’s own accounts of 2024 say; shared by workers it would be 24%',
      },
    ),
    listOecdSupplyUse.of({ legal_account: 0.0095211, prof_other: 0.027834 }, 2023, {
      at: 'OECD DF_USEVA_T1600 (supply-and-use tables), B1G at basic prices, activities A01 A02 A03 B C D E36 E37T39 F43 F42 F41 G46 G47 G45 H50 H53 H51 H52 H49 I55 I56 J59 J58 J60 J61 J63 J62 K65 K66 K64 L M N O P Q86 Q87_88 R S T, over GDP from DF_TABLE1_OUTPUT',
    }),
  ),
  SGP: listOecdTiva2026.of(
    row(columns7)([
      0.13843, 0.065641, 0.0014785, 0.010362, 0.099584, 0.015361, 0.00978, 0.05504, 0.017291,
      0.0085465,
    ]),
    2022,
  ),
  SLB: listUnAmaBranches.of(
    row(columns12)([
      0.069495, 0.018874, 0.049608, 0.020937, 0.0107, 0.00077423, 0.003136, 0.037806, 0.11005,
      0.038576, 0.0048732, 0.0022121, 0.0045155, 0.014423, 0.019977, 0.0010844, 0.017398, 0.0014785,
      0.0040538, 0.036384, 0.032777, 0.040853, 0.023419, 0.00030744, 0.0032377, 0.07569,
    ]),
    2024,
    {
      note: words('', {
        'mining utilities':
          'Mining and utilities together are 7.3% of GDP. What the ground earns is 1.2% of GDP (World Bank, mean of 2016 to 2018); utilities of this size would usually add 0.3%.',
        'mfg_food mfg_light mfg_process mfg_metal mfg_elec_veh':
          'The branch, manufacturing, is 10.1% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        'wholesale retail hotels food_service':
          'The branch, trade, hotels and restaurants, is 15.5% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        'transport logistics info_comms':
          'The branch, transport and communication, is 5.8% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        legal_account:
          'The branch, all other services, is 25.7% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere. One worker here counts as 0.71 of the average one, the middle of 33 countries',
        prof_other:
          'The branch, all other services, is 25.7% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere. One worker here counts as 1.09 of the average one, the middle of 33 countries',
        rest: 'The branch, all other services, is 25.7% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
      }),
    },
  ),
  SLE: listUndataAccounts.of(
    row(columns)([
      0.02626, 0.018416, 0.0084589, 0.013302, 0.00048105, 0.0073195, 0.2366, 0.024658, 0.0015053,
      0.00056924, 0.013449, 0.017954, 0.0025623, 0.00033752, 0.0039693, 0.011088, 0.0078688,
      0.0010784, 0.0015009, 0.0053181,
    ]),
    2024,
    {
      at: words(
        'UNdata, National Accounts Official Country Data, Table 2.4, series 1000, ISIC rev. 4 ',
        {
          'wholesale retail': 'G',
          'transport logistics': 'H',
          'hotels food_service': 'I',
          'banking insurance': 'K',
          'legal_account prof_other admin_support': 'M+N',
          'health social_care': 'Q',
          'arts_sport personal_household': 'R+S+T',
          rest: 'C',
        },
        ' over B.1*g, 2024',
      ),
      note: words('The country reports ', {
        'wholesale retail':
          'trade as 24.4% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        'transport logistics':
          'transport and storage as 2.6% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        'hotels food_service':
          'hotels and restaurants as 1.4% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        'banking insurance':
          'finance and insurance as 2.1% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        legal_account:
          'professional services, support services as 1.5% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere. One worker here counts as 0.71 of the average one, the middle of 33 countries',
        prof_other:
          'professional services, support services as 1.5% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere. One worker here counts as 1.09 of the average one, the middle of 33 countries',
        admin_support:
          'professional services, support services as 1.5% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        'health social_care':
          'health and social work as 0.9% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        'arts_sport personal_household':
          'other services as 0.7% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        rest: 'manufacturing as 6.7% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
      }),
    },
  ),
  SLV: listUndataAccounts.of(
    row(columns6)([
      0.056064, 0.035698, 0.018821, 0.013413, 0.0027409, 0.029994, 0.079322, 0.034293, 0.0083237,
      0.0028338, 0.030123, 0.069531, 0.0050635, 0.009452, 0.012102, 0.034906, 0.00049638, 0.0019237,
      0.024724,
    ]),
    2025,
    {
      note: words('The country reports ', {
        'wholesale retail':
          'trade as 10.9% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        'transport logistics':
          'transport and storage as 4.3% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        'hotels food_service':
          'hotels and restaurants as 3.3% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        'banking insurance':
          'finance and insurance as 7.5% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        legal_account:
          'professional services as 2.2% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere. One worker here counts as 0.71 of the average one, the middle of 33 countries',
        prof_other:
          'professional services as 2.2% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere. One worker here counts as 1.09 of the average one, the middle of 33 countries',
        'health social_care':
          'health and social work as 3.5% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        'arts_sport personal_household':
          'other services as 2.7% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        rest: 'manufacturing as 12.7% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
      }),
    },
  ),
  SOM: listUnAmaBranches.of(
    row(columns12)([
      0.0018076, 0.0061693, 0.006398, 0.0021856, 0.0031656, 0.0038887, 0.0041455, 0.017524,
      0.042012, 0.023965, 0.012565, 0.0042823, 0.029575, 0.045905, 0.0048652, 0.000092275, 0.029291,
      0.00059794, 0.0028631, 0.010758, 0.016065, 0.0086898, 0.0097821, 0.0018195, 0.001302,
      0.023301,
    ]),
    2024,
    {
      note: words('', {
        'mining utilities':
          'Mining and utilities together are 0.6% of GDP. What the ground earns is 0.0% of GDP (World Bank, mean of 2019 to 2021); utilities of this size would usually add 2.3%. The branch is too small for both, so each was cut to 18%.',
        'mfg_food mfg_light mfg_process mfg_metal mfg_elec_veh':
          'The branch, manufacturing, is 2.2% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        'wholesale retail hotels food_service':
          'The branch, trade, hotels and restaurants, is 9.3% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        'transport logistics info_comms':
          'The branch, transport and communication, is 8.2% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        insurance:
          'The branch, all other services, is 10.9% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere. Nobody is found here in its survey. We took 0.22 of 1,000 workers, no more than half of the smallest kind of business that it counts',
        legal_account:
          'The branch, all other services, is 10.9% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere. One worker here counts as 0.71 of the average one, the middle of 33 countries',
        prof_other:
          'The branch, all other services, is 10.9% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere. One worker here counts as 1.09 of the average one, the middle of 33 countries',
        rest: 'The branch, all other services, is 10.9% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
      }),
    },
  ),
  SRB: joined(
    listOecdSupplyUse.of({ hotels: 0.0026313, food_service: 0.010714 }, 2022, {
      at: 'OECD DF_USEVA_T1600 (supply-and-use tables), B1G at basic prices, activities A03 A02 A01 B C17 C28 C29 C18 C26 C33 C16 C21 C23 C25 C19 C30 C27 C20 C24 C22 C31_32 C13T15 C10T12 D E36 E37T39 F G46 G47 G45 H53 H51 H50 H49 H52 I J61 J58 J59_60 J62_63 K65 K64 K66 L68B L68A M73 M71 M72 M69_70 M74_75 N79 N78 N77 N80T82 O P Q86 Q87_88 R93 R90T92 S94 S96 S95 T, over GDP from DF_TABLE1_OUTPUT',
    }),
    listOecdSupplyUseLawFirms.of({ legal_account: 0.0086548, prof_other: 0.039238 }, 2022, {
      at: 'OECD DF_USEVA_T1600 (supply-and-use tables), B1G at basic prices, activities A03 A02 A01 B C17 C28 C29 C18 C26 C33 C16 C21 C23 C25 C19 C30 C27 C20 C24 C22 C31_32 C13T15 C10T12 D E36 E37T39 F G46 G47 G45 H53 H51 H50 H49 H52 I J61 J58 J59_60 J62_63 K65 K64 K66 L68B L68A M73 M71 M72 M69_70 M74_75 N79 N78 N77 N80T82 O P Q86 Q87_88 R93 R90T92 S94 S96 S95 T, over GDP from DF_TABLE1_OUTPUT',
      note: words(
        'Law and accounting, head offices and consulting together are 2.0856% of GDP. Law and accounting get 41.5% of that, their part of the value added of the two in the business statistics in ',
        {
          legal_account: '2024',
          prof_other:
            '2024. The rest of it is here, with engineers, researchers, advertising and others',
        },
      ),
    }),
  ),
  STP: listOecdTiva2026.of(
    row(columns7)([
      0.014164, 0.1608, 0.014069, 0.092508, 0.083735, 0.0093975, 0.0014839, 0.0022124, 0.019244,
      0.0028931,
    ]),
    2022,
  ),
  SUR: listUndataAccounts.of(
    row(columns)([
      0.082277, 0.023942, 0.045683, 0.031546, 0.014841, 0.11118, 0.12238, 0.017958, 0.010204,
      0.0034916, 0.011848, 0.076755, 0.0073752, 0.00092537, 0.0025509, 0.013351, 0.011769,
      0.0031633, 0.0053767, 0.0064914,
    ]),
    2024,
    {
      at: words(
        'UNdata, National Accounts Official Country Data, Table 2.4, series 1000, ISIC rev. 4 ',
        {
          'wholesale retail': 'G',
          'transport logistics': 'H',
          'hotels food_service': 'I',
          'banking insurance': 'K',
          'legal_account prof_other admin_support': 'M+N',
          'health social_care': 'Q',
          'arts_sport personal_household': 'R+S+T',
          rest: 'C',
        },
        ' over B.1*g, 2024',
      ),
      note: words('The country reports ', {
        'wholesale retail':
          'trade as 23.4% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        'transport logistics':
          'transport and storage as 2.8% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        'hotels food_service':
          'hotels and restaurants as 1.5% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        banking:
          'finance and insurance as 8.4% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        insurance:
          'finance and insurance as 8.4% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere. The survey finds nobody here, but nearly every country with a similar income has people in it. We took 4.2 of 1,000 workers, by the part of the section that they have',
        legal_account:
          'professional services, support services as 1.7% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere. One worker here counts as 0.71 of the average one, the middle of 33 countries',
        prof_other:
          'professional services, support services as 1.7% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere. One worker here counts as 1.09 of the average one, the middle of 33 countries',
        admin_support:
          'professional services, support services as 1.7% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        'health social_care':
          'health and social work as 1.5% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        'arts_sport personal_household':
          'other services as 1.2% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        rest: 'manufacturing as 19.8% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
      }),
    },
  ),
  SVK: joined(
    listEurostatNama.of({ hotels: 0.0070117, food_service: 0.016346 }, 2025),
    listEurostatNamaLawFirms.of({ legal_account: 0.011266, prof_other: 0.041479 }, 2025, {
      note: words(
        'Law and accounting, head offices and consulting together are 2.7788% of GDP. Law and accounting get 40.5% of that, their part of the value added of the two in the business statistics in ',
        {
          legal_account: '2024',
          prof_other:
            '2024. The rest of it is here, with engineers, researchers, advertising and others',
        },
      ),
    }),
  ),
  SVN: joined(
    listEurostatNama.of({ hotels: 0.0071152, food_service: 0.015965 }, 2025),
    listEurostatNamaLawFirms.of({ legal_account: 0.0079598, prof_other: 0.056021 }, 2025, {
      note: words(
        'Law and accounting, head offices and consulting together are 2.0707% of GDP. Law and accounting get 38.4% of that, their part of the value added of the two in the business statistics in ',
        {
          legal_account: '2024',
          prof_other:
            '2024. The rest of it is here, with engineers, researchers, advertising and others',
        },
      ),
    }),
  ),
  SWE: joined(
    listOecdSupplyUse.of({ hotels: 0.0037007, food_service: 0.011556 }, 2023, {
      at: 'OECD DF_USEVA_T1600 (supply-and-use tables), B1G at basic prices, activities A02 A01 A03 B C18 C27 C16 C19 C25 C23 C20 C24 C30 C21 C33 C29 C22 C26 C28 C17 C31_32 C10T12 C13T15 D E36 E37T39 F G47 G46 G45 H53 H49 H52 H50 H51 I J58 J61 J59_60 J62_63 K64 K65 K66 L68B L68A M73 M72 M71 M74_75 M69_70 N78 N79 N77 N80T82 O P Q86 Q87_88 R93 R90T92 S96 S95 S94 T U, over GDP from DF_TABLE1_OUTPUT',
    }),
    listOecdSupplyUseLawFirms.of({ legal_account: 0.012797, prof_other: 0.060596 }, 2023, {
      at: 'OECD DF_USEVA_T1600 (supply-and-use tables), B1G at basic prices, activities A02 A01 A03 B C18 C27 C16 C19 C25 C23 C20 C24 C30 C21 C33 C29 C22 C26 C28 C17 C31_32 C10T12 C13T15 D E36 E37T39 F G47 G46 G45 H53 H49 H52 H50 H51 I J58 J61 J59_60 J62_63 K64 K65 K66 L68B L68A M73 M72 M71 M74_75 M69_70 N78 N79 N77 N80T82 O P Q86 Q87_88 R93 R90T92 S96 S95 S94 T U, over GDP from DF_TABLE1_OUTPUT',
      note: words(
        'Law and accounting, head offices and consulting together are 2.8531% of GDP. Law and accounting get 44.9% of that, their part of the value added of the two in the business statistics in ',
        {
          legal_account: '2024',
          prof_other:
            '2024. The rest of it is here, with engineers, researchers, advertising and others',
        },
      ),
    }),
  ),
  SWZ: joined(
    listWbWdiUnidoFood.of({ mfg_food: 0.25154 }, 2024, {
      at: 'NV.MNF.FBTO.ZS.UN, mean of 2011, times all of manufacturing: UNdata, National Accounts Official Country Data, Table 2.4, series 1000, ISIC rev. 4 C over B.1*g, 2024',
      note: 'The country reports manufacturing as 29.1% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere. Of what factories add, 86% is from food, drink and tobacco, as UNIDO says; shared by workers it would be 46%',
    }),
    listUndataAccountsFoodFactories.of(
      {
        mfg_light: 0.033997,
        mfg_process: 0.00068232,
        mfg_metal: 0.0044917,
        mfg_elec_veh: 0.00050505,
      },
      2024,
      {
        note: words(
          'The country reports manufacturing as 29.1% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere. ',
          {
            'mfg_process mfg_elec_veh':
              'Nobody is found here in its 2 newest surveys, 2016 to 2021. We took 0.78 of 1,000 workers, no more than half of the smallest kind of business that it counts Of',
            rest: 'Of',
          },
          ' what factories add, 86% is from food, drink and tobacco, as UNIDO says; shared by workers it would be 46%',
        ),
      },
    ),
    listUndataAccounts.of(
      row(columns3)([
        0.017559, 0.13358, 0.038506, 0.0042782, 0.0032266, 0.0057056, 0.051836, 0.0037231,
        0.0038856, 0.01488, 0.021273, 0.0020851, 0.00021551, 0.0093346,
      ]),
      2024,
      {
        at: words(
          'UNdata, National Accounts Official Country Data, Table 2.4, series 1000, ISIC rev. 4 ',
          {
            'transport logistics': 'H',
            'hotels food_service': 'I',
            'banking insurance': 'K',
            'legal_account prof_other': 'M',
            'health social_care': 'Q',
            'arts_sport personal_household': 'R+S+T',
            rest: 'G',
          },
          ' over B.1*g, 2024',
        ),
        note: words('The country reports ', {
          'transport logistics':
            'transport and storage as 4.3% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
          'hotels food_service':
            'hotels and restaurants as 0.9% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
          'banking insurance':
            'finance and insurance as 5.6% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
          legal_account:
            'professional services as 1.9% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere. One worker here counts as 0.71 of the average one, the middle of 33 countries',
          prof_other:
            'professional services as 1.9% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere. One worker here counts as 1.09 of the average one, the middle of 33 countries',
          'health social_care':
            'health and social work as 2.3% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
          'arts_sport personal_household':
            'other services as 1.0% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
          rest: 'trade as 15.1% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        }),
      },
    ),
  ),
  TCD: listUndataAccounts.of(
    row(columns6)([
      0.069698, 0.0095568, 0.0050071, 0.0043933, 0.00028688, 0.015217, 0.079865, 0.026263,
      0.0017872, 0.00037108, 0.010851, 0.0064858, 0.00012301, 0.0017836, 0.015638, 0.013623,
      0.00026572, 0.00040606, 0.0064357,
    ]),
    2018,
    {
      note: words('The country reports ', {
        mfg_elec_veh:
          'manufacturing as 8.9% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere. Nobody is found here in its 2 newest surveys, 2018 to 2022. We took 0.21 of 1,000 workers, no more than half of the smallest kind of business that it counts',
        'wholesale retail':
          'trade as 9.5% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        'transport logistics':
          'transport and storage as 2.8% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        hotels:
          'hotels and restaurants as 1.1% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere. The newest survey finds nobody here. We took 0.16 of 1,000 workers, from its 2 newest surveys, 2018 to 2022',
        food_service:
          'hotels and restaurants as 1.1% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        banking:
          'finance and insurance as 0.7% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        insurance:
          'finance and insurance as 0.7% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere. Nobody is found here in its 2 newest surveys, 2018 to 2022. We took 0.024 of 1,000 workers, no more than half of the smallest kind of business that it counts',
        legal_account:
          'professional services as 1.7% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere. One worker here counts as 0.71 of the average one, the middle of 33 countries',
        prof_other:
          'professional services as 1.7% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere. One worker here counts as 1.09 of the average one, the middle of 33 countries',
        health:
          'health and social work as 1.4% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        social_care:
          'health and social work as 1.4% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere. Nobody is found here in its 2 newest surveys, 2018 to 2022. We took 0.28 of 1,000 workers, no more than half of the smallest kind of business that it counts',
        'arts_sport personal_household':
          'other services as 0.7% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        rest: 'manufacturing as 8.9% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
      }),
    },
  ),
  TGO: joined(
    listWbWdiUnidoFood.of({ mfg_food: 0.056875 }, 2019, {
      at: 'NV.MNF.FBTO.ZS.UN, mean of 2019, 2020, 2021, times all of manufacturing: UNdata, National Accounts Official Country Data, Table 2.4, series 1000, ISIC rev. 4 C over B.1*g, 2019',
      note: 'The country reports manufacturing as 12.6% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere. Of what factories add, 45% is from food, drink and tobacco, as UNIDO says; shared by workers it would be 57%',
    }),
    listUndataAccountsFoodFactories.of(
      { mfg_light: 0.047231, mfg_process: 0.010786, mfg_metal: 0.0092174, mfg_elec_veh: 0.0022254 },
      2019,
      {
        note: words(
          'The country reports manufacturing as 12.6% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere. ',
          {
            mfg_elec_veh:
              'The newest survey finds nobody here. We took 1.6 of 1,000 workers, from its 2 newest surveys, 2017 to 2022 Of',
            rest: 'Of',
          },
          ' what factories add, 45% is from food, drink and tobacco, as UNIDO says; shared by workers it would be 57%',
        ),
      },
    ),
    listUndataAccounts.of(
      row(columns3)([
        0.011852, 0.046048, 0.072275, 0.0044615, 0.0022852, 0.020462, 0.027572, 0.0011772,
        0.0015769, 0.026521, 0.01567, 0.0021311, 0.00094174, 0.028491,
      ]),
      2019,
      {
        at: words(
          'UNdata, National Accounts Official Country Data, Table 2.4, series 1000, ISIC rev. 4 ',
          {
            'transport logistics': 'H',
            'hotels food_service': 'I',
            'banking insurance': 'K',
            'legal_account prof_other': 'M',
            'health social_care': 'Q',
            'arts_sport personal_household': 'R+S+T',
            rest: 'G',
          },
          ' over B.1*g, 2019',
        ),
        note: words('The country reports ', {
          'transport logistics':
            'transport and storage as 7.7% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
          'hotels food_service':
            'hotels and restaurants as 2.3% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
          banking:
            'finance and insurance as 2.9% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
          insurance:
            'finance and insurance as 2.9% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere. Nobody is found here in its 2 newest surveys, 2017 to 2022. We took 0.41 of 1,000 workers, no more than half of the smallest kind of business that it counts',
          legal_account:
            'professional services as 2.8% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere. One worker here counts as 0.71 of the average one, the middle of 33 countries',
          prof_other:
            'professional services as 2.8% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere. One worker here counts as 1.09 of the average one, the middle of 33 countries',
          'health social_care':
            'health and social work as 1.8% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
          'arts_sport personal_household':
            'other services as 2.9% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
          rest: 'trade as 5.8% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        }),
      },
    ),
  ),
  THA: listOecdTiva2026.of(
    row(columns7)([
      0.02997, 0.14215, 0.0045738, 0.034015, 0.057153, 0.015588, 0.0051038, 0.0097328, 0.022683,
      0.0033319,
    ]),
    2022,
  ),
  TJK: listUndataAccounts.of(
    row(columns6)([
      0.036968, 0.042811, 0.034176, 0.01722, 0.0011912, 0.01983, 0.085876, 0.029968, 0.010849,
      0.0030207, 0.025836, 0.03691, 0.00096287, 0.0007347, 0.0035385, 0.020958, 0.00071671,
      0.0080913, 0.012306,
    ]),
    2024,
    {
      note: words('The country reports ', {
        mfg_elec_veh:
          'manufacturing as 13.2% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere. Nobody is found here in its survey. We took 0.41 of 1,000 workers, no more than half of the smallest kind of business that it counts',
        'wholesale retail':
          'trade as 10.6% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        'transport logistics':
          'transport and storage as 4.1% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        'hotels food_service':
          'hotels and restaurants as 2.9% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        banking:
          'finance and insurance as 3.8% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        insurance:
          'finance and insurance as 3.8% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere. Nobody is found here in its survey. We took 0.48 of 1,000 workers, no more than half of the smallest kind of business that it counts',
        legal_account:
          'professional services as 0.4% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere. One worker here counts as 0.71 of the average one, the middle of 33 countries',
        prof_other:
          'professional services as 0.4% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere. One worker here counts as 1.09 of the average one, the middle of 33 countries',
        'health social_care':
          'health and social work as 2.2% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        'arts_sport personal_household':
          'other services as 2.0% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        rest: 'manufacturing as 13.2% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
      }),
    },
  ),
  TKM: listUnAmaBranches.of(
    row(columns12)([
      0.015386, 0.074804, 0.062688, 0.062449, 0.063683, 0.04206, 0.0032676, 0.016085, 0.037876,
      0.044638, 0.01941, 0.0014404, 0.003021, 0.025215, 0.029739, 0.003967, 0.089661, 0.0065413,
      0.015751, 0.01337, 0.057498, 0.064064, 0.041512, 0.0041447, 0.0093032, 0.01377,
    ]),
    2024,
    {
      note: words('', {
        'mining utilities':
          'Mining and utilities together are 1.9% of GDP. What the ground earns is 15.5% of GDP (World Bank, mean of 2017 to 2019); utilities of this size would usually add 3.3%. The branch is too small for both, so each was cut to 10%.',
        'mfg_food mfg_light mfg_process mfg_metal mfg_elec_veh':
          'The branch, manufacturing, is 30.6% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        'wholesale retail hotels food_service':
          'The branch, trade, hotels and restaurants, is 5.8% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        'transport logistics info_comms':
          'The branch, transport and communication, is 8.9% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        legal_account:
          'The branch, all other services, is 34.9% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere. One worker here counts as 0.71 of the average one, the middle of 33 countries',
        prof_other:
          'The branch, all other services, is 34.9% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere. One worker here counts as 1.09 of the average one, the middle of 33 countries',
        rest: 'The branch, all other services, is 34.9% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
      }),
    },
  ),
  TLS: listUndataAccounts.of(
    row(columns2)([
      0.0081682, 0.0051256, 0.0019458, 0.000886, 0.00014267, 0.0011281, 0.11154, 0.018721,
      0.0082005, 0.00029484, 0.0015722, 0.020737, 0.0019895, 0.000041424, 0.00032377, 0.015484,
      0.23501, 0.039935, 0.018454, 0.00056178, 0.0043504, 0.013258,
    ]),
    2023,
    {
      at: words(
        'UNdata, National Accounts Official Country Data, Table 2.4, series 1200, ISIC rev. 4 ',
        {
          'mfg_food mfg_light mfg_process mfg_metal mfg_elec_veh': 'C',
          'banking insurance': 'K',
          'legal_account prof_other admin_support': 'M+N',
          'public_admin education health social_care': 'O+P+Q',
          'arts_sport personal_household': 'R+S+T',
          rest: 'G+H+I',
        },
        ' over B.1*g, 2023',
      ),
      note: words('The country reports ', {
        mfg_process:
          'manufacturing as 1.6% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere. The newest survey finds nobody here. We took 0.90 of 1,000 workers, from its 5 newest surveys, 2010 to 2021',
        'wholesale retail transport food_service':
          'trade, transport and storage, hotels and restaurants as 14.1% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        logistics:
          'trade, transport and storage, hotels and restaurants as 14.1% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere. The newest survey finds nobody here. We took 7.1 of 1,000 workers, from its 5 newest surveys, 2010 to 2021',
        hotels:
          'trade, transport and storage, hotels and restaurants as 14.1% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere. The newest survey finds nobody here. We took 0.39 of 1,000 workers, from its 4 newest surveys, 2010 to 2021',
        banking:
          'finance and insurance as 2.3% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        insurance:
          'finance and insurance as 2.3% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere. The newest survey finds nobody here. We took 0.44 of 1,000 workers, from its 4 newest surveys, 2013 to 2021',
        legal_account:
          'professional services, support services as 1.6% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere. The newest survey finds nobody here. We took 0.29 of 1,000 workers, from its 5 newest surveys, 2010 to 2021 One worker here counts as 0.71 of the average one, the middle of 33 countries',
        prof_other:
          'professional services, support services as 1.6% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere. One worker here counts as 1.09 of the average one, the middle of 33 countries',
        admin_support:
          'professional services, support services as 1.6% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        'public_admin education health':
          'the state and defence, education, health and social work as 29.4% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        social_care:
          'the state and defence, education, health and social work as 29.4% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere. The newest survey finds nobody here. We took 0.56 of 1,000 workers, from its 3 newest surveys, 2010 to 2021',
        'arts_sport personal_household':
          'other services as 1.8% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        rest: 'manufacturing as 1.6% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
      }),
    },
  ),
  TON: listUndataAccounts.of(
    row(columns6)([
      0.0070266, 0.044842, 0.0010236, 0.0019199, 0.00058333, 0.025586, 0.065942, 0.018379, 0.014428,
      0.0042236, 0.009545, 0.047904, 0.00065918, 0.00024544, 0.0018078, 0.018441, 0.0024621,
      0.00072329, 0.011171,
    ]),
    2024,
    {
      note: words('The country reports ', {
        mfg_process:
          'manufacturing as 5.5% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere. The newest survey finds nobody here. We took 1.2 of 1,000 workers, from its 5 newest surveys, 2016 to 2025',
        'wholesale retail':
          'trade as 9.2% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        'transport logistics':
          'transport and storage as 3.3% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        'hotels food_service':
          'hotels and restaurants as 1.4% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        banking:
          'finance and insurance as 4.9% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        insurance:
          'finance and insurance as 4.9% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere. Nobody is found here in its 5 newest surveys, 2016 to 2025. We took 0.47 of 1,000 workers, no more than half of the smallest kind of business that it counts',
        legal_account:
          'professional services as 0.2% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere. The newest survey finds nobody here. We took 1.5 of 1,000 workers, from its 5 newest surveys, 2016 to 2025 One worker here counts as 0.71 of the average one, the middle of 33 countries',
        prof_other:
          'professional services as 0.2% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere. One worker here counts as 1.09 of the average one, the middle of 33 countries',
        'health social_care':
          'health and social work as 2.1% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        'arts_sport personal_household':
          'other services as 1.2% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        rest: 'manufacturing as 5.5% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
      }),
    },
  ),
  TTO: listUndataAccounts.of(
    row(columns6)([
      0.057181, 0.03283, 0.029123, 0.019911, 0.003482, 0.078684, 0.17447, 0.027259, 0.016955,
      0.0049758, 0.010624, 0.061833, 0.01275, 0.008512, 0.013958, 0.0040012, 0.00067824, 0.001099,
      0.0081465,
    ]),
    2023,
    {
      note: words('The country reports ', {
        'wholesale retail':
          'trade as 25.3% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        'transport logistics':
          'transport and storage as 4.4% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        'hotels food_service':
          'hotels and restaurants as 1.6% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        'banking insurance':
          'finance and insurance as 7.5% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        legal_account:
          'professional services as 2.2% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere. One worker here counts as 0.71 of the average one, the middle of 33 countries',
        prof_other:
          'professional services as 2.2% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere. One worker here counts as 1.09 of the average one, the middle of 33 countries',
        'health social_care':
          'health and social work as 0.5% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        'arts_sport personal_household':
          'other services as 0.9% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        rest: 'manufacturing as 14.3% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
      }),
    },
  ),
  TUN: listOecdTiva2026.of(
    row(columns7)([
      0.015726, 0.078897, 0.012511, 0.033397, 0.029928, 0.015022, 0.016728, 0.013471, 0.0020353,
      0.00019328,
    ]),
    2022,
  ),
  TUR: joined(
    listOecdSupplyUse.of({ hotels: 0.0079597, food_service: 0.027001 }, 2023, {
      at: 'OECD DF_USEVA_T1600 (supply-and-use tables), B1G at basic prices, activities A02 A03 A01 B C25 C24 C26 C19 C22 C28 C30 C18 C33 C23 C17 C27 C21 C29 C16 C20 C31_32 C10T12 C13T15 D E36 E37T39 F G47 G46 G45 H51 H53 H50 H52 H49 I J61 J58 J59_60 J62_63 K64 K66 K65 L68B L68A M73 M71 M72 M69_70 M74_75 N78 N79 N77 N80T82 O P Q86 Q87_88 R93 R90T92 S95 S96 S94 T, over GDP from DF_TABLE1_OUTPUT',
    }),
    listOecdSupplyUseLawFirms.of({ legal_account: 0.00655, prof_other: 0.014324 }, 2023, {
      at: 'OECD DF_USEVA_T1600 (supply-and-use tables), B1G at basic prices, activities A02 A03 A01 B C25 C24 C26 C19 C22 C28 C30 C18 C33 C23 C17 C27 C21 C29 C16 C20 C31_32 C10T12 C13T15 D E36 E37T39 F G47 G46 G45 H51 H53 H50 H52 H49 I J61 J58 J59_60 J62_63 K64 K66 K65 L68B L68A M73 M71 M72 M69_70 M74_75 N78 N79 N77 N80T82 O P Q86 Q87_88 R93 R90T92 S95 S96 S94 T, over GDP from DF_TABLE1_OUTPUT',
      note: words(
        'Law and accounting, head offices and consulting together are 0.97213% of GDP. Law and accounting get 67.4% of that, their part of the people at work in the two in ',
        {
          legal_account: '2025',
          prof_other:
            '2025. The rest of it is here, with engineers, researchers, advertising and others',
        },
      ),
    }),
  ),
  TWN: listOecdTiva2026.of(
    row(columns7)([
      0.025706, 0.12794, 0.003135, 0.019963, 0.055818, 0.0061786, 0.0034871, 0.019223, 0.022742,
      0.0070016,
    ]),
    2022,
    {
      at: words(
        'OECD TiVA 2026 edition, DF_MAINLV, VALU, ACTIVITY ',
        {
          'hotels food_service': 'I,',
          'banking insurance': 'K,',
          'legal_account prof_other': 'M,',
          'health social_care': 'Q,',
          rest: 'G,',
        },
        ' 2022, over IMF WEO NGDPD of the same year',
      ),
    },
  ),
  TZA: joined(
    listWbWdiUnidoFood.of({ mfg_food: 0.034036 }, 2025, {
      at: 'NV.MNF.FBTO.ZS.UN, mean of 2020, 2021, 2022, times all of manufacturing: UNdata, National Accounts Official Country Data, Table 2.4, series 1100, ISIC rev. 4 C over B.1*g, 2025',
      note: 'The country reports manufacturing as 5.9% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere. Of what factories add, 58% is from food, drink and tobacco, as UNIDO says; shared by workers it would be 18%',
    }),
    listUndataAccountsFoodFactories.of(
      {
        mfg_light: 0.014015,
        mfg_process: 0.0028357,
        mfg_metal: 0.0031972,
        mfg_elec_veh: 0.0049627,
      },
      2025,
      {
        at: 'UNdata, National Accounts Official Country Data, Table 2.4, series 1100, ISIC rev. 4 C over B.1*g, 2025',
        note: 'The country reports manufacturing as 5.9% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere. Of what factories add, 58% is from food, drink and tobacco, as UNIDO says; shared by workers it would be 18%',
      },
    ),
    listUndataAccounts.of(
      row(columns3)([
        0.018661, 0.06706, 0.070717, 0.012599, 0.0019108, 0.016083, 0.042253, 0.00056846,
        0.00093858, 0.0024262, 0.015025, 0.0014387, 0.001278, 0.015386,
      ]),
      2025,
      {
        at: words(
          'UNdata, National Accounts Official Country Data, Table 2.4, series 1100, ISIC rev. 4 ',
          {
            'transport logistics': 'H',
            'hotels food_service': 'I',
            'banking insurance': 'K',
            'legal_account prof_other': 'M',
            'health social_care': 'Q',
            'arts_sport personal_household': 'R+S+T',
            rest: 'G',
          },
          ' over B.1*g, 2025',
        ),
        note: words('The country reports ', {
          'transport logistics':
            'transport and storage as 8.3% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
          'hotels food_service':
            'hotels and restaurants as 1.8% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
          banking:
            'finance and insurance as 4.3% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
          insurance:
            'finance and insurance as 4.3% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere. The newest survey finds nobody here. We took 0.079 of 1,000 workers, from its 4 newest surveys, 2014 to 2025',
          legal_account:
            'professional services as 0.3% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere. One worker here counts as 0.71 of the average one, the middle of 33 countries',
          prof_other:
            'professional services as 0.3% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere. One worker here counts as 1.09 of the average one, the middle of 33 countries',
          'health social_care':
            'health and social work as 1.6% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
          'arts_sport personal_household':
            'other services as 1.7% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
          rest: 'trade as 8.6% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        }),
      },
    ),
  ),
  UGA: listUndataAccounts.of(
    row(columns6)([
      0.05318, 0.034979, 0.041514, 0.014707, 0.00045957, 0.021585, 0.076234, 0.037042, 0.00031997,
      0.0041256, 0.020522, 0.026153, 0.00053835, 0.0040112, 0.015344, 0.026522, 0.0029153,
      0.0017614, 0.025954,
    ]),
    2025,
    {
      at: words(
        'UNdata, National Accounts Official Country Data, Table 2.4, series 1100, ISIC rev. 4 ',
        {
          'wholesale retail': 'G',
          'transport logistics': 'H',
          'hotels food_service': 'I',
          'banking insurance': 'K',
          'legal_account prof_other': 'M',
          'health social_care': 'Q',
          'arts_sport personal_household': 'R+S+T',
          rest: 'C',
        },
        ' over B.1*g, 2025',
      ),
      note: words('The country reports ', {
        mfg_elec_veh:
          'manufacturing as 14.5% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere. Nobody is found here in its 5 newest surveys, 2012 to 2021. We took 0.13 of 1,000 workers, no more than half of the smallest kind of business that it counts',
        'wholesale retail':
          'trade as 9.8% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        'transport logistics':
          'transport and storage as 3.7% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        'hotels food_service':
          'hotels and restaurants as 2.5% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        banking:
          'finance and insurance as 2.7% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        insurance:
          'finance and insurance as 2.7% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere. The newest survey finds nobody here. We took 0.060 of 1,000 workers, from its 5 newest surveys, 2012 to 2021',
        legal_account:
          'professional services as 1.9% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere. One worker here counts as 0.71 of the average one, the middle of 33 countries',
        prof_other:
          'professional services as 1.9% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere. One worker here counts as 1.09 of the average one, the middle of 33 countries',
        'health social_care':
          'health and social work as 2.9% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        'arts_sport personal_household':
          'other services as 2.8% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        rest: 'manufacturing as 14.5% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
      }),
    },
  ),
  UKR: listOecdTiva2026.of(
    row(columns7)([
      0.0084592, 0.083604, 0.00083452, 0.0043302, 0.019351, 0.0017068, 0.0067738, 0.012589,
      0.015955, 0.0022949,
    ]),
    2022,
  ),
  URY: joined(
    listWbWdiUnidoFood.of({ mfg_food: 0.044369 }, 2024, {
      at: 'NV.MNF.FBTO.ZS.UN, mean of 2022, 2023, 2024, times all of manufacturing: UNdata, National Accounts Official Country Data, Table 2.4, series 1000, ISIC rev. 4 C over B.1*g, 2024',
      note: 'The country reports manufacturing as 10.0% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere. Of what factories add, 44% is from food, drink and tobacco, as UNIDO says; shared by workers it would be 44%',
    }),
    listUndataAccountsFoodFactories.of(
      { mfg_light: 0.019518, mfg_process: 0.020603, mfg_metal: 0.013318, mfg_elec_veh: 0.00239 },
      2024,
      {
        note: 'The country reports manufacturing as 10.0% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere. Of what factories add, 44% is from food, drink and tobacco, as UNIDO says; shared by workers it would be 44%',
      },
    ),
    listUndataAccounts.of(
      row(columns3)([
        0.055525, 0.064873, 0.028354, 0.017636, 0.0055966, 0.014719, 0.039548, 0.0093393, 0.014676,
        0.03774, 0.061528, 0.010597, 0.009581, 0.027624,
      ]),
      2024,
      {
        at: words(
          'UNdata, National Accounts Official Country Data, Table 2.4, series 1000, ISIC rev. 4 ',
          {
            'transport logistics': 'H',
            'hotels food_service': 'I',
            'banking insurance': 'K',
            'legal_account prof_other': 'M',
            'health social_care': 'Q',
            'arts_sport personal_household': 'R+S+T',
            rest: 'G',
          },
          ' over B.1*g, 2024',
        ),
        note: words('The country reports ', {
          'transport logistics':
            'transport and storage as 4.6% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
          'hotels food_service':
            'hotels and restaurants as 2.0% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
          'banking insurance':
            'finance and insurance as 4.9% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
          legal_account:
            'professional services as 5.2% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere. One worker here counts as 0.71 of the average one, the middle of 33 countries',
          prof_other:
            'professional services as 5.2% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere. One worker here counts as 1.09 of the average one, the middle of 33 countries',
          'health social_care':
            'health and social work as 7.2% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
          'arts_sport personal_household':
            'other services as 3.7% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
          rest: 'trade as 12.0% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        }),
      },
    ),
  ),
  UZB: joined(
    listWbWdiUnidoFood.of({ mfg_food: 0.03048 }, 2025, {
      note: 'The country reports manufacturing as 20.8% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere. Of what factories add, 15% is from food, drink and tobacco, as UNIDO says; shared by workers it would be 33%',
    }),
    listUndataAccountsFoodFactories.of(
      { mfg_light: 0.10432, mfg_process: 0.036964, mfg_metal: 0.033406, mfg_elec_veh: 0.0025458 },
      2025,
      {
        note: 'The country reports manufacturing as 20.8% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere. Of what factories add, 15% is from food, drink and tobacco, as UNIDO says; shared by workers it would be 33%',
      },
    ),
    listUndataAccounts.of(
      row(columns3)([
        0.012705, 0.045466, 0.04686, 0.0057455, 0.010549, 0.047786, 0.039614, 0.002739, 0.0036268,
        0.0084878, 0.022125, 0.0011923, 0.0007613, 0.014826,
      ]),
      2025,
      {
        at: words(
          'UNdata, National Accounts Official Country Data, Table 2.4, series 1000, ISIC rev. 4 ',
          {
            'transport logistics': 'H',
            'hotels food_service': 'I',
            'banking insurance': 'K',
            'legal_account prof_other': 'M',
            'health social_care': 'Q',
            'arts_sport personal_household': 'R+S+T',
            rest: 'G',
          },
          ' over B.1*g, 2025',
        ),
        note: words('The country reports ', {
          'transport logistics':
            'transport and storage as 5.3% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
          'hotels food_service':
            'hotels and restaurants as 5.8% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
          'banking insurance':
            'finance and insurance as 4.2% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
          legal_account:
            'professional services as 1.2% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere. One worker here counts as 0.71 of the average one, the middle of 33 countries',
          prof_other:
            'professional services as 1.2% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere. One worker here counts as 1.09 of the average one, the middle of 33 countries',
          'health social_care':
            'health and social work as 2.3% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
          'arts_sport personal_household':
            'other services as 1.6% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
          rest: 'trade as 5.8% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        }),
      },
    ),
  ),
  VCT: listUndataAccounts.of(
    row(columns6)([
      0.012052, 0.0093575, 0.0071208, 0.0057526, 0.0012546, 0.030264, 0.079555, 0.061548, 0.024615,
      0.0067808, 0.04106, 0.063472, 0.007697, 0.0039927, 0.0073018, 0.025977, 0.0027875, 0.0036899,
      0.016706,
    ]),
    2024,
    {
      note: words('The country reports ', {
        'wholesale retail':
          'trade as 11.0% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        'transport logistics':
          'transport and storage as 8.6% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        'hotels food_service':
          'hotels and restaurants as 4.8% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        'banking insurance':
          'finance and insurance as 7.1% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        legal_account:
          'professional services as 1.1% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere. One worker here counts as 0.71 of the average one, the middle of 33 countries',
        prof_other:
          'professional services as 1.1% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere. One worker here counts as 1.09 of the average one, the middle of 33 countries',
        'health social_care':
          'health and social work as 2.9% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        'arts_sport personal_household':
          'other services as 2.0% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        rest: 'manufacturing as 3.6% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
      }),
    },
  ),
  VEN: listUnAmaBranches.of(
    row(columns12)([
      0.3025, 0.052603, 0.063888, 0.022638, 0.02046, 0.0015584, 0.014377, 0.044196, 0.15815,
      0.046023, 0.0056431, 0.003588, 0.016251, 0.0084562, 0.0038392, 0.00026535, 0.088637,
      0.000019998, 0.000046756, 0.0024711, 0.013181, 0.0079974, 0.0054697, 0.00029474, 0.0014662,
      0.0062278,
    ]),
    2024,
    {
      note: words('', {
        'mining utilities':
          'Mining and utilities together are 31.7% of GDP. What the ground earns is 16.0% of GDP (World Bank, mean of 2012 to 2014); utilities of this size would usually add 1.4%.',
        'mfg_food mfg_light mfg_process mfg_metal mfg_elec_veh':
          'The branch, manufacturing, is 16.1% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        'wholesale retail hotels food_service':
          'The branch, trade, hotels and restaurants, is 22.2% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        'transport logistics info_comms':
          'The branch, transport and communication, is 6.0% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        legal_account:
          'The branch, all other services, is 13.0% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere. One worker here counts as 0.71 of the average one, the middle of 33 countries',
        prof_other:
          'The branch, all other services, is 13.0% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere. One worker here counts as 1.09 of the average one, the middle of 33 countries',
        rest: 'The branch, all other services, is 13.0% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
      }),
    },
  ),
  VNM: joined(
    listWbWdiUnidoFood.of({ mfg_food: 0.028986 }, 2025, {
      at: 'NV.MNF.FBTO.ZS.UN, mean of 2021, 2022, 2023, times all of manufacturing: UNdata, National Accounts Official Country Data, Table 2.4, series 300, ISIC rev. 4 C over B.1*g, 2025',
      note: 'The country reports manufacturing as 24.5% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere. Of what factories add, 12% is from food, drink and tobacco, as UNIDO says; shared by workers it would be 13%',
    }),
    listUndataAccountsFoodFactories.of(
      { mfg_light: 0.11975, mfg_process: 0.031137, mfg_metal: 0.026793, mfg_elec_veh: 0.038611 },
      2025,
      {
        at: 'UNdata, National Accounts Official Country Data, Table 2.4, series 300, ISIC rev. 4 C over B.1*g, 2025',
        note: 'The country reports manufacturing as 24.5% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere. Of what factories add, 12% is from food, drink and tobacco, as UNIDO says; shared by workers it would be 13%',
      },
    ),
    listUndataAccounts.of(
      row(columns3)([
        0.042299, 0.054926, 0.042051, 0.010944, 0.0032794, 0.022955, 0.041616, 0.0063712, 0.0026832,
        0.017236, 0.028911, 0.00057446, 0.0033792, 0.010925,
      ]),
      2025,
      {
        at: words(
          'UNdata, National Accounts Official Country Data, Table 2.4, series 300, ISIC rev. 4 ',
          {
            'transport logistics': 'H',
            'hotels food_service': 'I',
            'banking insurance': 'K',
            'legal_account prof_other': 'M',
            'health social_care': 'Q',
            'arts_sport personal_household': 'R+S+T',
            rest: 'G',
          },
          ' over B.1*g, 2025',
        ),
        note: words('The country reports ', {
          'transport logistics':
            'transport and storage as 5.3% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
          'hotels food_service':
            'hotels and restaurants as 2.6% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
          'banking insurance':
            'finance and insurance as 4.8% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
          legal_account:
            'professional services as 2.0% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere. One worker here counts as 0.71 of the average one, the middle of 33 countries',
          prof_other:
            'professional services as 2.0% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere. One worker here counts as 1.09 of the average one, the middle of 33 countries',
          'health social_care':
            'health and social work as 2.9% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
          'arts_sport personal_household':
            'other services as 1.4% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
          rest: 'trade as 9.7% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        }),
      },
    ),
  ),
  VUT: listUndataAccountsIndustryAccounts
    .of(
      row(columns23)([
        0.018280039107896735, 0.01978874929018653, 0.0009413500448803166, 0.0011168061041263284,
        0.0003589901142234608, 0.10992566153988029, 0.05095776198489166, 0.0286800719728418,
        0.004448310206105769, 0.012351471119637882, 0.01303143841091406, 0.04225225782465021,
        0.0044274688209394565, 0.004984752340334343, 0.024271735667330405, 0.035920565221447376,
        0.007060350701393865, 0.002278353804691268, 0.00012118553638851679, 0.0015086375492689393,
        0.004212081572224801,
      ]),
      2024,
      {
        at: words(
          'UNdata, National Accounts Official Country Data, Table 2.4, series 400, 2024, ISIC Rev. 4 ',
          {
            'wholesale retail': 'G',
            'transport logistics': 'H',
            'hotels food_service': 'I',
            'banking insurance': 'K',
            'legal_account prof_other admin_support': 'M',
            'education health social_care arts_sport personal_household': 'P',
            rest: 'C',
          },
          ' over B.1*g.',
        ),
        note: words(
          '',
          {
            'wholesale retail': 'The published total is 16.088%',
            'transport logistics': 'The published total is 3.313%',
            'hotels food_service': 'The published total is 2.538%',
            'banking insurance': 'The published total is 4.668%',
            'legal_account prof_other admin_support':
              'Professional services include support services. The published total is 6.518%',
            'education health social_care arts_sport personal_household':
              'Education includes health, care, arts, other services and household work. Public administration has its own entry. The published total is 1.518%',
            rest: 'The published total is 4.049%',
          },
          ' of GDP. The split uses jobs in each industry times the median relative output per worker in detailed accounts.',
        ),
      },
    )
    .between(
      {
        mfg_food: { low: 0, high: 0.040485934661313366 },
        mfg_light: { low: 0, high: 0.040485934661313366 },
        mfg_process: { low: 0, high: 0.040485934661313366 },
        mfg_metal: { low: 0, high: 0.040485934661313366 },
        mfg_elec_veh: { low: 0, high: 0.040485934661313366 },
        wholesale: { low: 0, high: 0.16088342352477195 },
        retail: { low: 0, high: 0.16088342352477195 },
        transport: { low: 0, high: 0.03312838217894757 },
        logistics: { low: 0, high: 0.03312838217894757 },
        hotels: { low: 0, high: 0.025382909530551945 },
        food_service: { low: 0, high: 0.025382909530551945 },
        banking: { low: 0, high: 0.04667972664558967 },
        insurance: { low: 0, high: 0.04667972664558967 },
        legal_account: { low: 0, high: 0.06517705322911212 },
        prof_other: { low: 0, high: 0.06517705322911212 },
        admin_support: { low: 0, high: 0.06517705322911212 },
        education: { low: 0, high: 0.01518060916396739 },
        health: { low: 0, high: 0.01518060916396739 },
        social_care: { low: 0, high: 0.01518060916396739 },
        arts_sport: { low: 0, high: 0.01518060916396739 },
        personal_household: { low: 0, high: 0.01518060916396739 },
      },
      'Allocation limits given the published total and separately reported parts. Missing lines allow reclassification within the enclosing account. These are not confidence intervals.',
    ),
  WSM: listUndataAccountsIndustryAccounts
    .of(
      row(columns24)([
        0, 0.024961197273566396, 0.009844887459451356, 0.0025298109498625445, 0.002039851782589569,
        0.009865016021730025, 0.06693424992171489, 0.18277940236968285, 0.021104760183173452,
        0.007192517836092677, 0.012393885660105599, 0.009605685644480132, 0.11464538269362208,
        0.008993411225474415, 0.004705370863151911, 0.007482963935686018, 0.02688823555743876,
        0.06418057004257835, 0.027548369788153105, 0.007719259705866641, 0.0007170674377495749,
        0.004716239922087325, 0.023413832607736496,
      ]),
      2023,
      {
        at: words(
          'UNdata, National Accounts Official Country Data, Table 2.4, series 1100, 2023, ISIC Rev. 4 ',
          {
            mining: 'B+C+D+E less reported components',
            'wholesale retail': 'G',
            'transport logistics': 'H',
            'hotels food_service': 'I',
            'banking insurance': 'K',
            'legal_account prof_other admin_support': 'M+N',
            'public_admin education health social_care': 'O+P+Q',
            'arts_sport personal_household': 'R+S+T',
            rest: 'C',
          },
          ' over B.1*g.',
        ),
        note: words(
          '',
          {
            mining:
              'Mining has no separate line. No amount is left to assign separately. Zero here is an estimate.',
            'wholesale retail':
              'The published total is 24.971% of GDP. The split uses jobs in each industry times the median relative output per worker in detailed accounts.',
            'transport logistics':
              'The published total is 2.830% of GDP. The split uses jobs in each industry times the median relative output per worker in detailed accounts.',
            'hotels food_service':
              'The published total is 2.200% of GDP. The split uses jobs in each industry times the median relative output per worker in detailed accounts.',
            'banking insurance':
              'The published total is 12.364% of GDP. The split uses jobs in each industry times the median relative output per worker in detailed accounts.',
            'legal_account prof_other admin_support':
              'The account gives no separate total for professional services. The published total is 3.908% of GDP. The split uses jobs in each industry times the median relative output per worker in detailed accounts.',
            'public_admin education health social_care':
              'The account does not separate public administration, education and health. The published total is 10.017% of GDP. The split uses jobs in each industry times the median relative output per worker in detailed accounts.',
            'arts_sport personal_household':
              'Only the combined amount for arts and other services is usable. The published total is 2.813% of GDP. The split uses jobs in each industry times the median relative output per worker in detailed accounts.',
            rest: 'The published total is 4.924% of GDP. The split uses jobs in each industry times the median relative output per worker in detailed accounts.',
          },
          ' The sum of industries is before the account deducts indirectly measured banking services.',
        ),
      },
    )
    .between(
      {
        mining: { low: 0, high: 0.06425741901130384 },
        mfg_food: { low: 0, high: 0.04924076348719989 },
        mfg_light: { low: 0, high: 0.04924076348719989 },
        mfg_process: { low: 0, high: 0.04924076348719989 },
        mfg_metal: { low: 0, high: 0.04924076348719989 },
        mfg_elec_veh: { low: 0, high: 0.04924076348719989 },
        wholesale: { low: 0, high: 0.2497136522913977 },
        retail: { low: 0, high: 0.2497136522913977 },
        transport: { low: 0, high: 0.028297278019266126 },
        logistics: { low: 0, high: 0.028297278019266126 },
        hotels: { low: 0, high: 0.02199957130458573 },
        food_service: { low: 0, high: 0.02199957130458573 },
        banking: { low: 0, high: 0.12363879391909649 },
        insurance: { low: 0, high: 0.12363879391909649 },
        legal_account: { low: 0, high: 0.03907657035627669 },
        prof_other: { low: 0, high: 0.03907657035627669 },
        admin_support: { low: 0, high: 0.03907657035627669 },
        public_admin: { low: 0, high: 0.10016526697434766 },
        education: { low: 0, high: 0.10016526697434766 },
        health: { low: 0, high: 0.10016526697434766 },
        social_care: { low: 0, high: 0.10016526697434766 },
        arts_sport: { low: 0, high: 0.02813007252982382 },
        personal_household: { low: 0, high: 0.02813007252982382 },
      },
      'Allocation limits given the published total and separately reported parts. Missing lines allow reclassification within the enclosing account. These are not confidence intervals.',
    ),
  YEM: joined(
    listUnAmaBranches.of(
      row(columns5)([
        0.020075, 0.0022928, 0.039365, 0.14349, 0.12095, 0.018543, 0.0006879, 0.004793, 0.0058505,
        0.0086696, 0.0001684, 0.016877, 0.0010387, 0.0044323, 0.013223, 0.16496, 0.034438, 0.014719,
        0.00064799, 0.00087089, 0.0061691,
      ]),
      2024,
      {
        at: words(
          'UNdata, National Accounts Estimates of Main Aggregates, value added by economic activity, US dollars: ISIC rev. 3 ',
          {
            'mining utilities': 'C-E less D,',
            'wholesale retail hotels food_service': 'G-H,',
            'transport logistics info_comms': 'I,',
            rest: 'J-P,',
          },
          ' over GDP, 2024',
        ),
        note: words('', {
          'mining utilities':
            'Mining and utilities together are 2.2% of GDP. What the ground earns is 2.5% of GDP (World Bank, mean of 2016 to 2018); utilities of this size would usually add 0.3%. The branch is too small for both, so each was cut to 81%.',
          'wholesale retail hotels food_service':
            'The branch, trade, hotels and restaurants, is 18.8% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
          'transport logistics info_comms':
            'The branch, transport and communication, is 14.5% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
          legal_account:
            'The branch, all other services, is 26.6% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere. One worker here counts as 0.71 of the average one, the middle of 33 countries',
          prof_other:
            'The branch, all other services, is 26.6% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere. One worker here counts as 1.09 of the average one, the middle of 33 countries',
          rest: 'The branch, all other services, is 26.6% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        }),
      },
    ),
    listWbWdiUnidoFood.of({ mfg_food: 0.061697 }, 2024, {
      at: 'NV.MNF.FBTO.ZS.UN, mean of 2012, 2013, 2014, times all of manufacturing: UNdata, National Accounts Estimates of Main Aggregates, value added by economic activity, US dollars: ISIC rev. 3 D, over GDP, 2024',
      note: 'The branch, manufacturing, is 11.5% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere. Of what factories add, 54% is from food, drink and tobacco, as UNIDO says; shared by workers it would be 37%',
    }),
    listUnAmaBranchesFoodFactories.of(
      { mfg_light: 0.03141, mfg_process: 0.012791, mfg_metal: 0.0084948, mfg_elec_veh: 0.00032238 },
      2024,
      {
        note: 'The branch, manufacturing, is 11.5% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere. Of what factories add, 54% is from food, drink and tobacco, as UNIDO says; shared by workers it would be 37%',
      },
    ),
  ),
  ZAF: joined(
    listWbWdiUnidoFood.of({ mfg_food: 0.024213 }, 2021, {
      at: 'NV.MNF.FBTO.ZS.UN, mean of 2017, 2018, 2019, times all of manufacturing: OECD DF_USEVA_T1600 (supply-and-use tables), B1G at basic prices, activities A03 A02 A01 B05 B08 B07 B09 B06 C D E F G47 G45 G46 H53 H50 H52 H49 H51 I55 I56 J58 J63 J62 J61 J59_60 K65 K64 K66 L68A L68B M N O P Q86 Q87_88 R93 R90T92 S96 S94 S95, over GDP from DF_TABLE1_OUTPUT',
      note: 'The OECD publishes a group that holds this and another kind of business: the group is split by employment Of what factories add, 22% is from food, drink and tobacco, as UNIDO says; shared by workers it would be 33%',
    }),
    listOecdSupplyUseFoodFactories.of(
      { mfg_light: 0.058127, mfg_process: 0.010573, mfg_metal: 0.014226, mfg_elec_veh: 0.0020293 },
      2021,
      {
        at: 'OECD DF_USEVA_T1600 (supply-and-use tables), B1G at basic prices, activities A03 A02 A01 B05 B08 B07 B09 B06 C D E F G47 G45 G46 H53 H50 H52 H49 H51 I55 I56 J58 J63 J62 J61 J59_60 K65 K64 K66 L68A L68B M N O P Q86 Q87_88 R93 R90T92 S96 S94 S95, over GDP from DF_TABLE1_OUTPUT',
        note: 'The OECD publishes a group that holds this and another kind of business: the group is split by employment Of what factories add, 22% is from food, drink and tobacco, as UNIDO says; shared by workers it would be 33%',
      },
    ),
    listOecdSupplyUse.of({ legal_account: 0.012538, prof_other: 0.025358 }, 2021, {
      at: 'OECD DF_USEVA_T1600 (supply-and-use tables), B1G at basic prices, activities A03 A02 A01 B05 B08 B07 B09 B06 C D E F G47 G45 G46 H53 H50 H52 H49 H51 I55 I56 J58 J63 J62 J61 J59_60 K65 K64 K66 L68A L68B M N O P Q86 Q87_88 R93 R90T92 S96 S94 S95, over GDP from DF_TABLE1_OUTPUT',
    }),
  ),
  ZMB: joined(
    listWbWdiUnidoFood.of({ mfg_food: 0.031809 }, 2023, {
      at: 'NV.MNF.FBTO.ZS.UN, mean of 2022, 2023, 2024, times all of manufacturing: UNdata, National Accounts Official Country Data, Table 2.4, series 1000, ISIC rev. 4 C over B.1*g, 2023',
      note: 'The country reports manufacturing as 8.5% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere. Of what factories add, 37% is from food, drink and tobacco, as UNIDO says; shared by workers it would be 45%',
    }),
    listUndataAccountsFoodFactories.of(
      { mfg_light: 0.021863, mfg_process: 0.018506, mfg_metal: 0.01199, mfg_elec_veh: 0.00086217 },
      2023,
      {
        note: 'The country reports manufacturing as 8.5% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere. Of what factories add, 37% is from food, drink and tobacco, as UNIDO says; shared by workers it would be 45%',
      },
    ),
    listUndataAccounts.of(
      row(columns3)([
        0.0094069, 0.18331, 0.10729, 0.01337, 0.0041695, 0.0036489, 0.059001, 0.0051173, 0.0047658,
        0.0057095, 0.022427, 0.00078056, 0.00053556, 0.0062979,
      ]),
      2023,
      {
        at: words(
          'UNdata, National Accounts Official Country Data, Table 2.4, series 1000, ISIC rev. 4 ',
          {
            'transport logistics': 'H',
            'hotels food_service': 'I',
            'banking insurance': 'K',
            'legal_account prof_other': 'M',
            'health social_care': 'Q',
            'arts_sport personal_household': 'R+S+T',
            rest: 'G',
          },
          ' over B.1*g, 2023',
        ),
        note: words('The country reports ', {
          'transport logistics':
            'transport and storage as 12.1% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
          'hotels food_service':
            'hotels and restaurants as 0.8% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
          'banking insurance':
            'finance and insurance as 6.4% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
          legal_account:
            'professional services as 1.0% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere. One worker here counts as 0.71 of the average one, the middle of 33 countries',
          prof_other:
            'professional services as 1.0% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere. One worker here counts as 1.09 of the average one, the middle of 33 countries',
          'health social_care':
            'health and social work as 2.3% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
          'arts_sport personal_household':
            'other services as 0.7% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
          rest: 'trade as 19.3% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        }),
      },
    ),
  ),
  ZWE: joined(
    listWbWdiUnidoFoodIndustryAccounts
      .of({ mfg_food: 0.10174216843177004 }, 2025, {
        at: 'NV.MNF.FBTO.ZS.UN, mean of 2016, 2017, 2018 from UNIDO applied within manufacturing. UNdata, National Accounts Official Country Data, Table 2.4, series 1100, 2025, ISIC Rev. 4 C over B.1*g.',
        note: 'The published total is 16.845% of GDP. The split uses jobs in each industry times the median relative output per worker in detailed accounts. UNIDO puts food, drink and tobacco at 60.399% of manufacturing. The other four industries divide the rest.',
      })
      .between(
        { mfg_food: { low: 0, high: 0.16845081595338968 } },
        'Allocation limits given the published total and separately reported parts. Missing lines allow reclassification within the enclosing account. These are not confidence intervals.',
      ),
    listUndataAccountsIndustryAccounts
      .of(
        row(columns4)([
          0.026269744184562738, 0.014459267765006117, 0.023681836234244573, 0.0022977993378062137,
          0.008269975634657185, 0.1013640721092924, 0.027977326246046173, 0.00938258984985774,
          0.02881352528481865, 0.01425491485029264, 0.057303111380367824, 0.005787064131628467,
          0.0004535770582892495, 0.001020892679083906, 0.009862512727490318, 0.002474612457033257,
        ]),
        2025,
        {
          at: words(
            '',
            {
              'wholesale retail':
                'UNdata, National Accounts Official Country Data, Table 2.4, series 1100, 2025, ISIC Rev. 4 G',
              'transport logistics':
                'UNdata, National Accounts Official Country Data, Table 2.4, series 1100, 2025, ISIC Rev. 4 H',
              'hotels food_service':
                'UNdata, National Accounts Official Country Data, Table 2.4, series 1100, 2025, ISIC Rev. 4 I',
              'banking insurance':
                'UNdata, National Accounts Official Country Data, Table 2.4, series 1100, 2025, ISIC Rev. 4 K',
              'legal_account prof_other':
                'UNdata, National Accounts Official Country Data, Table 2.4, series 1100, 2025, ISIC Rev. 4 M',
              'health social_care':
                'UNdata, National Accounts Official Country Data, Table 2.4, series 1100, 2025, ISIC Rev. 4 Q',
              rest: 'NV.MNF.FBTO.ZS.UN, mean of 2016, 2017, 2018 from UNIDO applied within manufacturing. UNdata, National Accounts Official Country Data, Table 2.4, series 1100, 2025, ISIC Rev. 4 C',
            },
            ' over B.1*g.',
          ),
          note: words('The published total is ', {
            'wholesale retail':
              '10.963% of GDP. The split uses jobs in each industry times the median relative output per worker in detailed accounts.',
            'transport logistics':
              '3.736% of GDP. The split uses jobs in each industry times the median relative output per worker in detailed accounts.',
            'hotels food_service':
              '4.307% of GDP. The split uses jobs in each industry times the median relative output per worker in detailed accounts.',
            'banking insurance':
              '6.309% of GDP. The split uses jobs in each industry times the median relative output per worker in detailed accounts.',
            'legal_account prof_other':
              '0.147% of GDP. The split uses jobs in each industry times the median relative output per worker in detailed accounts.',
            'health social_care':
              '1.234% of GDP. The split uses jobs in each industry times the median relative output per worker in detailed accounts.',
            rest: '16.845% of GDP. The split uses jobs in each industry times the median relative output per worker in detailed accounts. UNIDO puts food, drink and tobacco at 60.399% of manufacturing. The other four industries divide the rest.',
          }),
        },
      )
      .between(
        {
          mfg_light: { low: 0, high: 0.16845081595338968 },
          mfg_process: { low: 0, high: 0.16845081595338968 },
          mfg_metal: { low: 0, high: 0.16845081595338968 },
          mfg_elec_veh: { low: 0, high: 0.16845081595338968 },
          wholesale: { low: 0, high: 0.1096340477439496 },
          retail: { low: 0, high: 0.1096340477439496 },
          transport: { low: 0, high: 0.03735991609590392 },
          logistics: { low: 0, high: 0.03735991609590392 },
          hotels: { low: 0, high: 0.04306844013511129 },
          food_service: { low: 0, high: 0.04306844013511129 },
          banking: { low: 0, high: 0.06309017551199629 },
          insurance: { low: 0, high: 0.06309017551199629 },
          legal_account: { low: 0, high: 0.0014744697373731555 },
          prof_other: { low: 0, high: 0.0014744697373731555 },
          health: { low: 0, high: 0.012337125184523574 },
          social_care: { low: 0, high: 0.012337125184523574 },
        },
        'Allocation limits given the published total and separately reported parts. Missing lines allow reclassification within the enclosing account. These are not confidence intervals.',
      ),
  ),
  ABW: listUndataAccountsIndustryAccounts
    .of(
      row(columns25)([
        0, 0.0040730331771450965, 0.003626344779365077, 0.00571294363024315, 0.006124298910927362,
        0.004020087527674315, 0.04363508991000384, 0.0499669630635124, 0.025536774284458483,
        0.018937360008758265, 0.04909450134673027, 0.1424979696919986, 0.061529116942643756,
        0.010523275036921942, 0.0036786145003252215, 0.01360197097288905, 0.032218047538946255,
        0.007265309329225343,
      ]),
      2023,
      {
        note: words('', {
          mining:
            'Mining has no separate line. No amount is left to assign separately. Zero here is an estimate.',
          'wholesale retail':
            'The published total is 9.360% of GDP. Local job counts are unavailable. The split uses median shares of GDP from detailed accounts.',
          'transport logistics':
            'The published total is 4.447% of GDP. Local job counts are unavailable. The split uses median shares of GDP from detailed accounts.',
          'hotels food_service':
            'The published total is 19.159% of GDP. Local job counts are unavailable. The split uses median shares of GDP from detailed accounts.',
          'banking insurance':
            'The published total is 7.205% of GDP. Local job counts are unavailable. The split uses median shares of GDP from detailed accounts.',
          'legal_account prof_other':
            'The published total is 1.728% of GDP. Local job counts are unavailable. The split uses median shares of GDP from detailed accounts.',
          'health social_care':
            'The published total is 3.948% of GDP. Local job counts are unavailable. The split uses median shares of GDP from detailed accounts.',
          rest: 'The published total is 2.356% of GDP. Local job counts are unavailable. The split uses median shares of GDP from detailed accounts.',
        }),
      },
    )
    .between(
      {
        mining: { low: 0, high: 0.0667768107038532 },
        mfg_food: { low: 0, high: 0.023556708025355 },
        mfg_light: { low: 0, high: 0.023556708025355 },
        mfg_process: { low: 0, high: 0.023556708025355 },
        mfg_metal: { low: 0, high: 0.023556708025355 },
        mfg_elec_veh: { low: 0, high: 0.023556708025355 },
        wholesale: { low: 0, high: 0.09360205297351623 },
        retail: { low: 0, high: 0.09360205297351623 },
        transport: { low: 0, high: 0.04447413429321675 },
        logistics: { low: 0, high: 0.04447413429321675 },
        hotels: { low: 0, high: 0.19159247103872884 },
        food_service: { low: 0, high: 0.19159247103872884 },
        banking: { low: 0, high: 0.0720523919795657 },
        insurance: { low: 0, high: 0.0720523919795657 },
        legal_account: { low: 0, high: 0.01728058547321427 },
        prof_other: { low: 0, high: 0.01728058547321427 },
        health: { low: 0, high: 0.0394833568681716 },
        social_care: { low: 0, high: 0.0394833568681716 },
      },
      'Allocation limits given the published total and separately reported parts. Missing lines allow reclassification within the enclosing account. These are not confidence intervals.',
    ),
  AIA: listUndataAccounts.of(
    row(columns6)([
      0.0025234, 0.0022467, 0.0035394, 0.0037943, 0.0024906, 0.028133, 0.032216, 0.038635, 0.028651,
      0.053525, 0.15536, 0.044632, 0.0076333, 0.0052354, 0.019358, 0.020865, 0.0047052, 0.012681,
      0.014217,
    ]),
    2023,
    {
      note: words('The country reports ', {
        'wholesale retail':
          'trade as 6.0% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        'transport logistics':
          'transport and storage as 6.7% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        'hotels food_service':
          'hotels and restaurants as 20.9% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        'banking insurance':
          'finance and insurance as 5.2% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        legal_account:
          'professional services as 2.5% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere. Nobody counted the workers, so it counts as 1.06% of GDP, the middle of 33 countries',
        prof_other:
          'professional services as 2.5% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere. Nobody counted the workers, so it counts as 3.91% of GDP, the middle of 33 countries',
        'health social_care':
          'health and social work as 2.6% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        'arts_sport personal_household':
          'other services as 2.7% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        rest: 'manufacturing as 1.5% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
      }),
    },
  ),
  AND: listUndataAccounts.of(
    row(columns10)([
      0.0019593, 0.006006, 0.0053473, 0.0084242, 0.0090307, 0.0059279, 0.0083684, 0.066863,
      0.076566, 0.010831, 0.0080319, 0.016728, 0.048553, 0.10042, 0.017174, 0.010926, 0.040397,
      0.03108, 0.045707, 0.038358, 0.034644, 0.0078123, 0.02539, 0.028466,
    ]),
    2024,
    {
      at: words(
        'UNdata, National Accounts Official Country Data, Table 2.4, series 1100, ISIC rev. 4 ',
        {
          'wholesale retail': 'G',
          'transport logistics': 'H',
          'hotels food_service': 'I',
          'banking insurance': 'K',
          'legal_account prof_other admin_support': 'M+N',
          'public_admin education health social_care': 'O+P+Q',
          'arts_sport personal_household': 'R+S+T',
          rest: 'B+C+D+E',
        },
        ' over B.1*g, 2024',
      ),
      note: words('The country reports ', {
        'wholesale retail':
          'trade as 14.3% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        'transport logistics':
          'transport and storage as 1.9% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        'hotels food_service':
          'hotels and restaurants as 6.5% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        'banking insurance':
          'finance and insurance as 11.8% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        legal_account:
          'professional services, support services as 8.2% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere. Nobody counted the workers, so it counts as 1.06% of GDP, the middle of 33 countries',
        prof_other:
          'professional services, support services as 8.2% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere. Nobody counted the workers, so it counts as 3.91% of GDP, the middle of 33 countries',
        admin_support:
          'professional services, support services as 8.2% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        'public_admin education health social_care':
          'the state and defence, education, health and social work as 12.7% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        'arts_sport personal_household':
          'other services as 5.4% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        rest: 'mining, manufacturing, electricity, gas, water and waste as 4.5% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
      }),
    },
  ),
  ATG: listUndataAccounts.of(
    row(columns6)([
      0.0044097, 0.003926, 0.0061851, 0.0066304, 0.0043523, 0.068995, 0.079007, 0.051574, 0.038246,
      0.03006, 0.08725, 0.080947, 0.013844, 0.0021695, 0.0080217, 0.036394, 0.0082071, 0.0075743,
      0.0084918,
    ]),
    2024,
    {
      note: words('The country reports ', {
        'wholesale retail':
          'trade as 14.8% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        'transport logistics':
          'transport and storage as 9.0% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        'hotels food_service':
          'hotels and restaurants as 11.7% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        'banking insurance':
          'finance and insurance as 9.5% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        legal_account:
          'professional services as 1.0% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere. Nobody counted the workers, so it counts as 1.06% of GDP, the middle of 33 countries',
        prof_other:
          'professional services as 1.0% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere. Nobody counted the workers, so it counts as 3.91% of GDP, the middle of 33 countries',
        'health social_care':
          'health and social work as 4.5% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        'arts_sport personal_household':
          'other services as 1.6% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        rest: 'manufacturing as 2.6% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
      }),
    },
  ),
  BMU: joined(
    listUndataAccountsIndustryAccounts
      .of(
        row(columns26)([
          0.0034323152574518827, 0.0004959289258164055, 0.00078128643859733, 0.000837542253995651,
          0.000549776099788426, 0.028661987226490146, 0.024238046691066155, 0.027755221456906693,
          0.012886250413901065, 0.009556084121382973, 0.009044402959163374, 0.02625159688770157,
          0.1297253353786277, 0.022186819042418444, 0.012389594769037615, 0.04581151637373494,
          0.04085935416630945, 0.009213961418728467,
        ]),
        2024,
        {
          at: words(
            '',
            {
              'mining construction':
                'UNdata, National Accounts Official Country Data, Table 2.4, series 1000, 2024, ISIC Rev. 4 F',
              'wholesale retail':
                'UNdata, National Accounts Official Country Data, Table 2.4, series 1000, 2024, ISIC Rev. 4 G',
              'transport logistics':
                'UNdata, National Accounts Official Country Data, Table 2.4, series 1000, 2024, ISIC Rev. 4 H',
              'hotels food_service':
                'UNdata, National Accounts Official Country Data, Table 2.4, series 1000, 2024, ISIC Rev. 4 I',
              'banking insurance':
                'UNdata, National Accounts Official Country Data, Table 2.4, series 1000, 2024, ISIC Rev. 4 K',
              'legal_account prof_other':
                'UNdata, National Accounts Official Country Data, Table 2.4, series 1000, 2024, ISIC Rev. 4 M',
              'health social_care':
                'UNdata, National Accounts Official Country Data, Table 2.4, series 1000, 2024, ISIC Rev. 4 Q',
              rest: 'NV.MNF.FBTO.ZS.UN, mean of 2018, 2019, 2020 from UNIDO applied within manufacturing. UNdata, National Accounts Official Country Data, Table 2.4, series 1000, 2024, ISIC Rev. 4 C',
            },
            ' over B.1*g.',
          ),
          note: words('', {
            'mining construction':
              'Construction includes quarrying. The published total is 3.209% of GDP. Local job counts are unavailable. The split uses median shares of GDP from detailed accounts.',
            'wholesale retail':
              'The published total is 5.199% of GDP. Local job counts are unavailable. The split uses median shares of GDP from detailed accounts.',
            'transport logistics':
              'The published total is 2.244% of GDP. Local job counts are unavailable. The split uses median shares of GDP from detailed accounts.',
            'hotels food_service':
              'The published total is 3.530% of GDP. Local job counts are unavailable. The split uses median shares of GDP from detailed accounts.',
            'banking insurance':
              'The published total is 15.191% of GDP. Local job counts are unavailable. The split uses median shares of GDP from detailed accounts.',
            'legal_account prof_other':
              'The published total is 5.820% of GDP. Local job counts are unavailable. The split uses median shares of GDP from detailed accounts.',
            'health social_care':
              'The published total is 5.007% of GDP. Local job counts are unavailable. The split uses median shares of GDP from detailed accounts.',
            rest: 'The published total is 0.310% of GDP. Local job counts are unavailable. The split uses median shares of GDP from detailed accounts. UNIDO puts food, drink and tobacco at 14.114% of manufacturing. The other four industries divide the rest.',
          }),
        },
      )
      .between(
        {
          mining: { low: 0, high: 0.03209430248394203 },
          mfg_light: { low: 0, high: 0.003102398847658676 },
          mfg_process: { low: 0, high: 0.003102398847658676 },
          mfg_metal: { low: 0, high: 0.003102398847658676 },
          mfg_elec_veh: { low: 0, high: 0.003102398847658676 },
          construction: { low: 0, high: 0.03209430248394203 },
          wholesale: { low: 0, high: 0.051993268147972845 },
          retail: { low: 0, high: 0.051993268147972845 },
          transport: { low: 0, high: 0.022442334535284037 },
          logistics: { low: 0, high: 0.022442334535284037 },
          hotels: { low: 0, high: 0.03529599984686494 },
          food_service: { low: 0, high: 0.03529599984686494 },
          banking: { low: 0, high: 0.15191215442104616 },
          insurance: { low: 0, high: 0.15191215442104616 },
          legal_account: { low: 0, high: 0.05820111114277256 },
          prof_other: { low: 0, high: 0.05820111114277256 },
          health: { low: 0, high: 0.05007331558503792 },
          social_care: { low: 0, high: 0.05007331558503792 },
        },
        'Allocation limits given the published total and separately reported parts. Missing lines allow reclassification within the enclosing account. These are not confidence intervals.',
      ),
    listWbWdiUnidoFoodIndustryAccounts
      .of({ mfg_food: 0.00043786512946086413 }, 2024, {
        at: 'NV.MNF.FBTO.ZS.UN, mean of 2018, 2019, 2020 from UNIDO applied within manufacturing. UNdata, National Accounts Official Country Data, Table 2.4, series 1000, 2024, ISIC Rev. 4 C over B.1*g.',
        note: 'The published total is 0.310% of GDP. Local job counts are unavailable. The split uses median shares of GDP from detailed accounts. UNIDO puts food, drink and tobacco at 14.114% of manufacturing. The other four industries divide the rest.',
      })
      .between(
        { mfg_food: { low: 0, high: 0.003102398847658676 } },
        'Allocation limits given the published total and separately reported parts. Missing lines allow reclassification within the enclosing account. These are not confidence intervals.',
      ),
  ),
  CAF: listUnAmaBranches.of(
    row(columns12)([
      0.001439, 0.026693, 0.023765, 0.03744, 0.040136, 0.026346, 0.0061462, 0.068345, 0.078262,
      0.0056235, 0.0041702, 0.0069748, 0.020244, 0.010145, 0.020103, 0.0034382, 0.047918, 0.0058283,
      0.021551, 0.01658, 0.029945, 0.02513, 0.022697, 0.0051183, 0.0059539, 0.0066752,
    ]),
    2024,
    {
      note: words('', {
        'mining utilities':
          'Mining and utilities together are 0.8% of GDP. What the ground earns is 0.3% of GDP (World Bank, mean of 2019 to 2021); utilities of this size would usually add 2.6%. The branch is too small for both, so each was cut to 23%.',
        'mfg_food mfg_light mfg_process mfg_metal mfg_elec_veh':
          'The branch, manufacturing, is 15.4% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        'wholesale retail hotels food_service':
          'The branch, trade, hotels and restaurants, is 17.4% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        'transport logistics info_comms':
          'The branch, transport and communication, is 2.0% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        legal_account:
          'The branch, all other services, is 21.1% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere. Nobody counted the workers, so it counts as 1.06% of GDP, the middle of 33 countries',
        prof_other:
          'The branch, all other services, is 21.1% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere. Nobody counted the workers, so it counts as 3.91% of GDP, the middle of 33 countries',
        rest: 'The branch, all other services, is 21.1% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
      }),
    },
  ),
  COK: listUndataAccountsIndustryAccounts
    .of(
      row(columns27)([
        0.0012811354329102821, 0.003927233112968665, 0.0034965345670338608, 0.005508440619415819,
        0.005905070847856506, 0.0038761827289560736, 0.07941133097626069, 0.09093468238289294,
        0.04443352785353767, 0.0329506657359514, 0.04846528377686896, 0.14067165057804062,
        0.035022816906031456, 0.005989924009692649, 0.0076425770011913936, 0.028259038972168558,
        0.021741390349768522, 0.02711824138899599, 0.006115280943622983, 0.003800997348175297,
        0.004261436505010525,
      ]),
      2022,
      {
        at: words(
          'UNdata, National Accounts Official Country Data, Table 2.4, series 1000, 2022, ISIC Rev. 4 ',
          {
            'wholesale retail': 'G',
            'transport logistics': 'H',
            'hotels food_service': 'I',
            'banking insurance': 'K',
            'legal_account prof_other admin_support': 'M+N',
            'health social_care': 'Q',
            'arts_sport personal_household': 'R+S+T',
            rest: 'C',
          },
          ' over B.1*g.',
        ),
        note: words(
          '',
          {
            'wholesale retail': 'The published total is 17.035%',
            'transport logistics': 'The published total is 7.738%',
            'hotels food_service': 'The published total is 18.914%',
            'banking insurance': 'The published total is 4.101%',
            'legal_account prof_other admin_support':
              'The account puts support services in M and lists travel agents and tour operators in N. We divide their published sum once. The published total is 5.764%',
            'health social_care': 'The published total is 3.323%',
            'arts_sport personal_household':
              'Only the combined amount for arts and other services is usable. The published total is 0.806%',
            rest: 'Manufacturing includes mining. The published total is 2.399%',
          },
          ' of GDP. Local job counts are unavailable. The split uses median shares of GDP from detailed accounts.',
        ),
      },
    )
    .between(
      {
        mining: { low: 0, high: 0.02399459730914121 },
        mfg_food: { low: 0, high: 0.02399459730914121 },
        mfg_light: { low: 0, high: 0.02399459730914121 },
        mfg_process: { low: 0, high: 0.02399459730914121 },
        mfg_metal: { low: 0, high: 0.02399459730914121 },
        mfg_elec_veh: { low: 0, high: 0.02399459730914121 },
        wholesale: { low: 0, high: 0.17034601335915361 },
        retail: { low: 0, high: 0.17034601335915361 },
        transport: { low: 0, high: 0.07738419358948907 },
        logistics: { low: 0, high: 0.07738419358948907 },
        hotels: { low: 0, high: 0.18913693435490958 },
        food_service: { low: 0, high: 0.18913693435490958 },
        banking: { low: 0, high: 0.04101274091572411 },
        insurance: { low: 0, high: 0.04101274091572411 },
        legal_account: { low: 0, high: 0.057643006323128465 },
        prof_other: { low: 0, high: 0.057643006323128465 },
        admin_support: { low: 0, high: 0.057643006323128465 },
        health: { low: 0, high: 0.033233522332618975 },
        social_care: { low: 0, high: 0.033233522332618975 },
        arts_sport: { low: 0, high: 0.008062433853185821 },
        personal_household: { low: 0, high: 0.008062433853185821 },
      },
      'Allocation limits given the published total and separately reported parts. Missing lines allow reclassification within the enclosing account. These are not confidence intervals.',
    ),
  CUW: listUndataAccountsIndustryAccounts
    .of(
      row(columns25)([
        0, 0.005048284519369782, 0.004494640582426561, 0.0070808568539095125, 0.007590707475085816,
        0.004982661507975931, 0.027742601785553083, 0.031768321357042946, 0.0297075941638795,
        0.022030323775773703, 0.02051039383856013, 0.059531910894390805, 0.168406274095865,
        0.02880238866268871, 0.00426859507752151, 0.015783471286358368, 0.026878280288075075,
        0.006061168675551356,
      ]),
      2024,
      {
        note: words('', {
          mining:
            'Mining has no separate line. No amount is left to assign separately. Zero here is an estimate.',
          'wholesale retail':
            'The published total is 5.951% of GDP. Local job counts are unavailable. The split uses median shares of GDP from detailed accounts.',
          'transport logistics':
            'The published total is 5.174% of GDP. Local job counts are unavailable. The split uses median shares of GDP from detailed accounts.',
          'hotels food_service':
            'The published total is 8.004% of GDP. Local job counts are unavailable. The split uses median shares of GDP from detailed accounts.',
          'banking insurance':
            'The published total is 19.721% of GDP. Local job counts are unavailable. The split uses median shares of GDP from detailed accounts.',
          'legal_account prof_other':
            'The published total is 2.005% of GDP. Local job counts are unavailable. The split uses median shares of GDP from detailed accounts.',
          'health social_care':
            'The published total is 3.294% of GDP. Local job counts are unavailable. The split uses median shares of GDP from detailed accounts.',
          rest: 'The published total is 2.920% of GDP. Local job counts are unavailable. The split uses median shares of GDP from detailed accounts.',
        }),
      },
    )
    .between(
      {
        mining: { low: 0, high: 0.07749038357057547 },
        mfg_food: { low: 0, high: 0.0291971509387676 },
        mfg_light: { low: 0, high: 0.0291971509387676 },
        mfg_process: { low: 0, high: 0.0291971509387676 },
        mfg_metal: { low: 0, high: 0.0291971509387676 },
        mfg_elec_veh: { low: 0, high: 0.0291971509387676 },
        wholesale: { low: 0, high: 0.059510923142596026 },
        retail: { low: 0, high: 0.059510923142596026 },
        transport: { low: 0, high: 0.051737917939653204 },
        logistics: { low: 0, high: 0.051737917939653204 },
        hotels: { low: 0, high: 0.08004230473295093 },
        food_service: { low: 0, high: 0.08004230473295093 },
        banking: { low: 0, high: 0.19720866275855373 },
        insurance: { low: 0, high: 0.19720866275855373 },
        legal_account: { low: 0, high: 0.020052066363879878 },
        prof_other: { low: 0, high: 0.020052066363879878 },
        health: { low: 0, high: 0.03293944896362643 },
        social_care: { low: 0, high: 0.03293944896362643 },
      },
      'Allocation limits given the published total and separately reported parts. Missing lines allow reclassification within the enclosing account. These are not confidence intervals.',
    ),
  CYM: listUndataAccounts.of(
    row(columns6)([
      0.0014965, 0.0013324, 0.002099, 0.0022502, 0.0014771, 0.028117, 0.032197, 0.016981, 0.012593,
      0.012919, 0.037499, 0.24277, 0.04152, 0.031997, 0.11832, 0.039673, 0.0089465, 0.01163,
      0.013039,
    ]),
    2024,
    {
      note: words('The country reports ', {
        'wholesale retail':
          'trade as 6.0% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        'transport logistics':
          'transport and storage as 3.0% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        'hotels food_service':
          'hotels and restaurants as 5.0% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        'banking insurance':
          'finance and insurance as 28.4% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        legal_account:
          'professional services as 15.0% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere. Nobody counted the workers, so it counts as 1.06% of GDP, the middle of 33 countries',
        prof_other:
          'professional services as 15.0% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere. Nobody counted the workers, so it counts as 3.91% of GDP, the middle of 33 countries',
        'health social_care':
          'health and social work as 4.9% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        'arts_sport personal_household':
          'other services as 2.5% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        rest: 'manufacturing as 0.9% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
      }),
    },
  ),
  DMA: listUndataAccounts.of(
    row(columns)([
      0.0082638, 0.0073575, 0.011591, 0.012426, 0.0081564, 0.039681, 0.045439, 0.053508, 0.03968,
      0.0062395, 0.01811, 0.054359, 0.0092969, 0.006604, 0.024419, 0.018787, 0.023477, 0.0052941,
      0.0036738, 0.0041188,
    ]),
    2025,
    {
      at: words(
        'UNdata, National Accounts Official Country Data, Table 2.4, series 1000, ISIC rev. 4 ',
        {
          'wholesale retail': 'G',
          'transport logistics': 'H',
          'hotels food_service': 'I',
          'banking insurance': 'K',
          'legal_account prof_other admin_support': 'M+N',
          'health social_care': 'Q',
          'arts_sport personal_household': 'R+S+T',
          rest: 'C',
        },
        ' over B.1*g, 2025',
      ),
      note: words('The country reports ', {
        'wholesale retail':
          'trade as 8.5% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        'transport logistics':
          'transport and storage as 9.3% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        'hotels food_service':
          'hotels and restaurants as 2.4% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        'banking insurance':
          'finance and insurance as 6.4% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        legal_account:
          'professional services, support services as 5.0% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere. Nobody counted the workers, so it counts as 1.06% of GDP, the middle of 33 countries',
        prof_other:
          'professional services, support services as 5.0% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere. Nobody counted the workers, so it counts as 3.91% of GDP, the middle of 33 countries',
        admin_support:
          'professional services, support services as 5.0% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        'health social_care':
          'health and social work as 2.9% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        'arts_sport personal_household':
          'other services as 0.8% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        rest: 'manufacturing as 4.8% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
      }),
    },
  ),
  ERI: joined(
    listUnAmaBranches.of(
      row(columns5)([
        0.072467, 0.023128, 0.044797, 0.051298, 0.034663, 0.025705, 0.0045717, 0.013269, 0.062532,
        0.026432, 0.0045207, 0.063006, 0.0076634, 0.028335, 0.021801, 0.039373, 0.033042, 0.029843,
        0.0067297, 0.0078286, 0.0087769,
      ]),
      2024,
      {
        at: words(
          'UNdata, National Accounts Estimates of Main Aggregates, value added by economic activity, US dollars: ISIC rev. 3 ',
          {
            'mining utilities': 'C-E less D,',
            'wholesale retail hotels food_service': 'G-H,',
            'transport logistics info_comms': 'I,',
            rest: 'J-P,',
          },
          ' over GDP, 2024',
        ),
        note: words('', {
          'mining utilities':
            'Mining and utilities together are 9.6% of GDP. What the ground earns is 8.2% of GDP (World Bank, mean of 2009 to 2011); utilities of this size would usually add 2.6%. The branch is too small for both, so each was cut to 88%.',
          'wholesale retail hotels food_service':
            'The branch, trade, hotels and restaurants, is 11.4% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
          'transport logistics info_comms':
            'The branch, transport and communication, is 12.3% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
          legal_account:
            'The branch, all other services, is 27.7% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere. Nobody counted the workers, so it counts as 1.06% of GDP, the middle of 33 countries',
          prof_other:
            'The branch, all other services, is 27.7% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere. Nobody counted the workers, so it counts as 3.91% of GDP, the middle of 33 countries',
          rest: 'The branch, all other services, is 27.7% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        }),
      },
    ),
    listWbWdiUnidoFood.of({ mfg_food: 0.025896 }, 2024, {
      at: 'NV.MNF.FBTO.ZS.UN, mean of 2010, 2011, times all of manufacturing: UNdata, National Accounts Estimates of Main Aggregates, value added by economic activity, US dollars: ISIC rev. 3 D, over GDP, 2024',
      note: 'The branch, manufacturing, is 6.0% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere. Of what factories add, 43% is from food, drink and tobacco, as UNIDO says; shared by workers it would be 17%',
    }),
    listUnAmaBranchesFoodFactories.of(
      { mfg_light: 0.0064005, mfg_process: 0.010083, mfg_metal: 0.010809, mfg_elec_veh: 0.0070954 },
      2024,
      {
        note: 'The branch, manufacturing, is 6.0% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere. Of what factories add, 43% is from food, drink and tobacco, as UNIDO says; shared by workers it would be 17%',
      },
    ),
  ),
  FRO: listUndataAccounts.of(
    row(columns6)([
      0.01636, 0.014566, 0.022947, 0.0246, 0.016148, 0.03339, 0.038235, 0.042843, 0.031771,
      0.003455, 0.010028, 0.02891, 0.0049445, 0.0053181, 0.019664, 0.082469, 0.018597, 0.0089665,
      0.010053,
    ]),
    2024,
    {
      note: words('The country reports ', {
        'wholesale retail':
          'trade as 7.2% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        'transport logistics':
          'transport and storage as 7.5% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        'hotels food_service':
          'hotels and restaurants as 1.3% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        'banking insurance':
          'finance and insurance as 3.4% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        legal_account:
          'professional services as 2.5% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere. Nobody counted the workers, so it counts as 1.06% of GDP, the middle of 33 countries',
        prof_other:
          'professional services as 2.5% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere. Nobody counted the workers, so it counts as 3.91% of GDP, the middle of 33 countries',
        'health social_care':
          'health and social work as 10.1% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        'arts_sport personal_household':
          'other services as 1.9% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        rest: 'manufacturing as 9.5% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
      }),
    },
  ),
  FSM: listUnAmaBranches.of(
    row(columns12)([
      0.0040219, 0.00087102, 0.0007755, 0.0012217, 0.0013097, 0.0008597, 0.017178, 0.057773,
      0.066156, 0.017196, 0.012752, 0.0058959, 0.017113, 0.031021, 0.044575, 0.0076237, 0.10625,
      0.012923, 0.047786, 0.036765, 0.066399, 0.055722, 0.050327, 0.011349, 0.013202, 0.014801,
    ]),
    2024,
    {
      note: words('', {
        'mining utilities':
          'Mining and utilities together are 2.1% of GDP. What the ground earns is 0.0% of GDP (World Bank, mean of 2019 to 2021); utilities of this size would usually add 2.6%. The branch is too small for both, so each was cut to 65%.',
        'mfg_food mfg_light mfg_process mfg_metal mfg_elec_veh':
          'The branch, manufacturing, is 0.5% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        'wholesale retail hotels food_service':
          'The branch, trade, hotels and restaurants, is 14.7% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        'transport logistics info_comms':
          'The branch, transport and communication, is 6.1% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        legal_account:
          'The branch, all other services, is 46.8% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere. Nobody counted the workers, so it counts as 1.06% of GDP, the middle of 33 countries',
        prof_other:
          'The branch, all other services, is 46.8% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere. Nobody counted the workers, so it counts as 3.91% of GDP, the middle of 33 countries',
        rest: 'The branch, all other services, is 46.8% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
      }),
    },
  ),
  GNQ: listUnAmaBranches.of(
    row(columns12)([
      0.20588, 0.032964, 0.029349, 0.046236, 0.049565, 0.032536, 0.026261, 0.030558, 0.034993,
      0.025651, 0.019022, 0.0031186, 0.0090517, 0.046275, 0.029581, 0.0050591, 0.07051, 0.0085762,
      0.031712, 0.024397, 0.044063, 0.036978, 0.033398, 0.0075313, 0.0087611, 0.0098224,
    ]),
    2024,
    {
      note: words('', {
        'mining utilities':
          'Mining and utilities together are 23.2% of GDP. What the ground earns is 19.8% of GDP (World Bank, mean of 2019 to 2021); utilities of this size would usually add 2.6%.',
        'mfg_food mfg_light mfg_process mfg_metal mfg_elec_veh':
          'The branch, manufacturing, is 19.1% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        'wholesale retail hotels food_service':
          'The branch, trade, hotels and restaurants, is 7.8% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        'transport logistics info_comms':
          'The branch, transport and communication, is 9.1% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        legal_account:
          'The branch, all other services, is 31.0% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere. Nobody counted the workers, so it counts as 1.06% of GDP, the middle of 33 countries',
        prof_other:
          'The branch, all other services, is 31.0% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere. Nobody counted the workers, so it counts as 3.91% of GDP, the middle of 33 countries',
        rest: 'The branch, all other services, is 31.0% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
      }),
    },
  ),
  GRD: listUnAmaBranches.of(
    row(columns12)([
      0.0060178, 0.0065732, 0.0058523, 0.0092197, 0.0098836, 0.0064877, 0.025703, 0.053552,
      0.061323, 0.024786, 0.018381, 0.0054652, 0.015863, 0.044715, 0.041267, 0.0070579, 0.09837,
      0.011965, 0.044239, 0.034036, 0.061471, 0.051587, 0.046592, 0.010507, 0.012222, 0.013703,
    ]),
    2024,
    {
      note: words('', {
        'mining utilities':
          'Mining and utilities together are 3.2% of GDP. What the ground earns is 0.0% of GDP (World Bank, mean of 2019 to 2021); utilities of this size would usually add 2.6%. The branch is too small for both, so each was cut to 98%.',
        'mfg_food mfg_light mfg_process mfg_metal mfg_elec_veh':
          'The branch, manufacturing, is 3.8% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        'wholesale retail hotels food_service':
          'The branch, trade, hotels and restaurants, is 13.6% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        'transport logistics info_comms':
          'The branch, transport and communication, is 8.8% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        legal_account:
          'The branch, all other services, is 43.3% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere. Nobody counted the workers, so it counts as 1.06% of GDP, the middle of 33 countries',
        prof_other:
          'The branch, all other services, is 43.3% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere. Nobody counted the workers, so it counts as 3.91% of GDP, the middle of 33 countries',
        rest: 'The branch, all other services, is 43.3% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
      }),
    },
  ),
  GRL: listUndataAccounts.of(
    row(columns)([
      0.0057431, 0.0051133, 0.0080554, 0.0086355, 0.0056685, 0.044054, 0.050446, 0.0433, 0.03211,
      0.0046364, 0.013457, 0.010782, 0.001844, 0.0052004, 0.019229, 0.014794, 0.033386, 0.0075286,
      0.0061105, 0.0068507,
    ]),
    2019,
    {
      at: words(
        'UNdata, National Accounts Official Country Data, Table 2.4, series 100, ISIC rev. 4 ',
        {
          'wholesale retail': 'G',
          'transport logistics': 'H',
          'hotels food_service': 'I',
          'banking insurance': 'K',
          'legal_account prof_other admin_support': 'M+N',
          'health social_care': 'Q',
          'arts_sport personal_household': 'R+S+T',
          rest: 'C',
        },
        ' over B.1*g, 2019',
      ),
      note: words('The country reports ', {
        'wholesale retail':
          'trade as 9.4% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        'transport logistics':
          'transport and storage as 7.5% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        'hotels food_service':
          'hotels and restaurants as 1.8% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        'banking insurance':
          'finance and insurance as 1.3% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        legal_account:
          'professional services, support services as 3.9% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere. Nobody counted the workers, so it counts as 1.06% of GDP, the middle of 33 countries',
        prof_other:
          'professional services, support services as 3.9% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere. Nobody counted the workers, so it counts as 3.91% of GDP, the middle of 33 countries',
        admin_support:
          'professional services, support services as 3.9% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        'health social_care':
          'health and social work as 4.1% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        'arts_sport personal_household':
          'other services as 1.3% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        rest: 'manufacturing as 3.3% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
      }),
    },
  ),
  KIR: listUndataAccounts.of(
    row(columns)([
      0.0081565, 0.007262, 0.011441, 0.012264, 0.0080505, 0.063609, 0.072839, 0.026819, 0.019888,
      0.0080264, 0.023297, 0.043856, 0.0075007, 0.0013882, 0.0051329, 0.0039491, 0.036112,
      0.0081435, 0.012837, 0.014392,
    ]),
    2023,
    {
      at: words(
        'UNdata, National Accounts Official Country Data, Table 2.4, series 300, ISIC rev. 4 ',
        {
          'wholesale retail': 'G',
          'transport logistics': 'H',
          'hotels food_service': 'I',
          'banking insurance': 'K',
          'legal_account prof_other admin_support': 'M+N',
          'health social_care': 'Q',
          'arts_sport personal_household': 'R+S+T',
          rest: 'C',
        },
        ' over B.1*g, 2023',
      ),
      note: words('The country reports ', {
        'wholesale retail':
          'trade as 13.6% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        'transport logistics':
          'transport and storage as 4.7% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        'hotels food_service':
          'hotels and restaurants as 3.1% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        'banking insurance':
          'finance and insurance as 5.1% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        legal_account:
          'professional services, support services as 1.0% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere. Nobody counted the workers, so it counts as 1.06% of GDP, the middle of 33 countries',
        prof_other:
          'professional services, support services as 1.0% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere. Nobody counted the workers, so it counts as 3.91% of GDP, the middle of 33 countries',
        admin_support:
          'professional services, support services as 1.0% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        'health social_care':
          'health and social work as 4.4% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        'arts_sport personal_household':
          'other services as 2.7% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        rest: 'manufacturing as 4.7% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
      }),
    },
  ),
  KNA: listUnAmaBranches.of(
    row(columns12)([
      0.002054, 0.0067394, 0.0060003, 0.0094528, 0.010133, 0.0066518, 0.0087728, 0.060444, 0.069216,
      0.03044, 0.022573, 0.0061685, 0.017904, 0.054915, 0.038087, 0.0065141, 0.090788, 0.011043,
      0.040831, 0.031413, 0.056735, 0.047612, 0.043003, 0.0096972, 0.01128, 0.012647,
    ]),
    2024,
    {
      note: words('', {
        'mining utilities':
          'Mining and utilities together are 1.1% of GDP. What the ground earns is 0.0% of GDP (World Bank, mean of 2019 to 2021); utilities of this size would usually add 2.6%. The branch is too small for both, so each was cut to 33%.',
        'mfg_food mfg_light mfg_process mfg_metal mfg_elec_veh':
          'The branch, manufacturing, is 3.9% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        'wholesale retail hotels food_service':
          'The branch, trade, hotels and restaurants, is 15.4% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        'transport logistics info_comms':
          'The branch, transport and communication, is 10.8% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        legal_account:
          'The branch, all other services, is 40.0% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere. Nobody counted the workers, so it counts as 1.06% of GDP, the middle of 33 countries',
        prof_other:
          'The branch, all other services, is 40.0% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere. Nobody counted the workers, so it counts as 3.91% of GDP, the middle of 33 countries',
        rest: 'The branch, all other services, is 40.0% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
      }),
    },
  ),
  LIE: listUndataAccounts.of(
    row(columns6)([
      0.059086, 0.052606, 0.082875, 0.088842, 0.058318, 0.030969, 0.035463, 0.0079269, 0.0058783,
      0.0021876, 0.0063495, 0.083353, 0.014256, 0.03159, 0.11681, 0.01984, 0.0044741, 0.0092722,
      0.010395,
    ]),
    2023,
    {
      note: words('The country reports ', {
        'wholesale retail':
          'trade as 6.6% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        'transport logistics':
          'transport and storage as 1.4% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        'hotels food_service':
          'hotels and restaurants as 0.9% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        'banking insurance':
          'finance and insurance as 9.8% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        legal_account:
          'professional services as 14.8% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere. Nobody counted the workers, so it counts as 1.06% of GDP, the middle of 33 countries',
        prof_other:
          'professional services as 14.8% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere. Nobody counted the workers, so it counts as 3.91% of GDP, the middle of 33 countries',
        'health social_care':
          'health and social work as 2.4% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        'arts_sport personal_household':
          'other services as 2.0% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        rest: 'manufacturing as 34.2% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
      }),
    },
  ),
  MCO: listUndataAccountsIndustryAccounts
    .of(
      row(columns28)([
        0, 0.0012803688999158053, 0.003924883358461248, 0.0034944425094393943, 0.005505144791844095,
        0.0059015377072350475, 0.003873863519075494, 0.005468702049425698, 0.05389231770348952,
        0.0617126137164203, 0.015032102056744039, 0.01114738788720879, 0.018830562091158024,
        0.054656158888307854, 0.14353707989656456, 0.024549030520887017, 0.024729533887601685,
        0.09143942701321277, 0.07034988974718376, 0.03522670838210677, 0.02956235634429064,
        0.02670004045013844, 0.006020974819736995, 0.026986313408765686, 0.030255338418211767,
      ]),
      2024,
      {
        at: words(
          'UNdata, National Accounts Official Country Data, Table 2.4, series 100, 2024, ISIC Rev. 4 ',
          {
            agri: 'A absent',
            'wholesale retail': 'G',
            'transport logistics': 'H',
            'hotels food_service': 'I',
            'banking insurance': 'K',
            'legal_account prof_other admin_support': 'M+N',
            'public_admin education health social_care': 'O+P+Q',
            'arts_sport personal_household': 'R+S+T',
            rest: 'B+C+D+E',
          },
          ' over B.1*g.',
        ),
        note: words('', {
          agri: 'The account gives no separate figure for agriculture. No amount is left to assign separately. Zero here is an estimate.',
          'wholesale retail':
            'The published total is 11.560% of GDP. Local job counts are unavailable. The split uses median shares of GDP from detailed accounts.',
          'transport logistics':
            'The published total is 2.618% of GDP. Local job counts are unavailable. The split uses median shares of GDP from detailed accounts.',
          'hotels food_service':
            'The published total is 7.349% of GDP. Local job counts are unavailable. The split uses median shares of GDP from detailed accounts.',
          'banking insurance':
            'The published total is 16.809% of GDP. Local job counts are unavailable. The split uses median shares of GDP from detailed accounts.',
          'legal_account prof_other admin_support':
            'The account gives no separate total for professional services. The published total is 18.652% of GDP. Local job counts are unavailable. The split uses median shares of GDP from detailed accounts.',
          'public_admin education health social_care':
            'The account does not separate public administration, education and health. The published total is 9.751% of GDP. Local job counts are unavailable. The split uses median shares of GDP from detailed accounts.',
          'arts_sport personal_household':
            'Only the combined amount for arts and other services is usable. The published total is 5.724% of GDP. Local job counts are unavailable. The split uses median shares of GDP from detailed accounts.',
          rest: 'Only the combined figure for mining, manufacturing and utilities is published. The published total is 2.945% of GDP. Local job counts are unavailable. The split uses median shares of GDP from detailed accounts.',
        }),
      },
    )
    .between(
      {
        agri: { low: 0, high: 0.908237746553543 },
        mining: { low: 0, high: 0.029448942835396785 },
        mfg_food: { low: 0, high: 0.029448942835396785 },
        mfg_light: { low: 0, high: 0.029448942835396785 },
        mfg_process: { low: 0, high: 0.029448942835396785 },
        mfg_metal: { low: 0, high: 0.029448942835396785 },
        mfg_elec_veh: { low: 0, high: 0.029448942835396785 },
        utilities: { low: 0, high: 0.029448942835396785 },
        wholesale: { low: 0, high: 0.11560493141990981 },
        retail: { low: 0, high: 0.11560493141990981 },
        transport: { low: 0, high: 0.02617948994395283 },
        logistics: { low: 0, high: 0.02617948994395283 },
        hotels: { low: 0, high: 0.07348672097946587 },
        food_service: { low: 0, high: 0.07348672097946587 },
        banking: { low: 0, high: 0.16808611041745158 },
        insurance: { low: 0, high: 0.16808611041745158 },
        legal_account: { low: 0, high: 0.1865188506479982 },
        prof_other: { low: 0, high: 0.1865188506479982 },
        admin_support: { low: 0, high: 0.1865188506479982 },
        public_admin: { low: 0, high: 0.09751007999627284 },
        education: { low: 0, high: 0.09751007999627284 },
        health: { low: 0, high: 0.09751007999627284 },
        social_care: { low: 0, high: 0.09751007999627284 },
        arts_sport: { low: 0, high: 0.05724165182697745 },
        personal_household: { low: 0, high: 0.05724165182697745 },
      },
      'Allocation limits given the published total and separately reported parts. Missing lines allow reclassification within the enclosing account. These are not confidence intervals.',
    ),
  MHL: joined(
    listUndataAccountsIndustryAccounts
      .of(
        row(columns17)([
          0, 0.00014409952132864005, 0.00022701438847733552, 0.00024336035187825126,
          0.00015974561815893608, 0.05996335320707196, 0.06866461513065893, 0.046018834084667226,
          0.034126284648842015, 0.004479206525410907, 0.01300100455638329, 0.04844305562202896,
          0.008285176567944655, 0.0010531443157765121, 0.0038940852356746758, 0.039561548897367814,
          0.008921300706853813,
        ]),
        2025,
        {
          at: words(
            '',
            {
              mining:
                'UNdata, National Accounts Official Country Data, Table 2.4, series 200, 2025, ISIC Rev. 4 B+C+D+E less reported components',
              'wholesale retail':
                'UNdata, National Accounts Official Country Data, Table 2.4, series 200, 2025, ISIC Rev. 4 G',
              'transport logistics':
                'UNdata, National Accounts Official Country Data, Table 2.4, series 200, 2025, ISIC Rev. 4 H',
              'hotels food_service':
                'UNdata, National Accounts Official Country Data, Table 2.4, series 200, 2025, ISIC Rev. 4 I',
              'banking insurance':
                'UNdata, National Accounts Official Country Data, Table 2.4, series 200, 2025, ISIC Rev. 4 K',
              'legal_account prof_other':
                'UNdata, National Accounts Official Country Data, Table 2.4, series 200, 2025, ISIC Rev. 4 M',
              'health social_care':
                'UNdata, National Accounts Official Country Data, Table 2.4, series 200, 2025, ISIC Rev. 4 Q',
              rest: 'NV.MNF.FBTO.ZS.UN, mean of 2019, 2020, 2021 from UNIDO applied within manufacturing. UNdata, National Accounts Official Country Data, Table 2.4, series 200, 2025, ISIC Rev. 4 C',
            },
            ' over B.1*g.',
          ),
          note: words(
            '',
            {
              mining:
                'Mining has no separate line. No amount is left to assign separately. Zero here is an estimate.',
              'wholesale retail':
                'The published total is 12.863% of GDP. Local job counts are unavailable. The split uses median shares of GDP from detailed accounts.',
              'transport logistics':
                'The published total is 8.015% of GDP. Local job counts are unavailable. The split uses median shares of GDP from detailed accounts.',
              'hotels food_service':
                'The published total is 1.748% of GDP. Local job counts are unavailable. The split uses median shares of GDP from detailed accounts.',
              'banking insurance':
                'The published total is 5.673% of GDP. Local job counts are unavailable. The split uses median shares of GDP from detailed accounts.',
              'legal_account prof_other':
                'The published total is 0.495% of GDP. Local job counts are unavailable. The split uses median shares of GDP from detailed accounts.',
              'health social_care':
                'The published total is 4.848% of GDP. Local job counts are unavailable. The split uses median shares of GDP from detailed accounts.',
              rest: 'The published total is 4.090% of GDP. Local job counts are unavailable. The split uses median shares of GDP from detailed accounts. UNIDO puts food, drink and tobacco at 98.107% of manufacturing. The other four industries divide the rest.',
            },
            ' The sum of industries is before the account deducts indirectly measured banking services.',
          ),
        },
      )
      .between(
        {
          mining: { low: 0, high: 0.07321899736147758 },
          mfg_light: { low: 0, high: 0.040897097625329816 },
          mfg_process: { low: 0, high: 0.040897097625329816 },
          mfg_metal: { low: 0, high: 0.040897097625329816 },
          mfg_elec_veh: { low: 0, high: 0.040897097625329816 },
          wholesale: { low: 0, high: 0.12862796833773088 },
          retail: { low: 0, high: 0.12862796833773088 },
          transport: { low: 0, high: 0.08014511873350924 },
          logistics: { low: 0, high: 0.08014511873350924 },
          hotels: { low: 0, high: 0.017480211081794195 },
          food_service: { low: 0, high: 0.017480211081794195 },
          banking: { low: 0, high: 0.05672823218997362 },
          insurance: { low: 0, high: 0.05672823218997362 },
          legal_account: { low: 0, high: 0.004947229551451188 },
          prof_other: { low: 0, high: 0.004947229551451188 },
          health: { low: 0, high: 0.04848284960422163 },
          social_care: { low: 0, high: 0.04848284960422163 },
        },
        'Allocation limits given the published total and separately reported parts. Missing lines allow reclassification within the enclosing account. These are not confidence intervals.',
      ),
    listWbWdiUnidoFoodIndustryAccounts
      .of({ mfg_food: 0.04012287774548665 }, 2025, {
        at: 'NV.MNF.FBTO.ZS.UN, mean of 2019, 2020, 2021 from UNIDO applied within manufacturing. UNdata, National Accounts Official Country Data, Table 2.4, series 200, 2025, ISIC Rev. 4 C over B.1*g.',
        note: 'The published total is 4.090% of GDP. Local job counts are unavailable. The split uses median shares of GDP from detailed accounts. UNIDO puts food, drink and tobacco at 98.107% of manufacturing. The other four industries divide the rest. The sum of industries is before the account deducts indirectly measured banking services.',
      })
      .between(
        { mfg_food: { low: 0, high: 0.040897097625329816 } },
        'Allocation limits given the published total and separately reported parts. Missing lines allow reclassification within the enclosing account. These are not confidence intervals.',
      ),
  ),
  MSR: listUndataAccounts.of(
    row(columns6)([
      0.0064762, 0.005766, 0.0090837, 0.0097378, 0.006392, 0.05286, 0.06053, 0.028982, 0.021492,
      0.0053818, 0.015621, 0.040729, 0.0069659, 0.0013206, 0.0048832, 0.035095, 0.0079141,
      0.0081957, 0.0091885,
    ]),
    2023,
    {
      note: words('The country reports ', {
        'wholesale retail':
          'trade as 11.3% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        'transport logistics':
          'transport and storage as 5.0% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        'hotels food_service':
          'hotels and restaurants as 2.1% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        'banking insurance':
          'finance and insurance as 4.8% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        legal_account:
          'professional services as 0.6% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere. Nobody counted the workers, so it counts as 1.06% of GDP, the middle of 33 countries',
        prof_other:
          'professional services as 0.6% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere. Nobody counted the workers, so it counts as 3.91% of GDP, the middle of 33 countries',
        'health social_care':
          'health and social work as 4.3% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        'arts_sport personal_household':
          'other services as 1.7% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        rest: 'manufacturing as 3.7% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
      }),
    },
  ),
  NRU: listUnAmaBranches.of(
    row(columns12)([
      0.0061484, 0.033538, 0.02986, 0.047041, 0.050428, 0.033102, 0.13159, 0.086981, 0.099602,
      0.054027, 0.040065, 0.0088767, 0.025765, 0.097466, 0.018088, 0.0030936, 0.043115, 0.0052442,
      0.019391, 0.014919, 0.026943, 0.022611, 0.020422, 0.0046052, 0.0053572, 0.0060061,
    ]),
    2024,
    {
      note: words('', {
        'mining utilities':
          'Mining and utilities together are 13.8% of GDP. What the ground earns is 0.0% of GDP (World Bank, mean of 2019 to 2021); utilities of this size would usually add 2.6%.',
        'mfg_food mfg_light mfg_process mfg_metal mfg_elec_veh':
          'The branch, manufacturing, is 19.4% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        'wholesale retail hotels food_service':
          'The branch, trade, hotels and restaurants, is 22.1% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        'transport logistics info_comms':
          'The branch, transport and communication, is 19.2% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        legal_account:
          'The branch, all other services, is 19.0% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere. Nobody counted the workers, so it counts as 1.06% of GDP, the middle of 33 countries',
        prof_other:
          'The branch, all other services, is 19.0% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere. Nobody counted the workers, so it counts as 3.91% of GDP, the middle of 33 countries',
        rest: 'The branch, all other services, is 19.0% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
      }),
    },
  ),
  PLW: listUndataAccounts.of(
    row(columns6)([
      0.0020168, 0.0017956, 0.0028288, 0.0030325, 0.0019906, 0.064346, 0.073683, 0.034471, 0.025562,
      0.018897, 0.054849, 0.026312, 0.0045002, 0.0037003, 0.013682, 0.029465, 0.0066446, 0.018841,
      0.021124,
    ]),
    2025,
    {
      note: words('The country reports ', {
        'wholesale retail':
          'trade as 13.8% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        'transport logistics':
          'transport and storage as 6.0% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        'hotels food_service':
          'hotels and restaurants as 7.4% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        'banking insurance':
          'finance and insurance as 3.1% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        legal_account:
          'professional services as 1.7% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere. Nobody counted the workers, so it counts as 1.06% of GDP, the middle of 33 countries',
        prof_other:
          'professional services as 1.7% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere. Nobody counted the workers, so it counts as 3.91% of GDP, the middle of 33 countries',
        'health social_care':
          'health and social work as 3.6% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        'arts_sport personal_household':
          'other services as 4.0% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        rest: 'manufacturing as 1.2% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
      }),
    },
  ),
  PRK: listUnAmaBranches.of(
    row(columns12)([
      0.0061484, 0.03543, 0.031545, 0.049695, 0.053274, 0.03497, 0.16571, 0.00082364, 0.00094316,
      0.0032763, 0.0024296, 0.000084055, 0.00024397, 0.0059106, 0.027076, 0.0046308, 0.06454,
      0.00785, 0.029027, 0.022332, 0.040332, 0.033847, 0.03057, 0.0068936, 0.0080193, 0.0089907,
    ]),
    2024,
    {
      note: words('', {
        'mining utilities':
          'Mining and utilities together are 17.2% of GDP. No figure for what the ground earns, so split by workers.',
        'mfg_food mfg_light mfg_process mfg_metal mfg_elec_veh':
          'The branch, manufacturing, is 20.5% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        'wholesale retail hotels food_service':
          'The branch, trade, hotels and restaurants, is 0.2% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        'transport logistics info_comms':
          'The branch, transport and communication, is 1.2% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        legal_account:
          'The branch, all other services, is 28.4% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere. Nobody counted the workers, so it counts as 1.06% of GDP, the middle of 33 countries',
        prof_other:
          'The branch, all other services, is 28.4% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere. Nobody counted the workers, so it counts as 3.91% of GDP, the middle of 33 countries',
        rest: 'The branch, all other services, is 28.4% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
      }),
    },
  ),
  SMR: listUndataAccountsIndustryAccounts
    .of(
      row(columns29)([
        0, 0.05671097515828919, 0.050491498535279046, 0.07954430769516027, 0.08527182281460866,
        0.05597378513766148, 0.0033280144799862467, 0.06380543704064433, 0.0730642224511658,
        0.011494385822820067, 0.008523916136846827, 0.004421422897749104, 0.012833286188798856,
        0.03106842496603581, 0.00531360755894377, 0.014983811432054829, 0.055403839718468566,
        0.008347742050166822, 0.0018824520052535538,
      ]),
      2024,
      {
        at: words(
          'UNdata, National Accounts Official Country Data, Table 2.4, series 100, 2024, ISIC Rev. 4 ',
          {
            mining: 'B+C+D+E less reported components',
            utilities: 'E',
            'wholesale retail': 'G',
            'transport logistics': 'H',
            'hotels food_service': 'I',
            'banking insurance': 'K',
            'legal_account prof_other': 'M',
            'health social_care': 'Q',
            rest: 'C',
          },
          ' over B.1*g.',
        ),
        note: words('', {
          mining:
            'Mining has no separate line. No amount is left to assign separately. Zero here is an estimate.',
          utilities:
            'Only water and waste are reported. Manufacturing and water exhaust the total. The estimate allows no extra amount for electricity or gas.',
          'wholesale retail':
            'The published total is 13.687% of GDP. Local job counts are unavailable. The split uses median shares of GDP from detailed accounts.',
          'transport logistics':
            'The published total is 2.002% of GDP. Local job counts are unavailable. The split uses median shares of GDP from detailed accounts.',
          'hotels food_service':
            'The published total is 1.725% of GDP. Local job counts are unavailable. The split uses median shares of GDP from detailed accounts.',
          'banking insurance':
            'The published total is 3.638% of GDP. Local job counts are unavailable. The split uses median shares of GDP from detailed accounts.',
          'legal_account prof_other':
            'The published total is 7.039% of GDP. Local job counts are unavailable. The split uses median shares of GDP from detailed accounts.',
          'health social_care':
            'The published total is 1.023% of GDP. Local job counts are unavailable. The split uses median shares of GDP from detailed accounts.',
          rest: 'The published total is 32.799% of GDP. Local job counts are unavailable. The split uses median shares of GDP from detailed accounts.',
        }),
      },
    )
    .between(
      {
        mining: { low: 0, high: 0.3313204038209846 },
        mfg_food: { low: 0, high: 0.3279923893409986 },
        mfg_light: { low: 0, high: 0.3279923893409986 },
        mfg_process: { low: 0, high: 0.3279923893409986 },
        mfg_metal: { low: 0, high: 0.3279923893409986 },
        mfg_elec_veh: { low: 0, high: 0.3279923893409986 },
        utilities: { low: 0.0033280144799862467, high: 0.3313204038209846 },
        wholesale: { low: 0, high: 0.13686965949181013 },
        retail: { low: 0, high: 0.13686965949181013 },
        transport: { low: 0, high: 0.020018301959666893 },
        logistics: { low: 0, high: 0.020018301959666893 },
        hotels: { low: 0, high: 0.01725470908654796 },
        food_service: { low: 0, high: 0.01725470908654796 },
        banking: { low: 0, high: 0.03638203252497958 },
        insurance: { low: 0, high: 0.03638203252497958 },
        legal_account: { low: 0, high: 0.0703876511505234 },
        prof_other: { low: 0, high: 0.0703876511505234 },
        health: { low: 0, high: 0.010230194055420376 },
        social_care: { low: 0, high: 0.010230194055420376 },
      },
      'Allocation limits given the published total and separately reported parts. Missing lines allow reclassification within the enclosing account. These are not confidence intervals.',
    ),
  SSD: listUnAmaBranches.of(
    row(columns12)([
      0.36932, 0.0069198, 0.0061609, 0.0097059, 0.010405, 0.0068299, 0.026261, 0.030995, 0.035492,
      0.026181, 0.019415, 0.0031631, 0.009181, 0.04723, 0.02635, 0.0045067, 0.06281, 0.0076397,
      0.028248, 0.021733, 0.039252, 0.03294, 0.029751, 0.0067089, 0.0078043, 0.0087498,
    ]),
    2024,
    {
      note: words('', {
        'mining utilities':
          'Mining and utilities together are 39.6% of GDP. What the ground earns is 16.7% of GDP (World Bank, mean of 2013 to 2015); utilities of this size would usually add 2.6%.',
        'mfg_food mfg_light mfg_process mfg_metal mfg_elec_veh':
          'The branch, manufacturing, is 4.0% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        'wholesale retail hotels food_service':
          'The branch, trade, hotels and restaurants, is 7.9% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        'transport logistics info_comms':
          'The branch, transport and communication, is 9.3% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        legal_account:
          'The branch, all other services, is 27.6% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere. Nobody counted the workers, so it counts as 1.06% of GDP, the middle of 33 countries',
        prof_other:
          'The branch, all other services, is 27.6% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere. Nobody counted the workers, so it counts as 3.91% of GDP, the middle of 33 countries',
        rest: 'The branch, all other services, is 27.6% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
      }),
    },
  ),
  SXM: listUndataAccountsIndustryAccounts
    .of(
      row(columns30)([
        0.00220767049980467, 0.0004966753741812373, 0.0015225244152756604, 0.00135554959281248,
        0.002135532852751153, 0.002289299942523124, 0.0015027330115487717, 0.06130530864566277,
        0.07020130126952658, 0.059735455317820284, 0.04429814862439837, 0.030399847916714542,
        0.08823628895796626, 0.04434243355280096, 0.007583850496628148, 0.011556978210356584,
        0.042732850136290135, 0.03828945313441494, 0.008634437599985612,
      ]),
      2022,
      {
        at: words(
          'UNdata, National Accounts Official Country Data, Table 2.4, series 1200, 2022, ISIC Rev. 4 ',
          {
            'wholesale retail': 'G',
            'transport logistics': 'H',
            'hotels food_service': 'I',
            'banking insurance': 'K',
            'legal_account prof_other': 'M',
            'health social_care': 'Q',
            rest: 'A',
          },
          ' over B.1*g.',
        ),
        note: words(
          '',
          {
            'wholesale retail': 'The published total is 13.151%',
            'transport logistics': 'The published total is 10.403%',
            'hotels food_service': 'The published total is 11.864%',
            'banking insurance': 'The published total is 5.193%',
            'legal_account prof_other': 'The published total is 5.429%',
            'health social_care': 'The published total is 4.692%',
            rest: 'Agriculture includes mining and manufacturing. The published total is 1.151%',
          },
          ' of GDP. Local job counts are unavailable. The split uses median shares of GDP from detailed accounts.',
        ),
      },
    )
    .between(
      {
        agri: { low: 0, high: 0.011509985688897098 },
        mining: { low: 0, high: 0.011509985688897098 },
        mfg_food: { low: 0, high: 0.011509985688897098 },
        mfg_light: { low: 0, high: 0.011509985688897098 },
        mfg_process: { low: 0, high: 0.011509985688897098 },
        mfg_metal: { low: 0, high: 0.011509985688897098 },
        mfg_elec_veh: { low: 0, high: 0.011509985688897098 },
        wholesale: { low: 0, high: 0.13150660991518934 },
        retail: { low: 0, high: 0.13150660991518934 },
        transport: { low: 0, high: 0.10403360394221865 },
        logistics: { low: 0, high: 0.10403360394221865 },
        hotels: { low: 0, high: 0.11863613687468079 },
        food_service: { low: 0, high: 0.11863613687468079 },
        banking: { low: 0, high: 0.05192628404942911 },
        insurance: { low: 0, high: 0.05192628404942911 },
        legal_account: { low: 0, high: 0.05428982834664672 },
        prof_other: { low: 0, high: 0.05428982834664672 },
        health: { low: 0, high: 0.04692389073440056 },
        social_care: { low: 0, high: 0.04692389073440056 },
      },
      'Allocation limits given the published total and separately reported parts. Missing lines allow reclassification within the enclosing account. These are not confidence intervals.',
    ),
  SYC: listUndataAccountsIndustryAccounts
    .of(
      row(columns25)([
        0, 0.009671086629613555, 0.008610461291324062, 0.013564920872288841, 0.01454165059238272,
        0.009545371483081901, 0.02392558711272559, 0.027397420974726316, 0.03258456951726511,
        0.02416380850632346, 0.030879253208884447, 0.08962777433656988, 0.046165070243794,
        0.007895574573695342, 0.003553177078734221, 0.013138156086266931, 0.03621367149474044,
        0.008166339845336414,
      ]),
      2025,
      {
        note: words('', {
          mining:
            'Mining has no separate line. No amount is left to assign separately. Zero here is an estimate.',
          'wholesale retail':
            'The published total is 5.132% of GDP. Local job counts are unavailable. The split uses median shares of GDP from detailed accounts.',
          'transport logistics':
            'The published total is 5.675% of GDP. Local job counts are unavailable. The split uses median shares of GDP from detailed accounts.',
          'hotels food_service':
            'The published total is 12.051% of GDP. Local job counts are unavailable. The split uses median shares of GDP from detailed accounts.',
          'banking insurance':
            'The published total is 5.406% of GDP. Local job counts are unavailable. The split uses median shares of GDP from detailed accounts.',
          'legal_account prof_other':
            'The published total is 1.669% of GDP. Local job counts are unavailable. The split uses median shares of GDP from detailed accounts.',
          'health social_care':
            'The published total is 4.438% of GDP. Local job counts are unavailable. The split uses median shares of GDP from detailed accounts.',
          rest: 'The published total is 5.593% of GDP. Local job counts are unavailable. The split uses median shares of GDP from detailed accounts.',
        }),
      },
    )
    .between(
      {
        mining: { low: 0, high: 0.08048308211216142 },
        mfg_food: { low: 0, high: 0.05593349086869107 },
        mfg_light: { low: 0, high: 0.05593349086869107 },
        mfg_process: { low: 0, high: 0.05593349086869107 },
        mfg_metal: { low: 0, high: 0.05593349086869107 },
        mfg_elec_veh: { low: 0, high: 0.05593349086869107 },
        wholesale: { low: 0, high: 0.0513230080874519 },
        retail: { low: 0, high: 0.0513230080874519 },
        transport: { low: 0, high: 0.05674837802358858 },
        logistics: { low: 0, high: 0.05674837802358858 },
        hotels: { low: 0, high: 0.12050702754545431 },
        food_service: { low: 0, high: 0.12050702754545431 },
        banking: { low: 0, high: 0.054060644817489345 },
        insurance: { low: 0, high: 0.054060644817489345 },
        legal_account: { low: 0, high: 0.01669133316500115 },
        prof_other: { low: 0, high: 0.01669133316500115 },
        health: { low: 0, high: 0.04438001134007686 },
        social_care: { low: 0, high: 0.04438001134007686 },
      },
      'Allocation limits given the published total and separately reported parts. Missing lines allow reclassification within the enclosing account. These are not confidence intervals.',
    ),
  SYR: listUnAmaBranches.of(
    row(columns12)([
      0.10147, 0.004494, 0.0040011, 0.0063033, 0.0067572, 0.0044355, 0.026261, 0.06866, 0.078623,
      0.013158, 0.0097574, 0.007007, 0.020338, 0.023737, 0.020166, 0.003449, 0.048069, 0.0058467,
      0.021618, 0.016633, 0.030039, 0.025209, 0.022769, 0.0051344, 0.0059727, 0.0066962,
    ]),
    2024,
    {
      note: words('', {
        'mining utilities':
          'Mining and utilities together are 12.8% of GDP. What the ground earns is 4.5% of GDP (World Bank, mean of 2018 to 2020); utilities of this size would usually add 2.6%.',
        'mfg_food mfg_light mfg_process mfg_metal mfg_elec_veh':
          'The branch, manufacturing, is 2.6% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        'wholesale retail hotels food_service':
          'The branch, trade, hotels and restaurants, is 17.5% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        'transport logistics info_comms':
          'The branch, transport and communication, is 4.7% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        legal_account:
          'The branch, all other services, is 21.2% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere. Nobody counted the workers, so it counts as 1.06% of GDP, the middle of 33 countries',
        prof_other:
          'The branch, all other services, is 21.2% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere. Nobody counted the workers, so it counts as 3.91% of GDP, the middle of 33 countries',
        rest: 'The branch, all other services, is 21.2% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
      }),
    },
  ),
  TCA: listUnAmaBranches.of(
    row(columns12)([
      0.0061484, 0.0010332, 0.00091985, 0.0014491, 0.0015535, 0.0010197, 0.036938, 0.12122, 0.13881,
      0.029175, 0.021636, 0.012371, 0.035907, 0.052633, 0.03171, 0.0054234, 0.075588, 0.0091938,
      0.033995, 0.026154, 0.047237, 0.039641, 0.035803, 0.0080737, 0.009392, 0.01053,
    ]),
    2024,
    {
      note: words('', {
        'mining utilities':
          'Mining and utilities together are 4.3% of GDP. What the ground earns is 0.0% of GDP (World Bank, mean of 2019 to 2021); utilities of this size would usually add 2.6%.',
        'mfg_food mfg_light mfg_process mfg_metal mfg_elec_veh':
          'The branch, manufacturing, is 0.6% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        'wholesale retail hotels food_service':
          'The branch, trade, hotels and restaurants, is 30.8% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        'transport logistics info_comms':
          'The branch, transport and communication, is 10.3% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        legal_account:
          'The branch, all other services, is 33.3% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere. Nobody counted the workers, so it counts as 1.06% of GDP, the middle of 33 countries',
        prof_other:
          'The branch, all other services, is 33.3% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere. Nobody counted the workers, so it counts as 3.91% of GDP, the middle of 33 countries',
        rest: 'The branch, all other services, is 33.3% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
      }),
    },
  ),
  TUV: listUndataAccounts.of(
    row(columns)([
      0.0017058, 0.0015187, 0.0023926, 0.0025648, 0.0016836, 0.057204, 0.065505, 0.018115, 0.013433,
      0.0045205, 0.013121, 0.067395, 0.011527, 0.0026525, 0.0098081, 0.0075459, 0.05018, 0.011316,
      0.018511, 0.020753,
    ]),
    2020,
    {
      at: words(
        'UNdata, National Accounts Official Country Data, Table 2.4, series 1000, ISIC rev. 4 ',
        {
          'wholesale retail': 'G',
          'transport logistics': 'H',
          'hotels food_service': 'I',
          'banking insurance': 'K',
          'legal_account prof_other admin_support': 'M+N',
          'health social_care': 'Q',
          'arts_sport personal_household': 'R+S+T',
          rest: 'C',
        },
        ' over B.1*g, 2020',
      ),
      note: words('The country reports ', {
        'wholesale retail':
          'trade as 12.3% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        'transport logistics':
          'transport and storage as 3.2% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        'hotels food_service':
          'hotels and restaurants as 1.8% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        'banking insurance':
          'finance and insurance as 7.9% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        legal_account:
          'professional services, support services as 2.0% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere. Nobody counted the workers, so it counts as 1.06% of GDP, the middle of 33 countries',
        prof_other:
          'professional services, support services as 2.0% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere. Nobody counted the workers, so it counts as 3.91% of GDP, the middle of 33 countries',
        admin_support:
          'professional services, support services as 2.0% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        'health social_care':
          'health and social work as 6.1% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        'arts_sport personal_household':
          'other services as 3.9% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        rest: 'manufacturing as 1.0% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
      }),
    },
  ),
  VGB: listUndataAccounts.of(
    row(columns6)([
      0.0024696, 0.0021987, 0.0034639, 0.0037133, 0.0024375, 0.03839, 0.043961, 0.021273, 0.015775,
      0.016878, 0.048989, 0.28194, 0.04822, 0.022338, 0.082596, 0.056025, 0.012634, 0.0063352,
      0.0071026,
    ]),
    2025,
    {
      at: words(
        'UNdata, National Accounts Official Country Data, Table 2.4, series 1100, ISIC rev. 4 ',
        {
          'wholesale retail': 'G',
          'transport logistics': 'H',
          'hotels food_service': 'I',
          'banking insurance': 'K',
          'legal_account prof_other': 'M',
          'health social_care': 'Q',
          'arts_sport personal_household': 'R+S+T',
          rest: 'C',
        },
        ' over B.1*g, 2025',
      ),
      note: words('The country reports ', {
        'wholesale retail':
          'trade as 8.2% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        'transport logistics':
          'transport and storage as 3.7% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        'hotels food_service':
          'hotels and restaurants as 6.6% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        'banking insurance':
          'finance and insurance as 33.0% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        legal_account:
          'professional services as 10.5% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere. Nobody counted the workers, so it counts as 1.06% of GDP, the middle of 33 countries',
        prof_other:
          'professional services as 10.5% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere. Nobody counted the workers, so it counts as 3.91% of GDP, the middle of 33 countries',
        'health social_care':
          'health and social work as 6.9% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        'arts_sport personal_household':
          'other services as 1.3% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        rest: 'manufacturing as 1.4% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
      }),
    },
  ),
  XKX: joined(
    listUnAmaBranches.of(
      row(columns5)([
        0.0061484, 0.047814, 0.064691, 0.074078, 0.018353, 0.01361, 0.0066019, 0.019162, 0.033109,
        0.021699, 0.0037111, 0.051723, 0.0062911, 0.023261, 0.017897, 0.032323, 0.027125, 0.024499,
        0.0055246, 0.0064266, 0.0072052,
      ]),
      2024,
      {
        at: words(
          'UNdata, National Accounts Estimates of Main Aggregates, value added by economic activity, US dollars: ISIC rev. 3 ',
          {
            'mining utilities': 'C-E less D,',
            'wholesale retail hotels food_service': 'G-H,',
            'transport logistics info_comms': 'I,',
            rest: 'J-P,',
          },
          ' over GDP, 2024',
        ),
        note: words('', {
          'mining utilities':
            'Mining and utilities together are 5.4% of GDP. What the ground earns is 0.6% of GDP (World Bank, mean of 2019 to 2021); utilities of this size would usually add 2.6%.',
          'wholesale retail hotels food_service':
            'The branch, trade, hotels and restaurants, is 16.5% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
          'transport logistics info_comms':
            'The branch, transport and communication, is 6.5% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
          legal_account:
            'The branch, all other services, is 22.8% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere. Nobody counted the workers, so it counts as 1.06% of GDP, the middle of 33 countries',
          prof_other:
            'The branch, all other services, is 22.8% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere. Nobody counted the workers, so it counts as 3.91% of GDP, the middle of 33 countries',
          rest: 'The branch, all other services, is 22.8% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        }),
      },
    ),
    listWbWdiUnidoFood.of({ mfg_food: 0.072262 }, 2024, {
      at: 'NV.MNF.FBTO.ZS.UN, mean of 2019, 2020, 2021, times all of manufacturing: UNdata, National Accounts Estimates of Main Aggregates, value added by economic activity, US dollars: ISIC rev. 3 D, over GDP, 2024',
      note: 'The branch, manufacturing, is 13.1% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere. Of what factories add, 55% is from food, drink and tobacco, as UNIDO says; shared by workers it would be 17%',
    }),
    listUnAmaBranchesFoodFactories.of(
      { mfg_light: 0.010883, mfg_process: 0.017144, mfg_metal: 0.018379, mfg_elec_veh: 0.012064 },
      2024,
      {
        note: 'The branch, manufacturing, is 13.1% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere. Of what factories add, 55% is from food, drink and tobacco, as UNIDO says; shared by workers it would be 17%',
      },
    ),
  ),
} satisfies ByCountry;
