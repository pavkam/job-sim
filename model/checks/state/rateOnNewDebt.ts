import { check, type Check } from '../../kit/check';
import * as from from '../../sources';

export const rateOnNewDebt: readonly Check[] = [
  check('range', 'agrees', 'researcher-1', '2026-12-30', 'Between -1% and 60% a year').own().of({
    'AUS AUT BEL BGR BRA CAN CHE CHL CHN COL CRI CYP CZE DEU DNK ESP EST FIN FRA GBR GRC HRV HUN IDN IND IRL ISL ISR ITA JPN KOR LTU LUX LVA MEX MLT NLD NOR NZL POL PRT ROU SVK SVN SWE TUR USA ZAF':
      'whole',
  }),
  check(
    'second_source',
    'no_second_source',
    'researcher-1',
    '2026-12-30',
    'Outside the EU; the IMF interest rate dataflow publishes no government bond yield for this country',
  )
    .own()
    .of({
      'AUS BRA CAN CHE CHL CHN COL CRI GBR IDN IND ISL ISR JPN KOR MEX NOR NZL USA ZAF': 'whole',
    }),
  check(
    'second_source',
    'agrees',
    'researcher-1',
    '2026-12-30',
    'Eurostat convergence yield 2025; agrees means within 5% or 0.15 percentage points; the OECD takes its EU values from the same central banks, so close agreement is expected',
    from.eurostatIrtLtMcbyA,
  )
    .own()
    .with(['value', 'off'], {
      AUT: [0.0298216, -0.29],
      BEL: [0.0317326, -0.34],
      BGR: [0.0393, 0],
      CZE: [0.0428686, -0.65],
      DEU: [0.0259206, -0.66],
      DNK: [0.0232731, -5.75],
      ESP: [0.0321381, -0.18],
      EST: [0.0331443, -0.14],
      FIN: [0.0299698, -0.41],
      FRA: [0.0334979, -0.59],
      GRC: [0.0336997, -0.15],
      HRV: [0.0299293, -0.4],
      HUN: [0.0693975, 0.08],
      IRL: [0.0288975, -0.31],
      ITA: [0.0359284, 0.11],
      LTU: [0.0288, 0],
      LUX: [0.0290111, -0.54],
      LVA: [0.0327045, -0.97],
      NLD: [0.0280112, -0.44],
      POL: [0.0552335, 0.47],
      PRT: [0.0307583, -0.08],
      ROU: [0.069585, 0.29],
      SVK: [0.0342929, -0.04],
      SVN: [0.031024, -0.35],
      SWE: [0.0244662, -1.22],
    }),
  check(
    'second_source',
    'no_second_source',
    'researcher-1',
    '2026-12-30',
    'Only one publisher found',
  )
    .own()
    .of({ 'CYP MLT TUR': 'whole' }),
];
