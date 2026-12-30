/** What machines can do of the work of each occupation, 0 to 1. The same in every country. Written by scripts/world/convert.mjs. */
import { estimated, joined, modelled } from '../kit/number';
import { list } from '../kit/table';
import * as method from '../methods';
import * as from from '../sources';

export const exposure = {
  programs: modelled(
    list('index', {
      farm_market: 0.1861,
      forest_fish: 0.1567,
      subsistence: 0.1222,
      farm_labour: 0.1072,
      metal_mach: 0.162,
      craft_print: 0.1999,
      food_garment: 0.1731,
      plant_ops: 0.1913,
      assemblers: 0.2884,
      build_trades: 0.1227,
      elec_trades: 0.2012,
      drivers: 0.1903,
      labourers: 0.1442,
      refuse_other: 0.2007,
      sales: 0.3387,
      personal_serv: 0.223,
      fast_food: 0.1563,
      cleaners: 0.1181,
      health_pro: 0.2625,
      health_assoc: 0.2455,
      teachers: 0.3331,
      care_personal: 0.1939,
      protect: 0.172,
      clerks_gen: 0.6309,
      clerks_cust: 0.5187,
      clerks_num: 0.5309,
      clerks_other: 0.5096,
      sci_eng: 0.3862,
      ict_pro: 0.542,
      bus_pro: 0.4943,
      legal_culture: 0.3588,
      tech_sci: 0.2922,
      bus_assoc: 0.4655,
      ict_tech: 0.4438,
      mgr_top: 0.3329,
      mgr_admin: 0.3865,
      mgr_prod: 0.355,
      mgr_hosp: 0.3736,
      doctors: 0.279,
      nurses: 0.2755,
      software: 0.5485,
      accountants: 0.5132,
      lawyers: 0.3495,
      shop_assist: 0.3845,
      cashiers: 0.3944,
      fastfood: 0.1831,
      delivery: 0.263,
      lorry: 0.2118,
      callcentre: 0.5808,
      primary_teach: 0.2347,
    }),
    from.iloGenai2025.at(
      {
        farm_market:
          'ILO Working Paper 140 task-level scores (output_data.json), mean over 9 ISCO-08 4-digit occupations under ISCO 61',
        forest_fish:
          'ILO Working Paper 140 task-level scores (output_data.json), mean over 5 ISCO-08 4-digit occupations under ISCO 62',
        subsistence:
          'ILO Working Paper 140 task-level scores (output_data.json), mean over 4 ISCO-08 4-digit occupations under ISCO 63',
        farm_labour:
          'ILO Working Paper 140 task-level scores (output_data.json), mean over 6 ISCO-08 4-digit occupations under ISCO 92',
        metal_mach:
          'ILO Working Paper 140 task-level scores (output_data.json), mean over 13 ISCO-08 4-digit occupations under ISCO 72',
        craft_print:
          'ILO Working Paper 140 task-level scores (output_data.json), mean over 11 ISCO-08 4-digit occupations under ISCO 73',
        food_garment:
          'ILO Working Paper 140 task-level scores (output_data.json), mean over 20 ISCO-08 4-digit occupations under ISCO 75',
        plant_ops:
          'ILO Working Paper 140 task-level scores (output_data.json), mean over 25 ISCO-08 4-digit occupations under ISCO 81',
        assemblers:
          'ILO Working Paper 140 task-level scores (output_data.json), mean over 3 ISCO-08 4-digit occupations under ISCO 82',
        build_trades:
          'ILO Working Paper 140 task-level scores (output_data.json), mean over 16 ISCO-08 4-digit occupations under ISCO 71',
        elec_trades:
          'ILO Working Paper 140 task-level scores (output_data.json), mean over 5 ISCO-08 4-digit occupations under ISCO 74',
        drivers:
          'ILO Working Paper 140 task-level scores (output_data.json), mean over 11 ISCO-08 4-digit occupations under ISCO 83',
        labourers:
          'ILO Working Paper 140 task-level scores (output_data.json), mean over 9 ISCO-08 4-digit occupations under ISCO 93',
        refuse_other:
          'ILO Working Paper 140 task-level scores (output_data.json), mean over 8 ISCO-08 4-digit occupations under ISCO 96',
        sales:
          'ILO Working Paper 140 task-level scores (output_data.json), mean over 14 ISCO-08 4-digit occupations under ISCO 52;95',
        personal_serv:
          'ILO Working Paper 140 task-level scores (output_data.json), mean over 17 ISCO-08 4-digit occupations under ISCO 51',
        fast_food:
          'ILO Working Paper 140 task-level scores (output_data.json), mean over 2 ISCO-08 4-digit occupations under ISCO 94',
        cleaners:
          'ILO Working Paper 140 task-level scores (output_data.json), mean over 6 ISCO-08 4-digit occupations under ISCO 91',
        health_pro:
          'ILO Working Paper 140 task-level scores (output_data.json), mean over 15 ISCO-08 4-digit occupations under ISCO 22',
        health_assoc:
          'ILO Working Paper 140 task-level scores (output_data.json), mean over 17 ISCO-08 4-digit occupations under ISCO 32',
        teachers:
          'ILO Working Paper 140 task-level scores (output_data.json), mean over 12 ISCO-08 4-digit occupations under ISCO 23',
        care_personal:
          'ILO Working Paper 140 task-level scores (output_data.json), mean over 5 ISCO-08 4-digit occupations under ISCO 53',
        protect:
          'ILO Working Paper 140 task-level scores (output_data.json), mean over 5 ISCO-08 4-digit occupations under ISCO 54',
        clerks_gen:
          'ILO Working Paper 140 task-level scores (output_data.json), mean over 4 ISCO-08 4-digit occupations under ISCO 41',
        clerks_cust:
          'ILO Working Paper 140 task-level scores (output_data.json), mean over 12 ISCO-08 4-digit occupations under ISCO 42',
        clerks_num:
          'ILO Working Paper 140 task-level scores (output_data.json), mean over 6 ISCO-08 4-digit occupations under ISCO 43',
        clerks_other:
          'ILO Working Paper 140 task-level scores (output_data.json), mean over 7 ISCO-08 4-digit occupations under ISCO 44',
        sci_eng:
          'ILO Working Paper 140 task-level scores (output_data.json), mean over 24 ISCO-08 4-digit occupations under ISCO 21',
        ict_pro:
          'ILO Working Paper 140 task-level scores (output_data.json), mean over 9 ISCO-08 4-digit occupations under ISCO 25',
        bus_pro:
          'ILO Working Paper 140 task-level scores (output_data.json), mean over 11 ISCO-08 4-digit occupations under ISCO 24',
        legal_culture:
          'ILO Working Paper 140 task-level scores (output_data.json), mean over 31 ISCO-08 4-digit occupations under ISCO 26;34',
        tech_sci:
          'ILO Working Paper 140 task-level scores (output_data.json), mean over 25 ISCO-08 4-digit occupations under ISCO 31',
        bus_assoc:
          'ILO Working Paper 140 task-level scores (output_data.json), mean over 24 ISCO-08 4-digit occupations under ISCO 33',
        ict_tech:
          'ILO Working Paper 140 task-level scores (output_data.json), mean over 6 ISCO-08 4-digit occupations under ISCO 35',
        mgr_top:
          'ILO Working Paper 140 task-level scores (output_data.json), mean over 5 ISCO-08 4-digit occupations under ISCO 11',
        mgr_admin:
          'ILO Working Paper 140 task-level scores (output_data.json), mean over 7 ISCO-08 4-digit occupations under ISCO 12',
        mgr_prod:
          'ILO Working Paper 140 task-level scores (output_data.json), mean over 14 ISCO-08 4-digit occupations under ISCO 13',
        mgr_hosp:
          'ILO Working Paper 140 task-level scores (output_data.json), mean over 4 ISCO-08 4-digit occupations under ISCO 14',
        doctors:
          'ILO Working Paper 140 task-level scores (output_data.json), mean over 2 ISCO-08 4-digit occupations under ISCO 221',
        nurses:
          'ILO Working Paper 140 task-level scores (output_data.json), mean over 2 ISCO-08 4-digit occupations under ISCO 222',
        software:
          'ILO Working Paper 140 task-level scores (output_data.json), mean over 5 ISCO-08 4-digit occupations under ISCO 251',
        accountants:
          'ILO Working Paper 140 task-level scores (output_data.json), mean over 1 ISCO-08 4-digit occupations under ISCO 2411',
        lawyers:
          'ILO Working Paper 140 task-level scores (output_data.json), mean over 3 ISCO-08 4-digit occupations under ISCO 261',
        shop_assist:
          'ILO Working Paper 140 task-level scores (output_data.json), mean over 1 ISCO-08 4-digit occupations under ISCO 5223',
        cashiers:
          'ILO Working Paper 140 task-level scores (output_data.json), mean over 1 ISCO-08 4-digit occupations under ISCO 523',
        fastfood:
          'ILO Working Paper 140 task-level scores (output_data.json), mean over 1 ISCO-08 4-digit occupations under ISCO 9411',
        delivery:
          'ILO Working Paper 140 task-level scores (output_data.json), mean over 2 ISCO-08 4-digit occupations under ISCO 832',
        lorry:
          'ILO Working Paper 140 task-level scores (output_data.json), mean over 2 ISCO-08 4-digit occupations under ISCO 833',
        callcentre:
          'ILO Working Paper 140 task-level scores (output_data.json), mean over 1 ISCO-08 4-digit occupations under ISCO 4222',
        primary_teach:
          'ILO Working Paper 140 task-level scores (output_data.json), mean over 2 ISCO-08 4-digit occupations under ISCO 234',
      },
      2025,
      {
        sales:
          "Exposure to generative AI, not to robots. 7% of its 4-digit occupations are in the ILO's two highest exposure gradients.",
        health_assoc:
          "Exposure to generative AI, not to robots. 6% of its 4-digit occupations are in the ILO's two highest exposure gradients.",
        clerks_gen:
          "Exposure to generative AI, not to robots. 100% of its 4-digit occupations are in the ILO's two highest exposure gradients.",
        clerks_cust:
          "Exposure to generative AI, not to robots. 67% of its 4-digit occupations are in the ILO's two highest exposure gradients.",
        clerks_num:
          "Exposure to generative AI, not to robots. 67% of its 4-digit occupations are in the ILO's two highest exposure gradients.",
        clerks_other:
          "Exposure to generative AI, not to robots. 57% of its 4-digit occupations are in the ILO's two highest exposure gradients.",
        sci_eng:
          "Exposure to generative AI, not to robots. 8% of its 4-digit occupations are in the ILO's two highest exposure gradients.",
        ict_pro:
          "Exposure to generative AI, not to robots. 78% of its 4-digit occupations are in the ILO's two highest exposure gradients.",
        bus_pro:
          "Exposure to generative AI, not to robots. 55% of its 4-digit occupations are in the ILO's two highest exposure gradients.",
        legal_culture:
          "Exposure to generative AI, not to robots. 16% of its 4-digit occupations are in the ILO's two highest exposure gradients.",
        bus_assoc:
          "Exposure to generative AI, not to robots. 33% of its 4-digit occupations are in the ILO's two highest exposure gradients.",
        ict_tech:
          "Exposure to generative AI, not to robots. 17% of its 4-digit occupations are in the ILO's two highest exposure gradients.",
        software:
          "Exposure to generative AI, not to robots. 80% of its 4-digit occupations are in the ILO's two highest exposure gradients.",
        accountants:
          "Exposure to generative AI, not to robots. 100% of its 4-digit occupations are in the ILO's two highest exposure gradients.",
        callcentre:
          "Exposure to generative AI, not to robots. 100% of its 4-digit occupations are in the ILO's two highest exposure gradients.",
        rest: "Exposure to generative AI, not to robots. 0% of its 4-digit occupations are in the ILO's two highest exposure gradients.",
      },
    ),
    method.exposureIscoMean,
  ),
  robots: joined(
    modelled(
      list('index', {
        farm_market: 0.455,
        forest_fish: 0.414,
        farm_labour: 0.686,
        metal_mach: 0.652,
        craft_print: 0.649,
        food_garment: 0.706,
        plant_ops: 0.766,
        assemblers: 0.655,
        build_trades: 0.665,
        elec_trades: 0.429,
        drivers: 0.714,
        labourers: 0.806,
        refuse_other: 0.645,
        sales: 0.436,
        personal_serv: 0.369,
        fast_food: 0.924,
        cleaners: 0.702,
        health_pro: 0.1,
        health_assoc: 0.23,
        teachers: 0.04,
        care_personal: 0.329,
        protect: 0.247,
        armed: 0.422,
        clerks_gen: 0.237,
        clerks_cust: 0.172,
        clerks_num: 0.177,
        clerks_other: 0.354,
        sci_eng: 0.145,
        ict_pro: 0.05,
        bus_pro: 0.016,
        legal_culture: 0.099,
        tech_sci: 0.39,
        bus_assoc: 0.072,
        ict_tech: 0.182,
        mgr_top: 0.013,
        mgr_admin: 0.014,
        mgr_prod: 0.05,
        mgr_hosp: 0.128,
        doctors: 0.005,
        nurses: 0.018,
        software: 0.06,
        accountants: 0.016,
        lawyers: 0.002,
        shop_assist: 0.456,
        cashiers: 0.507,
        fastfood: 0.882,
        delivery: 0.781,
        lorry: 0.773,
        callcentre: 0.092,
        primary_teach: 0.144,
      }),
      from.anthropicRobotExposure.at(
        {
          farm_market:
            'robot_exposure_tasks.csv, share of working time in tasks of tier E1 to E3, mean over 10 ISCO-08 4-digit groups under ISCO 61 (10 O*NET occupations, ESCO-O*NET crosswalk)',
          forest_fish:
            'robot_exposure_tasks.csv, share of working time in tasks of tier E1 to E3, mean over 6 ISCO-08 4-digit groups under ISCO 62 (11 O*NET occupations, ESCO-O*NET crosswalk)',
          farm_labour:
            'robot_exposure_tasks.csv, share of working time in tasks of tier E1 to E3, mean over 7 ISCO-08 4-digit groups under ISCO 92 (13 O*NET occupations, ESCO-O*NET crosswalk)',
          metal_mach:
            'robot_exposure_tasks.csv, share of working time in tasks of tier E1 to E3, mean over 13 ISCO-08 4-digit groups under ISCO 72 (70 O*NET occupations, ESCO-O*NET crosswalk)',
          craft_print:
            'robot_exposure_tasks.csv, share of working time in tasks of tier E1 to E3, mean over 11 ISCO-08 4-digit groups under ISCO 73 (31 O*NET occupations, ESCO-O*NET crosswalk)',
          food_garment:
            'robot_exposure_tasks.csv, share of working time in tasks of tier E1 to E3, mean over 18 ISCO-08 4-digit groups under ISCO 75 (45 O*NET occupations, ESCO-O*NET crosswalk)',
          plant_ops:
            'robot_exposure_tasks.csv, share of working time in tasks of tier E1 to E3, mean over 26 ISCO-08 4-digit groups under ISCO 81 (83 O*NET occupations, ESCO-O*NET crosswalk)',
          assemblers:
            'robot_exposure_tasks.csv, share of working time in tasks of tier E1 to E3, mean over 4 ISCO-08 4-digit groups under ISCO 82 (19 O*NET occupations, ESCO-O*NET crosswalk)',
          build_trades:
            'robot_exposure_tasks.csv, share of working time in tasks of tier E1 to E3, mean over 16 ISCO-08 4-digit groups under ISCO 71 (48 O*NET occupations, ESCO-O*NET crosswalk)',
          elec_trades:
            'robot_exposure_tasks.csv, share of working time in tasks of tier E1 to E3, mean over 5 ISCO-08 4-digit groups under ISCO 74 (31 O*NET occupations, ESCO-O*NET crosswalk)',
          drivers:
            'robot_exposure_tasks.csv, share of working time in tasks of tier E1 to E3, mean over 11 ISCO-08 4-digit groups under ISCO 83 (44 O*NET occupations, ESCO-O*NET crosswalk)',
          labourers:
            'robot_exposure_tasks.csv, share of working time in tasks of tier E1 to E3, mean over 8 ISCO-08 4-digit groups under ISCO 93 (23 O*NET occupations, ESCO-O*NET crosswalk)',
          refuse_other:
            'robot_exposure_tasks.csv, share of working time in tasks of tier E1 to E3, mean over 6 ISCO-08 4-digit groups under ISCO 96 (13 O*NET occupations, ESCO-O*NET crosswalk)',
          sales:
            'robot_exposure_tasks.csv, share of working time in tasks of tier E1 to E3, mean over 13 ISCO-08 4-digit groups under ISCO 52, 95 (26 O*NET occupations, ESCO-O*NET crosswalk)',
          personal_serv:
            'robot_exposure_tasks.csv, share of working time in tasks of tier E1 to E3, mean over 15 ISCO-08 4-digit groups under ISCO 51 (52 O*NET occupations, ESCO-O*NET crosswalk)',
          fast_food:
            'robot_exposure_tasks.csv, share of working time in tasks of tier E1 to E3, mean over 2 ISCO-08 4-digit groups under ISCO 94 (7 O*NET occupations, ESCO-O*NET crosswalk)',
          cleaners:
            'robot_exposure_tasks.csv, share of working time in tasks of tier E1 to E3, mean over 6 ISCO-08 4-digit groups under ISCO 91 (8 O*NET occupations, ESCO-O*NET crosswalk)',
          health_pro:
            'robot_exposure_tasks.csv, share of working time in tasks of tier E1 to E3, mean over 14 ISCO-08 4-digit groups under ISCO 22 (75 O*NET occupations, ESCO-O*NET crosswalk)',
          health_assoc:
            'robot_exposure_tasks.csv, share of working time in tasks of tier E1 to E3, mean over 15 ISCO-08 4-digit groups under ISCO 32 (61 O*NET occupations, ESCO-O*NET crosswalk)',
          teachers:
            'robot_exposure_tasks.csv, share of working time in tasks of tier E1 to E3, mean over 12 ISCO-08 4-digit groups under ISCO 23 (64 O*NET occupations, ESCO-O*NET crosswalk)',
          care_personal:
            'robot_exposure_tasks.csv, share of working time in tasks of tier E1 to E3, mean over 5 ISCO-08 4-digit groups under ISCO 53 (19 O*NET occupations, ESCO-O*NET crosswalk)',
          protect:
            'robot_exposure_tasks.csv, share of working time in tasks of tier E1 to E3, mean over 5 ISCO-08 4-digit groups under ISCO 54 (15 O*NET occupations, ESCO-O*NET crosswalk)',
          armed:
            'robot_exposure_tasks.csv, share of working time in tasks of tier E1 to E3, mean over 1 ISCO-08 4-digit groups under ISCO 01, 02, 03 (3 O*NET occupations, ESCO-O*NET crosswalk)',
          clerks_gen:
            'robot_exposure_tasks.csv, share of working time in tasks of tier E1 to E3, mean over 4 ISCO-08 4-digit groups under ISCO 41 (12 O*NET occupations, ESCO-O*NET crosswalk)',
          clerks_cust:
            'robot_exposure_tasks.csv, share of working time in tasks of tier E1 to E3, mean over 11 ISCO-08 4-digit groups under ISCO 42 (32 O*NET occupations, ESCO-O*NET crosswalk)',
          clerks_num:
            'robot_exposure_tasks.csv, share of working time in tasks of tier E1 to E3, mean over 6 ISCO-08 4-digit groups under ISCO 43 (30 O*NET occupations, ESCO-O*NET crosswalk)',
          clerks_other:
            'robot_exposure_tasks.csv, share of working time in tasks of tier E1 to E3, mean over 6 ISCO-08 4-digit groups under ISCO 44 (15 O*NET occupations, ESCO-O*NET crosswalk)',
          sci_eng:
            'robot_exposure_tasks.csv, share of working time in tasks of tier E1 to E3, mean over 23 ISCO-08 4-digit groups under ISCO 21 (143 O*NET occupations, ESCO-O*NET crosswalk)',
          ict_pro:
            'robot_exposure_tasks.csv, share of working time in tasks of tier E1 to E3, mean over 9 ISCO-08 4-digit groups under ISCO 25 (34 O*NET occupations, ESCO-O*NET crosswalk)',
          bus_pro:
            'robot_exposure_tasks.csv, share of working time in tasks of tier E1 to E3, mean over 11 ISCO-08 4-digit groups under ISCO 24 (63 O*NET occupations, ESCO-O*NET crosswalk)',
          legal_culture:
            'robot_exposure_tasks.csv, share of working time in tasks of tier E1 to E3, mean over 32 ISCO-08 4-digit groups under ISCO 26, 34 (131 O*NET occupations, ESCO-O*NET crosswalk)',
          tech_sci:
            'robot_exposure_tasks.csv, share of working time in tasks of tier E1 to E3, mean over 25 ISCO-08 4-digit groups under ISCO 31 (144 O*NET occupations, ESCO-O*NET crosswalk)',
          bus_assoc:
            'robot_exposure_tasks.csv, share of working time in tasks of tier E1 to E3, mean over 24 ISCO-08 4-digit groups under ISCO 33 (104 O*NET occupations, ESCO-O*NET crosswalk)',
          ict_tech:
            'robot_exposure_tasks.csv, share of working time in tasks of tier E1 to E3, mean over 5 ISCO-08 4-digit groups under ISCO 35 (15 O*NET occupations, ESCO-O*NET crosswalk)',
          mgr_top:
            'robot_exposure_tasks.csv, share of working time in tasks of tier E1 to E3, mean over 4 ISCO-08 4-digit groups under ISCO 11 (7 O*NET occupations, ESCO-O*NET crosswalk)',
          mgr_admin:
            'robot_exposure_tasks.csv, share of working time in tasks of tier E1 to E3, mean over 7 ISCO-08 4-digit groups under ISCO 12 (39 O*NET occupations, ESCO-O*NET crosswalk)',
          mgr_prod:
            'robot_exposure_tasks.csv, share of working time in tasks of tier E1 to E3, mean over 13 ISCO-08 4-digit groups under ISCO 13 (45 O*NET occupations, ESCO-O*NET crosswalk)',
          mgr_hosp:
            'robot_exposure_tasks.csv, share of working time in tasks of tier E1 to E3, mean over 5 ISCO-08 4-digit groups under ISCO 14 (15 O*NET occupations, ESCO-O*NET crosswalk)',
          doctors:
            'robot_exposure_tasks.csv, share of working time in tasks of tier E1 to E3, mean over 2 ISCO-08 4-digit groups under ISCO 221 (22 O*NET occupations, ESCO-O*NET crosswalk)',
          nurses:
            'robot_exposure_tasks.csv, share of working time in tasks of tier E1 to E3, mean over 2 ISCO-08 4-digit groups under ISCO 222 (9 O*NET occupations, ESCO-O*NET crosswalk)',
          software:
            'robot_exposure_tasks.csv, share of working time in tasks of tier E1 to E3, mean over 5 ISCO-08 4-digit groups under ISCO 251 (23 O*NET occupations, ESCO-O*NET crosswalk)',
          accountants:
            'robot_exposure_tasks.csv, share of working time in tasks of tier E1 to E3, mean over 1 ISCO-08 4-digit groups under ISCO 2411 (8 O*NET occupations, ESCO-O*NET crosswalk)',
          lawyers:
            'robot_exposure_tasks.csv, share of working time in tasks of tier E1 to E3, mean over 3 ISCO-08 4-digit groups under ISCO 261 (8 O*NET occupations, ESCO-O*NET crosswalk)',
          shop_assist:
            'robot_exposure_tasks.csv, share of working time in tasks of tier E1 to E3, mean over 1 ISCO-08 4-digit groups under ISCO 5223 (6 O*NET occupations, ESCO-O*NET crosswalk)',
          cashiers:
            'robot_exposure_tasks.csv, share of working time in tasks of tier E1 to E3, mean over 1 ISCO-08 4-digit groups under ISCO 523 (4 O*NET occupations, ESCO-O*NET crosswalk)',
          fastfood:
            'robot_exposure_tasks.csv, share of working time in tasks of tier E1 to E3, mean over 1 ISCO-08 4-digit groups under ISCO 9411 (5 O*NET occupations, ESCO-O*NET crosswalk)',
          delivery:
            'robot_exposure_tasks.csv, share of working time in tasks of tier E1 to E3, mean over 2 ISCO-08 4-digit groups under ISCO 832 (7 O*NET occupations, ESCO-O*NET crosswalk)',
          lorry:
            'robot_exposure_tasks.csv, share of working time in tasks of tier E1 to E3, mean over 2 ISCO-08 4-digit groups under ISCO 833 (13 O*NET occupations, ESCO-O*NET crosswalk)',
          callcentre:
            'robot_exposure_tasks.csv, share of working time in tasks of tier E1 to E3, mean over 1 ISCO-08 4-digit groups under ISCO 4222 (3 O*NET occupations, ESCO-O*NET crosswalk)',
          primary_teach:
            'robot_exposure_tasks.csv, share of working time in tasks of tier E1 to E3, mean over 2 ISCO-08 4-digit groups under ISCO 234 (3 O*NET occupations, ESCO-O*NET crosswalk)',
        },
        2026,
        {
          farm_market:
            'Robots shown today can do this share of the working time, at least in a setting built for them. In settings built for people or taken as found (tiers E2 and E3): 35.4%. US task lists.',
          forest_fish:
            'Robots shown today can do this share of the working time, at least in a setting built for them. In settings built for people or taken as found (tiers E2 and E3): 24.6%. US task lists.',
          farm_labour:
            'Robots shown today can do this share of the working time, at least in a setting built for them. In settings built for people or taken as found (tiers E2 and E3): 37.7%. US task lists.',
          metal_mach:
            'Robots shown today can do this share of the working time, at least in a setting built for them. In settings built for people or taken as found (tiers E2 and E3): 7.7%. US task lists.',
          craft_print:
            'Robots shown today can do this share of the working time, at least in a setting built for them. In settings built for people or taken as found (tiers E2 and E3): 6.2%. US task lists.',
          food_garment:
            'Robots shown today can do this share of the working time, at least in a setting built for them. In settings built for people or taken as found (tiers E2 and E3): 12%. US task lists.',
          plant_ops:
            'Robots shown today can do this share of the working time, at least in a setting built for them. In settings built for people or taken as found (tiers E2 and E3): 21.4%. US task lists.',
          assemblers:
            'Robots shown today can do this share of the working time, at least in a setting built for them. In settings built for people or taken as found (tiers E2 and E3): 4.9%. US task lists.',
          build_trades:
            'Robots shown today can do this share of the working time, at least in a setting built for them. In settings built for people or taken as found (tiers E2 and E3): 7.9%. US task lists.',
          drivers:
            'Robots shown today can do this share of the working time, at least in a setting built for them. In settings built for people or taken as found (tiers E2 and E3): 49.9%. US task lists.',
          labourers:
            'Robots shown today can do this share of the working time, at least in a setting built for them. In settings built for people or taken as found (tiers E2 and E3): 31.7%. US task lists.',
          refuse_other:
            'Robots shown today can do this share of the working time, at least in a setting built for them. In settings built for people or taken as found (tiers E2 and E3): 39.2%. US task lists.',
          sales:
            'Robots shown today can do this share of the working time, at least in a setting built for them. In settings built for people or taken as found (tiers E2 and E3): 20.8%. US task lists.',
          personal_serv:
            'Robots shown today can do this share of the working time, at least in a setting built for them. In settings built for people or taken as found (tiers E2 and E3): 12.8%. US task lists.',
          fast_food:
            'Robots shown today can do this share of the working time, at least in a setting built for them. In settings built for people or taken as found (tiers E2 and E3): 20.8%. US task lists.',
          cleaners:
            'Robots shown today can do this share of the working time, at least in a setting built for them. In settings built for people or taken as found (tiers E2 and E3): 17.7%. US task lists.',
          health_pro:
            'Robots shown today can do this share of the working time, at least in a setting built for them. In settings built for people or taken as found (tiers E2 and E3): 3.2%. US task lists.',
          health_assoc:
            'Robots shown today can do this share of the working time, at least in a setting built for them. In settings built for people or taken as found (tiers E2 and E3): 5%. US task lists.',
          teachers:
            'Robots shown today can do this share of the working time, at least in a setting built for them. In settings built for people or taken as found (tiers E2 and E3): 0.2%. US task lists.',
          care_personal:
            'Robots shown today can do this share of the working time, at least in a setting built for them. In settings built for people or taken as found (tiers E2 and E3): 8.2%. US task lists.',
          protect:
            'Robots shown today can do this share of the working time, at least in a setting built for them. In settings built for people or taken as found (tiers E2 and E3): 9.2%. US task lists.',
          armed:
            'Robots shown today can do this share of the working time, at least in a setting built for them. In settings built for people or taken as found (tiers E2 and E3): 31.3%. US task lists.',
          clerks_gen:
            'Robots shown today can do this share of the working time, at least in a setting built for them. In settings built for people or taken as found (tiers E2 and E3): 2.3%. US task lists.',
          clerks_cust:
            'Robots shown today can do this share of the working time, at least in a setting built for them. In settings built for people or taken as found (tiers E2 and E3): 9.4%. US task lists.',
          clerks_other:
            'Robots shown today can do this share of the working time, at least in a setting built for them. In settings built for people or taken as found (tiers E2 and E3): 8.1%. US task lists.',
          sci_eng:
            'Robots shown today can do this share of the working time, at least in a setting built for them. In settings built for people or taken as found (tiers E2 and E3): 4.5%. US task lists.',
          ict_pro:
            'Robots shown today can do this share of the working time, at least in a setting built for them. In settings built for people or taken as found (tiers E2 and E3): 0.6%. US task lists.',
          bus_pro:
            'Robots shown today can do this share of the working time, at least in a setting built for them. In settings built for people or taken as found (tiers E2 and E3): 0.6%. US task lists.',
          legal_culture:
            'Robots shown today can do this share of the working time, at least in a setting built for them. In settings built for people or taken as found (tiers E2 and E3): 1.6%. US task lists.',
          tech_sci:
            'Robots shown today can do this share of the working time, at least in a setting built for them. In settings built for people or taken as found (tiers E2 and E3): 14%. US task lists.',
          bus_assoc:
            'Robots shown today can do this share of the working time, at least in a setting built for them. In settings built for people or taken as found (tiers E2 and E3): 1.9%. US task lists.',
          ict_tech:
            'Robots shown today can do this share of the working time, at least in a setting built for them. In settings built for people or taken as found (tiers E2 and E3): 3.8%. US task lists.',
          mgr_top:
            'Robots shown today can do this share of the working time, at least in a setting built for them. In settings built for people or taken as found (tiers E2 and E3): 0.5%. US task lists.',
          mgr_admin:
            'Robots shown today can do this share of the working time, at least in a setting built for them. In settings built for people or taken as found (tiers E2 and E3): 0.4%. US task lists.',
          mgr_hosp:
            'Robots shown today can do this share of the working time, at least in a setting built for them. In settings built for people or taken as found (tiers E2 and E3): 4.5%. US task lists.',
          doctors:
            'Robots shown today can do this share of the working time, at least in a setting built for them. In settings built for people or taken as found (tiers E2 and E3): 0.3%. US task lists.',
          nurses:
            'Robots shown today can do this share of the working time, at least in a setting built for them. In settings built for people or taken as found (tiers E2 and E3): 0.2%. US task lists.',
          software:
            'Robots shown today can do this share of the working time, at least in a setting built for them. In settings built for people or taken as found (tiers E2 and E3): 1.1%. US task lists.',
          accountants:
            'Robots shown today can do this share of the working time, at least in a setting built for them. In settings built for people or taken as found (tiers E2 and E3): 0.6%. US task lists.',
          lawyers:
            'Robots shown today can do this share of the working time, at least in a setting built for them. In settings built for people or taken as found (tiers E2 and E3): 0%. US task lists.',
          shop_assist:
            'Robots shown today can do this share of the working time, at least in a setting built for them. In settings built for people or taken as found (tiers E2 and E3): 7.6%. US task lists.',
          cashiers:
            'Robots shown today can do this share of the working time, at least in a setting built for them. In settings built for people or taken as found (tiers E2 and E3): 33.9%. US task lists.',
          fastfood:
            'Robots shown today can do this share of the working time, at least in a setting built for them. In settings built for people or taken as found (tiers E2 and E3): 11.9%. US task lists.',
          delivery:
            'Robots shown today can do this share of the working time, at least in a setting built for them. In settings built for people or taken as found (tiers E2 and E3): 58.8%. US task lists.',
          lorry:
            'Robots shown today can do this share of the working time, at least in a setting built for them. In settings built for people or taken as found (tiers E2 and E3): 61.8%. US task lists.',
          callcentre:
            'Robots shown today can do this share of the working time, at least in a setting built for them. In settings built for people or taken as found (tiers E2 and E3): 1.9%. US task lists.',
          primary_teach:
            'Robots shown today can do this share of the working time, at least in a setting built for them. In settings built for people or taken as found (tiers E2 and E3): 0%. US task lists.',
          rest: 'Robots shown today can do this share of the working time, at least in a setting built for them. In settings built for people or taken as found (tiers E2 and E3): 3.6%. US task lists.',
        },
      ),
      method.robotExposureIsco,
    ),
    estimated(
      list('index', { subsistence: 0.518 }),
      method.robotExposureGroup,
      from.anthropicRobotExposure.at(
        'mean of farm_market, forest_fish, farm_labour (group farming)',
        2026,
        'No US occupation matches this work, so it takes the mean of the measured occupations of its group.',
      ),
    ),
  ),
};
