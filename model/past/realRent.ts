/** Average rent of all tenants over all consumer prices, 2008 = 100: what it was in past crises. */
import { check, every, type Check } from '../kit/check';
import { past, type Then } from '../kit/past';
import * as method from '../methods';
import * as from from '../sources';

export const numbers: readonly Then[] = [
  ...past(
    'measured',
    from.eurostatHicpRents,
    'prc_hicp_aind, INX_A_AVG, CP041 over CP00, EL, {year}, 2008 = 100',
    {
      note: 'Average rent of all tenants, not of new contracts, over all consumer prices. For testing the engine only.',
      method: method.realRent,
    },
  ).of({
    GRC: {
      2005: 97.84,
      2006: 98.84,
      2007: 100.3,
      2009: 102.2,
      2010: 100,
      2011: 97.82,
      2012: 94.81,
      2013: 89.13,
      2014: 83.46,
      2015: 80.65,
      2016: 78.53,
      2017: 75.93,
      2018: 72.91,
      2019: 72.54,
    },
  }),
  ...past(
    'measured',
    from.eurostatHicpRents,
    'prc_hicp_aind, INX_A_AVG, CP041 over CP00, EL, {year}, {year} = 100',
    {
      note: 'Average rent of all tenants, not of new contracts, over all consumer prices. For testing the engine only.',
      method: method.realRent,
    },
  ).of({ GRC: { 2008: 100 } }),
  ...past(
    'measured',
    from.eurostatHicpRents,
    'prc_hicp_aind, INX_A_AVG, CP041 over CP00, ES, {year}, 2008 = 100',
    {
      note: 'Average rent of all tenants, not of new contracts, over all consumer prices. For testing the engine only.',
      method: method.realRent,
    },
  ).of({
    ESP: {
      2005: 97.65,
      2006: 98.43,
      2007: 99.89,
      2009: 103.3,
      2010: 103.5,
      2011: 101.5,
      2012: 99.54,
      2013: 97.96,
      2014: 97.56,
      2015: 96.91,
      2016: 97.15,
      2017: 95.6,
      2018: 95.15,
      2019: 95.87,
    },
  }),
  ...past(
    'measured',
    from.eurostatHicpRents,
    'prc_hicp_aind, INX_A_AVG, CP041 over CP00, ES, {year}, {year} = 100',
    {
      note: 'Average rent of all tenants, not of new contracts, over all consumer prices. For testing the engine only.',
      method: method.realRent,
    },
  ).of({ ESP: { 2008: 100 } }),
  ...past(
    'measured',
    from.eurostatHicpRents,
    'prc_hicp_aind, INX_A_AVG, CP041 over CP00, IE, {year}, 2008 = 100',
    {
      note: 'Average rent of all tenants, not of new contracts, over all consumer prices. For testing the engine only.',
      method: method.realRent,
    },
  ).of({
    IRL: {
      2005: 88.78,
      2006: 91.59,
      2007: 98.38,
      2009: 87.23,
      2010: 84.05,
      2011: 83.01,
      2012: 82.84,
      2013: 86.89,
      2014: 93.62,
      2015: 101.3,
      2016: 110.4,
      2017: 117.3,
      2018: 124,
      2019: 129.4,
    },
  }),
  ...past(
    'measured',
    from.eurostatHicpRents,
    'prc_hicp_aind, INX_A_AVG, CP041 over CP00, IE, {year}, {year} = 100',
    {
      note: 'Average rent of all tenants, not of new contracts, over all consumer prices. For testing the engine only.',
      method: method.realRent,
    },
  ).of({ IRL: { 2008: 100 } }),
];
export const checks: readonly Check[] = [
  check(
    'second_source',
    'no_second_source',
    'researcher-3',
    '2026-12-30',
    'No second index of all rents was found.',
  )
    .own()
    .of({ 'GRC ESP IRL': every(15) }),
];
