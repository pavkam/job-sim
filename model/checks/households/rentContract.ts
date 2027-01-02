import { check, type Check } from '../../kit/check';
import * as from from '../../sources';

export const rentContract: readonly Check[] = [
  check(
    'second_source',
    'no_second_source',
    'researcher-3',
    '2026-12-30',
    'The answer of the ministry to the OECD. The law itself was not read.',
  )
    .own()
    .of({
      'AUT BEL CAN CHE CHL COL CRI CZE FIN FRA GBR GRC IRL ISR ITA MLT NOR POL PRT USA': 'whole',
    }),
  check(
    'source_reread',
    'agrees',
    'dev-2',
    '2027-01-02',
    'The OECD writes “3 years” as the typical shortest length. We took the first length named, for private landlords',
    from.oecdPh61,
  ).with(['value', 'off', 'year', 'saw', 'sawYear'], {
    AUT: [36, 0, 2023, 36, 2023],
    CRI: [36, 0, 2023, 36, 2023],
    FRA: [36, 0, 2023, 36, 2023],
    GRC: [36, 0, 2023, 36, 2023],
    NOR: [36, 0, 2023, 36, 2023],
  }),
  check(
    'source_reread',
    'agrees',
    'dev-2',
    '2027-01-02',
    'The OECD writes “9 years or below 3 years” as the typical shortest length. We took the first length named, for private landlords. Shorter leases exist too',
    from.oecdPh61,
  ).with(['value', 'off', 'year', 'saw', 'sawYear'], { BEL: [108, 0, 2023, 108, 2023] }),
  check(
    'source_reread',
    'agrees',
    'dev-2',
    '2027-01-02',
    'The OECD writes “month to month” as the typical shortest length. We took the first length named, for private landlords',
    from.oecdPh61,
  ).with(['value', 'off', 'year', 'saw', 'sawYear'], { CAN: [1, 0, 2023, 1, 2023] }),
  check(
    'source_reread',
    'agrees',
    'dev-2',
    '2027-01-02',
    'The OECD writes “{a} months” as the typical shortest length. We took the first length named, for private landlords',
    from.oecdPh61,
  ).with(['value', 'off', 'year', 'saw', 'sawYear', 'a'], {
    CHE: [12, 0, 2023, 12, 2023, 12],
    CHL: [12, 0, 2023, 12, 2023, 12],
    COL: [12, 0, 2023, 12, 2023, 12],
    CZE: [12, 0, 2023, 12, 2023, 12],
    FIN: [12, 0, 2023, 12, 2023, 12],
    GBR: [6, 0, 2023, 6, 2023, 6],
    IRL: [6, 0, 2023, 6, 2023, 6],
    ISR: [12, 0, 2023, 12, 2023, 12],
    MLT: [12, 0, 2023, 12, 2023, 12],
    PRT: [12, 0, 2023, 12, 2023, 12],
    USA: [12, 0, 2023, 12, 2023, 12],
  }),
  check(
    'source_reread',
    'agrees',
    'dev-2',
    '2027-01-02',
    'The OECD writes “Duration of rent varies by type of lease: 3 + 2 years (agreed rent contract), 4 + 4 years (free rent contract), 1-18 months (transitional lease), 6-36 months (students rent)” as the typical shortest length. We took the first length named, for private landlords. Free contracts run four years and four more, so the record takes the shorter kind',
    from.oecdPh61,
  ).with(['value', 'off', 'year', 'saw', 'sawYear'], { ITA: [36, 0, 2023, 36, 2023] }),
  check(
    'source_reread',
    'agrees',
    'dev-2',
    '2027-01-02',
    'The OECD writes “6-12 months” as the typical shortest length. We took the first length named, for private landlords. The record takes the shorter end',
    from.oecdPh61,
  ).with(['value', 'off', 'year', 'saw', 'sawYear'], { POL: [6, 0, 2023, 6, 2023] }),
];
