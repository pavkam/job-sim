/** Single shops, offices and factories of this kind that open in a normal year, also of a company that is there already, as a year's share of all that were active in that year. */
import { measured, share, words } from '../../kit/number';
import { row } from '../../kit/table';
import * as method from '../../methods';
import * as from from '../../sources';
import type { ByCountry } from '../../kit/estimate';

const columns = [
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
  'education',
  'health',
  'social_care',
  'arts_sport',
  'personal_household',
] as const;

export const placesOpen = {
  USA: measured(
    share(
      row(columns)([
        0.08687, 0.09457, 0.06916, 0.05432, 0.04884, 0.06001, 0.07329, 0.1171, 0.06531, 0.07437,
        0.1438, 0.09424, 0.08678, 0.1007, 0.113, 0.06971, 0.08846, 0.119, 0.07459, 0.117, 0.1075,
        0.09874, 0.08509, 0.0854, 0.125, 0.0824,
      ]),
    ),
    from.censusBds.at(
      words('bds2023_vcn4, estabs_entry, NAICS ', {
        mining: '2111 2121 2122 2123 2131',
        mfg_food: '3111 3112 3113 3114 3115 3116 3117 3118 3119 3121 3122',
        mfg_light:
          '3131 3132 3133 3141 3149 3151 3152 3159 3161 3162 3169 3211 3212 3219 3221 3222 3231 3371 3372 3379 3391 3399',
        mfg_process: '3241 3251 3252 3253 3254 3255 3256 3259 3261 3262 3271 3272 3273 3274 3279',
        mfg_metal:
          '3311 3312 3313 3314 3315 3321 3322 3323 3324 3325 3326 3327 3328 3329 3331 3332 3333 3334 3335 3336 3339',
        mfg_elec_veh:
          '3341 3342 3343 3344 3345 3346 3351 3352 3353 3359 3361 3362 3363 3364 3365 3366 3369',
        utilities: '2211 2212 2213 5621 5622 5629',
        construction: '2361 2362 2371 2372 2373 2379 2381 2382 2383 2389',
        wholesale:
          '4231 4232 4233 4234 4235 4236 4237 4238 4239 4241 4242 4243 4244 4245 4246 4247 4248 4249 4251',
        retail:
          '4411 4412 4413 4421 4422 4431 4441 4442 4451 4452 4453 4461 4471 4481 4482 4483 4511 4512 4522 4523 4531 4532 4533 4539 4541 4542 4543 8111',
        transport:
          '4811 4812 4831 4832 4841 4842 4851 4852 4853 4854 4855 4859 4861 4862 4869 4871 4872 4879',
        logistics: '4881 4882 4883 4884 4885 4889 4921 4922 4931',
        hotels: '7211 7212 7213',
        food_service: '7223 7224 7225',
        info_comms: '5111 5112 5121 5122 5151 5152 5173 5174 5179 5182 5191 5415',
        banking: '5211 5221 5222 5223 5231 5232 5239 5259',
        insurance: '5241 5242',
        real_estate: '5311 5312 5313',
        legal_account: '5411 5412',
        prof_other: '5413 5414 5416 5417 5418 5419 5511',
        admin_support: '5321 5322 5323 5324 5331 5611 5612 5613 5614 5615 5616 5617 5619',
        education: '6111 6112 6113 6114 6115 6116 6117',
        health: '6211 6212 6213 6214 6215 6216 6219 6221 6222 6223',
        social_care: '6231 6232 6233 6239 6241 6242 6243 6244',
        arts_sport: '7111 7112 7113 7114 7115 7121 7131 7132 7139',
        personal_household: '8112 8113 8114 8121 8122 8123 8129 8131 8132 8133 8134 8139',
      }),
      2023,
      'Each place counts, so a chain that shuts one shop is in it. Mean of the years to March 2017, 2018, 2019, 2022 and 2023, so without 2020 and 2021',
    ),
    method.businessTurnover,
  ),
} satisfies ByCountry;
