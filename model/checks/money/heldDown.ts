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
    'recalculated',
    'agrees',
    'dev-2',
    '2027-01-02',
    'We read its rate by month and worked out again what it bought while that was at most 0.5%: 0% of GDP a year, under our line of 1%. These are amounts that the country published',
    from.imfInterventions,
  ).with(['value', 'off', 'year', 'saw', 'sawYear'], {
    AUS: { no: [1, 0, 2022, 1, 2022] },
    NZL: { no: [1, 0, 2021, 1, 2021] },
  }),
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
    'source_reread',
    'agrees',
    'dev-2',
    '2027-01-02',
    'We read the page of the European Central Bank again: “Thus far it has only intervened in the foreign exchange market in 2000 and 2011”. It speaks for the whole area. What a country did before it took the euro is not in it',
    from.ecbInterventions,
  ).with(['value', 'off', 'year', 'saw', 'sawYear'], {
    AUT: { no: [1, 0, 2022, 1, 2022] },
    BEL: { no: [1, 0, 2022, 1, 2022] },
    BGR: { no: [1, 0, 2022, 1, 2022] },
    CYP: { no: [1, 0, 2022, 1, 2022] },
    DEU: { no: [1, 0, 2022, 1, 2022] },
    ESP: { no: [1, 0, 2022, 1, 2022] },
    EST: { no: [1, 0, 2022, 1, 2022] },
    FIN: { no: [1, 0, 2022, 1, 2022] },
    FRA: { no: [1, 0, 2022, 1, 2022] },
    GRC: { no: [1, 0, 2022, 1, 2022] },
    HRV: { no: [1, 0, 2022, 1, 2022] },
    IRL: { no: [1, 0, 2022, 1, 2022] },
    ITA: { no: [1, 0, 2022, 1, 2022] },
    LTU: { no: [1, 0, 2022, 1, 2022] },
    LUX: { no: [1, 0, 2022, 1, 2022] },
    LVA: { no: [1, 0, 2022, 1, 2022] },
    MLT: { no: [1, 0, 2022, 1, 2022] },
    NLD: { no: [1, 0, 2022, 1, 2022] },
    PRT: { no: [1, 0, 2022, 1, 2022] },
    SVK: { no: [1, 0, 2022, 1, 2022] },
    SVN: { no: [1, 0, 2022, 1, 2022] },
  }),
  check(
    'recalculated',
    'agrees',
    'dev-2',
    '2027-01-02',
    'We read its rate by month and worked out again what it bought while that was at most 0.5%: 0% and 0% and 0% of GDP a year, under our line of 1%. These are amounts that the country published',
    from.imfInterventions,
  ).with(['value', 'off', 'year', 'saw', 'sawYear'], { CAN: { no: [1, 0, 2022, 1, 2022] } }),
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
  check(
    'source_reread',
    'agrees',
    'dev-2',
    '2027-01-02',
    'We read the words of the bank again. The IMF’s months show purchases in 114 of 160 months',
    from.snbWords,
  ).with(['value', 'off', 'year', 'saw', 'sawYear'], { CHE: { yes: [1, 0, 2022, 1, 2022] } }),
  check(
    'source_reread',
    'agrees',
    'dev-2',
    '2027-01-02',
    'We read the words of the bank again. The IMF’s months show purchases in 21 of 42 months',
    from.cnbWords,
  ).with(['value', 'off', 'year', 'saw', 'sawYear'], { CZE: { yes: [1, 0, 2017, 1, 2017] } }),
  check(
    'recalculated',
    'agrees',
    'dev-2',
    '2027-01-02',
    'We read its rate by month and worked out again what it bought while that was at most 0.5%: 0% and 0% of GDP a year, under our line of 1%. These are amounts that the country published',
    from.imfInterventions,
  ).with(['value', 'off', 'year', 'saw', 'sawYear'], {
    GBR: { no: [1, 0, 2022, 1, 2022] },
    USA: { no: [1, 0, 2022, 1, 2022] },
  }),
  check(
    'source_reread',
    'agrees',
    'dev-2',
    '2027-01-02',
    'We read the words of the bank again. The IMF’s months show purchases in 75 of 91 months',
    from.boiWords,
  ).with(['value', 'off', 'year', 'saw', 'sawYear'], { ISR: { yes: [1, 0, 2022, 1, 2022] } }),
  check(
    'source_reread',
    'agrees',
    'dev-2',
    '2027-01-02',
    'We read the words of the bank again. The IMF’s months show purchases in 5 of 15 months',
    from.bojWords,
  ).with(['value', 'off', 'year', 'saw', 'sawYear'], { JPN: { yes: [1, 0, 2011, 1, 2011] } }),
  check(
    'recalculated',
    'agrees',
    'dev-2',
    '2027-01-02',
    'We read its rate by month and worked out again what it bought while that was at most 0.5%: {a}% of GDP a year, under our line of 1%. The IMF guesses these amounts from the reserves',
    from.imfInterventions,
  ).with(['value', 'off', 'year', 'saw', 'sawYear', 'a'], {
    KOR: { no: [1, 0, 2021, 1, 2021, -0.2] },
    THA: { no: [1, 0, 2022, 1, 2022, -0.3] },
  }),
  check(
    'recalculated',
    'agrees',
    'dev-2',
    '2027-01-02',
    'We read its rate by month and worked out again what it bought while that was at most 0.5%: 0.9% and -0.3% of GDP a year, under our line of 1%. The IMF guesses these amounts from the reserves',
    from.imfInterventions,
  ).with(['value', 'off', 'year', 'saw', 'sawYear'], { SWE: { no: [1, 0, 2022, 1, 2022] } }),
];
