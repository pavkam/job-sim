import { check, type Check } from '../../kit/check';
import * as from from '../../sources';

export const shortTimePay: readonly Check[] = [
  check(
    'range',
    'agrees',
    'researcher-1',
    '2026-12-30',
    'From 0 to 1. Read in one place, so no second source',
  )
    .own()
    .of({
      'AUT BEL BRA CAN CHE DNK ESP FIN GRC IND IRL ISL ITA JPN KOR LIE NOR SWE TUR USA': 'whole',
    }),
  check(
    'recalculated',
    'agrees',
    'dev-2',
    '2027-01-02',
    'We read in the law that idle hours are paid like unemployment, and took our benefit for that country. So this tests the rule, not the size of the benefit',
    from.missoc,
  ).with(['value', 'off', 'year', 'saw', 'sawYear'], {
    AUT: [0.55, 0, 2026, 0.55, 2026],
    BEL: [0.61, 0, 2026, 0.61, 2026],
    DNK: [0.59, 0, 2026, 0.59, 2026],
    ESP: [0.52, 0, 2026, 0.52, 2026],
    IRL: [0.28, 0, 2026, 0.28, 2026],
    ISL: [0.62, 0, 2026, 0.62, 2026],
  }),
  check(
    'recalculated',
    'agrees',
    'dev-2',
    '2027-01-02',
    'We read in the law that idle hours are paid like unemployment, and took our benefit for that country. So this tests the rule, not the size of the benefit',
    from.lawBra,
  ).with(['value', 'off', 'year', 'saw', 'sawYear'], { BRA: [0.6965, 0, 2026, 0.6965, 2026] }),
  check(
    'recalculated',
    'agrees',
    'dev-2',
    '2027-01-02',
    'We read in the law that idle hours are paid like unemployment, and took our benefit for that country. So this tests the rule, not the size of the benefit',
    from.lawCan,
  ).with(['value', 'off', 'year', 'saw', 'sawYear'], { CAN: [0.46, 0, 2026, 0.46, 2026] }),
  check(
    'source_reread',
    'agrees',
    'dev-2',
    '2027-01-02',
    'The same passage says twelve periods of a month in two years',
    from.missoc,
  ).with(['value', 'off', 'year', 'saw', 'sawYear'], { CHE: [0.8, 0, 2026, 0.8, 2026] }),
  check(
    'second_source',
    'agrees',
    'researcher-1',
    '2026-12-30',
    'Rules before the crisis of 2008: "60% of foregone net wages for employees without children"',
    from.ecShortTime,
  )
    .own()
    .with(['value', 'off'], { DEU: [0.6, 0] }),
  check(
    'source_reread',
    'agrees',
    'dev-2',
    '2027-01-02',
    'Section 105 of the third social code, 67% with a child. It is a share of the pay after tax',
    from.lawDeuRate,
  ).with(['value', 'off', 'year', 'saw', 'sawYear'], { DEU: [0.6, 0, 2026, 0.6, 2026] }),
  check(
    'second_source',
    'agrees',
    'researcher-1',
    '2026-12-30',
    'Rules before the crisis of 2008: "employer pays up to 60% of hourly gross wage"',
    from.ecShortTime,
  )
    .own()
    .with(['value', 'off'], { FRA: [0.6, 0] }),
  check(
    'source_reread',
    'agrees',
    'dev-2',
    '2027-01-02',
    'A share of the pay before tax',
    from.missoc,
  ).with(['value', 'off', 'year', 'saw', 'sawYear'], { FRA: [0.6, 0, 2026, 0.6, 2026] }),
  check(
    'recalculated',
    'agrees',
    'dev-2',
    '2027-01-02',
    'Half the pay from the company, a tenth from the state',
    from.missoc,
  ).with(['value', 'off', 'year', 'saw', 'sawYear'], { GRC: [0.6, 0, 2026, 0.6, 2026] }),
  check(
    'source_reread',
    'agrees',
    'dev-2',
    '2027-01-02',
    'Half the basic wage and the allowance for prices. We read the bill of 2020, not the act',
    from.lawInd,
  ).with(['value', 'off', 'year', 'saw', 'sawYear'], { IND: [0.5, 0, 2026, 0.5, 2026] }),
  check(
    'recalculated',
    'agrees',
    'dev-2',
    '2027-01-02',
    'The ceiling binds at average pay, since 80% of it would be more. We didn’t test the average pay that the record names',
    from.missoc,
  ).with(['value', 'off', 'year', 'saw', 'sawYear'], {
    ITA: [0.4335300868994917, 0.006940461243765128, 2026, 0.4335, 2026],
  }),
  check(
    'source_reread',
    'agrees',
    'dev-2',
    '2027-01-02',
    'The least that the law allows',
    from.lawJpnRules,
  ).with(['value', 'off', 'year', 'saw', 'sawYear'], { JPN: [0.6, 0, 2026, 0.6, 2026] }),
  check(
    'source_reread',
    'agrees',
    'dev-2',
    '2027-01-02',
    'A share of the lost pay',
    from.missoc,
  ).with(['value', 'off', 'year', 'saw', 'sawYear'], { LIE: [0.8, 0, 2026, 0.8, 2026] }),
  check(
    'second_source',
    'agrees',
    'researcher-1',
    '2026-12-30',
    'Rules before the crisis of 2008: "at 80% of regular gross hourly wage"',
    from.ecShortTime,
  )
    .own()
    .with(['value', 'off'], { LUX: [0.8, 0] }),
  check(
    'source_reread',
    'agrees',
    'dev-2',
    '2027-01-02',
    '90% for hours of training',
    from.missoc,
  ).with(['value', 'off', 'year', 'saw', 'sawYear'], { LUX: [0.8, 0, 2026, 0.8, 2026] }),
  check(
    'recalculated',
    'agrees',
    'dev-2',
    '2027-01-02',
    'Full pay for 15 working days, then our unemployment benefit for the country',
    from.lawNor,
  ).with(['value', 'off', 'year', 'saw', 'sawYear'], {
    NOR: [0.6682758620689655, -0.0036118406455898366, 2026, 0.6683, 2026],
  }),
  check(
    'second_source',
    'agrees',
    'researcher-1',
    '2026-12-30',
    'Rules before the crisis of 2008: "Wage compensation of 2/3 of normal wage"',
    from.ecShortTime,
  )
    .own()
    .with(['value', 'off'], { PRT: [0.6666666666666666, 0] }),
  check(
    'source_reread',
    'agrees',
    'dev-2',
    '2027-01-02',
    'With three minimum wages as the most',
    from.missoc,
  ).with(['value', 'off', 'year', 'saw', 'sawYear'], {
    PRT: [0.6666666666666666, -0.00499975001250208, 2026, 0.6667, 2026],
  }),
  check(
    'recalculated',
    'agrees',
    'dev-2',
    '2027-01-02',
    'With a fifth less work it is 40% of the pay for an idle hour, and with three fifths less it is 67%',
    from.lawSwe,
  ).with(['value', 'off', 'year', 'saw', 'sawYear'], {
    SWE: [0.6000000000000001, 2.220446049250313e-14, 2026, 0.6, 2026],
  }),
  check(
    'source_reread',
    'agrees',
    'dev-2',
    '2027-01-02',
    'Before tax, and no more than one and a half minimum wages',
    from.lawTur,
  ).with(['value', 'off', 'year', 'saw', 'sawYear'], { TUR: [0.6, 0, 2026, 0.6, 2026] }),
  check(
    'recalculated',
    'agrees',
    'dev-2',
    '2027-01-02',
    'We read in the law that idle hours are paid like unemployment, and took our benefit for that country. So this tests the rule, not the size of the benefit',
    from.lawUsa,
  ).with(['value', 'off', 'year', 'saw', 'sawYear'], { USA: [0.38, 0, 2026, 0.38, 2026] }),
];
