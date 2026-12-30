/** What this kind of business adds to GDP. */
import { INDUSTRIES } from '../../kit/names';
import { noneKnown, words } from '../../kit/number';
import { measures, models } from '../../kit/series';
import { row } from '../../kit/table';
import * as method from '../../methods';
import * as note from '../../notes';
import * as from from '../../sources';
import type { ByCountry } from '../../kit/estimate';

const columns = [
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
  'info_comms',
  'banking',
  'insurance',
  'real_estate',
  'admin_support',
  'public_admin',
  'education',
  'health',
  'social_care',
  'arts_sport',
  'personal_household',
] as const;
const columns2 = [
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
  'admin_support',
  'public_admin',
  'education',
  'arts_sport',
  'personal_household',
] as const;
const columns3 = [
  'agri',
  'mining',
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
  'admin_support',
  'public_admin',
  'education',
  'health',
  'social_care',
  'arts_sport',
  'personal_household',
] as const;
const columns4 = [
  'agri',
  'mining',
  'mfg_food',
  'mfg_light',
  'mfg_process',
  'mfg_metal',
  'mfg_elec_veh',
  'utilities',
  'construction',
  'transport',
  'logistics',
  'info_comms',
  'real_estate',
  'admin_support',
  'public_admin',
  'education',
  'arts_sport',
  'personal_household',
] as const;
const columns5 = [
  'agri',
  'mining',
  'mfg_food',
  'mfg_light',
  'mfg_process',
  'mfg_metal',
  'mfg_elec_veh',
  'utilities',
  'construction',
  'hotels',
  'food_service',
  'info_comms',
  'real_estate',
  'admin_support',
  'public_admin',
  'education',
  'arts_sport',
  'personal_household',
] as const;
const columns6 = [
  'agri',
  'mining',
  'utilities',
  'construction',
  'transport',
  'logistics',
  'info_comms',
  'real_estate',
  'admin_support',
  'public_admin',
  'education',
  'health',
  'social_care',
  'arts_sport',
  'personal_household',
] as const;
const columns7 = [
  'agri',
  'mining',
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
  'admin_support',
  'public_admin',
  'education',
  'arts_sport',
  'personal_household',
] as const;
const columns8 = [
  'agri',
  'mining',
  'utilities',
  'construction',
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
  'arts_sport',
  'personal_household',
] as const;
const columns9 = [
  'agri',
  'mining',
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
] as const;
const columns10 = [
  'agri',
  'mining',
  'utilities',
  'construction',
  'wholesale',
  'retail',
  'transport',
  'logistics',
  'info_comms',
  'banking',
  'insurance',
  'real_estate',
  'admin_support',
  'public_admin',
  'education',
  'health',
  'social_care',
  'arts_sport',
  'personal_household',
] as const;
const columns11 = [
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
  'info_comms',
  'banking',
  'insurance',
  'real_estate',
  'admin_support',
  'public_admin',
  'education',
  'health',
  'social_care',
  'arts_sport',
  'personal_household',
] as const;
const listOecdSupplyUse = measures(
  'of GDP',
  from.oecdSupplyUse,
  'OECD DF_USEVA_T1600 (supply-and-use tables), B1G at basic prices, activities A01 A02 A03 B06 B07 B08 B09 B05 C14 C33 C21 C10 C24 C31 C29 C16 C18 C23 C15 C11 C26 C19 C28 C17 C27 C20 C32 C13 C25 C30 C12 C22 D E39 E38 E36 E37 F G47 G45 G46 H52 H50 H49 H53 H51 I55 I56 J61 J62 J59 J63 J58 J60 K65 K66 K64 L68B L68A M74 M70 M71 M72 M73 M69 M75 N77 N78 N80 N82 N79 N81 O P Q87 Q86 Q88 R91 R93 R92 R90 S95 S94 S96 T, over GDP from DF_TABLE1_OUTPUT',
  {
    error: noneKnown,
    note: {
      real_estate:
        'Includes imputed rent: the rent owners are taken to pay themselves for their own homes is counted as output of real estate (see CSO Ireland, National Accounts Explained: Imputed Rent, https://www.cso.ie/en/interactivezone/statisticsexplained/nationalaccountsexplained/imputedrent/)',
      rest: '',
    },
  },
);
const listEurostatNama = measures(
  'of GDP',
  from.eurostatNama,
  words('Eurostat nama_10_a64 (B1G, current prices) over nama_10_gdp (B1GQ): NACE ', {
    agri: 'A',
    mining: 'B',
    mfg_food: 'C10-C12',
    mfg_light: 'C13-C15 + C16 + C17 + C18 + C31_C32',
    mfg_process: 'C19 + C20 + C21 + C22_C23',
    mfg_metal: 'C24_C25 + C28 + C33',
    mfg_elec_veh: 'C26 + C27 + C29_C30',
    utilities: 'D + E',
    construction: 'F',
    wholesale: 'G46',
    retail: 'G45 + G47',
    transport: 'H49 + H50 + H51',
    logistics: 'H52 + H53',
    info_comms: 'J',
    banking: 'K64 + K66',
    insurance: 'K65',
    real_estate: 'L',
    admin_support: 'N',
    public_admin: 'O84 + U99',
    education: 'P85',
    health: 'Q86',
    social_care: 'Q87_Q88',
    arts_sport: 'R90-R92 + R93',
    personal_household: 'S + T',
  }),
  {
    error: noneKnown,
    note: {
      real_estate:
        'Includes imputed rent: the rent owners are taken to pay themselves for their own homes is counted as output of real estate (see CSO Ireland, National Accounts Explained: Imputed Rent, https://www.cso.ie/en/interactivezone/statisticsexplained/nationalaccountsexplained/imputedrent/)',
      rest: '',
    },
  },
);
const listOecdTiva2026 = models(
  'of GDP',
  from.oecdTiva2026,
  words(
    'OECD TiVA 2026 edition, DF_MAINLV, VALU, ACTIVITY ',
    {
      agri: 'A,',
      mining: 'B,',
      mfg_food: 'C10T12,',
      mfg_light: 'C13T15 + C16T18 + C31T33,',
      mfg_process: 'C19 + C20_21 + C22 + C23,',
      mfg_metal: 'C24_25 + C28,',
      mfg_elec_veh: 'C26_27 + C29_30,',
      utilities: 'D_E,',
      construction: 'F,',
      transport: 'H49 + H50 + H51,',
      logistics: 'H52 + H53,',
      info_comms: 'J,',
      real_estate: 'L,',
      admin_support: 'N,',
      public_admin: 'O,',
      education: 'P,',
      arts_sport: 'R,',
      personal_household: 'S + T,',
    },
    ' {year}, over World Bank NY.GDP.MKTP.CD of the same year',
  ),
  { error: noneKnown, note: note.sectorValueAdded21, method: method.tivaShare },
);

