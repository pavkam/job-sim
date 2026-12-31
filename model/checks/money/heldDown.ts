import { check, type Check } from '../../kit/check';
import * as from from '../../sources';

export const heldDown: readonly Check[] = [
  check(
    'range',
    'no_second_source',
    'researcher-2',
    '2026-12-30',
    'The rate is from the Bank for International Settlements, the purchases from the IMF. We have not read the words of this bank',
  )
    .own()
    .of({ 'AUS CAN GBR KOR NZL SWE THA USA': 'no' }),
  check(
    'range',
    'no_second_source',
    'researcher-2',
    '2026-12-30',
    'The European Central Bank itself publishes every purchase',
  )
    .own()
    .of({
      'AUT BEL BGR CYP DEU ESP EST FIN FRA GRC HRV IRL ITA LTU LUX LVA MLT NLD PRT SVK SVN': 'no',
    }),
  check(
    'second_source',
    'agrees',
    'researcher-2',
    '2026-12-30',
    'The IMF has purchases of {a}% of GDP a year for this time',
    from.imfInterventions,
  )
    .own()
    .with(['year', 'a'], {
      CHE: { yes: [2022, 10.8] },
      CZE: { yes: [2017, 11.8] },
      ISR: { yes: [2022, 3.2] },
      JPN: { yes: [2011, '3.0'] },
    }),
];
