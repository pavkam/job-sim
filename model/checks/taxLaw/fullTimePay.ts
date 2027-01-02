import { check, type Check } from '../../kit/check';
import * as from from '../../sources';

export const fullTimePay: readonly Check[] = [
  check(
    'range',
    'no_second_source',
    'researcher-2',
    '2026-12-30',
    'Average pay of all employees is another number (average_pay): it counts part-time work and the state',
  )
    .own()
    .of({
      'AUS AUT BEL CAN CHE CHL COL CRI CZE DEU DNK ESP EST FIN FRA GBR GRC HUN IRL ISL ISR ITA JPN KOR LTU LUX LVA MEX NLD NOR NZL POL PRT SVK SVN SWE TUR USA':
        'whole',
    }),
  check(
    'source_reread',
    'no_second_source',
    'job-shock-dev',
    '2027-01-02',
    'The pay point and the exchange rate of the year were read again',
  )
    .own()
    .of({ CYP: 'whole' }),
  check(
    'recalculated',
    'agrees',
    'lead',
    '2027-01-02',
    'The 2025 gross pay of the modelled single worker without children at 100% in earn_nt_net divided by the World Bank annual rate for Cyprus.',
    from.eurostatAverageWorker,
  ).with(['value', 'off', 'year', 'saw', 'sawYear'], { CYP: [39201, 0, 2025, 39201, 2025] }),
  check(
    'range',
    'no_second_source',
    'researcher-2',
    '2026-12-30',
    'Average pay of all employees is another number (average_pay)',
  )
    .own()
    .of({ ROU: 'whole' }),
  check(
    'source_reread',
    'no_second_source',
    'job-shock-lead',
    '2027-01-01',
    'The four earnings figures and the annual currency conversion were read again. They are a proxy for full-time pay.',
  )
    .own()
    .of({ ZAF: 'whole' }),
  check(
    'recalculated',
    'agrees',
    'job-shock-research',
    '2027-01-01',
    'The four observations, annual total and conversion agree. The survey includes part-time jobs.',
  ).of({ ZAF: 'whole' }),
];