export const valueAdded = {
  USA: listOecdSupplyUse.of(
    row(INDUSTRIES)([
      0.0093868, 0.013025, 0.011768, 0.011722, 0.031343, 0.018116, 0.025602, 0.017039, 0.044328,
      0.044114, 0.059317, 0.021022, 0.013914, 0.0074357, 0.021107, 0.070168, 0.058526, 0.015829,
      0.12636, 0.01889, 0.060874, 0.039521, 0.075236, 0.047501, 0.060007, 0.014713, 0.010096,
      0.01583,
    ]),
    2024,
  ),
  ALB: listOecdSupplyUse.of(
    row(columns)([
      0.15305, 0.011665, 0.016132, 0.026319, 0.012968, 0.010926, 0.0033197, 0.02958, 0.12214,
      0.057592, 0.053208, 0.015294, 0.013149, 0.024276, 0.014064, 0.0016872, 0.050571, 0.037843,
      0.053335, 0.029099, 0.029867, 0.0010832, 0.0056238, 0.01221,
    ]),
    2024,
    {
      at: 'OECD DF_USEVA_T1600 (supply-and-use tables), B1G at basic prices, activities A03 A02 A01 B C23 C26 C17 C18 C29 C20 C22 C21 C33 C30 C27 C28 C24 C19 C25 C16 C31_32 C13T15 C10T12 D E36 E37T39 F G47 G45 G46 H52 H50 H51 H49 H53 I J58 J61 J59_60 J62_63 K66 K65 K64 L68B L68A M72 M73 M71 M74_75 M69_70 N79 N78 N77 N80T82 O P Q86 Q87_88 R93 R90T92 S94 S95 S96 T U, over GDP from DF_TABLE1_OUTPUT',
    },
  ),
  ARG: listOecdSupplyUse.of(
    row(columns2)([
      0.064866, 0.031047, 0.04958, 0.022292, 0.043809, 0.029865, 0.016224, 0.012867, 0.038231,
      0.060186, 0.10568, 0.019882, 0.011074, 0.0034838, 0.015224, 0.032381, 0.018507, 0.0058421,
      0.031133, 0.0033456, 0.064882, 0.047619, 0.0046896, 0.020444,
    ]),
    2022,
    {
      at: 'OECD DF_USEVA_T1600 (supply-and-use tables), B1G at basic prices, activities A03 A02 A01 B05 B09 B08 B07 B06 C33 C30 C29 C28 C27 C26 C25 C24 C23 C22 C21 C20 C19 C18 C17 C16 C15 C14 C13 C12 C11 C10 C31_32 D E36 E37T39 F G47 G46 G45 H53 H52 H51 H50 H49 I56 I55 J61 J58 J62_63 J59_60 K66 K65 K64 L68B L68A M N O P Q R S96 S95 S94 T, over GDP from DF_TABLE1_OUTPUT',
    },
  ),
  AUS: listOecdSupplyUse.of(
    row(columns3)([
      0.020332, 0.10909, 0.021723, 0.07049, 0.039605, 0.047152, 0.023442, 0.020452, 0.0046861,
      0.01943, 0.038493, 0.061574, 0.0082858, 0.1089, 0.037173, 0.051409, 0.046054, 0.041063,
      0.037858, 0.0073783, 0.0084166,
    ]),
    2023,
    {
      at: 'OECD DF_USEVA_T1600 (supply-and-use tables), B1G at basic prices, activities A03 A02 A01 B07 B05 B06 B08 B09 C D E36 E37T39 F42 F43 F41 G46 G45 G47 H49 H50 H53 H51 H52 I55 I56 J63 J62 J60 J58 J59 J61 K65 K64 K66 L68B L68A M N O P Q86 Q87_88 R S, over GDP from DF_TABLE1_OUTPUT',
    },
  ),
  AUT: listEurostatNama.of(
    row(columns)([
      0.012761, 0.0017627, 0.017252, 0.019468, 0.025893, 0.051868, 0.033703, 0.03174, 0.055643,
      0.04667, 0.053041, 0.02674, 0.021487, 0.036267, 0.032709, 0.0092826, 0.087804, 0.038327,
      0.046515, 0.050982, 0.058468, 0.020129, 0.01023, 0.014078,
    ]),
    2025,
  ),
  BEL: listEurostatNama.of(
    row(columns)([
      0.0085327, 0.00053522, 0.019665, 0.010171, 0.050357, 0.02308, 0.010731, 0.024705, 0.050257,
      0.048964, 0.051418, 0.020695, 0.029061, 0.039447, 0.038302, 0.0097863, 0.091815, 0.045797,
      0.068, 0.064375, 0.04571, 0.022537, 0.0064944, 0.011275,
    ]),
    2024,
  ),
  BGD: listOecdTiva2026.of(
    row(columns4)([
      0.10248, 0.010493, 0.035362, 0.13836, 0.042111, 0.010217, 0.0064774, 0.029642, 0.086826,
      0.038498, 0.0098737, 0.029912, 0.045018, 0.017597, 0.029451, 0.025245, 0.012739, 0.015908,
    ]),
    2022,
  ),
  BGR: listOecdSupplyUse.of(
    row(INDUSTRIES)([
      0.037668, 0.004193, 0.024054, 0.01568, 0.021185, 0.026405, 0.018168, 0.089976, 0.039611,
      0.081584, 0.055398, 0.021949, 0.016442, 0.0098487, 0.013812, 0.068199, 0.061052, 0.0095259,
      0.068546, 0.0073106, 0.028045, 0.020543, 0.054876, 0.035018, 0.037005, 0.0073547, 0.0064591,
      0.0094412,
    ]),
    2022,
    {
      at: 'OECD DF_USEVA_T1600 (supply-and-use tables), B1G at basic prices, activities A03 A02 A01 B05 B06 B08 B07 B09 C14 C13 C15 C12 C10 C31 C11 C32 C17 C26 C20 C30 C19 C27 C23 C22 C28 C21 C24 C18 C29 C25 C16 C33 D E37 E38 E39 E36 F43 F41 F42 G46 G45 G47 H53 H51 H49 H52 H50 I55 I56 J62 J63 J59 J60 J58 J61 K65 K66 K64 L68B L68A M74 M69 M70 M75 M73 M72 M71 N80 N82 N81 N79 N77 N78 O P Q87 Q88 Q86 R92 R90 R91 R93 S94 S95 S96, over GDP from DF_TABLE1_OUTPUT',
    },
  ),
  BRA: listOecdSupplyUse.of(
    row(columns5)([
      0.065588, 0.047144, 0.020701, 0.018493, 0.03661, 0.030327, 0.012913, 0.02452, 0.030527,
      0.0018214, 0.013394, 0.029353, 0.077614, 0.033259, 0.079886, 0.04894, 0.00254, 0.016382,
    ]),
    2021,
    {
      at: 'OECD DF_USEVA_T1600 (supply-and-use tables), B1G at basic prices, activities A B C17 C13 C16 C20 C33 C11 C23 C27 C25 C19 C12 C29 C22 C18 C15 C21 C26 C24 C30 C10 C28 C14 C31_32 D E F G H I55 I56 J61 J58 J59_60 J62_63 K L M N O P Q R S T, over GDP from DF_TABLE1_OUTPUT',
    },
  ),
  CAN: listOecdSupplyUse.of(
    row(INDUSTRIES)([
      0.018908, 0.085879, 0.015081, 0.016816, 0.024189, 0.023586, 0.013557, 0.022001, 0.070871,
      0.044102, 0.052454, 0.02634, 0.014657, 0.0047829, 0.013672, 0.045591, 0.050974, 0.010298,
      0.10758, 0.013125, 0.029318, 0.027561, 0.07364, 0.045104, 0.050667, 0.016077, 0.0064885,
      0.010626,
    ]),
    2022,
    {
      at: 'OECD DF_USEVA_T1600 (supply-and-use tables), B1G at basic prices, activities A03 A01 A02 B06 B09 B08 B05 B07 C21 C11 C31 C32 C27 C19 C29 C28 C10 C25 C22 C33 C23 C24 C16 C18 C20 C30 C12 C17 C26 C13T15 D E36 E37T39 F41 F42 F43 G45 G46 G47 H52 H51 H50 H49 H53 I55 I56 J59 J58 J60 J63 J61 J62 K64 K66 K65 L68A L68B M72 M70 M71 M69 M73 M74_75 N77 N78 N79 N81 N82 N80 O P Q88 Q86 Q87 R S T, over GDP from DF_TABLE1_OUTPUT',
    },
  ),
  CHL: listOecdSupplyUse.of(
    row(columns2)([
      0.033908, 0.10334, 0.038918, 0.01007, 0.024653, 0.019322, 0.0028413, 0.030265, 0.060583,
      0.042305, 0.049358, 0.0328, 0.020109, 0.0033953, 0.016455, 0.025951, 0.031671, 0.0022608,
      0.079308, 0.038835, 0.046101, 0.052288, 0.0049145, 0.0085567,
    ]),
    2023,
    {
      at: 'OECD DF_USEVA_T1600 (supply-and-use tables), B1G at basic prices, activities A01 A02 A03 B07 B06 B08 B05 B09 C21 C25 C31 C19 C20 C13 C15 C23 C28 C12 C33 C14 C16 C22 C24 C27 C11 C18 C10 C30 C17 C26 C32 C29 D E F41 F42 F43 G46 G47 G45 H53 H49 H52 H50 H51 I56 I55 J61 J58 J60 J59 J62_63 K64 K65 K66 L68B L68A M N O P Q R S T97 T98 U, over GDP from DF_TABLE1_OUTPUT',
    },
  ),
  CHN: listOecdTiva2026.of(
    row(columns4)([
      0.077402, 0.030481, 0.031144, 0.048797, 0.073746, 0.070017, 0.056326, 0.026517, 0.066946,
      0.038301, 0.0095161, 0.028449, 0.055131, 0.02631, 0.044079, 0.038139, 0.0053009, 0.014844,
    ]),
    2022,
  ),
  CIV: listOecdTiva2026.of(
    row(columns4)([
      0.20195, 0.0055106, 0.051113, 0.044849, 0.03677, 0.012163, 0.0013704, 0.01776, 0.051438,
      0.03125, 0.020381, 0.033993, 0.053203, 0.028447, 0.088238, 0.033796, 0.0020601, 0.030841,
    ]),
    2022,
  ),
  COL: listOecdSupplyUse.of(
    row(columns6)([
      0.087933, 0.056382, 0.041171, 0.040454, 0.037307, 0.0098721, 0.023888, 0.071995, 0.035947,
      0.054348, 0.046804, 0.036639, 0.0059142, 0.022864, 0.012115,
    ]),
    2023,
    {
      at: 'OECD DF_USEVA_T1600 (supply-and-use tables), B1G at basic prices, activities A03 A02 A01 B06 B07 B08 B09 B05 C D E37 E36 E38 E39 F42 F41 F43 G H51 H53 H50 H49 H52 I J K L M N79 N77 N78 N80T82 O P Q86 Q87_88 R S T, over GDP from DF_TABLE1_OUTPUT',
    },
  ),
  CPV: listOecdSupplyUse.of(
    row(columns7)([
      0.048548, 0.0015582, 0.019427, 0.039307, 0.029367, 0.083995, 0.054442, 0.042076, 0.059116,
      0.012744, 0.027622, 0.057396, 0.0052476, 0.086183, 0.029194, 0.10602, 0.041566, 0.0085653,
      0.012828,
    ]),
    2023,
    {
      at: 'OECD DF_USEVA_T1600 (supply-and-use tables), B1G at basic prices, activities A B C D E F G46 G47 G45 H52 H50 H49 H51 H53 I56 I55 J K64 K66 K65 L M N O P Q R S T U, over GDP from DF_TABLE1_OUTPUT',
    },
  ),
  CRI: listOecdSupplyUse.of(
    row(columns8)([
      0.043667, 0.0032054, 0.025642, 0.039876, 0.0081079, 0.015618, 0.046406, 0.04841, 0.005368,
      0.076253, 0.0095768, 0.071695, 0.04329, 0.041219, 0.073038, 0.0065355, 0.02468,
    ]),
    2021,
    {
      at: 'OECD DF_USEVA_T1600 (supply-and-use tables), B1G at basic prices, activities A01 A02 A03 B C D E36 E37T39 F43 F41 F42 G H I56 I55 J K64 K66 K65 L68B L68A M71 M69 M74 M70 M75 M72 M73 N79 N81 N80 N78 N77 N82 O P Q R S96 S94 S95 T97 T98 U, over GDP from DF_TABLE1_OUTPUT',
    },
  ),
  CYP: listEurostatNama.of(
    row(columns)([
      0.012419, 0.0011709, 0.014017, 0.0054824, 0.013061, 0.011136, 0.0020056, 0.017692, 0.048132,
      0.050044, 0.052964, 0.024679, 0.024709, 0.11022, 0.081429, 0.00624, 0.083613, 0.023376,
      0.068012, 0.049482, 0.033313, 0.0033638, 0.012681, 0.018753,
    ]),
    2024,
  ),
  CZE: listEurostatNama.of(
    row(columns)([
      0.02038, 0.0041721, 0.01611, 0.019469, 0.031669, 0.051184, 0.071592, 0.038757, 0.054349,
      0.044537, 0.048453, 0.025141, 0.022679, 0.067894, 0.028863, 0.0047671, 0.11423, 0.01916,
      0.051675, 0.042347, 0.040602, 0.0098612, 0.011164, 0.0096556,
    ]),
    2025,
  ),
  DEU: listEurostatNama.of(
    row(columns)([
      0.0088043, 0.0013406, 0.014649, 0.016911, 0.032257, 0.053763, 0.063219, 0.030064, 0.045911,
      0.043207, 0.045824, 0.020281, 0.022129, 0.042808, 0.025832, 0.0088328, 0.099276, 0.044933,
      0.056979, 0.043042, 0.048589, 0.02888, 0.010018, 0.020588,
    ]),
    2024,
  ),
  DNK: listEurostatNama.of(
    row(columns)([
      0.014021, 0.0061956, 0.012712, 0.016943, 0.10549, 0.030676, 0.013691, 0.017786, 0.044467,
      0.066259, 0.035144, 0.034244, 0.014431, 0.040341, 0.038141, 0.009174, 0.088949, 0.025874,
      0.041022, 0.047281, 0.042016, 0.042204, 0.011881, 0.01345,
    ]),
    2025,
  ),
  EGY: listOecdTiva2026.of(
    row(columns4)([
      0.1026, 0.10503, 0.025294, 0.032772, 0.059627, 0.021099, 0.0080702, 0.018527, 0.054838,
      0.059454, 0.032388, 0.026214, 0.064964, 0.012866, 0.040517, 0.035199, 0.0076321, 0.014585,
    ]),
    2022,
  ),
  ESP: listEurostatNama.of(
    row(columns)([
      0.02664, 0.002379, 0.023222, 0.016745, 0.025249, 0.023756, 0.019037, 0.031938, 0.051065,
      0.057418, 0.060694, 0.023429, 0.018145, 0.037639, 0.045211, 0.0057075, 0.10444, 0.036163,
      0.053442, 0.045609, 0.044361, 0.012867, 0.014831, 0.021652,
    ]),
    2024,
  ),
  EST: listEurostatNama.of(
    row(columns)([
      0.016311, 0.0045708, 0.015718, 0.032081, 0.013645, 0.027248, 0.019936, 0.030128, 0.054267,
      0.045089, 0.052807, 0.023274, 0.019396, 0.081684, 0.046792, 0.0075487, 0.093436, 0.03462,
      0.059941, 0.047095, 0.040141, 0.0079021, 0.016836, 0.0084036,
    ]),
    2025,
  ),
  FIN: listEurostatNama.of(
    row(columns)([
      0.027329, 0.0045436, 0.011735, 0.016258, 0.027663, 0.051336, 0.034688, 0.02784, 0.049312,
      0.032742, 0.041152, 0.025835, 0.012381, 0.062059, 0.024305, 0.0066628, 0.10799, 0.032309,
      0.046089, 0.047399, 0.049664, 0.047037, 0.012129, 0.013219,
    ]),
    2025,
  ),
  FRA: listEurostatNama.of(
    row(columns)([
      0.012628, 0.00077973, 0.017223, 0.010938, 0.022142, 0.029743, 0.021577, 0.02238, 0.049623,
      0.030829, 0.054808, 0.021976, 0.020209, 0.049074, 0.024287, 0.0034432, 0.12958, 0.054133,
      0.067637, 0.047167, 0.050953, 0.02673, 0.013706, 0.014354,
    ]),
    2024,
  ),
  GBR: listOecdSupplyUse.of(
    row(columns)([
      0.0064376, 0.0066652, 0.013182, 0.010058, 0.019577, 0.017248, 0.018004, 0.027208, 0.051064,
      0.032468, 0.052578, 0.016594, 0.015966, 0.059408, 0.057811, 0.015531, 0.12816, 0.048255,
      0.045868, 0.052776, 0.053032, 0.023181, 0.013352, 0.014871,
    ]),
    2024,
    {
      at: 'OECD DF_USEVA_T1600 (supply-and-use tables), B1G at basic prices, activities A02 A03 A01 B C27 C23 C17 C30 C26 C33 C16 C29 C21 C25 C19 C22 C24 C20 C18 C28 C31_32 C10T12 C13T15 D E36 E37T39 F G46 G47 G45 H53 H49 H52 H51 H50 I J58 J61 J59_60 J62_63 K65 K64 K66 L68B L68A M71 M72 M73 M69_70 M74_75 N77 N78 N79 N80T82 O P Q86 Q87_88 R93 R90T92 S96 S94 S95 T U, over GDP from DF_TABLE1_OUTPUT',
    },
  ),
  GEO: listOecdSupplyUse.of(
    row(columns)([
      0.060158, 0.0074094, 0.044292, 0.0080073, 0.019818, 0.010197, 0.0012384, 0.031533, 0.066303,
      0.065058, 0.073956, 0.025266, 0.027994, 0.052028, 0.040173, 0.003137, 0.091942, 0.0094565,
      0.057826, 0.042841, 0.032028, 0.0012406, 0.034271, 0.010178,
    ]),
    2023,
    {
      at: 'OECD DF_USEVA_T1600 (supply-and-use tables), B1G at basic prices, activities A01 A03 A02 B C27 C25 C19 C23 C28 C33 C26 C17 C16 C22 C20 C29 C21 C24 C18 C30 C31_32 C10T12 C13T15 D E36 E37T39 F G47 G45 G46 H50 H52 H49 H51 H53 I J61 J58 J62_63 J59_60 K65 K66 K64 L M73 M71 M72 M69_70 M74_75 N78 N79 N77 N80T82 O P Q86 Q87_88 R93 R90T92 S94 S95 S96 T, over GDP from DF_TABLE1_OUTPUT',
    },
  ),
  GRC: listEurostatNama.of(
    row(columns)([
      0.035579, 0.0027398, 0.028903, 0.010198, 0.027835, 0.019949, 0.01008, 0.031418, 0.022731,
      0.055056, 0.045877, 0.034341, 0.017099, 0.030267, 0.044425, 0.0016354, 0.13113, 0.02425,
      0.076192, 0.040255, 0.03492, 0.0026377, 0.012972, 0.016641,
    ]),
    2025,
  ),
  HKG: listOecdTiva2026.of(
    row(columns4)([
      0.00076214, 0.00013821, 0.0083976, 0.0044882, 0.0029944, 0.00080027, 0.0023661, 0.018254,
      0.041579, 0.051232, 0.0046383, 0.048295, 0.14245, 0.01713, 0.055199, 0.079843, 0.0067894,
      0.026358,
    ]),
    2022,
  ),
  HRV: listEurostatNama.of(
    row(columns)([
      0.025258, 0.0018133, 0.023363, 0.016238, 0.027897, 0.026039, 0.016038, 0.02544, 0.062695,
      0.043466, 0.060312, 0.023775, 0.017084, 0.04515, 0.031857, 0.0047178, 0.063078, 0.021168,
      0.058126, 0.047222, 0.043093, 0.007081, 0.019796, 0.013276,
    ]),
    2025,
  ),
  HUN: listEurostatNama.of(
    row(columns)([
      0.027625, 0.0032106, 0.017441, 0.015338, 0.03382, 0.029431, 0.050438, 0.024508, 0.051343,
      0.039623, 0.045147, 0.025727, 0.021257, 0.046357, 0.03587, 0.0014575, 0.10431, 0.036423,
      0.063477, 0.04577, 0.028177, 0.010106, 0.014599, 0.010523,
    ]),
    2025,
  ),
  ISL: listEurostatNama.of(
    row(columns)([
      0.036112, 0.0012032, 0.03134, 0.011615, 0.010622, 0.026682, 0.0032337, 0.039072, 0.073049,
      0.031244, 0.044042, 0.033983, 0.016777, 0.047392, 0.038961, 0.008763, 0.10726, 0.039125,
      0.051363, 0.050967, 0.052307, 0.03109, 0.014292, 0.016358,
    ]),
    2025,
  ),
  ITA: listEurostatNama.of(
    row(columns)([
      0.020121, 0.0012923, 0.017387, 0.028687, 0.026979, 0.051493, 0.025181, 0.026008, 0.052157,
      0.048087, 0.054623, 0.023806, 0.021338, 0.03092, 0.044541, 0.005585, 0.11209, 0.032836,
      0.051324, 0.037534, 0.042438, 0.0087172, 0.010359, 0.02112,
    ]),
    2024,
  ),
  JOR: listOecdTiva2026.of(
    row(columns4)([
      0.044, 0.035192, 0.037797, 0.030118, 0.053677, 0.017839, 0.0071351, 0.028669, 0.037604,
      0.03725, 0.011668, 0.026422, 0.10624, 0.0071885, 0.083111, 0.058144, 0.004948, 0.015122,
    ]),
    2022,
  ),
  KAZ: listOecdSupplyUse.of(
    row(INDUSTRIES)([
      0.040336, 0.13454, 0.021065, 0.0028428, 0.021772, 0.042006, 0.01111, 0.016854, 0.043143,
      0.12771, 0.071468, 0.036315, 0.017479, 0.0021453, 0.0082738, 0.021585, 0.024733, 0.0092869,
      0.096845, 0.0012772, 0.027224, 0.02107, 0.019244, 0.043029, 0.022092, 0.00031403, 0.0089338,
      0.02069,
    ]),
    2024,
    {
      at: 'OECD DF_USEVA_T1600 (supply-and-use tables), B1G at basic prices, activities A01 A02 A03 B05 B06 B07 B08 B09 C10 C11 C12 C13 C14 C15 C16 C17 C18 C19 C20 C21 C22 C23 C24 C25 C26 C27 C28 C29 C30 C31 C32 C33 D E F G45 G46 G47 H49 H50 H51 H52 H53 I55 I56 J K64 K65 K66 L M69 M70 M71 M72 M73 M74 M75 N77 N78 N79 N80 N81 N82 O P Q86 Q87_88 R S T, over GDP from DF_TABLE1_OUTPUT',
    },
  ),
  KEN: listOecdTiva2026.of(
    row(columns4)([
      0.21731, 0.010911, 0.040685, 0.015666, 0.010337, 0.0098503, 0.0086444, 0.018964, 0.074548,
      0.11961, 0.019689, 0.024417, 0.051752, 0.010099, 0.052085, 0.041804, 0.0022223, 0.018174,
    ]),
    2022,
  ),
  LTU: listOecdSupplyUse.of(
    row(columns9)([
      0.024588, 0.0022753, 0.026261, 0.067865, 0.067385, 0.072095, 0.073505, 0.026405, 0.0034982,
      0.013615, 0.046334, 0.036485, 0.0059983, 0.058203, 0.007609, 0.030436, 0.034337, 0.051334,
      0.043688, 0.03523, 0.0070987, 0.010927, 0.008302,
    ]),
    2023,
    {
      at: 'OECD DF_USEVA_T1600 (supply-and-use tables), B1G at basic prices, activities A03 A01 A02 B C D E F43 F42 F41 G45 G46 G47 H52 H53 H50 H51 H49 I56 I55 J61 J58 J63 J62 J60 J59 K65 K66 K64 L68B L68A M73 M71 M72 M70 M69 M75 M74 N79 N78 N77 N81 N80 N82 O P Q86 Q88 Q87 R93 R92 R91 R90 S94 S96 S95 T, over GDP from DF_TABLE1_OUTPUT',
    },
  ),
  LVA: listEurostatNama.of(
    row(columns)([
      0.046159, 0.0045612, 0.019315, 0.036168, 0.015287, 0.017658, 0.012715, 0.027153, 0.052296,
      0.054444, 0.066007, 0.030096, 0.022845, 0.062251, 0.032891, 0.0073416, 0.077073, 0.027681,
      0.077917, 0.046918, 0.041323, 0.0082198, 0.01867, 0.0089496,
    ]),
    2024,
  ),
  MAR: listOecdTiva2026.of(
    row(columns4)([
      0.12612, 0.029633, 0.042822, 0.03223, 0.054014, 0.012224, 0.024456, 0.023656, 0.065389,
      0.021442, 0.011026, 0.026134, 0.031764, 0.035705, 0.10145, 0.073393, 0.0032022, 0.011379,
    ]),
    2022,
  ),
  MKD: listOecdSupplyUse.of(
    row(columns)([
      0.062309, 0.010597, 0.024639, 0.030243, 0.021398, 0.030738, 0.036841, 0.024832, 0.060838,
      0.06443, 0.069419, 0.024418, 0.010221, 0.04861, 0.02465, 0.004273, 0.11154, 0.017339,
      0.045808, 0.033951, 0.035003, 0.0052509, 0.020581, 0.0087838,
    ]),
    2023,
    {
      at: 'OECD DF_USEVA_T1600 (supply-and-use tables), B1G at basic prices, activities A02 A01 A03 B C19 C22 C24 C30 C25 C29 C20 C17 C26 C28 C33 C21 C16 C23 C27 C18 C31_32 C10T12 C13T15 D E36 E37T39 F G45 G47 G46 H50 H49 H51 H53 H52 I J61 J58 J59_60 J62_63 K66 K64 K65 L68A L68B M71 M72 M73 M69_70 M74_75 N79 N77 N78 N80T82 O P Q86 Q87_88 R93 R90T92 S96 S95 S94 T U, over GDP from DF_TABLE1_OUTPUT',
    },
  ),
  MYS: listOecdTiva2026.of(
    row(columns4)([
      0.0806, 0.09493, 0.019037, 0.019495, 0.072505, 0.01989, 0.074562, 0.022232, 0.030975,
      0.017114, 0.014505, 0.044766, 0.032275, 0.0080432, 0.07086, 0.033791, 0.0066367, 0.0029765,
    ]),
    2022,
  ),
  NLD: listEurostatNama.of(
    row(columns)([
      0.016916, 0.005909, 0.01838, 0.0088572, 0.024471, 0.03951, 0.013766, 0.023417, 0.047363,
      0.069272, 0.04593, 0.023356, 0.018446, 0.044684, 0.036543, 0.0089084, 0.069925, 0.065229,
      0.067924, 0.044663, 0.041521, 0.039926, 0.010567, 0.011614,
    ]),
    2025,
  ),
  NOR: listOecdSupplyUse.of(
    row(columns10)([
      0.016442, 0.24455, 0.030609, 0.047295, 0.028567, 0.031476, 0.025866, 0.0096462, 0.036336,
      0.031744, 0.0034114, 0.085012, 0.022204, 0.052834, 0.039636, 0.040448, 0.045352, 0.0070533,
      0.0079968,
    ]),
    2023,
    {
      at: 'OECD DF_USEVA_T1600 (supply-and-use tables), B1G at basic prices, activities A03 A02 A01 B C D E36 E37T39 F G45 G47 G46 H51 H49 H50 H53 H52 I J61 J58 J59_60 J62_63 K65 K64 K66 L68A L68B M72 M73 M71 M74_75 M69_70 N79 N77 N78 N80T82 O P Q86 Q87_88 R93 R90T92 S94 S96 S95 T U, over GDP from DF_TABLE1_OUTPUT',
    },
  ),
  NZL: listOecdSupplyUse.of(
    row(columns3)([
      0.056625, 0.0087002, 0.027139, 0.069558, 0.041596, 0.046988, 0.019558, 0.020829, 0.006672,
      0.015038, 0.044463, 0.040941, 0.010843, 0.13567, 0.030092, 0.041884, 0.043155, 0.047384,
      0.012945, 0.011473, 0.010599,
    ]),
    2019,
    {
      at: 'OECD DF_USEVA_T1600 (supply-and-use tables), B1G at basic prices, activities A03 A02 A01 B C D E F42 F43 F41 G45 G46 G47 H50 H49 H52 H51 H53 I56 I55 J61 J58 J62 J59 J63 J60 K65 K66 K64 L68B L68A M N79 N78 N77 N80T82 O P Q86 Q87_88 R S T, over GDP from DF_TABLE1_OUTPUT',
    },
  ),
  PER: listOecdTiva2026.of(
    row(columns4)([
      0.069736, 0.12525, 0.031616, 0.032332, 0.036576, 0.024086, 0.006552, 0.026481, 0.07579,
      0.03694, 0.013817, 0.01743, 0.036926, 0.021422, 0.047867, 0.052561, 0.0063636, 0.029226,
    ]),
    2022,
  ),
  PHL: listOecdTiva2026.of(
    row(columns4)([
      0.089817, 0.011888, 0.089864, 0.014367, 0.032133, 0.0068166, 0.021224, 0.031115, 0.070003,
      0.025306, 0.010438, 0.037647, 0.059783, 0.038789, 0.047286, 0.036799, 0.01127, 0.0094158,
    ]),
    2022,
  ),
  POL: listOecdSupplyUse.of(
    row(columns11)([
      0.028061, 0.017512, 0.023986, 0.031077, 0.046236, 0.044866, 0.030347, 0.039384, 0.058405,
      0.060308, 0.077881, 0.044713, 0.0427, 0.0039661, 0.053176, 0.02543, 0.046598, 0.038737,
      0.037956, 0.0065566, 0.006669, 0.0084078,
    ]),
    2022,
    {
      at: 'OECD DF_USEVA_T1600 (supply-and-use tables), B1G at basic prices, activities A01 A03 A02 B C28 C26 C33 C23 C24 C19 C18 C30 C25 C17 C21 C22 C29 C27 C20 C16 C31_32 C13T15 C10T12 D E36 E37T39 F G47 G45 G46 H I J58 J61 J62_63 J59_60 K65 K66 K64 L68B L68A M73 M72 M71 M74_75 M69_70 N77 N79 N78 N80T82 O P Q86 Q87_88 R93 R90T92 S95 S94 S96 T, over GDP from DF_TABLE1_OUTPUT',
    },
  ),
  PRT: listEurostatNama.of(
    row(columns)([
      0.019962, 0.0026704, 0.019929, 0.03248, 0.024188, 0.0245, 0.015183, 0.021405, 0.044815,
      0.046115, 0.05647, 0.02481, 0.018925, 0.043461, 0.048115, 0.0088974, 0.093186, 0.039504,
      0.055502, 0.044279, 0.045706, 0.014592, 0.010261, 0.015328,
    ]),
    2024,
  ),
  ROU: listEurostatNama.of(
    row(columns)([
      0.027348, 0.0083759, 0.036265, 0.022754, 0.017685, 0.020893, 0.0344, 0.027161, 0.10652,
      0.035671, 0.074702, 0.049974, 0.016891, 0.068401, 0.025806, 0.0036973, 0.086968, 0.027521,
      0.051762, 0.031833, 0.039419, 0.00080472, 0.011166, 0.011562,
    ]),
    2025,
  ),
  SEN: listOecdSupplyUse.of(
    row(columns3)([
      0.17436, 0.045458, 0.018478, 0.019515, 0.021457, 0.11151, 0.017981, 0.011313, 0.0038118,
      0.0057392, 0.029828, 0.020307, 0.0037176, 0.064411, 0.015749, 0.062873, 0.056291, 0.010472,
      0.0050386, 0.0036501, 0.014362,
    ]),
    2023,
    {
      at: 'OECD DF_USEVA_T1600 (supply-and-use tables), B1G at basic prices, activities A01 A02 A03 B C D E36 E37T39 F43 F42 F41 G46 G47 G45 H50 H53 H51 H52 H49 I55 I56 J59 J58 J60 J61 J63 J62 K65 K66 K64 L M N O P Q86 Q87_88 R S T, over GDP from DF_TABLE1_OUTPUT',
    },
  ),
  SGP: listOecdTiva2026.of(
    row(columns4)([
      0.00013119, 0, 0.0076416, 0.012185, 0.041246, 0.024566, 0.10902, 0.014286, 0.028783, 0.091204,
      0.020795, 0.048978, 0.055191, 0.035356, 0.022808, 0.021725, 0.0058445, 0.0087025,
    ]),
    2022,
  ),
  SRB: listOecdSupplyUse.of(
    row(columns)([
      0.053379, 0.032436, 0.032493, 0.023524, 0.044582, 0.025077, 0.02272, 0.023578, 0.047806,
      0.051376, 0.050023, 0.024756, 0.013985, 0.070314, 0.025862, 0.0034577, 0.069109, 0.021984,
      0.049536, 0.035668, 0.036068, 0.0031447, 0.014863, 0.011355,
    ]),
    2022,
    {
      at: 'OECD DF_USEVA_T1600 (supply-and-use tables), B1G at basic prices, activities A03 A02 A01 B C17 C28 C29 C18 C26 C33 C16 C21 C23 C25 C19 C30 C27 C20 C24 C22 C31_32 C13T15 C10T12 D E36 E37T39 F G46 G47 G45 H53 H51 H50 H49 H52 I J61 J58 J59_60 J62_63 K65 K64 K66 L68B L68A M73 M71 M72 M69_70 M74_75 N79 N78 N77 N80T82 O P Q86 Q87_88 R93 R90T92 S94 S96 S95 T, over GDP from DF_TABLE1_OUTPUT',
    },
  ),
  STP: listOecdTiva2026.of(
    row(columns4)([
      0.1271, 0.0025147, 0.020693, 0.00038276, 0.0012851, 0.0001091, 0.000090605, 0.023469, 0.03267,
      0.071334, 0.055554, 0.044149, 0.0045192, 0.0038923, 0.099473, 0.034741, 0.020205, 0.04553,
    ]),
    2022,
  ),
  SVK: listEurostatNama.of(
    row(columns)([
      0.016511, 0.0012556, 0.013679, 0.016599, 0.027238, 0.04654, 0.052465, 0.041559, 0.077329,
      0.045862, 0.057787, 0.023109, 0.021617, 0.046812, 0.024174, 0.0043457, 0.094418, 0.036363,
      0.067206, 0.037801, 0.039344, 0.0065715, 0.013935, 0.0080412,
    ]),
    2025,
  ),
  SVN: listEurostatNama.of(
    row(columns)([
      0.015561, 0.002612, 0.014346, 0.022934, 0.054458, 0.055025, 0.040399, 0.030073, 0.059465,
      0.045696, 0.054107, 0.028693, 0.023671, 0.040643, 0.03041, 0.014906, 0.062585, 0.024551,
      0.054008, 0.050622, 0.04167, 0.013191, 0.010806, 0.009577,
    ]),
    2025,
  ),
  SWE: listOecdSupplyUse.of(
    row(columns)([
      0.012823, 0.0061484, 0.0090197, 0.015955, 0.027594, 0.041023, 0.040349, 0.028127, 0.057656,
      0.049154, 0.041894, 0.021852, 0.023628, 0.065374, 0.03129, 0.0088495, 0.077645, 0.034507,
      0.038773, 0.051167, 0.048445, 0.0473, 0.01275, 0.01337,
    ]),
    2023,
    {
      at: 'OECD DF_USEVA_T1600 (supply-and-use tables), B1G at basic prices, activities A02 A01 A03 B C18 C27 C16 C19 C25 C23 C20 C24 C30 C21 C33 C29 C22 C26 C28 C17 C31_32 C10T12 C13T15 D E36 E37T39 F G47 G46 G45 H53 H49 H52 H50 H51 I J58 J61 J59_60 J62_63 K64 K65 K66 L68B L68A M73 M72 M71 M74_75 M69_70 N78 N79 N77 N80T82 O P Q86 Q87_88 R93 R90T92 S96 S95 S94 T U, over GDP from DF_TABLE1_OUTPUT',
    },
  ),
  THA: listOecdTiva2026.of(
    row(columns4)([
      0.076791, 0.023507, 0.054933, 0.034099, 0.084725, 0.024666, 0.059724, 0.029515, 0.023394,
      0.030459, 0.012451, 0.024663, 0.025529, 0.011229, 0.054027, 0.037106, 0.0056849, 0.012072,
    ]),
    2022,
  ),
  TUN: listOecdTiva2026.of(
    row(columns4)([
      0.10608, 0.046357, 0.031947, 0.052583, 0.029849, 0.027336, 0.027702, 0.016209, 0.039461,
      0.05243, 0.033619, 0.047691, 0.041731, 0.022435, 0.11524, 0.065997, 0.001602, 0.0056422,
    ]),
    2022,
  ),
  TUR: listOecdSupplyUse.of(
    row(columns)([
      0.063898, 0.0098854, 0.0295, 0.046211, 0.040445, 0.043555, 0.034976, 0.023497, 0.053864,
      0.055426, 0.080426, 0.068976, 0.01829, 0.023568, 0.023048, 0.0093939, 0.05688, 0.029099,
      0.042206, 0.031662, 0.025144, 0.0018146, 0.013664, 0.0080879,
    ]),
    2023,
    {
      at: 'OECD DF_USEVA_T1600 (supply-and-use tables), B1G at basic prices, activities A02 A03 A01 B C25 C24 C26 C19 C22 C28 C30 C18 C33 C23 C17 C27 C21 C29 C16 C20 C31_32 C10T12 C13T15 D E36 E37T39 F G47 G46 G45 H51 H53 H50 H52 H49 I J61 J58 J59_60 J62_63 K64 K66 K65 L68B L68A M73 M71 M72 M69_70 M74_75 N78 N79 N77 N80T82 O P Q86 Q87_88 R93 R90T92 S95 S96 S94 T, over GDP from DF_TABLE1_OUTPUT',
    },
  ),
  TWN: listOecdTiva2026.of(
    row(columns4)([
      0.013479, 0.0021934, 0.014476, 0.024425, 0.039023, 0.047073, 0.22421, 0.010599, 0.031317,
      0.02804, 0.01009, 0.030108, 0.073654, 0.016133, 0.053571, 0.033334, 0.0071543, 0.027039,
    ]),
    2022,
    {
      at: words(
        'OECD TiVA 2026 edition, DF_MAINLV, VALU, ACTIVITY ',
        {
          agri: 'A,',
          mining: 'B,',
          mfg_food: 'C10T12,',
          mfg_light: 'C13T15 + C16T18 + C31T33,',
          mfg_process: 'C19 + C20_21 + C22 + C23,',
          mfg_metal: 'C24_25 + C28,',
          mfg_elec_veh: 'C26_27 + C29_30,',
          utilities: 'D_E,',
          construction: 'F,',
          transport: 'H49 + H50 + H51,',
          logistics: 'H52 + H53,',
          info_comms: 'J,',
          real_estate: 'L,',
          admin_support: 'N,',
          public_admin: 'O,',
          education: 'P,',
          arts_sport: 'R,',
          personal_household: 'S + T,',
        },
        ' 2022, over IMF WEO NGDPD of the same year',
      ),
    },
  ),
  UKR: listOecdTiva2026.of(
    row(columns4)([
      0.072282, 0.057733, 0.034301, 0.020313, 0.017388, 0.022344, 0.0088065, 0.057016, 0.019072,
      0.029417, 0.016427, 0.047553, 0.03736, 0.0081347, 0.26319, 0.051406, 0.0041696, 0.0037446,
    ]),
    2022,
  ),
  ZAF: listOecdSupplyUse.of(
    row(columns3)([
      0.022553, 0.076908, 0.032005, 0.017017, 0.052146, 0.047842, 0.024782, 0.010855, 0.0058211,
      0.0033402, 0.03601, 0.046525, 0.017005, 0.067985, 0.025681, 0.076012, 0.070906, 0.04449,
      0.0019246, 0.0053733, 0.0029894,
    ]),
    2021,
    {
      at: 'OECD DF_USEVA_T1600 (supply-and-use tables), B1G at basic prices, activities A03 A02 A01 B05 B08 B07 B09 B06 C D E F G47 G45 G46 H53 H50 H52 H49 H51 I55 I56 J58 J63 J62 J61 J59_60 K65 K64 K66 L68A L68B M N O P Q86 Q87_88 R93 R90T92 S96 S94 S95, over GDP from DF_TABLE1_OUTPUT',
    },
  ),
} satisfies ByCountry;
