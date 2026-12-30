/** Written by scripts/world/convert.mjs. */
import { estimated, joined, measured } from '../../kit/number';
import { list } from '../../kit/table';
import * as method from '../../methods';
import * as note from '../../notes';
import * as from from '../../sources';
import type { Industries } from '../../kit/sections';
import { worldSupply } from '../../work/supply';

export const industries: Industries = {
  valueAdded: joined(
    measured(
      list('of GDP', {
        agri: 0.09703,
        mining: 0.067673,
        utilities: 0.015852,
        construction: 0.040816,
        info_comms: 0.019664,
        real_estate: 0.062927,
        public_admin: 0.067151,
        education: 0.046538,
      }),
      from.undataAccounts.at(
        {
          agri: 'UNdata, National Accounts Official Country Data, Table 2.4, series 1100, ISIC rev. 4 A over B.1*g, 2025',
          mining:
            'UNdata, National Accounts Official Country Data, Table 2.4, series 1100, ISIC rev. 4 B over B.1*g, 2025',
          utilities:
            'UNdata, National Accounts Official Country Data, Table 2.4, series 1100, ISIC rev. 4 D+E over B.1*g, 2025',
          construction:
            'UNdata, National Accounts Official Country Data, Table 2.4, series 1100, ISIC rev. 4 F over B.1*g, 2025',
          info_comms:
            'UNdata, National Accounts Official Country Data, Table 2.4, series 1100, ISIC rev. 4 J over B.1*g, 2025',
          real_estate:
            'UNdata, National Accounts Official Country Data, Table 2.4, series 1100, ISIC rev. 4 L over B.1*g, 2025',
          public_admin:
            'UNdata, National Accounts Official Country Data, Table 2.4, series 1100, ISIC rev. 4 O over B.1*g, 2025',
          education:
            'UNdata, National Accounts Official Country Data, Table 2.4, series 1100, ISIC rev. 4 P over B.1*g, 2025',
        },
        2025,
      ),
    ),
    estimated(
      list('of GDP', {
        mfg_food: 0.051611,
        mfg_light: 0.034561,
        mfg_process: 0.025521,
        mfg_metal: 0.018553,
        mfg_elec_veh: 0.0021136,
        wholesale: 0.037606,
        retail: 0.10912,
        hotels: 0.0012665,
        food_service: 0.011859,
        transport: 0.03033,
        logistics: 0.012212,
        banking: 0.042406,
        insurance: 0.00652,
        legal_account: 0.0065303,
        prof_other: 0.020282,
        admin_support: 0.042107,
        health: 0.034674,
        social_care: 0.0028665,
        arts_sport: 0.0023458,
        personal_household: 0.013319,
      }),
      method.sectorAccounts,
      from.undataAccounts.at(
        {
          wholesale:
            'UNdata, National Accounts Official Country Data, Table 2.4, series 1100, ISIC rev. 4 G over B.1*g, 2025',
          retail:
            'UNdata, National Accounts Official Country Data, Table 2.4, series 1100, ISIC rev. 4 G over B.1*g, 2025',
          hotels:
            'UNdata, National Accounts Official Country Data, Table 2.4, series 1100, ISIC rev. 4 I over B.1*g, 2025',
          food_service:
            'UNdata, National Accounts Official Country Data, Table 2.4, series 1100, ISIC rev. 4 I over B.1*g, 2025',
          transport:
            'UNdata, National Accounts Official Country Data, Table 2.4, series 1100, ISIC rev. 4 H over B.1*g, 2025',
          logistics:
            'UNdata, National Accounts Official Country Data, Table 2.4, series 1100, ISIC rev. 4 H over B.1*g, 2025',
          banking:
            'UNdata, National Accounts Official Country Data, Table 2.4, series 1100, ISIC rev. 4 K over B.1*g, 2025',
          insurance:
            'UNdata, National Accounts Official Country Data, Table 2.4, series 1100, ISIC rev. 4 K over B.1*g, 2025',
          legal_account:
            'UNdata, National Accounts Official Country Data, Table 2.4, series 1100, ISIC rev. 4 M+N over B.1*g, 2025',
          prof_other:
            'UNdata, National Accounts Official Country Data, Table 2.4, series 1100, ISIC rev. 4 M+N over B.1*g, 2025',
          admin_support:
            'UNdata, National Accounts Official Country Data, Table 2.4, series 1100, ISIC rev. 4 M+N over B.1*g, 2025',
          health:
            'UNdata, National Accounts Official Country Data, Table 2.4, series 1100, ISIC rev. 4 Q over B.1*g, 2025',
          social_care:
            'UNdata, National Accounts Official Country Data, Table 2.4, series 1100, ISIC rev. 4 Q over B.1*g, 2025',
          arts_sport:
            'UNdata, National Accounts Official Country Data, Table 2.4, series 1100, ISIC rev. 4 R+S+T over B.1*g, 2025',
          personal_household:
            'UNdata, National Accounts Official Country Data, Table 2.4, series 1100, ISIC rev. 4 R+S+T over B.1*g, 2025',
          rest: 'UNdata, National Accounts Official Country Data, Table 2.4, series 1100, ISIC rev. 4 C over B.1*g, 2025',
        },
        2025,
        {
          wholesale:
            'The country reports trade as 14.7% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
          retail:
            'The country reports trade as 14.7% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
          hotels:
            'The country reports hotels and restaurants as 1.3% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
          food_service:
            'The country reports hotels and restaurants as 1.3% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
          transport:
            'The country reports transport and storage as 4.3% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
          logistics:
            'The country reports transport and storage as 4.3% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
          banking:
            'The country reports finance and insurance as 4.9% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
          insurance:
            'The country reports finance and insurance as 4.9% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
          legal_account:
            'The country reports professional services, support services as 6.9% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
          prof_other:
            'The country reports professional services, support services as 6.9% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
          admin_support:
            'The country reports professional services, support services as 6.9% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
          health:
            'The country reports health and social work as 3.8% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
          social_care:
            'The country reports health and social work as 3.8% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
          arts_sport:
            'The country reports other services as 1.6% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
          personal_household:
            'The country reports other services as 1.6% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
          rest: 'The country reports manufacturing as 13.2% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        },
      ),
    ),
  ),
  paysEmployees: joined(
    measured(
      list('ratio', {
        agri: 0.3507,
        mining: 0.1165,
        construction: 0.3137,
        info_comms: 0.4657,
        real_estate: 0.031,
        public_admin: 0.7268,
        education: 0.8573,
        arts_sport: 0.5233,
      }),
      from.undataPay.at(
        {
          agri: 'UNdata, National Accounts Official Country Data, Table 2.6, D.1 over B.1g, ISIC rev. 4 A, 2024',
          mining:
            'UNdata, National Accounts Official Country Data, Table 2.6, D.1 over B.1g, ISIC rev. 4 B, 2024',
          construction:
            'UNdata, National Accounts Official Country Data, Table 2.6, D.1 over B.1g, ISIC rev. 4 F, 2024',
          info_comms:
            'UNdata, National Accounts Official Country Data, Table 2.6, D.1 over B.1g, ISIC rev. 4 J, 2024',
          real_estate:
            'UNdata, National Accounts Official Country Data, Table 2.6, D.1 over B.1g, ISIC rev. 4 L, 2024',
          public_admin:
            'UNdata, National Accounts Official Country Data, Table 2.6, D.1 over B.1g, ISIC rev. 4 O, 2024',
          education:
            'UNdata, National Accounts Official Country Data, Table 2.6, D.1 over B.1g, ISIC rev. 4 P, 2024',
          arts_sport:
            'UNdata, National Accounts Official Country Data, Table 2.6, D.1 over B.1g, ISIC rev. 4 R, 2024',
        },
        2024,
      ),
    ),
    estimated(
      list('ratio', {
        mfg_food: 0.3632,
        mfg_light: 0.3632,
        mfg_process: 0.3632,
        mfg_metal: 0.3632,
        mfg_elec_veh: 0.3632,
        utilities: 0.2887,
        wholesale: 0.3917,
        retail: 0.3917,
        transport: 0.3121,
        logistics: 0.3121,
        hotels: 0.5156,
        food_service: 0.5156,
        banking: 0.354,
        insurance: 0.354,
        legal_account: 0.4306,
        prof_other: 0.4306,
        admin_support: 0.4306,
        health: 0.7876,
        social_care: 0.7876,
        personal_household: 0.728,
      }),
      method.kindPayGroup,
      from.undataPay.at(
        {
          utilities:
            'UNdata, National Accounts Official Country Data, Table 2.6, D.1 over B.1g, ISIC rev. 4 B+C+D+E, 2024',
          wholesale:
            'UNdata, National Accounts Official Country Data, Table 2.6, D.1 over B.1g, ISIC rev. 4 G, 2024',
          retail:
            'UNdata, National Accounts Official Country Data, Table 2.6, D.1 over B.1g, ISIC rev. 4 G, 2024',
          transport:
            'UNdata, National Accounts Official Country Data, Table 2.6, D.1 over B.1g, ISIC rev. 4 H, 2024',
          logistics:
            'UNdata, National Accounts Official Country Data, Table 2.6, D.1 over B.1g, ISIC rev. 4 H, 2024',
          hotels:
            'UNdata, National Accounts Official Country Data, Table 2.6, D.1 over B.1g, ISIC rev. 4 I, 2024',
          food_service:
            'UNdata, National Accounts Official Country Data, Table 2.6, D.1 over B.1g, ISIC rev. 4 I, 2024',
          banking:
            'UNdata, National Accounts Official Country Data, Table 2.6, D.1 over B.1g, ISIC rev. 4 K, 2024',
          insurance:
            'UNdata, National Accounts Official Country Data, Table 2.6, D.1 over B.1g, ISIC rev. 4 K, 2024',
          legal_account:
            'UNdata, National Accounts Official Country Data, Table 2.6, D.1 over B.1g, ISIC rev. 4 M, 2024',
          prof_other:
            'UNdata, National Accounts Official Country Data, Table 2.6, D.1 over B.1g, ISIC rev. 4 M, 2024',
          admin_support:
            'UNdata, National Accounts Official Country Data, Table 2.6, D.1 over B.1g, ISIC rev. 4 M+N, 2024',
          health:
            'UNdata, National Accounts Official Country Data, Table 2.6, D.1 over B.1g, ISIC rev. 4 Q, 2024',
          social_care:
            'UNdata, National Accounts Official Country Data, Table 2.6, D.1 over B.1g, ISIC rev. 4 Q, 2024',
          personal_household:
            'UNdata, National Accounts Official Country Data, Table 2.6, D.1 over B.1g, ISIC rev. 4 R+S+T, 2024',
          rest: 'UNdata, National Accounts Official Country Data, Table 2.6, D.1 over B.1g, ISIC rev. 4 C, 2024',
        },
        2024,
        {
          utilities: 'Published only for a wider group: B+C+D+E',
          wholesale: 'Published only for a wider group: G',
          retail: 'Published only for a wider group: G',
          transport: 'Published only for a wider group: H',
          logistics: 'Published only for a wider group: H',
          hotels: 'Published only for a wider group: I',
          food_service: 'Published only for a wider group: I',
          banking: 'Published only for a wider group: K',
          insurance: 'Published only for a wider group: K',
          legal_account: 'Published only for a wider group: M',
          prof_other: 'Published only for a wider group: M',
          admin_support: 'Published only for a wider group: M+N',
          health: 'Published only for a wider group: Q',
          social_care: 'Published only for a wider group: Q',
          personal_household: 'Published only for a wider group: R+S+T',
          rest: 'Published only for a wider group: C',
        },
      ),
    ),
  ),
  workForThemselves: joined(
    measured(
      list('share', {
        agri: 0.655,
        mfg_light: 0.5673,
        mfg_process: 0.1673,
        mfg_metal: 0.4225,
        mfg_elec_veh: 0.1053,
        utilities: 0.07129,
        construction: 0.2055,
        wholesale: 0.4856,
        retail: 0.6274,
        transport: 0.7234,
        logistics: 0.6689,
        hotels: 0.1159,
        food_service: 0.5498,
        info_comms: 0.2683,
        banking: 0.08169,
        insurance: 0.1337,
        real_estate: 0.2199,
        legal_account: 0.6492,
        prof_other: 0.5654,
        admin_support: 0.4298,
        public_admin: 0.02401,
        education: 0.1125,
        health: 0.282,
        social_care: 0.5218,
        arts_sport: 0.5072,
        personal_household: 0.3806,
      }),
      from.ilostatStatusKind.at(
        {
          agri: 'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 A01 A02 A03, 2025',
          mfg_light:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 C13 C14 C15 C16 C17 C18 C31 C32, 2025',
          mfg_process:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 C19 C20 C21 C22 C23, 2025',
          mfg_metal:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 C24 C25 C28 C33, 2025',
          mfg_elec_veh:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 C26 C27 C29 C30, 2025',
          utilities:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 D35 E36 E37 E38 E39, 2025',
          construction:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 F41 F42 F43, 2025',
          wholesale:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 G46, 2025',
          retail:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 G45 G47, 2025',
          transport:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 H49 H50 H51, 2025',
          logistics:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 H52 H53, 2025',
          hotels:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 I55, 2025',
          food_service:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 I56, 2025',
          info_comms:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 J58 J59 J60 J61 J62 J63, 2025',
          banking:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 K64 K66, 2025',
          insurance:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 K65, 2025',
          real_estate:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 L68, 2025',
          legal_account:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 M69, 2025',
          prof_other:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 M70 M71 M72 M73 M74 M75, 2025',
          admin_support:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 N77 N78 N79 N80 N81 N82, 2025',
          public_admin:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 O84 U99, 2025',
          education:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 P85, 2025',
          health:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 Q86, 2025',
          social_care:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 Q87 Q88, 2025',
          arts_sport:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 R90 R91 R92 R93, 2025',
          personal_household:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 S94 S95 S96 T97, 2025',
        },
        2025,
      ),
    ),
    measured(
      list('share', { mining: 0.06106 }),
      from.ilostatStatusKind.at(
        'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 B05 B06 B07 B08 B09, 2019',
        2019,
      ),
    ),
    measured(
      list('share', { mfg_food: 0.2961 }),
      from.ilostatStatusKind.at(
        'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 C10 C11 C12, 2024',
        2024,
      ),
    ),
  ),
  workers: estimated(
    list('share', {
      agri: 0.323339,
      mining: 0.004913,
      mfg_food: 0.036551,
      mfg_light: 0.035377,
      mfg_process: 0.012012,
      mfg_metal: 0.013341,
      mfg_elec_veh: 0.001344,
      utilities: 0.006202,
      construction: 0.061873,
      wholesale: 0.017101,
      retail: 0.144523,
      transport: 0.043558,
      logistics: 0.013954,
      hotels: 0.00355,
      food_service: 0.06119,
      info_comms: 0.008544,
      banking: 0.005814,
      insurance: 0.001226,
      real_estate: 0.002994,
      legal_account: 0.009033,
      prof_other: 0.01024,
      admin_support: 0.034983,
      public_admin: 0.030545,
      education: 0.036711,
      health: 0.020214,
      social_care: 0.002952,
      arts_sport: 0.006076,
      personal_household: 0.051838,
    }),
    method.sectorSplitOwn,
    from.workSurveys.at(
      'EMP_TEMP_SEX_EC2_NB_A (survey BA:19, 2025) for the split inside ISIC sections; EMP_2EMP_SEX_ECO_NB_A for the sections',
      2025,
      note.employmentBySector,
    ),
  ),
  soldToHouseholds: estimated(
    list('share', {
      agri: 0.32015,
      mining: 0.0042583,
      mfg_food: 0.59737,
      mfg_light: 0.25038,
      mfg_process: 0.070363,
      mfg_metal: 0.027675,
      mfg_elec_veh: 0.1852,
      utilities: 0.31405,
      construction: 0.0076629,
      wholesale: 0.31402,
      retail: 0.44639,
      transport: 0.29197,
      logistics: 0.2148,
      hotels: 0.66175,
      food_service: 0.70985,
      info_comms: 0.24062,
      banking: 0.34661,
      insurance: 0.4973,
      real_estate: 0.80445,
      legal_account: 0.04635,
      prof_other: 0.031563,
      admin_support: 0.12813,
      public_admin: 0.009109,
      education: 0.2495,
      health: 0.29441,
      social_care: 0.34897,
      arts_sport: 0.51148,
      personal_household: 0.60071,
    }),
    method.fillMedian,
    from.ourFill.at('Median of 8 countries: Upper-middle income', 2020, note.sectorHouseholdShare),
  ),
  soldAbroad: joined(
    estimated(
      list('share', { mining: 0.95 }),
      method.miningExportShare,
      from.cepiiBaci.at(
        'BACI HS22, version 202601, 2024: HS 2501-2519, 2524-2530, 2601-2617, 2701-2703, 2709, 2711, 7108 and rough gems sold abroad, 14.8% of GDP; sales of mining: 9.5% of GDP',
        2024,
        'Trade records show 1.55 times what mining sells here, so it stands at the most, 95%.',
      ),
    ),
    estimated(
      list('share', {
        agri: 0.17615,
        mfg_food: 0.18665,
        mfg_light: 0.1186,
        mfg_process: 0.18129,
        mfg_metal: 0.35497,
        mfg_elec_veh: 0.17781,
        utilities: 0.010245,
        construction: 0.00012488,
        wholesale: 0.10889,
        retail: 0.10889,
        transport: 0.076209,
        logistics: 0.12293,
        hotels: 0.031984,
        food_service: 0.031984,
        info_comms: 0.039883,
        banking: 0.011929,
        insurance: 0.011929,
        real_estate: 0.00645,
        legal_account: 0.062235,
        prof_other: 0.062235,
        admin_support: 0.062235,
        public_admin: 0.0000047124,
        education: 0.0024997,
        health: 0.00094608,
        social_care: 0.00094608,
        arts_sport: 0.052358,
        personal_household: 0.0050098,
      }),
      method.fillMedian,
      from.ourFill.at(
        'Median of 5 countries: Americas, Upper-middle income',
        2022,
        note.sectorExportShare,
      ),
    ),
  ),
  groups: estimated(
    list('share', {
      agri: {
        executive: 0.001747,
        knowledge: 0.006864,
        office: 0.001742,
        care: 0.001918,
        farming: 0.98121,
        trades: 0.005944,
        factory: 0.000576,
      },
      mining: {
        executive: 0.013616,
        knowledge: 0.148446,
        office: 0.051214,
        care: 0.040405,
        factory: 0.296793,
        trades: 0.437986,
        farming: 0.011541,
      },
      mfg_food: {
        executive: 0.009384,
        knowledge: 0.099819,
        office: 0.047732,
        care: 0.082015,
        farming: 0.051043,
        factory: 0.479178,
        trades: 0.230829,
      },
      mfg_light: {
        executive: 0.00786,
        knowledge: 0.054404,
        office: 0.022428,
        care: 0.041231,
        factory: 0.745092,
        trades: 0.125668,
        farming: 0.003317,
      },
      mfg_process: {
        executive: 0.030457,
        knowledge: 0.201626,
        office: 0.08602,
        care: 0.02693,
        farming: 0.059313,
        factory: 0.469574,
        trades: 0.126081,
      },
      mfg_metal: {
        executive: 0.007863,
        knowledge: 0.086895,
        office: 0.040543,
        care: 0.00903,
        factory: 0.784787,
        trades: 0.069074,
        farming: 0.001808,
      },
      mfg_elec_veh: {
        executive: 0.062951,
        knowledge: 0.259026,
        office: 0.039866,
        factory: 0.571321,
        trades: 0.065313,
        farming: 0.001523,
      },
      utilities: {
        executive: 0.015958,
        knowledge: 0.297796,
        office: 0.072239,
        care: 0.053445,
        trades: 0.560562,
      },
      construction: {
        executive: 0.005145,
        knowledge: 0.05245,
        office: 0.007732,
        care: 0.00413,
        trades: 0.930544,
      },
      wholesale: {
        executive: 0.02785,
        knowledge: 0.158267,
        office: 0.086505,
        services: 0.590278,
        care: 0.001382,
        trades: 0.116698,
        factory: 0.017977,
        farming: 0.001044,
      },
      retail: {
        executive: 0.006879,
        knowledge: 0.037066,
        office: 0.02847,
        services: 0.785489,
        care: 0.004531,
        trades: 0.077362,
        factory: 0.059856,
        farming: 0.000347,
      },
      transport: {
        executive: 0.003909,
        knowledge: 0.009011,
        office: 0.032651,
        care: 0.045839,
        trades: 0.90859,
      },
      logistics: {
        executive: 0.008554,
        knowledge: 0.052726,
        office: 0.141672,
        care: 0.041435,
        trades: 0.755613,
      },
      hotels: {
        executive: 0.017992,
        knowledge: 0.068419,
        office: 0.172179,
        services: 0.57896,
        care: 0.001644,
        farming: 0.012614,
        trades: 0.095117,
        factory: 0.053074,
      },
      food_service: {
        executive: 0.011142,
        knowledge: 0.012227,
        office: 0.002619,
        services: 0.903095,
        care: 0.004024,
        trades: 0.048944,
        factory: 0.017091,
        farming: 0.000858,
      },
      info_comms: {
        executive: 0.023518,
        knowledge: 0.58763,
        office: 0.076155,
        care: 0.169131,
        trades: 0.071965,
        factory: 0.071278,
        farming: 0.000323,
      },
      banking: {
        executive: 0.074273,
        knowledge: 0.468102,
        office: 0.412113,
        care: 0.008966,
        trades: 0.03607,
        farming: 0.000476,
      },
      insurance: { executive: 0.105072, knowledge: 0.818594, office: 0.076334 },
      real_estate: {
        executive: 0.009123,
        knowledge: 0.393504,
        office: 0.048899,
        care: 0.347281,
        farming: 0.099522,
        trades: 0.10167,
      },
      legal_account: {
        executive: 0.006686,
        knowledge: 0.878954,
        office: 0.085797,
        care: 0.002379,
        trades: 0.025597,
        farming: 0.000588,
      },
      prof_other: {
        executive: 0.018929,
        knowledge: 0.73919,
        office: 0.07223,
        care: 0.077956,
        trades: 0.068874,
        factory: 0.021457,
        farming: 0.001364,
      },
      admin_support: {
        executive: 0.006437,
        knowledge: 0.054081,
        office: 0.10477,
        services: 0.708051,
        care: 0.002157,
        farming: 0.067,
        trades: 0.049228,
        factory: 0.008276,
      },
      public_admin: {
        executive: 0.055033,
        care: 0.62428,
        knowledge: 0.113394,
        office: 0.059278,
        farming: 0.019124,
        trades: 0.115868,
        factory: 0.013023,
      },
      education: {
        executive: 0.028424,
        care: 0.812711,
        knowledge: 0.118646,
        office: 0.022125,
        farming: 0.002476,
        trades: 0.013955,
        factory: 0.001662,
      },
      health: {
        executive: 0.020536,
        care: 0.662341,
        knowledge: 0.204328,
        office: 0.057034,
        trades: 0.05246,
        factory: 0.002785,
        farming: 0.000516,
      },
      social_care: {
        executive: 0.031536,
        care: 0.853419,
        knowledge: 0.071896,
        office: 0.011409,
        farming: 0.000832,
        trades: 0.030908,
      },
      arts_sport: {
        executive: 0.018599,
        knowledge: 0.511904,
        office: 0.070563,
        services: 0.349236,
        care: 0.001564,
        farming: 0.012861,
        trades: 0.033363,
        factory: 0.001911,
      },
      personal_household: {
        executive: 0.005126,
        knowledge: 0.062846,
        office: 0.008429,
        services: 0.69978,
        care: 0.002018,
        farming: 0.011787,
        trades: 0.126162,
        factory: 0.083853,
      },
    }),
    method.groupBySector,
    from.workSurveys.at(
      'EMP_TEMP_SEX_OCU_EC2_NB_A (survey BA:19, 2025): ISCO major group x ISIC division',
      2025,
      note.groupBySector,
    ),
  ),
  buildsFor: estimated(
    list('share', { homes_new: 0.161, homes_renovation: 0.119, business: 0.508, state: 0.213 }),
    method.constructionShareFill,
    from.eurostatNamaA64P5.at(
      'Median of the 4 measured countries of upper-middle income, scaled so that the four add up to 1 (they added up to 0.983)',
      2023,
      note.constructionShareByBuyer,
    ),
  ),
  capital: estimated(
    list('ratio', {
      agri: 3.6387,
      mining: 3.9722,
      mfg_food: 1.9083,
      mfg_light: 1.9083,
      mfg_process: 1.9083,
      mfg_metal: 1.9083,
      mfg_elec_veh: 1.9083,
      utilities: 5.9051,
      construction: 0.9526,
      wholesale: 0.9961,
      retail: 0.9961,
      transport: 3.8993,
      logistics: 3.8993,
      hotels: 1.3136,
      food_service: 1.3136,
      info_comms: 1.5089,
      banking: 0.8191,
      insurance: 0.8191,
      real_estate: 1.2931,
      legal_account: 0.9402,
      prof_other: 0.9402,
      admin_support: 1.2988,
      public_admin: 5.9259,
      education: 1.5478,
      health: 1.0873,
      social_care: 1.0873,
      arts_sport: 2.6843,
      personal_household: 1.0132,
    }),
    method.capitalFill,
    from.eurostatNfaIndustry.at(
      {
        agri: 'Median of 35 measured countries in Europe and the OECD for this kind (3.6387); not scaled by the Penn World Table (5.6425): across the measured countries its capital per GDP does not follow what is measured here',
        mining:
          'Median of 34 measured countries in Europe and the OECD for this kind (3.9722); not scaled by the Penn World Table (5.6425): across the measured countries its capital per GDP does not follow what is measured here',
        utilities:
          'Median of 30 measured countries in Europe and the OECD for this kind (5.9051); not scaled by the Penn World Table (5.6425): across the measured countries its capital per GDP does not follow what is measured here',
        construction:
          'Median of 35 measured countries in Europe and the OECD for this kind (0.9526); not scaled by the Penn World Table (5.6425): across the measured countries its capital per GDP does not follow what is measured here',
        wholesale:
          'Median of 34 measured countries in Europe and the OECD for this kind (0.9961); not scaled by the Penn World Table (5.6425): across the measured countries its capital per GDP does not follow what is measured here',
        retail:
          'Median of 34 measured countries in Europe and the OECD for this kind (0.9961); not scaled by the Penn World Table (5.6425): across the measured countries its capital per GDP does not follow what is measured here',
        transport:
          'Median of 35 measured countries in Europe and the OECD for this kind (3.8993); not scaled by the Penn World Table (5.6425): across the measured countries its capital per GDP does not follow what is measured here',
        logistics:
          'Median of 35 measured countries in Europe and the OECD for this kind (3.8993); not scaled by the Penn World Table (5.6425): across the measured countries its capital per GDP does not follow what is measured here',
        hotels:
          'Median of 34 measured countries in Europe and the OECD for this kind (1.3136); not scaled by the Penn World Table (5.6425): across the measured countries its capital per GDP does not follow what is measured here',
        food_service:
          'Median of 34 measured countries in Europe and the OECD for this kind (1.3136); not scaled by the Penn World Table (5.6425): across the measured countries its capital per GDP does not follow what is measured here',
        info_comms:
          'Median of 35 measured countries in Europe and the OECD for this kind (1.5089); not scaled by the Penn World Table (5.6425): across the measured countries its capital per GDP does not follow what is measured here',
        banking:
          'Median of 35 measured countries in Europe and the OECD for this kind (0.8191); not scaled by the Penn World Table (5.6425): across the measured countries its capital per GDP does not follow what is measured here',
        insurance:
          'Median of 35 measured countries in Europe and the OECD for this kind (0.8191); not scaled by the Penn World Table (5.6425): across the measured countries its capital per GDP does not follow what is measured here',
        real_estate:
          'Median of 35 measured countries in Europe and the OECD for this kind (1.2931); not scaled by the Penn World Table (5.6425): across the measured countries its capital per GDP does not follow what is measured here',
        legal_account:
          'Median of 34 measured countries in Europe and the OECD for this kind (0.9402); not scaled by the Penn World Table (5.6425): across the measured countries its capital per GDP does not follow what is measured here',
        prof_other:
          'Median of 34 measured countries in Europe and the OECD for this kind (0.9402); not scaled by the Penn World Table (5.6425): across the measured countries its capital per GDP does not follow what is measured here',
        admin_support:
          'Median of 33 measured countries in Europe and the OECD for this kind (1.2988); not scaled by the Penn World Table (5.6425): across the measured countries its capital per GDP does not follow what is measured here',
        public_admin:
          'Median of 35 measured countries in Europe and the OECD for this kind (5.9259); not scaled by the Penn World Table (5.6425): across the measured countries its capital per GDP does not follow what is measured here',
        education:
          'Median of 35 measured countries in Europe and the OECD for this kind (1.5478); not scaled by the Penn World Table (5.6425): across the measured countries its capital per GDP does not follow what is measured here',
        health:
          'Median of 35 measured countries in Europe and the OECD for this kind (1.0873); not scaled by the Penn World Table (5.6425): across the measured countries its capital per GDP does not follow what is measured here',
        social_care:
          'Median of 35 measured countries in Europe and the OECD for this kind (1.0873); not scaled by the Penn World Table (5.6425): across the measured countries its capital per GDP does not follow what is measured here',
        arts_sport:
          'Median of 34 measured countries in Europe and the OECD for this kind (2.6843); not scaled by the Penn World Table (5.6425): across the measured countries its capital per GDP does not follow what is measured here',
        personal_household:
          'Median of 24 measured countries in Europe and the OECD for this kind (1.0132); not scaled by the Penn World Table (5.6425): across the measured countries its capital per GDP does not follow what is measured here',
        rest: 'Median of 35 measured countries in Europe and the OECD for this kind (1.9083); not scaled by the Penn World Table (5.6425): across the measured countries its capital per GDP does not follow what is measured here',
      },
      2023,
      note.capitalPerValueAdded,
    ),
  ),
  buysFrom: worldSupply,
};
