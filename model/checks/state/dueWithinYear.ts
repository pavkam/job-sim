import { check, type Check } from '../../kit/check';
import * as from from '../../sources';

export const dueWithinYear: readonly Check[] = [
  check(
    'range',
    'no_second_source',
    'lead',
    '2027-01-02',
    'Between zero and one. No matching second series in the two screened sets for this quarter.',
  )
    .own()
    .of({ 'AUT BEL CYP CZE ESP EST FIN FRA HRV HUN LVA POL PRT SVN': 'whole' }),
  check(
    'second_source',
    'differs_open',
    'lead',
    '2027-01-02',
    '2025Q4, QPSD (13 November 2026, no flag). General government securities and loans only. These amount to 93.38151% of reported 2025 public debt. 3.988666% falls due in a year. A partial comparison for the same quarter with a 25% tolerance. Coverage differs.',
    from.wbQpsdDue,
  )
    .own()
    .with(['value', 'off', 'year'], { BGR: [0.0398866550273424, -62.93165150846873, 2025] }),
  check(
    'second_source',
    'agrees',
    'lead',
    '2027-01-02',
    '2025Q4, QPSD (13 November 2026, no flag). General government securities and loans only. These amount to {a}% of reported 2025 public debt. {b}% falls due in a year. A partial comparison for the same quarter with a 25% tolerance. Coverage differs.',
    from.wbQpsdDue,
  )
    .own()
    .with(['value', 'off', 'year', 'a', 'b'], {
      DEU: [0.17334591029577617, -2.971699479009171, 2025, 99.628394, 17.334591],
      ITA: [0.1450055342641988, -24.523064213222646, 2025, 94.526475, 14.500553],
      LTU: [0.08923375013647644, -5.954902684882136, 2025, 99.957979, 8.923375],
      MLT: [0.14469481245126856, -8.217107338918394, 2025, 96.610212, 14.469481],
      ROU: [0.1439161258017211, -12.006428618416598, 2025, 98.470118, 14.391613],
      SVK: [0.06349337131113877, -1.9028639457106644, 2025, 100.147517, 6.349337],
      SWE: [0.30880452975649836, 9.664593826662294, 2025, 94.484184, 30.880453],
    }),
];
