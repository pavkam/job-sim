import { check, type Check } from '../../kit/check';
import * as from from '../../sources';

export const shortTimeContributions: readonly Check[] = [
  check(
    'range',
    'agrees',
    'researcher-1',
    '2026-12-30',
    'From 0 to 1. Read in one place, so no second source',
  )
    .own()
    .of({
      'AUT BEL BRA CAN DEU DNK ESP FIN FRA GRC IND IRL ISL ITA JPN KOR LIE LUX NOR PRT SWE TUR USA':
        'whole',
    }),
  check(
    'recalculated',
    'agrees',
    'dev-2',
    '2027-01-02',
    'The state takes over the contributions on the special base from the fourth month. So the company pays them for three months of six, on the part of the pay that nobody gets',
    from.missoc,
  ).with(['value', 'off', 'year', 'saw', 'sawYear'], {
    AUT: [0.102465, -0.03414634146340356, 2026, 0.1025, 2026],
  }),
  check(
    'source_reread',
    'agrees',
    'dev-2',
    '2027-01-02',
    'The text of 2010 says it outright',
    from.ecShortTime,
  ).with(['value', 'year', 'saw', 'sawYear'], { BEL: [0, 2026, 0, 2026] }),
  check(
    'source_reread',
    'agrees',
    'dev-2',
    '2027-01-02',
    'The law says that the sum a company may add isn’t pay',
    from.lawBra,
  ).with(['value', 'year', 'saw', 'sawYear'], { BRA: [0, 2026, 0, 2026] }),
  check(
    'source_reread',
    'agrees',
    'dev-2',
    '2027-01-02',
    'The company owes no pay for these hours, and contributions are taken from pay. The text names none, which is not the same as saying that there are none',
    from.lawCan,
  ).with(['value', 'year', 'saw', 'sawYear'], { CAN: [0, 2026, 0, 2026] }),
  check(
    'range',
    'agrees',
    'researcher-1',
    '2026-12-30',
    'From 0 to 1. Taken over from a neighbour, so no second source',
  )
    .own()
    .of({ CHE: 'whole' }),
  check(
    'recalculated',
    'agrees',
    'dev-2',
    '2027-01-02',
    'Section 163 of the sixth social code names the base for pensions. The rates of health, care and pensions are those of 2026. Unemployment insurance asks nothing for idle hours',
    from.lawDeuBase,
  ).with(['value', 'off', 'year', 'saw', 'sawYear'], {
    DEU: [0.31760000000000005, 2.220446049250313e-14, 2026, 0.3176, 2026],
  }),
  check(
    'source_reread',
    'agrees',
    'dev-2',
    '2027-01-02',
    'The company owes no pay for these hours, and contributions are taken from pay. The text names none, which is not the same as saying that there are none',
    from.ecShortTime,
  ).with(['value', 'year', 'saw', 'sawYear'], { DNK: [0, 2026, 0, 2026] }),
  check(
    'recalculated',
    'agrees',
    'dev-2',
    '2027-01-02',
    'The social security law in force, article 153 bis, makes the company pay its part of the contributions for hours not worked. The record rests on a text of 2010',
    from.ecShortTime,
  ).with(['value', 'off', 'year', 'saw', 'sawYear'], { ESP: [0.3057, 0, 2026, 0.3057, 2026] }),
  check(
    'source_reread',
    'agrees',
    'dev-2',
    '2027-01-02',
    'The company owes no pay for these hours, and contributions are taken from pay. The text names none, which is not the same as saying that there are none',
    from.lawFin,
  ).with(['value', 'year', 'saw', 'sawYear'], { FIN: [0, 2026, 0, 2026] }),
  check(
    'source_reread',
    'agrees',
    'dev-2',
    '2027-01-02',
    'The text is from 2010',
    from.ecShortTime,
  ).with(['value', 'year', 'saw', 'sawYear'], { FRA: [0, 2026, 0, 2026] }),
  check(
    'source_reread',
    'agrees',
    'dev-2',
    '2027-01-02',
    'The company owes no pay for these hours, and contributions are taken from pay. The text names none, which is not the same as saying that there are none',
    from.missoc,
  ).with(['value', 'year', 'saw', 'sawYear'], {
    IRL: [0, 2026, 0, 2026],
    ISL: [0, 2026, 0, 2026],
    LUX: [0, 2026, 0, 2026],
  }),
  check(
    'recalculated',
    'agrees',
    'dev-2',
    '2027-01-02',
    'The same passage asks 4% of companies with up to 50 employees. The text is from 2010, and we didn’t test whether the rate still holds',
    from.ecShortTime,
  ).with(['value', 'off', 'year', 'saw', 'sawYear'], {
    ITA: [0.03468240695195934, 0.006940461243765128, 2026, 0.03468, 2026],
  }),
  check(
    'recalculated',
    'agrees',
    'dev-2',
    '2027-01-02',
    'The company pays the allowance itself and is then given a part of it back, so contributions are taken from the whole. That they are due is an inference',
    from.lawJpnRules,
  ).with(['value', 'off', 'year', 'saw', 'sawYear'], {
    JPN: [0.09395999999999999, -1.1102230246251565e-14, 2026, 0.09396, 2026],
  }),
  check(
    'recalculated',
    'agrees',
    'dev-2',
    '2027-01-02',
    'Our rate for the country times the 60% of Japan, a guess that we couldn’t test',
    from.lawKor,
  ).with(['value', 'off', 'year', 'saw', 'sawYear'], { KOR: [0.06636, 0, 2026, 0.06636, 2026] }),
  check(
    'recalculated',
    'agrees',
    'dev-2',
    '2027-01-02',
    'The duty is that of Liechtenstein. The rate is that of Switzerland, which is a guess',
    from.missoc,
  ).with(['value', 'off', 'year', 'saw', 'sawYear'], { LIE: [0.064, 0, 2026, 0.064, 2026] }),
  check(
    'recalculated',
    'agrees',
    'dev-2',
    '2027-01-02',
    'Our rate for the country on the pay of 15 days, spread over the longest time',
    from.lawNor,
  ).with(['value', 'off', 'year', 'saw', 'sawYear'], {
    NOR: [0.013448275862068966, -0.012818869375719188, 2026, 0.01345, 2026],
  }),
  check(
    'recalculated',
    'agrees',
    'dev-2',
    '2027-01-02',
    'Our rate for the country on the whole pay. The text is from 2010',
    from.ecShortTime,
  ).with(['value', 'off', 'year', 'saw', 'sawYear'], { PRT: [0.2375, 0, 2026, 0.2375, 2026] }),
  check(
    'recalculated',
    'agrees',
    'dev-2',
    '2027-01-02',
    'Our rate for the country on what the company pays for idle hours',
    from.lawSwe,
  ).with(['value', 'off', 'year', 'saw', 'sawYear'], {
    SWE: [0.18852000000000002, 0.010610079575612552, 2026, 0.1885, 2026],
  }),
  check(
    'source_reread',
    'agrees',
    'dev-2',
    '2027-01-02',
    'The company owes no pay for these hours, and contributions are taken from pay. The text names none, which is not the same as saying that there are none',
    from.lawTur,
  ).with(['value', 'year', 'saw', 'sawYear'], { TUR: [0, 2026, 0, 2026] }),
  check(
    'source_reread',
    'agrees',
    'dev-2',
    '2027-01-02',
    'The company owes no pay for these hours, and contributions are taken from pay. The text names none, which is not the same as saying that there are none',
    from.lawUsa,
  ).with(['value', 'year', 'saw', 'sawYear'], { USA: [0, 2026, 0, 2026] }),
];
