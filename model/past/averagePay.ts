/** Average yearly pay before tax: what it was in past crises. */
import { check, every, type Check } from '../kit/check';
import { past, type Then } from '../kit/past';

import * as from from '../sources';

export const numbers: readonly Then[] = [
  ...past(
    'measured',
    from.ilostatEarnings,
    'EAR_EMTA_SEX_ECO_CUR_NB_A; ECO_SECTOR_TOTAL; CUR_TYPE_LCU; survey BX:6355 (monthly average of employees times 12)',
    {
      note: 'Nominal local currency, not adjusted for prices; one survey for the whole span.',
      unit: 'lcu_per_year_nominal',
    },
  ).of({ BRA: { 2013: 16961, 2014: 18921, 2015: 20527, 2016: 23097, 2017: 24343, 2018: 25627 } }),
  ...past(
    'measured',
    from.ilostatEarnings,
    'EAR_EMTA_SEX_ECO_CUR_NB_A; ECO_SECTOR_TOTAL; CUR_TYPE_LCU; survey BB:{a} (monthly average of employees times 12)',
    {
      note: 'Nominal local currency, not adjusted for prices; one survey for the whole span.',
      unit: 'lcu_per_year_nominal',
    },
  ).with(['a'], {
    DEU: {
      2007: [28361, 5863],
      2008: [28871, 5863],
      2009: [29601, 5863],
      2010: [29402, 5863],
      2011: [29837, 5863],
    },
    THA: { 2000: [82324, 15893] },
  }),
  ...past(
    'measured',
    from.ilostatEarnings,
    'EAR_EMTA_SEX_ECO_CUR_NB_A; ECO_SECTOR_TOTAL; CUR_TYPE_LCU; survey BB:3071 (monthly average of employees times 12)',
    {
      note: 'Nominal local currency (euro for {code} and GRC, dollar for USA), NOT adjusted for prices: no open price index could be read. Survey source changes within the series for {code} (2008 to 2009), so compare years with care.',
      unit: 'lcu_per_year_nominal',
    },
  ).of({ ESP: { 2007: 23710 } }),
  ...past(
    'measured',
    from.ilostatEarnings,
    'EAR_EMTA_SEX_ECO_CUR_NB_A; ECO_SECTOR_TOTAL; CUR_TYPE_LCU; survey BB:3071 (monthly average of employees times 12)',
    {
      note: 'Nominal local currency (euro for {code} and GRC, dollar for USA), NOT adjusted for prices: no open price index could be read. Survey source changes within the series for {code} ({year} to 2009), so compare years with care.',
      unit: 'lcu_per_year_nominal',
    },
  ).of({ ESP: { 2008: 26300 } }),
  ...past(
    'measured',
    from.ilostatEarnings,
    'EAR_EMTA_SEX_ECO_CUR_NB_A; ECO_SECTOR_TOTAL; CUR_TYPE_LCU; survey BA:246 (monthly average of employees times 12)',
    {
      note: 'Nominal local currency (euro for {code} and GRC, dollar for USA), NOT adjusted for prices: no open price index could be read. Survey source changes within the series for {code} (2008 to {year}), so compare years with care.',
      unit: 'lcu_per_year_nominal',
    },
  ).of({ ESP: { 2009: 21782 } }),
  ...past(
    'measured',
    from.ilostatEarnings,
    'EAR_EMTA_SEX_ECO_CUR_NB_A; ECO_SECTOR_TOTAL; CUR_TYPE_LCU; survey BA:246 (monthly average of employees times 12)',
    {
      note: 'Nominal local currency (euro for {code} and GRC, dollar for USA), NOT adjusted for prices: no open price index could be read. Survey source changes within the series for {code} (2008 to 2009), so compare years with care.',
      unit: 'lcu_per_year_nominal',
    },
  ).of({ ESP: { 2010: 22066, 2011: 22101, 2012: 22203, 2013: 22429, 2014: 22576, 2015: 22724 } }),
  ...past(
    'measured',
    from.ilostatEarnings,
    'EAR_EMTA_SEX_ECO_CUR_NB_A; ECO_SECTOR_TOTAL; CUR_TYPE_LCU; survey BA:317 (monthly average of employees times 12)',
    {
      note: 'Nominal local currency (euro for ESP and {code}, dollar for USA), NOT adjusted for prices: no open price index could be read. Survey source changes within the series for ESP (2008 to 2009), so compare years with care.',
      unit: 'lcu_per_year_nominal',
    },
  ).of({
    GRC: {
      2007: 11681,
      2010: 12791,
      2011: 12613,
      2012: 11450,
      2013: 10839,
      2014: 10569,
      2015: 10380,
    },
  }),
  ...past(
    'measured',
    from.ilostatEarnings,
    'EAR_EMTA_SEX_ECO_CUR_NB_A; ECO_SECTOR_TOTAL; CUR_TYPE_LCU; survey BA:317 (monthly average of employees times 12)',
    {
      note: 'Nominal local currency (euro for ESP and {code}, dollar for USA), NOT adjusted for prices: no open price index could be read. Survey source changes within the series for ESP ({year} to 2009), so compare years with care.',
      unit: 'lcu_per_year_nominal',
    },
  ).of({ GRC: { 2008: 12121 } }),
  ...past(
    'measured',
    from.ilostatEarnings,
    'EAR_EMTA_SEX_ECO_CUR_NB_A; ECO_SECTOR_TOTAL; CUR_TYPE_LCU; survey BA:317 (monthly average of employees times 12)',
    {
      note: 'Nominal local currency (euro for ESP and {code}, dollar for USA), NOT adjusted for prices: no open price index could be read. Survey source changes within the series for ESP (2008 to {year}), so compare years with care.',
      unit: 'lcu_per_year_nominal',
    },
  ).of({ GRC: { 2009: 12651 } }),
  ...past(
    'measured',
    from.ilostatEarnings,
    'EAR_EMTA_SEX_ECO_CUR_NB_A; ECO_SECTOR_TOTAL; CUR_TYPE_LCU; survey BA:627 (monthly average of employees times 12)',
    {
      note: 'Nominal local currency, not adjusted for prices; one survey for the whole span.',
      unit: 'lcu_per_year_nominal',
    },
  ).of({ SAU: { 2014: 73186, 2015: 76959, 2016: 74701, 2017: 73116, 2018: 75260 } }),
  ...past(
    'measured',
    from.ilostatEarnings,
    'EAR_EMTA_SEX_ECO_CUR_NB_A; ECO_SECTOR_TOTAL; CUR_TYPE_LCU; survey BA:453 (monthly average of employees times 12)',
    {
      note: 'Nominal local currency (euro for ESP and GRC, dollar for {code}), NOT adjusted for prices: no open price index could be read. Survey source changes within the series for ESP (2008 to 2009), so compare years with care.',
      unit: 'lcu_per_year_nominal',
    },
  ).of({ USA: { 2007: 38685, 2010: 40668, 2011: 41203, 2012: 42148, 2013: 42945 } }),
  ...past(
    'measured',
    from.ilostatEarnings,
    'EAR_EMTA_SEX_ECO_CUR_NB_A; ECO_SECTOR_TOTAL; CUR_TYPE_LCU; survey BA:453 (monthly average of employees times 12)',
    {
      note: 'Nominal local currency (euro for ESP and GRC, dollar for {code}), NOT adjusted for prices: no open price index could be read. Survey source changes within the series for ESP ({year} to 2009), so compare years with care.',
      unit: 'lcu_per_year_nominal',
    },
  ).of({ USA: { 2008: 40079 } }),
  ...past(
    'measured',
    from.ilostatEarnings,
    'EAR_EMTA_SEX_ECO_CUR_NB_A; ECO_SECTOR_TOTAL; CUR_TYPE_LCU; survey BA:453 (monthly average of employees times 12)',
    {
      note: 'Nominal local currency (euro for ESP and GRC, dollar for {code}), NOT adjusted for prices: no open price index could be read. Survey source changes within the series for ESP (2008 to {year}), so compare years with care.',
      unit: 'lcu_per_year_nominal',
    },
  ).of({ USA: { 2009: 40256 } }),
];
export const checks: readonly Check[] = [
  check(
    'range',
    'agrees',
    'researcher-1',
    '2026-12-29',
    'Between 1 and 1000000000000, and within 25% of the year before',
  )
    .own()
    .of({ BRA: every(6), 'DEU SAU': every(5), THA: '2000' }),
  check(
    'range',
    'agrees',
    'reviewer-2',
    '2026-12-29',
    'Unit and size are possible for a whole country. First year, so nothing to compare it with.',
  )
    .own()
    .of({ 'ESP GRC USA': '2007' }),
  check(
    'range',
    'agrees',
    'reviewer-2',
    '2026-12-29',
    'Unit and size are possible for a whole country. No jump since {a}.',
  )
    .own()
    .with(['a'], {
      ESP: {
        '2008': [2007],
        '2010': [2009],
        '2011': [2010],
        '2012': [2011],
        '2013': [2012],
        '2014': [2013],
        '2015': [2014],
      },
      GRC: {
        '2008': [2007],
        '2009': [2008],
        '2010': [2009],
        '2011': [2010],
        '2012': [2011],
        '2013': [2012],
        '2014': [2013],
        '2015': [2014],
      },
      USA: {
        '2008': [2007],
        '2009': [2008],
        '2010': [2009],
        '2011': [2010],
        '2012': [2011],
        '2013': [2012],
      },
    }),
  check(
    'range',
    'differs_explained',
    'reviewer-2',
    '2026-12-29',
    "Falls by 17% since 2008, but this year comes from another survey (BA:246, before it BB:3071). Don't compare the years before with those after.",
  )
    .own()
    .of({ ESP: '2009' }),
];
